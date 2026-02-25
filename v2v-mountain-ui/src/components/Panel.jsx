export default function Panel({ title, right, children, soft = false }) {
  return (
    <section
      style={{
        background: soft ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.07)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 18,
        padding: 18,
        boxShadow: soft ? "none" : "0 18px 40px rgba(0,0,0,0.35)",
        backdropFilter: "blur(10px)",
      }}
    >
      {(title || right) && (
        <div
          className="row"
          style={{ justifyContent: "space-between", marginBottom: 10 }}
        >
          <h2 style={{ margin: 0, fontSize: 18 }}>{title}</h2>
          <div>{right}</div>
        </div>
      )}
      {children}
    </section>
  );
}