export default function VehicleList({ vehicles = [], selectedId, onSelect }) {
  return (
    <div className="stack" style={{ gap: 10 }}>
      {vehicles.map((v) => (
        <button
          key={v.id}
          className="btn"
          onClick={() => onSelect?.(v.id)}
          style={{
            textAlign: "left",
            borderColor:
              v.id === selectedId ? "rgba(110,231,255,0.25)" : "rgba(255,255,255,0.12)",
            background:
              v.id === selectedId
                ? "linear-gradient(135deg, rgba(110,231,255,0.14), rgba(167,139,250,0.12))"
                : "rgba(255,255,255,0.04)",
          }}
        >
          <div style={{ fontWeight: 700 }}>{v.name}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.72)" }}>
            lat {v.lat.toFixed(4)} • lon {v.lon.toFixed(4)} • {v.speedKmh} km/h
          </div>
        </button>
      ))}
    </div>
  );
}