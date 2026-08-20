import { useState, Fragment } from "react";
import { jobCardStatuses } from "../data/modules";
import "../components/ModulePage.css";
import { useGarage } from "../context/GarageContext.jsx";
import { QRCodeSVG } from "qrcode.react";

export default function JobCardManagement() {
  const { jobCards, vehicles, customers, addJobCard, advanceJobCardStatus } =
    useGarage();
  const [expandedId, setExpandedId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ regNo: "" });
  const [qrJobCard, setQrJobCard] = useState(null);

  function advanceStatus(id) {
    advanceJobCardStatus(id, jobCardStatuses.length - 1);
  }

  function handleCreate(e) {
    e.preventDefault();
    const vehicle = vehicles.find((v) => v.regNo === form.regNo);
    if (!vehicle) return;
    addJobCard({ vehicle: vehicle.regNo, owner: vehicle.owner });
    setFormOpen(false);
    setForm({ regNo: "" });
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module M07 &middot; Live demo</p>
          <h1 className="page-title">Job Card Management</h1>
          <p className="page-sub">Create, print, 13-state status workflow</p>
        </div>
        <button className="btn btn-primary" onClick={() => setFormOpen(true)}>
          + New Job Card
        </button>
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Job Card</th>
              <th>Vehicle</th>
              <th>Owner</th>
              <th>Created</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {jobCards.length === 0 && (
              <tr className="empty-row">
                <td colSpan={6}>
                  No job cards yet. Create one to get started.
                </td>
              </tr>
            )}
            {jobCards.map((jc) => (
              <Fragment key={jc.id}>
                <tr>
                  <td className="cell-mono" data-label="Job Card">
                    {jc.id}
                  </td>
                  <td data-label="Vehicle">{jc.vehicle}</td>
                  <td className="cell-dim" data-label="Owner">
                    {jc.owner}
                  </td>
                  <td className="cell-dim" data-label="Created">
                    {jc.createdOn}
                  </td>
                  <td data-label="Status">
                    <span className="badge">
                      <span className="badge-dot" />
                      {jobCardStatuses[jc.statusIndex]} ({jc.statusIndex + 1}
                      /13)
                    </span>
                  </td>
                  <td data-label="">
                    <button
                      className="btn-ghost"
                      onClick={() =>
                        setExpandedId(expandedId === jc.id ? null : jc.id)
                      }
                    >
                      {expandedId === jc.id ? "Hide" : "View"} workflow
                    </button>
                    <button
                      className="btn-ghost"
                      onClick={() => setQrJobCard(jc)}
                    >
                      QR
                    </button>
                  </td>
                </tr>
                {expandedId === jc.id && (
                  <tr>
                    <td colSpan={6} className="status-cell">
                      <div className="status-track">
                        {jobCardStatuses.map((s, i) => (
                          <span
                            key={s}
                            className={
                              "status-pill" +
                              (i < jc.statusIndex ? " is-done" : "") +
                              (i === jc.statusIndex ? " is-current" : "")
                            }
                          >
                            {i + 1}. {s}
                          </span>
                        ))}
                      </div>
                      <div style={{ marginTop: 12 }}>
                        <button
                          className="btn"
                          disabled={
                            jc.statusIndex >= jobCardStatuses.length - 1
                          }
                          onClick={() => advanceStatus(jc.id)}
                        >
                          Advance to next stage →
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {formOpen && (
        <div className="overlay" onClick={() => setFormOpen(false)}>
          <form
            className="form-panel"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreate}
          >
            <h2 className="form-panel-title">New Job Card</h2>
            <p className="form-panel-sub">
              Starts at stage 1 &middot; Received
            </p>

            <div className="field">
              <label>Vehicle (Registration No.)</label>
              <select
                value={form.regNo}
                onChange={(e) => setForm({ regNo: e.target.value })}
                required
              >
                <option value="">Select Vehicle...</option>
                {vehicles.map((v) => (
                  <option key={v.id} value={v.regNo}>
                    {v.regNo} &middot; {v.owner}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Create Job Card
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => setFormOpen(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {qrJobCard && (
        <div
          className="overlay overlay--center"
          onClick={() => setQrJobCard(null)}
        >
          <div className="qr-card" onClick={(e) => e.stopPropagation()}>
            <p className="form-panel-sub">{qrJobCard.id}</p>
            <h2 className="form-panel-title">Job Card QR Tag</h2>
            <div className="qr-code-box">
              <QRCodeSVG
                value={`${window.location.origin}/job-cards/view/${qrJobCard.id}`}
                size={220}
                bgColor="#ffffff"
                fgColor="#000000"
                level="L"
              />
            </div>
            <p className="qr-hint">
              Scan to view job card &amp; current status
            </p>
            <div className="form-actions">
              <button
                className="btn btn-primary"
                onClick={() => window.print()}
              >
                Print tag
              </button>
              <button className="btn" onClick={() => setQrJobCard(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
