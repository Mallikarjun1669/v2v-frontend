import Panel from "../components/Panel";

export default function ArchitecturePage() {
  return (
    <div className="stack">
      <Panel title="System Architecture" right={<span className="badge">clickable links (placeholders)</span>}>
        <p className="p">
          This diagram shows how the pieces fit together. Replace "Mock Predict" with your real backend inference.
        </p>

        <div style={{ marginTop: 12, overflowX: "auto" }}>
          <svg width="980" height="220" viewBox="0 0 980 220">
            <defs>
              <style>
                {`
                .box { fill: rgba(255,255,255,0.06); stroke: rgba(255,255,255,0.16); stroke-width: 1.2; }
                .txt { fill: rgba(255,255,255,0.9); font: 14px ui-sans-serif, system-ui; font-weight: 700; }
                .sub { fill: rgba(255,255,255,0.72); font: 12px ui-sans-serif, system-ui; }
                .arr { stroke: rgba(110,231,255,0.7); stroke-width: 2; marker-end: url(#m); }
              `}
              </style>
              <marker id="m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(110,231,255,0.7)" />
              </marker>
            </defs>

            <rect class="box" x="20" y="40" width="180" height="80" rx="16" />
            <text class="txt" x="40" y="75">SUMO Simulation</text>
            <text class="sub" x="40" y="98">trajectories / events</text>

            <rect class="box" x="250" y="40" width="210" height="80" rx="16" />
            <text class="txt" x="270" y="75">Feature Extraction</text>
            <text class="sub" x="270" y="98">clean + aggregate</text>

            <rect class="box" x="510" y="40" width="200" height="80" rx="16" />
            <text class="txt" x="530" y="75">ML Inference API</text>
            <text class="sub" x="530" y="98">/api/predict</text>

            <rect class="box" x="760" y="40" width="200" height="80" rx="16" />
            <text class="txt" x="780" y="75">V2V Alert Service</text>
            <text class="sub" x="780" y="98">WebSocket / MQTT</text>

            <rect class="box" x="510" y="140" width="450" height="60" rx="16" />
            <text class="txt" x="530" y="175">React UI (this website)</text>
            <text class="sub" x="740" y="175">Simulation • Prediction • V2V</text>

            <line class="arr" x1="200" y1="80" x2="250" y2="80" />
            <line class="arr" x1="460" y1="80" x2="510" y2="80" />
            <line class="arr" x1="710" y1="80" x2="760" y2="80" />

            <line class="arr" x1="610" y1="120" x2="610" y2="140" />
            <line class="arr" x1="860" y1="120" x2="860" y2="140" />
          </svg>
        </div>
      </Panel>

      <Panel title="Links (fill later)" soft>
        <ul>
          <li>Dataset documentation: add your GitHub / doc link</li>
          <li>Model card: add metrics, limitations, versioning</li>
          <li>API docs: add Swagger/OpenAPI link (FastAPI gives this automatically)</li>
        </ul>
      </Panel>
    </div>
  );
}