import { mockPredict } from "./mockPredict";

const API_BASE = ""; // later set to "http://localhost:8000" if backend runs on different port

export async function checkHealth() {
  // If you add a real backend, implement GET /api/health
  try {
    const res = await fetch(`${API_BASE}/api/health`, { method: "GET" });
    return res.ok;
  } catch {
    return false; // no backend running -> offline
  }
}

export async function predictCollision(input) {
  // If backend exists: POST /api/predict
  // For now: mock prediction with small artificial delay
  await new Promise((r) => setTimeout(r, 450));
  return mockPredict(input);
}