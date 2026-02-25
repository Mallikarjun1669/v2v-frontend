function clamp01(x) {
  return Math.max(0, Math.min(1, x));
}

function label(score) {
  if (score >= 0.7) return "HIGH";
  if (score >= 0.4) return "MEDIUM";
  return "LOW";
}

export function mockPredict(input) {
  // Simple heuristic mock: worse conditions => higher risk
  const speed = input.speedKmh / 120; // 0..1
  const vis = 1 - Math.min(input.visibilityKm / 6, 1); // low visibility => high risk
  const surface =
    input.surface === "ice" ? 0.9 :
    input.surface === "snow" ? 0.7 :
    input.surface === "wet" ? 0.45 : 0.15;

  const curve =
    input.curve === "high" ? 0.7 :
    input.curve === "medium" ? 0.4 : 0.15;

  const slope = Math.min(Math.abs(input.slopeDeg) / 12, 1);

  const traffic =
    input.traffic === "high" ? 0.6 :
    input.traffic === "medium" ? 0.35 : 0.15;

  const score = clamp01(
    0.15 + 0.25 * speed + 0.22 * vis + 0.18 * surface + 0.18 * curve + 0.10 * slope + 0.07 * traffic
  );

  const topFactors = [
    { name: "low_visibility", impact: vis * 0.35 },
    { name: "curve_severity", impact: curve * 0.28 },
    { name: "road_surface", impact: surface * 0.22 },
    { name: "speed", impact: speed * 0.20 },
    { name: "slope", impact: slope * 0.12 },
  ]
    .sort((a, b) => b.impact - a.impact)
    .slice(0, 5);

  return {
    riskScore: score,
    riskLabel: label(score),
    topFactors,
    modelVersion: "mock-v0",
  };
}