import { useMemo, useState } from "react";
import Panel from "../components/Panel";
import ScenarioForm from "../components/ScenarioForm";
import MapPicker from "../components/MapPicker";
import RiskBadge from "../components/RiskBadge";
import RiskGauge from "../components/RiskGauge";
import FactorsTable from "../components/FactorsTable";
import PredictionHistory from "../components/PredictionHistory";
import { predictCollision } from "../lib/api";

function makeId() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

export default function PredictionPage() {
  const [scenario, setScenario] = useState({
    lat: 34.1526,
    lon: 77.5771,
    speedKmh: 45,
    visibilityKm: 2.0,
    surface: "wet",
    curve: "high",
    slopeDeg: 7.5,
    traffic: "medium",
  });

  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState(null);
  const [history, setHistory] = useState([]);

  const summary = useMemo(() => {
    if (!current) return null;
    return {
      label: current.output.riskLabel,
      score: current.output.riskScore,
      factors: current.output.topFactors ?? [],
    };
  }, [current]);

  async function runPredict() {
    setLoading(true);
    try {
      const output = await predictCollision(scenario);
      const item = {
        id: makeId(),
        timestamp: new Date().toISOString(),
        input: scenario,
        output,
      };
      setCurrent(item);
      setHistory((h) => [item, ...h].slice(0, 20));
    } finally {
      setLoading(false);
    }
  }

  return (
  <div className="page prediction">
    <div className="container stack predictionStack">
      <Panel
        title="Prediction Dashboard (ML)"
        right={<span className="badge">mock API now • real API later</span>}
      >
        <p className="p">
          This page is already structured like a real ML UI. The "Predict" button currently calls a mock predictor.
          Later you'll replace it with your FastAPI/Flask endpoint.
        </p>
      </Panel>

      <div className="grid2 predictionGrid">
        <Panel title="Scenario input">
          <div className="stack">
            <MapPicker
              lat={scenario.lat}
              lon={scenario.lon}
              onPick={({ lat, lon }) => setScenario((s) => ({ ...s, lat, lon }))}
            />
            <ScenarioForm
              value={scenario}
              onChange={setScenario}
              onSubmit={runPredict}
              loading={loading}
            />
          </div>
        </Panel>

        <Panel title="Result" soft>
  {summary ? (
    <div className="resultCard">
      {/* Top row */}
      <div className="resultTop">
        <div className="resultMeta">
          <div className="resultTitleRow">
            <RiskBadge label={summary.label} score={summary.score} />
            <span className="badge">
              {new Date(current.timestamp).toLocaleTimeString()}
            </span>
          </div>

          <div className="resultHint">
            Risk score: <strong>{Math.round(summary.score)}</strong>/100
          </div>
        </div>
      </div>

      {/* Gauge full width */}
      <div className="resultGauge">
        <RiskGauge score={summary.score} />
      </div>

      {/* Two-column content area */}
      <div className="resultGrid">
        <div className="resultSection">
          <div className="label">Top contributing factors</div>
          <div className="resultTableWrap">
            <FactorsTable factors={summary.factors} />
          </div>
        </div>

        <div className="resultSection">
          <div className="label">Recommended actions</div>
          <div className="resultActions">
            <ul>
              <li>Reduce speed and increase following distance.</li>
              <li>Enable hazard lights in low visibility.</li>
              <li>If risk is HIGH, broadcast a V2V alert to nearby vehicles.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="predictionEmpty">
      No prediction yet. Set a scenario and click Predict.
    </div>
  )}
</Panel>
      </div>

      <Panel title="Prediction history" soft>
        <PredictionHistory items={history} onSelect={(it) => setCurrent(it)} />
      </Panel>
    </div>
  </div>
);
}