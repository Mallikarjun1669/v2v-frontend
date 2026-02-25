export function makeVehicles() {
  // Example cluster near mountain region coordinates (you can change)
  return [
    { id: "A", name: "Vehicle-A", lat: 34.1526, lon: 77.5771, speedKmh: 42 },
    { id: "B", name: "Vehicle-B", lat: 34.1820, lon: 77.6200, speedKmh: 38 },
    { id: "C", name: "Vehicle-C", lat: 34.1200, lon: 77.5400, speedKmh: 50 },
    { id: "D", name: "Vehicle-D", lat: 34.2100, lon: 77.6500, speedKmh: 44 },
  ];
}

// Haversine distance
export function distanceKm(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lon - a.lon) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;

  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.asin(Math.sqrt(x));
}

export function deliverMessage({ distanceKm, network }) {
  // Range check
  if (distanceKm > network.rangeKm) {
    return { delivered: false, latencyMs: 0 };
  }

  // Packet loss
  const drop = Math.random() < network.lossPct / 100;
  if (drop) {
    return { delivered: false, latencyMs: 0 };
  }

  // Latency
  const jitter = Math.floor(Math.random() * 40);
  return { delivered: true, latencyMs: network.latencyMs + jitter };
}

export function deliverMessageFull(args) {
  return deliverMessage(args);
}