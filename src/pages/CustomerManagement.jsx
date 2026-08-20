import { useState } from "react";
import "../components/ModulePage.css";
import { useGarage } from "../context/GarageContext.jsx";

const emptyForm = { name: "", phone: "", email: "", drivingLicenseNumber: "" };

export default function CustomerManagement() {
  const { customers, addCustomer, updateCustomer, deleteCustomer } =
    useGarage();
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.phone.includes(query),
  );

  function openNew() {
    setEditingId(null);
    setForm(emptyForm);
    setFormOpen(true);
  }

  function openEdit(c) {
    setEditingId(c.id);
    setForm({ name: c.name, phone: c.phone, email: c.email, drivingLicenseNo: c.drivingLicenseNo });
    setFormOpen(true);
  }

  function handleDelete(id) {
    deleteCustomer(id);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    if (editingId) {
      updateCustomer(editingId, form);
    } else {
      addCustomer(form);
    }
    setFormOpen(false);
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module M02 &middot; Live demo</p>
          <h1 className="page-title">Customer Management</h1>
          <p className="page-sub">CRUD, multiple vehicles per customer</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>
          + Add Customer
        </button>
      </div>

      <div className="toolbar">
        <input
          className="toolbar-search"
          placeholder="Search by name or phone..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Driving License No.</th>
              <th>Vehicles</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr className="empty-row">
                <td colSpan={7}>No customers match your search.</td>
              </tr>
            )}
            {filtered.map((c) => (
              <tr key={c.id}>
                <td className="cell-mono">{c.id}</td>
                <td data-label="Name">{c.name}</td>
                <td className="cell-dim" data-label="Phone">
                  {c.phone}
                </td>
                <td className="cell-dim" data-label="Email">
                  {c.email}
                </td>
                <td className="cell-dim" data-label="Driving License No.">
                  {c.drivingLicenseNo}
                </td>
                <td data-label="Vehicles">
                  <span className="badge">
                    <span className="badge-dot" />
                    {c.vehicles} vehicle{c.vehicles === 1 ? "" : "s"}
                  </span>
                </td>
                <td data-label="">
                  <button className="btn-ghost" onClick={() => openEdit(c)}>
                    Edit
                  </button>
                  <button
                    className="btn-danger"
                    onClick={() => handleDelete(c.id)}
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
              {editingId ? "Edit Customer" : "New Customer"}
            </h2>
            <p className="form-panel-sub">
              {editingId ? editingId : "Auto-generated ID on save"}
            </p>

            <div className="field">
              <label>Full Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Rahul Deshmukh"
                required
              />
            </div>
            <div className="field">
              <label>Phone Number</label>
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="10-digit mobile"
                required
              />
            </div>
            <div className="field">
              <label>Email (optional)</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@example.com"
              />
            </div>
            <div className="field">
              <label>Driving License No.</label>
              <input
                value={form.drivingLicenseNo}
                onChange={(e) =>
                  setForm({ ...form, drivingLicenseNo: e.target.value })
                }
                placeholder="MH15 20230012345"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId ? "Save Changes" : "Add Customer"}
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
