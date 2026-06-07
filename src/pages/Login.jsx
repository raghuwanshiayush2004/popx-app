import { useState } from "react";

export default function Login({ navigate }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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

  const fieldWrap = { marginBottom: "18px" };

  return (
    <div style={{ padding: "32px 24px", background: "#fff", minHeight: "667px" }}>
      <h1 style={{
        fontSize: "26px",
        fontWeight: "700",
        color: "#1a1a2e",
        marginBottom: "12px",
        lineHeight: "1.3",
      }}>
        Signin to your<br />PopX account
      </h1>
      <p style={{
        fontSize: "14px",
        color: "#888",
        marginBottom: "28px",
        lineHeight: "1.5",
      }}>
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
      </p>

      <div style={fieldWrap}>
        <label style={labelStyle}>Email Address</label>
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
      </div>

      <div style={fieldWrap}>
        <label style={labelStyle}>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />
      </div>

      <button
        onClick={() => navigate("settings")}
        style={{
          width: "100%",
          padding: "16px",
          background: email && password ? "#6C2BD9" : "#ccc",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: "600",
          cursor: "pointer",
          marginTop: "8px",
        }}
      >
        Login
      </button>
    </div>
  );
}
