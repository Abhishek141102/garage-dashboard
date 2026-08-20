import { useState } from "react";
import "../components/ModulePage.css";
import { useGarage } from "../context/GarageContext.jsx";

const emptyForm = {
  regNo: "",
  make: "",
  model: "",
  year: "",
  color: "",
  fuelType: "Petrol",
  owner: "",
  insuranceProvider: "",
  insuranceExpiry: "",
  pucExpiry: "",
  rcExpiry: "",
  odometer: "",
  lastServiceDate: "",
};

export default function VehicleManagement() {
  const { vehicles, customers, addVehicle, updateVehicle, deleteVehicle } =
    useGarage();
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);


  const filtered = vehicles.filter(
    (v) =>
      v.regNo.toLowerCase().includes(query.toLowerCase()) ||
      v.owner.toLowerCase().includes(query.toLowerCase()),
  );

  function openNew() {
    setEditingId(null);
    setForm(emptyForm);
    setFormOpen(true);
  }

  function openEdit(v) {
    setEditingId(v.id);
    setForm({ ...v });
    setFormOpen(true);
  }

  function handleDelete(id) {
    deleteVehicle(id);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.regNo || !form.owner) return;

    if (editingId) {
      updateVehicle(editingId, form);
    } else {
      addVehicle(form);
    }
    setFormOpen(false);
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module M03 &middot; Live demo</p>
          <h1 className="page-title">Vehicle Management</h1>
          <p className="page-sub">CRUD, vehicle profile fields</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>
          + Add Vehicle
        </button>
      </div>

      <div className="toolbar">
        <input
          className="toolbar-search"
          placeholder="Search by reg. no or owner..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Reg. No.</th>
              <th>Make / Model</th>
              <th>Year</th>
              <th>Fuel</th>
              <th>Owner</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr className="empty-row">
                <td colSpan={6}>No vehicles match your search.</td>
              </tr>
            )}
            {filtered.map((v) => (
              <tr key={v.id}>
                <td className="cell-mono" data-label="Reg. No.">
                  {v.regNo}
                </td>
                <td data-label="Make / Model">
                  {v.make} {v.model}{" "}
                  <span className="cell-dim">&middot; {v.color}</span>
                </td>
                <td className="cell-dim" data-label="Year">
                  {v.year}
                </td>
                <td data-label="Fuel">
                  <span className="badge">
                    <span className="badge-dot" />
                    {v.fuelType}
                  </span>
                </td>
                <td className="cell-dim" data-label="Owner">
                  {v.owner}
                  {(() => {
                    const ownerRecord = customers.find(
                      (c) => c.name === v.owner,
                    );
                    return ownerRecord?.drivingLicenseNo ? (
                      <div className="cell-mono" style={{ marginTop: 2 }}>
                        DL: {ownerRecord.drivingLicenseNo}
                      </div>
                    ) : null;
                  })()}
                </td>
                <td data-label="">
                  <button className="btn-ghost" onClick={() => openEdit(v)}>
                    Edit
                  </button>
                  <button
                    className="btn-danger"
                    onClick={() => handleDelete(v.id)}
                  >
                    Delete
                  </button>
                  
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {formOpen && (
        <div className="overlay" onClick={() => setFormOpen(false)}>
          <form
            className="form-panel"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
          >
            <h2 className="form-panel-title">
              {editingId ? "Edit Vehicle" : "New Vehicle"}
            </h2>
            <p className="form-panel-sub">
              {editingId ? editingId : "Auto-generated ID on save"}
            </p>

            <div className="field">
              <label>Registration Number</label>
              <input
                value={form.regNo}
                onChange={(e) => setForm({ ...form, regNo: e.target.value })}
                placeholder="MH15 AB 1234"
                required
              />
            </div>
            <div className="field-row">
              <div className="field">
                <label>Make</label>
                <input
                  value={form.make}
                  onChange={(e) => setForm({ ...form, make: e.target.value })}
                  placeholder="Maruti Suzuki"
                />
              </div>
              <div className="field">
                <label>Model</label>
                <input
                  value={form.model}
                  onChange={(e) => setForm({ ...form, model: e.target.value })}
                  placeholder="Swift"
                />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label>Year</label>
                <input
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                  placeholder="2023"
                />
              </div>
              <div className="field">
                <label>Color</label>
                <input
                  value={form.color}
                  onChange={(e) => setForm({ ...form, color: e.target.value })}
                  placeholder="White"
                />
              </div>
            </div>
            <div className="field">
              <label>Fuel Type</label>
              <select
                value={form.fuelType}
                onChange={(e) => setForm({ ...form, fuelType: e.target.value })}
              >
                <option>Petrol</option>
                <option>Diesel</option>
                <option>CNG</option>
                <option>Electric</option>
              </select>
            </div>
            <div className="field">
              <label>Owner</label>
              <select
                value={form.owner}
                onChange={(e) => setForm({ ...form, owner: e.target.value })}
                required
              >
                <option value="">Select Customer...</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Insurance Provider</label>
              <input
                value={form.insuranceProvider}
                onChange={(e) =>
                  setForm({ ...form, insuranceProvider: e.target.value })
                }
                placeholder="e.g. ICICI Lombard"
              />
            </div>
            <div className="field">
              <label>Insurance Expiry</label>
              <input
                type="date"
                value={form.insuranceExpiry}
                onChange={(e) =>
                  setForm({ ...form, insuranceExpiry: e.target.value })
                }
              />
            </div>
            <div className="field">
              <label>PUC Expiry</label>
              <input
                type="date"
                value={form.pucExpiry}
                onChange={(e) =>
                  setForm({ ...form, pucExpiry: e.target.value })
                }
              />
            </div>
            <div className="field">
              <label>RC Expiry</label>
              <input
                type="date"
                value={form.rcExpiry}
                onChange={(e) => setForm({ ...form, rcExpiry: e.target.value })}
              />
            </div>
            <div className="field">
              <label>Odometer Reading (km)</label>
              <input
                type="number"
                value={form.odometer}
                onChange={(e) => setForm({ ...form, odometer: e.target.value })}
                placeholder="42000"
              />
            </div>
            <div className="field">
              <label>Last Service Date</label>
              <input
                type="date"
                value={form.lastServiceDate}
                onChange={(e) =>
                  setForm({ ...form, lastServiceDate: e.target.value })
                }
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId ? "Save Changes" : "Add Vehicle"}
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
    </div>
  );
}
