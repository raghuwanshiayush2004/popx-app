export default function AccountSettings() {
  return (
    <div style={{ background: "#fff", minHeight: "667px" }}>
      {/* Header */}
      <div style={{
        padding: "24px 20px 20px",
        borderBottom: "1px dashed #e0e0e0",
      }}>
        <h2 style={{
          fontSize: "20px",
          fontWeight: "600",
          color: "#1a1a2e",
          marginBottom: "20px",
        }}>
          Account Settings
        </h2>

        {/* Profile card */}
        <div style={{
          border: "1px solid #eee",
          borderRadius: "10px",
          padding: "16px",
          display: "flex",
          alignItems: "flex-start",
          gap: "14px",
          marginBottom: "20px",
        }}>
          {/* Avatar with camera icon */}
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              overflow: "hidden",
              background: "#ddd",
            }}>
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="profile"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{
              position: "absolute",
              bottom: "0",
              right: "0",
              width: "22px",
              height: "22px",
              background: "#6C2BD9",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #fff",
            }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="white">
                <path d="M12 15.2a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4z"/>
                <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
              </svg>
            </div>
          </div>

          {/* Name & email */}
          <div>
            <p style={{ fontSize: "16px", fontWeight: "600", color: "#1a1a2e", marginBottom: "4px" }}>
              Marry Doe
            </p>
            <p style={{ fontSize: "13px", color: "#888" }}>
              Marry@Gmail.Com
            </p>
          </div>
        </div>

        {/* Bio text */}
        <p style={{
          fontSize: "14px",
          color: "#555",
          lineHeight: "1.6",
        }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
          Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      {/* Bottom spacer area */}
      <div style={{ background: "#f7f8f9", flex: 1, minHeight: "400px" }} />
    </div>
  );
}
