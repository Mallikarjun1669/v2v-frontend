export default function FactorsTable({ factors = [] }) {
  if (!factors.length) {
    return <div style={{ color: "rgba(255,255,255,0.72)" }}>No factors.</div>;
  }

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Factor</th>
          <th>Impact</th>
        </tr>
      </thead>
      <tbody>
        {factors.map((f) => (
          <tr key={f.name}>
            <td style={{ color: "rgba(255,255,255,0.88)" }}>{f.name}</td>
            <td>{(f.impact * 100).toFixed(1)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}