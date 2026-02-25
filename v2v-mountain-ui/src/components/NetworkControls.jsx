export default function NetworkControls({ value, onChange }) {
  const v = value;

  function set(patch) {
    onChange({ ...v, ...patch });
  }

  return (
    <div className="stack" style={{ gap: 12 }}>
      <div>
        <div className="label">Communication range (km): {v.rangeKm}</div>
        <input
          className="input"
          type="range"
          min="1"
          max="30"
          value={v.rangeKm}
          onChange={(e) => set({ rangeKm: Number(e.target.value) })}
        />
      </div>

      <div>
        <div className="label">Packet loss (%): {v.lossPct}</div>
        <input
          className="input"
          type="range"
          min="0"
          max="60"
          value={v.lossPct}
          onChange={(e) => set({ lossPct: Number(e.target.value) })}
        />
      </div>

      <div>
        <div className="label">Latency (ms): {v.latencyMs}</div>
        <input
          className="input"
          type="range"
          min="10"
          max="1000"
          value={v.latencyMs}
          onChange={(e) => set({ latencyMs: Number(e.target.value) })}
        />
      </div>
    </div>
  );
}