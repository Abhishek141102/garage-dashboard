import { modules } from "../data/modules";
import ModuleCard from "../components/ModuleCard";
import "./Dashboard.css";
import { Link } from "react-router-dom";
import { FaQrcode } from "react-icons/fa";

const stats = [
  { label: "Vehicles Today", value: "14" },
  { label: "Jobs In Progress", value: "6" },
  { label: "Ready for Delivery", value: "3" },
  { label: "Sales (Today)", value: "₹28,400" },
];

export default function Dashboard() {
  return (
    <div>
      <div className="dash-header">
        <div className="dash-header-top">
          <div>
            <p className="page-eyebrow">Garage Dashboard</p>
            <h1 className="page-title">All Modules</h1>
          </div>
          <Link to="/scan" className="btn btn-primary scan-qr-btn">
            <FaQrcode />
            Scan QR
          </Link>
        </div>
        <p className="page-sub">
          Full spec has {modules.length} modules — this demo wires up Customer,
          Vehicle and Job Card management. The rest are shown as placeholders.
        </p>
      </div>

      <div className="stat-row">
        {stats.map((s) => (
          <div className="stat-tile" key={s.label}>
            <div className="stat-tile-value">{s.value}</div>
            <div className="stat-tile-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="module-grid">
        {modules.map((m) => (
          <ModuleCard key={m.code} module={m} />
        ))}
      </div>
    </div>
  );
}
