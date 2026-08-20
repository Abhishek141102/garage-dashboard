import { useParams, Link } from "react-router-dom";
import { useGarage } from "../context/GarageContext";
import { jobCardStatuses } from "../data/modules";
import "../pages/VehicleDetails.css";

export default function JobCardDetailView() {
  const { id } = useParams();
  const { jobCards, vehicles, customers } = useGarage();

  const fallback = jobCards.find((jc) => jc.id === id);
  let jobCard = null;

  if (fallback) {
    const vehicleRecord =
      vehicles.find((v) => v.regNo === fallback.vehicle) || {};
    const ownerRecord =
      customers.find((c) => c.name === fallback.owner) || {};
    jobCard = {
      ...fallback,
      ...vehicleRecord,
      ownerPhone: ownerRecord.phone || "",
      ownerEmail: ownerRecord.email || "",
      ownerDL: ownerRecord.drivingLicenseNo || "",
    };
  }

  if (!jobCard) {
    return (
      <div className="detail-view">
        <p className="page-eyebrow">Not found</p>
        <h1 className="page-title">Job card unavailable</h1>
        <p className="page-sub">
          This can happen if the record was created in a different browser
          session (demo has no shared backend yet).
        </p>
        <Link className="btn" to="/">
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  const vehicleRows = [
    ["Registration No.", jobCard.regNo],
    ["Make / Model", `${jobCard.make || "—"} ${jobCard.model || ""}`],
    ["Year", jobCard.year],
    ["Color", jobCard.color],
    ["Fuel Type", jobCard.fuelType],
    ["Odometer", jobCard.odometer ? `${jobCard.odometer} km` : ""],
    ["Insurance Provider", jobCard.insuranceProvider],
    ["Insurance Expiry", jobCard.insuranceExpiry],
    ["PUC Expiry", jobCard.pucExpiry],
    ["RC Expiry", jobCard.rcExpiry],
    ["Last Service", jobCard.lastServiceDate],
  ];

  return (
    <div className="detail-view">
      <p className="page-eyebrow">Job Card QR Record</p>
      <h1 className="page-title">{jobCard.id}</h1>

      <div className="detail-section">
        <h3>Owner</h3>
        <p>{jobCard.owner}</p>
        {jobCard.ownerPhone && <p className="cell-dim">{jobCard.ownerPhone}</p>}
        {jobCard.ownerDL && <p className="cell-dim">DL: {jobCard.ownerDL}</p>}
        <p className="cell-dim">Job card created: {jobCard.createdOn}</p>
      </div>

      <div className="detail-section">
        <h3>Vehicle details</h3>
        <table className="detail-table">
          <tbody>
            {vehicleRows
              .filter(([, v]) => v)
              .map(([label, value]) => (
                <tr key={label}>
                  <td className="cell-dim">{label}</td>
                  <td>{value}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className="detail-section">
        <h3>Current status</h3>
        <div className="status-track">
          {jobCardStatuses.map((s, i) => (
            <span
              key={s}
              className={
                "status-pill" +
                (i < jobCard.statusIndex ? " is-done" : "") +
                (i === jobCard.statusIndex ? " is-current" : "")
              }
            >
              {i + 1}. {s}
            </span>
          ))}
        </div>
      </div>

      <Link to="/" className="btn btn-primary detail-ok-btn">
        OK
      </Link>
    </div>
  );
}