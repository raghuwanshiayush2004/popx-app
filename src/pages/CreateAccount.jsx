import { useState } from "react";

export default function CreateAccount({ navigate }) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "yes",
  });

  const update = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const labelStyle = {
    fontSize: "12px",
    color: "#6C2BD9",
    marginBottom: "4px",
    display: "block",
    fontWeight: "500",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
    color: "#333",
  };

  const fieldWrap = { marginBottom: "16px" };

  const fields = [
    { key: "fullName", label: "Full Name*", type: "text" },
    { key: "phone", label: "Phone number*", type: "tel" },
    { key: "email", label: "Email address*", type: "email" },
    { key: "password", label: "Password *", type: "password" },
    { key: "company", label: "Company name", type: "text" },
  ];

  return (
    <div style={{
      padding: "32px 24px 100px",
      background: "#fff",
      minHeight: "667px",
      position: "relative",
    }}>
      <h1 style={{
        fontSize: "26px",
        fontWeight: "700",
        color: "#1a1a2e",
        marginBottom: "24px",
        lineHeight: "1.3",
      }}>
        Create your<br />PopX account
      </h1>

      {fields.map(({ key, label, type }) => (
        <div key={key} style={fieldWrap}>
          <label style={labelStyle}>{label}</label>
          <input
            type={type}
            placeholder={label.replace("*", "").trim()}
            value={form[key]}
            onChange={update(key)}
            style={inputStyle}
          />
        </div>
      ))}

      <div style={{ marginBottom: "24px" }}>
        <p style={{ fontSize: "14px", color: "#333", marginBottom: "10px" }}>
          Are you an Agency?*
        </p>
        <div style={{ display: "flex", gap: "20px" }}>
          {["yes", "no"].map((val) => (
            <label key={val} style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
              <div
                onClick={() => setForm((prev) => ({ ...prev, isAgency: val }))}
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  border: `2px solid ${form.isAgency === val ? "#6C2BD9" : "#ccc"}`,
                  background: form.isAgency === val ? "#6C2BD9" : "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {form.isAgency === val && (
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#fff" }} />
                )}
              </div>
              <span style={{ fontSize: "14px", color: "#333" }}>
                {val.charAt(0).toUpperCase() + val.slice(1)}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div style={{
        position: "absolute",
        bottom: "0",
        left: "0",
        right: "0",
        padding: "16px 24px",
        background: "#fff",
      }}>
        <button
          onClick={() => navigate("settings")}
          style={{
            width: "100%",
            padding: "16px",
            background: "#6C2BD9",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
