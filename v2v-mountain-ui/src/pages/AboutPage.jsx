import React from "react";
import { Link } from "react-router-dom";
import Panel from "../components/Panel";

export default function AboutPage() {
  return (
    <div style={{ padding: 24, maxWidth: 1000, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16 }}>
        <h1 style={{ margin: 0 }}>About</h1>
        <nav style={{ display: "flex", gap: 12 }}>
          <Link to="/" style={{ textDecoration: "none" }}>Home</Link>
          <Link to="/simulation" style={{ textDecoration: "none" }}>Simulation</Link>
        </nav>
      </div>

      <p style={{ color: "#444", lineHeight: 1.6 }}>
        This app provides an interface for exploring vehicle-to-vehicle (V2V) simulation inputs and outputs.
        It includes tools for uploading datasets, running scenarios, and visualizing results.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        <Panel title="What you can do">
          <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
            <li>Upload and parse CSV files (via PapaParse)</li>
            <li>Run simulation scenarios and compare outcomes</li>
            <li>Visualize key metrics with charts</li>
            <li>Pick locations on a map (Leaflet)</li>
          </ul>
        </Panel>

        <Panel title="Data & assumptions">
          <p style={{ marginTop: 0, color: "#444", lineHeight: 1.6 }}>
            Results depend on the quality of your inputs (routes, speeds, radio parameters, terrain assumptions, etc.).
            If a chart looks "wrong", start by validating the uploaded data and units.
          </p>
        </Panel>

        <Panel title="Version / environment">
          <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
            <li>Frontend: React + Vite</li>
            <li>Charts: Recharts</li>
            <li>Maps: React-Leaflet</li>
          </ul>
        </Panel>

      </div>
    </div>
  );
}