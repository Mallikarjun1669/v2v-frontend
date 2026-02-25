export default function Model() {
  return (
    <div className="stack">
      <section className="card">
        <span className="badge">Component</span>
        <h1 className="h1" style={{ marginTop: 10 }}>
          ML Model: Accident/Collision Prediction in Mountain Regions
        </h1>
        <p className="p">
          This page describes the machine learning model trained to predict the
          likelihood of vehicle accidents/collisions in mountainous terrain—where
          sharp curves, steep grades, and visibility changes increase risk.
        </p>
      </section>

      <section className="card soft">
        <h2 className="cardTitle">What the model takes as input</h2>
        <ul>
          <li>
            <b>Vehicle behavior</b>: speed, acceleration, sudden braking frequency, headway.
          </li>
          <li>
            <b>Road geometry</b>: curvature, slope/grade, lane width, hairpin indicators.
          </li>
          <li>
            <b>Environment</b>: visibility, rain/snow/fog, time of day.
          </li>
          <li>
            <b>Traffic context</b>: density, relative speed differences, interactions.
          </li>
        </ul>
      </section>

      <section className="card soft">
        <h2 className="cardTitle">What the model outputs</h2>

        <div className="grid-3" style={{ marginTop: 12 }}>
          <div className="card soft" style={{ boxShadow: "none" }}>
            <h3 className="cardTitle">Risk score</h3>
            <p className="p">
              A probability-like value (0–1) indicating collision risk.
            </p>
          </div>

          <div className="card soft" style={{ boxShadow: "none" }}>
            <h3 className="cardTitle">Risk label</h3>
            <p className="p">
              A quick category (Low / Medium / High) for fast interpretation.
            </p>
          </div>

          <div className="card soft" style={{ boxShadow: "none" }}>
            <h3 className="cardTitle">Contributing factors</h3>
            <p className="p">
              Optional explanation of top factors to increase transparency.
            </p>
          </div>
        </div>
      </section>

      <section className="card soft">
        <h2 className="cardTitle">How this connects to V2V</h2>
        <p className="p">
          Once risk is predicted, a V2V-style system can broadcast warnings to nearby
          vehicles (for example: "High risk ahead due to low visibility + sharp curve"),
          enabling earlier, safer decisions.
        </p>
      </section>
    </div>
  );
}