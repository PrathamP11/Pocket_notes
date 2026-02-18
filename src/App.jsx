import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import ChatPanel from "./components/ChatPanel";
import CreateGroupModal from "./components/CreateGroupModal";

export default function App() {
  const [groups, setGroups] = useState(() => {
    try { return JSON.parse(localStorage.getItem("pn_groups")) || []; } catch { return []; }
  });
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem("pn_notes")) || {}; } catch { return {}; }
  });
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [inputText, setInputText] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  const [showChat, setShowChat] = useState(false);

  // Persist state
  useEffect(() => { localStorage.setItem("pn_groups", JSON.stringify(groups)); }, [groups]);
  useEffect(() => { localStorage.setItem("pn_notes", JSON.stringify(notes)); }, [notes]);

  // Responsive
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  function handleSelectGroup(group) {
    setSelectedGroup(group);
    setInputText("");
    if (isMobile) setShowChat(true);
  }

  function handleCreateGroup(name, color) {
    if (groups.find(g => g.name.toLowerCase() === name.toLowerCase())) return;
    const newGroup = { id: Date.now().toString(), name, color };
    setGroups(prev => [...prev, newGroup]);
    setShowModal(false);
  }

  function handleSendNote() {
    if (!inputText.trim() || !selectedGroup) return;
    const note = { id: Date.now().toString(), text: inputText.trim(), createdAt: new Date().toISOString() };
    setNotes(prev => ({
      ...prev,
      [selectedGroup.id]: [...(prev[selectedGroup.id] || []), note],
    }));
    setInputText("");
  }

  const groupNotes = selectedGroup ? (notes[selectedGroup.id] || []) : [];

  return (
    <div style={{
      width: "100%",
      height: "100%",
      minHeight: "100vh",
      display: "flex",
      fontFamily: "Roboto, sans-serif",
      overflow: "hidden",
    }}>
      {/* Sidebar — hidden on mobile when chat is open */}
      {(!isMobile || !showChat) && (
        <Sidebar
          groups={groups}
          selectedGroup={selectedGroup}
          onSelectGroup={handleSelectGroup}
          onCreateGroup={() => setShowModal(true)}
          isMobile={isMobile}
        />
      )}

      {/* Chat Panel — hidden on mobile when sidebar is shown */}
      {(!isMobile || showChat) && (
        <ChatPanel
          selectedGroup={selectedGroup}
          groupNotes={groupNotes}
          inputText={inputText}
          setInputText={setInputText}
          onSendNote={handleSendNote}
          onBack={() => setShowChat(false)}
          isMobile={isMobile}
        />
      )}

      {/* Create Group Modal */}
      {showModal && (
        <CreateGroupModal
          onClose={() => setShowModal(false)}
          onConfirm={handleCreateGroup}
        />
      )}
    </div>
  );
}
