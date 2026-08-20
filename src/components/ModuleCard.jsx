import { Link } from "react-router-dom";
import "./ModuleCard.css";

export default function ModuleCard({ module }) {
  const isActive = module.status === "active";
  const content = (
    <>
      <div className="module-card-top">
        <span className="module-card-code">{module.code}</span>
        <span className={"module-card-tag" + (isActive ? " module-card-tag--live" : "")}>
          {isActive ? "Live demo" : "Coming soon"}
        </span>
      </div>
      <h3 className="module-card-title">{module.title}</h3>
      <p className="module-card-desc">{module.desc}</p>
      <div className="module-card-cta">
        {isActive ? "Open module →" : "Not built in this demo"}
      </div>
    </>
  );

  return isActive ? (
    <Link to={module.path} className="module-card module-card--active">
      {content}
    </Link>
  ) : (
    <div className="module-card module-card--locked">{content}</div>
  );
}
