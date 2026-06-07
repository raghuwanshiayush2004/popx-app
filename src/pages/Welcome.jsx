export default function Welcome({ navigate }) {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      height: "667px",
      padding: "0 24px 48px",
      background: "#f7f8f9",
    }}>
      <h1 style={{
        fontSize: "28px",
        fontWeight: "700",
        color: "#1a1a2e",
        marginBottom: "12px",
        lineHeight: "1.3",
      }}>
        Welcome to PopX
      </h1>
      <p style={{
        fontSize: "15px",
        color: "#888",
        marginBottom: "32px",
        lineHeight: "1.5",
      }}>
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
      </p>

      <button
        onClick={() => navigate("create")}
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
          marginBottom: "12px",
        }}
      >
        Create Account
      </button>

      <button
        onClick={() => navigate("login")}
        style={{
          width: "100%",
          padding: "16px",
          background: "#C9B8F0",
          color: "#1a1a2e",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: "600",
          cursor: "pointer",
        }}
      >
        Already Registered? Login
      </button>
    </div>
  );
}
