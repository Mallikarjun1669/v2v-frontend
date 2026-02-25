export default function Sumo() {
  return (
    <div className="stack">
      <section className="card">
        <span className="badge">Component</span>
        <h1 className="h1" style={{ marginTop: 10 }}>
          SUMO Vehicle Traffic Simulation
        </h1>
        <p className="p">
          <b>SUMO</b> (Simulation of Urban MObility) is a microscopic traffic simulator
          used to model how individual vehicles move and interact on a road network.
          It's useful for testing scenarios safely and repeatedly.
        </p>
      </section>

      <section className="card soft">
        <h2 className="cardTitle">How SUMO helps our project</h2>
        <ul>
          <li>Create mountain-road scenarios (curves, slopes, hairpin bends).</li>
          <li>Generate trajectories (speed/acceleration/position) as structured data.</li>
          <li>Test what-if cases (fog, wet road, high traffic, speed limits).</li>
          <li>Support ML dataset creation with repeatable simulations.</li>
        </ul>
      </section>

      <section className="card soft">
        <h2 className="cardTitle">Typical outputs we can use</h2>
        <div className="grid-3" style={{ marginTop: 12 }}>
          <div className="card soft" style={{ boxShadow: "none" }}>
            <h3 className="cardTitle">Trajectory data</h3>
            <p className="p">
              Per-vehicle position, speed, acceleration, lane and headway over time.
            </p>
          </div>

          <div className="card soft" style={{ boxShadow: "none" }}>
            <h3 className="cardTitle">Traffic KPIs</h3>
            <p className="p">
              Flow, density, travel time, queue length, congestion indicators.
            </p>
          </div>

          <div className="card soft" style={{ boxShadow: "none" }}>
            <h3 className="cardTitle">Event signals</h3>
            <p className="p">
              Sudden braking, unsafe following distances, near-collision patterns.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}