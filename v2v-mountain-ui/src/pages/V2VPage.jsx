import { useMemo, useState } from "react";
import Panel from "../components/Panel";
import VehicleList from "../components/VehicleList";
import MessageFeed from "../components/MessageFeed";
import NetworkControls from "../components/NetworkControls";
import { distanceKm, deliverMessage, makeVehicles } from "../lib/v2vSim";

function makeId() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

export default function V2VPage() {
  const [vehicles, setVehicles] = useState(() => makeVehicles());
  const [selectedId, setSelectedId] = useState(vehicles[0]?.id);
  const [network, setNetwork] = useState({ rangeKm: 8, lossPct: 12, latencyMs: 120 });
  const [messages, setMessages] = useState([]);

  const selected = useMemo(
    () => vehicles.find((v) => v.id === selectedId),
    [vehicles, selectedId]
  );

  function broadcast(type, payload) {
    if (!selected) return;

    const newMsgs = [];
    for (const to of vehicles) {
      if (to.id === selected.id) continue;

      const d = distanceKm(selected, to);
      const res = deliverMessage({
        from: selected.name,
        to: to.name,
        type,
        payload,
        distanceKm: d,
        network,
      });

      newMsgs.push({
        id: makeId() + ":" + to.id,
        timestamp: new Date().toISOString(),
        from: selected.name,
        to: to.name,
        type,
        payload,
        latencyMs: res.latencyMs,
        delivered: res.delivered,
      });
    }
    setMessages((m) => [...m, ...newMsgs].slice(-120));
  }

  function randomMove() {
    // small random drift to simulate motion
    setVehicles((vs) =>
      vs.map((v) => ({
        ...v,
        lat: v.lat + (Math.random() - 0.5) * 0.01,
        lon: v.lon + (Math.random() - 0.5) * 0.01,
      }))
    );
  }

  return (
    <div className="stack">
      <Panel
        title="V2V Communication Simulator"
        right={
          <div className="row">
            <button className="btn" onClick={randomMove}>Random move</button>
            <button className="btn" onClick={() => setVehicles(makeVehicles())}>Reset vehicles</button>
          </div>
        }
      >
        <p className="p">
          This simulates V2V alerts with adjustable network conditions (range, packet loss, latency).
          It's a UI-ready placeholder for WebSocket/MQTT-based communication.
        </p>
      </Panel>

      <div className="grid2">
        <Panel title="Vehicles">
          <VehicleList
            vehicles={vehicles}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />

          <div className="row" style={{ marginTop: 12 }}>
            <button
              className="btn primary"
              onClick={() =>
                broadcast(
                  "RISK_ALERT",
                  "High risk ahead: low visibility + sharp curve. Reduce speed."
                )
              }
            >
              Broadcast Risk Alert
            </button>
            <button
              className="btn"
              onClick={() => broadcast("BRAKE_EVENT", "Hard braking detected. Maintain distance.")}
            >
              Broadcast Brake Event
            </button>
          </div>
        </Panel>

        <Panel title="Network controls" soft>
          <NetworkControls value={network} onChange={setNetwork} />
          <div style={{ marginTop: 12, color: "rgba(255,255,255,0.72)", fontSize: 13, lineHeight: 1.6 }}>
            Delivery rules:
            <ul>
              <li>If distance &gt; range → not delivered</li>
              <li>Otherwise packet loss may drop the message</li>
              <li>Delivered messages get latency added</li>
            </ul>
          </div>
        </Panel>
      </div>

      <Panel title="Message feed" soft>
        <MessageFeed messages={messages} />
      </Panel>
    </div>
  );
}