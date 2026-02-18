import { useState, useRef, useEffect } from "react";
import { COLORS } from "../utils";

export default function CreateGroupModal({ onClose, onConfirm }) {
  const [groupName, setGroupName] = useState("");
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [error, setError] = useState("");
  const modalRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  function handleCreate() {
    const trimmed = groupName.trim();
    if (trimmed.length < 2) {
      setError("Group name must be at least 2 characters.");
      return;
    }
    onConfirm(trimmed, selectedColor);
  }

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.45)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 100,
      padding: 16,
    }}>
      <div ref={modalRef} style={{
        background: "#fff",
        borderRadius: 12,
        padding: "28px 32px",
        width: "100%",
        maxWidth: 420,
        boxShadow: "0 8px 40px rgba(0,0,0,0.25)",
      }}>
        <h3 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 700, color: "#000000ff" }}>
          Create New group
        </h3>

        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <label style={{ fontWeight: 600, fontSize: 14, color: "#1a1a2e", minWidth: 90 }}>Group Name</label>
          <input
            autoFocus
            value={groupName}
            onChange={e => { setGroupName(e.target.value); setError(""); }}
            onKeyDown={e => e.key === "Enter" && handleCreate()}
            placeholder="Enter group name"
            style={{
              flex: 1, padding: "8px 12px", border: "1px solid #d1d5db",
              borderRadius: 6, fontSize: 14, outline: "none", color: "#1a1a2e",
            }}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: error ? 12 : 24 }}>
          <label style={{ fontWeight: 600, fontSize: 14, color: "#1a1a2e", minWidth: 90 }}>Choose colour</label>
          <div style={{ display: "flex", gap: 8 }}>
            {COLORS.map(c => (
              <div key={c} onClick={() => setSelectedColor(c)} style={{
                width: 26, height: 26, borderRadius: "50%", background: c, cursor: "pointer",
                border: selectedColor === c ? "3px solid #1a1a2e" : "3px solid transparent",
                boxSizing: "border-box", transition: "border 0.1s",
              }} />
            ))}
          </div>
        </div>

        {error && <p style={{ color: "#e53e3e", fontSize: 13, margin: "0 0 12px" }}>{error}</p>}

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={handleCreate}
            style={{
              background: "#001F8B", color: "#fff", border: "none", borderRadius: 8,
              padding: "10px 28px", fontSize: 15, fontWeight: 600, cursor: "pointer",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#001F8B"}
            onMouseLeave={e => e.currentTarget.style.background = "#001F8B"}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}