import React, { useEffect, useState } from "react";
import "./UserDetails.css";
import { useAuth } from "../../../context/AuthContext"; // adjust path if needed

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const UserDetails = () => {
  const { token, setUser } = useAuth();

  const [profile, setProfile] = useState(null); // UserProfileResponse
  const [form, setForm] = useState(null);       // UpdateUserProfileRequest shape
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveSuccess, setSaveSuccess] = useState("");

  useEffect(() => {
    if (!token) {
      setError("Not authenticated. Please login.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchMe = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`${API_BASE_URL}/api/v1/users/me`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        if (!res.ok) {
          const text = await res.text();
          throw new Error(`Failed to fetch profile (${res.status}). ${text}`);
        }

        const data = await res.json();
        setProfile(data);
        setForm(toUpdateRequest(data)); // initialize editable form with current values
      } catch (e) {
        if (e.name !== "AbortError") setError(e.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchMe();
    return () => controller.abort();
  }, [token]);

  const onEdit = () => {
    setSaveError("");
    setSaveSuccess("");
    setIsEditing(true);
    setForm(toUpdateRequest(profile)); // reset form to latest server data
  };

  const onCancel = () => {
    setSaveError("");
    setSaveSuccess("");
    setIsEditing(false);
    setForm(toUpdateRequest(profile));
  };

  const onChange = (key, value) => {
    setForm((prev) => ({ ...(prev || {}), [key]: value }));
  };

  const onSave = async () => {
    try {
      setIsSaving(true);
      setSaveError("");
      setSaveSuccess("");

      // send only the fields your UpdateUserProfileRequest supports
      const payload = buildPatchPayload(profile, form);

      const res = await fetch(`${API_BASE_URL}/api/v1/users/me`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Failed to save (${res.status}). ${text}`);
      }

      const updated = await res.json(); // UserProfileResponse
      setProfile(updated);
      setForm(toUpdateRequest(updated));
      
      // Update user in context so navbar reflects changes
      setUser(updated);

      setIsEditing(false); // ✅ back to view mode after response
      setSaveSuccess("Saved!");
    } catch (e) {
      setSaveError(e.message || "Save failed");
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="details-container">
        <div className="details-header">
          <h1>Here are your account details</h1>
        </div>
        <p className="muted">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="details-container">
        <div className="details-header">
          <h1>Here are your account details</h1>
        </div>
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <div className="details-container">
      <div className="details-header">
        <h1>Here are your account details</h1>

        {!isEditing ? (
          <button className="primary-btn" onClick={onEdit}>
            Edit
          </button>
        ) : (
          <div className="btn-row">
            <button className="ghost-btn" onClick={onCancel} disabled={isSaving}>
              Cancel
            </button>
            <button className="primary-btn" onClick={onSave} disabled={isSaving}>
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
        )}
      </div>

      {saveError && <p className="error">{saveError}</p>}
      {saveSuccess && <p className="success">{saveSuccess}</p>}

      <div className="details-card">
        {/* These are from the profile response */}
        <DetailRow label="Username" value={profile?.username} />
        <DetailRow label="User ID" value={profile?.id} />

        {/* Editable fields (match your UpdateUserProfileRequest fields) */}
        <EditableRow
          label="First Name"
          value={form?.firstName}
          isEditing={isEditing}
          onChange={(v) => onChange("firstName", v)}
        />
        <EditableRow
          label="Last Name"
          value={form?.lastName}
          isEditing={isEditing}
          onChange={(v) => onChange("lastName", v)}
        />
        <EditableRow
          label="Full Name"
          value={form?.fullName}
          isEditing={isEditing}
          onChange={(v) => onChange("fullName", v)}
        />
        <EditableRow
          label="Email"
          value={form?.email}
          isEditing={isEditing}
          onChange={(v) => onChange("email", v)}
        />
        <EditableRow
          label="Phone Number"
          value={form?.phoneNumber}
          isEditing={isEditing}
          onChange={(v) => onChange("phoneNumber", v)}
        />
      </div>
    </div>
  );
};

const DetailRow = ({ label, value }) => (
  <div className="row">
    <span className="label">{label}</span>
    <span className="value">{value ?? "-"}</span>
  </div>
);

const EditableRow = ({ label, value, isEditing, onChange }) => (
  <div className="row">
    <span className="label">{label}</span>
    {!isEditing ? (
      <span className="value">{value ?? "-"}</span>
    ) : (
      <input
        className="input"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={label}
      />
    )}
  </div>
);

/**
 * Map server response -> update request shape.
 * Update this mapping to match your DTO names exactly.
 */
function toUpdateRequest(profile) {
  return {
    firstName: profile?.firstName ?? "",
    lastName: profile?.lastName ?? "",
    fullName: profile?.fullName ?? "",
    email: profile?.email ?? "",
    phoneNumber: profile?.phoneNumber ?? "",
  };
}

/**
 * Only send changed fields (nice for PATCH)
 */
function buildPatchPayload(original, form) {
  const payload = {};
  const keys = ["firstName", "lastName", "fullName", "email", "phoneNumber"];

  keys.forEach((k) => {
    const oldVal = original?.[k] ?? "";
    const newVal = form?.[k] ?? "";
    if (newVal !== oldVal) payload[k] = newVal;
  });

  return payload;
}

export default UserDetails;
