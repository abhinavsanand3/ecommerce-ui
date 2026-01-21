import React, { useEffect, useMemo, useState } from "react";
import "./AddressesPage.css";
import { useAuth } from "../../../context/AuthContext"; 

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";

function authHeaders(token) {
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

// AddressRequest (exactly as backend)
const emptyForm = {
  label: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "US",
};

export default function AddressesPage() {
    const { token } = useAuth();
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const sortedAddresses = useMemo(() => {
    const copy = [...addresses];
    copy.sort((a, b) => (b.isDefault ? 1 : 0) - (a.isDefault ? 1 : 0));
    return copy;
  }, [addresses]);

  async function fetchAddresses() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/api/v1/addresses`, {
        method: "GET",
        headers: authHeaders(token),
      });

      if (!res.ok) throw new Error((await res.text()) || `Load failed (${res.status})`);

      const data = await res.json(); // List<AddressResponse>
      setAddresses(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e?.message || "Failed to load addresses.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAddresses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  function updateFormField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function openModal() {
    setError("");
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  function resetForm() {
    setForm(emptyForm);
  }

  function validateForm(payload) {
    // Backend validations: line1, city, postalCode, country are @NotBlank
    if (!payload.line1.trim()) return "Address Line 1 is required.";
    if (!payload.city.trim()) return "City is required.";
    if (!payload.postalCode.trim()) return "Postal Code is required.";
    if (!payload.country.trim()) return "Country is required.";
    return "";
  }

  async function handleAddAddress(e) {
    e.preventDefault();
    setError("");

    const payload = {
      label: form.label.trim() || null,
      line1: form.line1.trim(),
      line2: form.line2.trim() || null,
      city: form.city.trim(),
      state: form.state.trim() || null,
      postalCode: form.postalCode.trim(),
      country: form.country.trim(),
    };

    const validationError = validateForm(payload);
    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);

    try {
      const res = await fetch(`${API_BASE}/api/v1/addresses`, {
        method: "POST",
        headers: authHeaders(token),
        body: JSON.stringify(payload), // AddressRequest
      });

      if (!res.ok) throw new Error((await res.text()) || `Create failed (${res.status})`);

      // returns AddressResponse
      await fetchAddresses();
      resetForm();
      closeModal();
    } catch (e) {
      setError(e?.message || "Failed to add address.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteAddress(addressId) {
    setBusyId(addressId);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/api/v1/addresses/${addressId}`, {
        method: "DELETE",
        headers: authHeaders(token),
      });

      if (!res.ok) throw new Error((await res.text()) || `Delete failed (${res.status})`);

      setAddresses((prev) => prev.filter((a) => a.addressId !== addressId));
    } catch (e) {
      setError(e?.message || "Failed to delete address.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleSetDefault(addressId) {
    setBusyId(addressId);
    setError("");

    try {
      // NOTE: your backend uses POST for setDefault
      const res = await fetch(`${API_BASE}/api/v1/addresses/${addressId}/default`, {
        method: "POST",
        headers: authHeaders(token),
      });

      if (!res.ok) throw new Error((await res.text()) || `Set default failed (${res.status})`);

      await fetchAddresses();
    } catch (e) {
      setError(e?.message || "Failed to set default address.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="addresses-page">
      <div className="addresses-container">
        <div className="addresses-header">
          <h1 className="addresses-title">My Addresses</h1>

          <button className="btn btn-primary" onClick={openModal}>
            Add Address
          </button>
        </div>

        {error ? <div className="alert alert-error">{error}</div> : null}

        {/* Modal */}
        {isModalOpen && (
          <div className="modal-overlay" onMouseDown={closeModal}>
            <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2 className="modal-title">Add new address</h2>
                <button className="btn btn-ghost" onClick={closeModal} type="button">
                  Close
                </button>
              </div>

              <form className="form" onSubmit={handleAddAddress}>
                <div className="form-grid">
                  <Field
                    label="Label (optional)"
                    value={form.label}
                    onChange={(v) => updateFormField("label", v)}
                    placeholder="Home / Work / Parents / etc."
                  />
                  <Field
                    label="Country"
                    value={form.country}
                    onChange={(v) => updateFormField("country", v)}
                    placeholder="US"
                  />

                  <Field label="Address Line 1" value={form.line1} onChange={(v) => updateFormField("line1", v)} />
                  <Field label="Address Line 2" value={form.line2} onChange={(v) => updateFormField("line2", v)} />

                  <Field label="City" value={form.city} onChange={(v) => updateFormField("city", v)} />
                  <Field label="State" value={form.state} onChange={(v) => updateFormField("state", v)} />

                  <Field
                    label="Postal Code"
                    value={form.postalCode}
                    onChange={(v) => updateFormField("postalCode", v)}
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      resetForm();
                      closeModal();
                    }}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? "Saving..." : "Save Address"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Address list */}
        <div className="addresses-list">
          {loading ? (
            <div className="muted">Loading...</div>
          ) : sortedAddresses.length === 0 ? (
            <div className="muted">No addresses yet.</div>
          ) : (
            sortedAddresses.map((a) => (
              <div key={a.addressId} className="address-card">
                <div className="address-card-top">
                  <div className="pill-row">
                    {a.isDefault ? (
                      <span className="pill pill-default">Default</span>
                    ) : (
                      <button
                        className="pill pill-action"
                        disabled={busyId === a.addressId}
                        onClick={() => handleSetDefault(a.addressId)}
                        type="button"
                      >
                        {busyId === a.addressId ? "Setting..." : "Set Default"}
                      </button>
                    )}

                    {a.label ? <span className="pill pill-label">{a.label}</span> : null}
                  </div>

                  <button
                    className="pill pill-danger"
                    disabled={busyId === a.addressId}
                    onClick={() => handleDeleteAddress(a.addressId)}
                    type="button"
                  >
                    {busyId === a.addressId ? "Deleting..." : "Delete"}
                  </button>
                </div>

                <div className="address-lines">
                  <div>{a.line1}</div>
                  {a.line2 ? <div>{a.line2}</div> : null}
                  <div>
                    {a.city}
                    {a.state ? `, ${a.state}` : ""} {a.postalCode}
                  </div>
                  <div>{a.country}</div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="footer-actions">
          <button className="btn btn-secondary" onClick={fetchAddresses} disabled={loading}>
            Refresh
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <input
        className="field-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? label}
      />
    </label>
  );
}
