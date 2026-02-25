export default function RiskGauge({ score = 0.4 }) {
  const pct = Math.max(0, Math.min(1, score)) * 100;

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>
        Risk score
      </div>

      <div
        style={{
          height: 12,
          borderRadius: 999,
          border: "1px solid rgba(255,255,255,0.12)",
          background: "rgba(255,255,255,0.04)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background:
              "linear-gradient(90deg, rgba(52,211,153,0.9), rgba(251,191,36,0.9), rgba(251,113,133,0.9))",
          }}
        />
      </div>

      <div style={{ color: "rgba(255,255,255,0.72)", fontSize: 12 }}>
        {pct.toFixed(0)}%
      </div>
    </div>
  );
}