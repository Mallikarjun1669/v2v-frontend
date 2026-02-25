export default function MessageFeed({ messages = [] }) {
  if (!messages.length) {
    return <div style={{ color: "rgba(255,255,255,0.72)" }}>No messages.</div>;
  }

  return (
    <div className="stack" style={{ gap: 10 }}>
      {messages.slice().reverse().map((m) => (
        <div
          key={m.id}
          style={{
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 14,
            padding: 12,
            background: "rgba(255,255,255,0.04)",
          }}
        >
          <div className="row" style={{ justifyContent: "space-between" }}>
            <div style={{ fontWeight: 700 }}>
              {m.type} • {m.from} → {m.to}
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.72)" }}>
              {new Date(m.timestamp).toLocaleTimeString()}
            </div>
          </div>

          <div style={{ marginTop: 6, color: "rgba(255,255,255,0.78)", fontSize: 13, lineHeight: 1.6 }}>
            {m.payload}
          </div>

          <div style={{ marginTop: 8, fontSize: 12, color: "rgba(255,255,255,0.65)" }}>
            latency: {m.latencyMs}ms • delivered: {String(m.delivered)}
          </div>
        </div>
      ))}
    </div>
  );
}