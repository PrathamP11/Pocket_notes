import illustration from "../assets/Picture1.png";

export default function WelcomeScreen() {
  return (
    <div style={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: 32,
      background: "#dce9f9",
    }}>
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        width: "100%",
      }}>
        <img
          src={illustration}
          alt="Pocket Notes Illustration"
          style={{ width: "100%", maxWidth: 480, objectFit: "contain" }}
        />
        <h2 style={{
          fontFamily: "Roboto, sans-serif",
          fontSize: 32,
          color: "#000000ff",
          margin: 0,
          textAlign: "center",
        }}>
          Pocket Notes
        </h2>
        <p style={{
          color: "#000000ff",
          fontSize: 14,
          textAlign: "center",
          maxWidth: 400,
          margin: 0,
          lineHeight: 1.7,
        }}>
          Send and receive messages without keeping your phone online.<br/>
          Use Pocket Notes on up to 4 linked devices and 1 mobile phone
        </p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#000000ff", fontSize: 12, marginBottom: 8 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        end-to-end encrypted
      </div>
    </div>
  );
}
