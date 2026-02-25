import { useEffect, useState } from "react";
import { checkHealth } from "../lib/api";

export default function StatusPill() {
  const [status, setStatus] = useState({ state: "checking" });

  useEffect(() => {
    let alive = true;

    async function run() {
      const ok = await checkHealth();
      if (!alive) return;
      setStatus({ state: ok ? "online" : "offline" });
    }

    run();
    const id = setInterval(run, 5000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  const map = {
    checking: { label: "API: checking", color: "rgba(255,255,255,0.65)" },
    online: { label: "API: online", color: "rgba(52,211,153,0.95)" },
    offline: { label: "API: offline", color: "rgba(251,113,133,0.95)" },
  };

  const s = map[status.state];

  return (
    <span
      className="badge"
      style={{
        color: "rgba(255,255,255,0.86)",
        borderColor: "rgba(255,255,255,0.14)",
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: 999,
          display: "inline-block",
          background: s.color,
          boxShadow: `0 0 0 3px rgba(255,255,255,0.05)`,
        }}
      />
      {s.label}
    </span>
  );
}