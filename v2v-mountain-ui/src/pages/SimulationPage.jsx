import { useMemo, useState } from "react";
import Papa from "papaparse";
import Panel from "../components/Panel";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

function parseCsv(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => resolve(res.data),
      error: reject,
    });
  });
}

export default function SimulationPage() {
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  const chartData = useMemo(() => {
    // Expect columns like: time, speedKmh, vehicleId (but we'll be flexible)
    // We'll try to map: t = time|t|step, speed = speedKmh|speed|v
    return rows
      .map((r, idx) => {
        const t = Number(r.time ?? r.t ?? r.step ?? idx);
        const speed = Number(r.speedKmh ?? r.speed ?? r.v ?? 0);
        return { t, speed };
      })
      .filter((x) => Number.isFinite(x.t) && Number.isFinite(x.speed))
      .slice(0, 5000);
  }, [rows]);

  async function onUpload(e) {
    setErr("");
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const data = await parseCsv(file);
      setRows(data);
    } catch (ex) {
      setErr(String(ex));
    }
  }

  return (
    <div className="stack">
      <Panel
        title="Simulation (SUMO) — Upload + Charts"
        right={<span className="badge">CSV input</span>}
      >
        <p className="p">
          Upload a CSV exported from SUMO (or your processing script). Expected columns can be flexible,
          but having <b>time</b> and <b>speed</b> helps.
        </p>

        <div className="row" style={{ marginTop: 12 }}>
          <input className="input" type="file" accept=".csv" onChange={onUpload} />
          <span className="badge">{rows.length} rows loaded</span>
        </div>

        {err && (
          <div style={{ marginTop: 10, color: "rgba(251,113,133,0.95)" }}>
            {err}
          </div>
        )}
      </Panel>

      <Panel title="Speed over time" soft>
        {chartData.length ? (
          <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer>
              <LineChart data={chartData}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="t" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    background: "rgba(11,18,32,0.9)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 12,
                    color: "white",
                  }}
                />
                <Line type="monotone" dataKey="speed" stroke="rgba(110,231,255,0.9)" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div style={{ color: "rgba(255,255,255,0.72)" }}>
            Upload a CSV to see the chart.
          </div>
        )}
      </Panel>
    </div>
  );
}