import "./ComingSoon.css";

export default function ComingSoon() {
  return (
    <div className="coming-soon">
      <span className="coming-soon-tag">Not built in this demo</span>
      <h1 className="coming-soon-title">Module Locked</h1>
      <p className="coming-soon-text">
        This module exists in the spec but only Customer, Vehicle and Job Card
        management are wired up for this demo. Go back to the dashboard to
        open a live module.
      </p>
    </div>
  );
}
