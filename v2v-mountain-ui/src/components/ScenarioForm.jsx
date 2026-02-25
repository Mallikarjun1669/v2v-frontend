export default function ScenarioForm({ value, onChange, onSubmit, loading }) {
  const v = value;

  function set(patch) {
    onChange({ ...v, ...patch });
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className="stack"
    >
      <div className="formGrid">
        <div>
          <div className="label">Latitude</div>
          <input
            className="input"
            type="number"
            step="0.0001"
            value={v.lat}
            onChange={(e) => set({ lat: Number(e.target.value) })}
          />
        </div>
        <div>
          <div className="label">Longitude</div>
          <input
            className="input"
            type="number"
            step="0.0001"
            value={v.lon}
            onChange={(e) => set({ lon: Number(e.target.value) })}
          />
        </div>

        <div>
          <div className="label">Speed (km/h)</div>
          <input
            className="input"
            type="number"
            value={v.speedKmh}
            onChange={(e) => set({ speedKmh: Number(e.target.value) })}
          />
        </div>

        <div>
          <div className="label">Visibility (km)</div>
          <input
            className="input"
            type="number"
            step="0.1"
            value={v.visibilityKm}
            onChange={(e) => set({ visibilityKm: Number(e.target.value) })}
          />
        </div>

        <div>
          <div className="label">Road surface</div>
          <select
            className="select"
            value={v.surface}
            onChange={(e) => set({ surface: e.target.value })}
          >
            <option value="dry">Dry</option>
            <option value="wet">Wet</option>
            <option value="snow">Snow</option>
            <option value="ice">Ice</option>
          </select>
        </div>

        <div>
          <div className="label">Curve severity</div>
          <select
            className="select"
            value={v.curve}
            onChange={(e) => set({ curve: e.target.value })}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High (hairpin)</option>
          </select>
        </div>

        <div>
          <div className="label">Slope (deg)</div>
          <input
            className="input"
            type="number"
            step="0.1"
            value={v.slopeDeg}
            onChange={(e) => set({ slopeDeg: Number(e.target.value) })}
          />
        </div>

        <div>
          <div className="label">Traffic density</div>
          <select
            className="select"
            value={v.traffic}
            onChange={(e) => set({ traffic: e.target.value })}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="row" style={{ justifyContent: "flex-end" }}>
        <button className="btn primary" disabled={loading} type="submit">
          {loading ? "Predicting..." : "Predict"}
        </button>
      </div>
    </form>
  );
}