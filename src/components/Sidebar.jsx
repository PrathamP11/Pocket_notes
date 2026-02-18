import { getInitials } from "../utils";

export default function Sidebar({ groups, selectedGroup, onSelectGroup, onCreateGroup, isMobile }) {
  return (
    <div style={{
      width: isMobile ? "100%" : 320,
      minWidth: isMobile ? "auto" : 320,
      background: "#fff",
      borderRight: "1px solid #e5e7eb",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      position: "relative",
    }}>
      {/* Sticky Header */}
      <div style={{
        padding: "24px 20px 16px",
        fontSize: 24,
        fontWeight: 500,
        fontFamily: "Roboto, sans-serif",
        color: "#000000ff",
        textAlign: "center",
        position: "sticky",
        top: 0,
        background: "#fff",
        zIndex: 2,
        borderBottom: groups.length > 0 ? "1px solid #f0f0f0" : "none",
      }}>
        Pocket Notes
      </div>

      {/* Scrollable Group List */}
      <div style={{ overflowY: "auto", flex: 1, paddingBottom: 80 }}>
        {groups.map(g => (
          <div
            key={g.id}
            onClick={() => onSelectGroup(g)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "12px 20px",
              cursor: "pointer",
              background: selectedGroup?.id === g.id ? "#f0f0ff" : "transparent",
              borderLeft: selectedGroup?.id === g.id ? "3px solid #001F8B" : "3px solid transparent",
              transition: "background 0.15s",
            }}
          >
            <div style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: g.color,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 700,
              fontSize: 15,
              flexShrink: 0,
              fontFamily: "Roboto, sans-serif",
            }}>
              {getInitials(g.name)}
            </div>
            <span style={{
              fontSize: 15,
              color: "#000000ff",
              fontWeight: selectedGroup?.id === g.id ? 600 : 400,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}>
              {g.name}
            </span>
          </div>
        ))}
      </div>

      {/* Sticky Add Button */}
      <div style={{ position: "absolute", bottom: 24, right: 20 }}>
        <button
          onClick={onCreateGroup}
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: "#001F8B",
            border: "none",
            color: "#fff",
            fontSize: 30,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 16px rgba(128, 89, 53, 0.35)",
            transition: "transform 0.15s",
            padding: 0,
          }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.08)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          title="Create new group"
        >
          +
        </button>
      </div>
    </div>
  );
}
