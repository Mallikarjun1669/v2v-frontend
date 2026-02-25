export default function RiskBadge({ label = "LOW", score = 0.12 }) {
  const upper = String(label).toUpperCase();
  const color =
    upper === "HIGH"
      ? "rgba(251,113,133,0.95)"
      : upper === "MEDIUM"
      ? "rgba(251,191,36,0.95)"
      : "rgba(52,211,153,0.95)";

  return (
    <span className="badge" style={{ color: "rgba(255,255,255,0.9)" }}>
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: 999,
          display: "inline-block",
          background: color,
        }}
      />
      {upper} • {score.toFixed(2)}
    </span>
  );
}