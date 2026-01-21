import React, { useMemo, useState } from "react";
import "./Form.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const CONFIG = {
  login: {
    title: "Sign in",
    endpoint: "/api/v1/auth/login",
    fields: [
      { name: "username", label: "Username", type: "text", placeholder: "abhinav" },
      { name: "password", label: "Password", type: "password", placeholder: "••••••••" },
    ],
    buildPayload: (values) => ({
      username: values.username,
      password: values.password,
    }),
    submitText: "Login",
  },

  register: {
    title: "Create account",
    endpoint: "/api/v1/auth/register",
    fields: [
      { name: "firstName", label: "First Name", type: "text", placeholder: "Abhinav" },
      { name: "lastName", label: "Last Name", type: "text", placeholder: "Anand" },
      { name: "email", label: "Email", type: "email", placeholder: "abhinav@example.com" },
      { name: "phoneNumber", label: "Phone Number", type: "tel", placeholder: "9999999999" },
      { name: "username", label: "Username", type: "text", placeholder: "abhinav" },
      { name: "password", label: "Password", type: "password", placeholder: "Password@123" },
    ],
    buildPayload: (values) => ({
      firstName: values.firstName,
      lastName: values.lastName,
      fullName: `${values.firstName || ""} ${values.lastName || ""}`.trim(),
      email: values.email,
      phoneNumber: values.phoneNumber,
      username: values.username,
      password: values.password,
    }),
    submitText: "Register",
  },
};

export default function AuthForm({ mode = "login", onSwitch, onSuccess }) {
  const cfg = CONFIG[mode] || CONFIG.login;

  const initialValues = useMemo(() => {
    const obj = {};
    for (const f of cfg.fields) obj[f.name] = "";
    return obj;
  }, [mode]); // reset when mode changes

  const [values, setValues] = useState(initialValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // reset state if mode changes
  React.useEffect(() => {
    setValues(initialValues);
    setError("");
    setSuccessMsg("");
    setLoading(false);
  }, [initialValues]);

  const handleChange = (name) => (e) => {
    setValues((prev) => ({ ...prev, [name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    // minimal validation
    for (const f of cfg.fields) {
      if (!values[f.name]?.trim()) {
        setError(`${f.label} is required.`);
        return;
      }
    }

    const payload = cfg.buildPayload(values);

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}${cfg.endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.message || data?.error || `Request failed (${res.status})`);
      }

      if (mode === "register") {
        setSuccessMsg("Registered successfully! You can now login.");
      } else {
        setSuccessMsg("Logged in successfully!");
      }

      onSuccess?.(data); // let parent decide what to do (store token, navigate, etc.)
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2 className="auth-title">{cfg.title}</h2>

        {error ? <div className="auth-alert error">{error}</div> : null}
        {successMsg ? <div className="auth-alert success">{successMsg}</div> : null}

        {cfg.fields.map((f) => (
          <label className="auth-label" key={f.name}>
            {f.label}
            <input
              className="auth-input"
              type={f.type}
              placeholder={f.placeholder}
              value={values[f.name]}
              onChange={handleChange(f.name)}
              autoComplete={f.name === "password" ? "current-password" : "off"}
            />
          </label>
        ))}

        <button className="auth-button" type="submit" disabled={loading}>
          {loading ? "Please wait..." : cfg.submitText}
        </button>
        <div className="auth-switch">
            {mode === "login" ? (
                <>
                <span>New user?</span>
                <button
                    type="button"
                    className="auth-link"
                    onClick={() => onSwitch?.({ switchTo: "register" })}
                >
                    Register
                </button>
                </>
            ) : (
                <>
                <span>Existing user?</span>
                <button
                    type="button"
                    className="auth-link"
                    onClick={() => onSwitch?.({ switchTo: "login" })}
                >
                    Login
                </button>
                </>
            )}
        </div>

      </form>
    </div>
  );
}
