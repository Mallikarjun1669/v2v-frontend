import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="page home">
      <div className="container">
        <div className="homeHeader">
          <h1 className="h1">V2V Mountain UI</h1>
          <p className="p homeSub">
            Explore scenarios, visualize outputs, and validate inputs.
          </p>
        </div>

        <div className="grid-3 homeGrid">
          <div className="card homeCard">
            <h2 className="cardTitle">Simulation</h2>
            <p className="p">
              Run a scenario and view key metrics over time with interactive charts.
            </p>
            <Link className="navLink" to="/simulation">Open Simulation</Link>
          </div>

          <div className="card homeCard">
            <h2 className="cardTitle">Map Picker</h2>
            <p className="p">
              Choose locations on a map to set start/end points or inspect terrain context.
            </p>
            <Link className="navLink" to="/map">Open Map</Link>
          </div>

          <div className="card homeCard">
            <h2 className="cardTitle">Data Upload</h2>
            <p className="p">
              Import CSV inputs, check formatting, and confirm units before running simulations.
            </p>
            <Link className="navLink" to="/data">Manage Data</Link>
          </div>
        </div>
      </div>
    </div>
  );
}