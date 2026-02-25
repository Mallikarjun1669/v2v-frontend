export default function PredictionHistory({ items = [], onSelect }) {
  if (!items.length) {
    return (
      <div style={{ color: "rgba(255,255,255,0.72)" }}>
        No predictions yet.
      </div>
    );
  }

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Time</th>
          <th>Location</th>
          <th>Risk</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {items.map((it) => (
          <tr key={it.id}>
            <td>{new Date(it.timestamp).toLocaleString()}</td>
            <td>
              {it.input.lat.toFixed(4)}, {it.input.lon.toFixed(4)}
            </td>
            <td style={{ color: "rgba(255,255,255,0.88)" }}>
              {it.output.riskLabel} ({it.output.riskScore.toFixed(2)})
            </td>
            <td>
              <button className="btn" onClick={() => onSelect?.(it)}>
                View
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}