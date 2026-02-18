import { useRef, useEffect } from "react";
import { getInitials, formatDateTime } from "../utils";
import WelcomeScreen from "./WelcomeScreen";

export default function ChatPanel({ selectedGroup, groupNotes, inputText, setInputText, onSendNote, onBack, isMobile }) {
  const notesEndRef = useRef(null);

  useEffect(() => {
    notesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [groupNotes]);

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSendNote();
    }
  }

  if (!selectedGroup) return <WelcomeScreen />;

  return (
    <div style={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      height: "100%",
      background: "#f0f4ff",
      minWidth: 0,
    }}>
      {/* Header */}
      <div style={{
        background: "#001F8B",
        color: "#fff",
        padding: "14px 20px",
        display: "flex",
        alignItems: "center",
        gap: 12,
        flexShrink: 0,
      }}>
        {isMobile && (
          <button
            onClick={onBack}
            style={{ background: "none", border: "none", color: "#fff", fontSize: 20, cursor: "pointer", marginRight: 4 }}
          >
            ←
          </button>
        )}
        <div style={{
          width: 38,
          height: 38,
          borderRadius: "50%",
          background: selectedGroup.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 500,
          fontSize: 13,
        }}>
          {getInitials(selectedGroup.name)}
        </div>
        <span style={{ fontWeight: 500, fontSize: 16 }}>{selectedGroup.name}</span>
      </div>

      {/* Notes Area */}
      <div style={{
        flex: 1,
        overflowY: "auto",
        padding: "20px 32px 20px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}>
        {groupNotes.length === 0 && (
          <div style={{ color: "#aaa", textAlign: "center", marginTop: 40, fontSize: 14 }}>
            No notes yet. Start typing below!
          </div>
        )}
        {groupNotes.map(note => (
          <div key={note.id} style={{
            background: "#fff",
            padding: "14px 16px",
            boxShadow: "0 0 4px rgba(0,0,0,0.3)",
            maxWidth: "100%",
            width: "100%",
          }}>
            <p style={{
              margin: 0,
              fontSize: 14,
              lineHeight: 1.6,
              color: "#black",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}>
              {note.text}
            </p>
            <div style={{ marginTop: 8, fontSize: 11, color: "#000000ff", textAlign: "right" }}>
              {formatDateTime(note.createdAt)}
            </div>
          </div>
        ))}
        <div ref={notesEndRef} />
      </div>

      {/* Input Area */}
      <div style={{ padding: "12px 16px 16px", background: "#001F8B", flexShrink: 0 }}>
        <div style={{
          position: "relative",
          background: "#fff",
          borderRadius: 8,
          border: "2px solid #1c2a5e",
          minHeight: 90,
          display: "flex",
          flexDirection: "column",
        }}>
          <textarea
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter your text here..........."
            rows={3}
            style={{
              flex: 1,
              border: "none",
              background: "transparent",
              resize: "none",
              outline: "none",
              fontSize: 14,
              color: "#2d2d3a",
              fontFamily: "Roboto, sans-serif",
              lineHeight: 1.6,
              padding: "12px 48px 12px 14px",
              wordBreak: "break-word",
            }}
          />
          <button
            onClick={onSendNote}
            disabled={!inputText.trim()}
            style={{
              position: "absolute",
              bottom: 10,
              right: 10,
              background: "none",
              border: "none",
              cursor: inputText.trim() ? "pointer" : "default",
              padding: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            title="Send note"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13" stroke={inputText.trim() ? "#3d3580" : "#b0b8cc"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke={inputText.trim() ? "#3d3580" : "#b0b8cc"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
