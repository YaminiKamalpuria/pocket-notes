import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import NotesArea from "./components/NotesArea";
import WelcomeScreen from "./components/WelcomeScreen";
import CreateGroupModal from "./components/CreateGroupModal";
import styles from "./styles/App.module.css";

export default function App() {
  const [groups, setGroups] = useState(() => {
    try {
      const saved = localStorage.getItem("pn_groups");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    localStorage.setItem("pn_groups", JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleCreateGroup = ({ name, color }) => {
    const duplicate = groups.find(
      (g) => g.name.toLowerCase() === name.toLowerCase()
    );
    if (duplicate) return { error: "A group with this name already exists!" };

    const group = {
      id: Date.now().toString(),
      name,
      color,
      notes: [],
    };
    setGroups((prev) => [...prev, group]);
    setShowModal(false);
    return { success: true };
  };

  const handleAddNote = (groupId, text) => {
    const now = new Date().toISOString();
    const note = {
      id: Date.now().toString(),
      text,
      createdAt: now,
      updatedAt: now,
    };
    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId ? { ...g, notes: [...g.notes, note] } : g
      )
    );
  };

  // On desktop: always show both sidebar and notes panel side by side
  // On mobile: show only sidebar OR only notes (not both)
  const showSidebar = !isMobile || !selectedGroup;
  const showNotes = !isMobile || !!selectedGroup;

  return (
    <div className={styles.app}>
      {showSidebar && (
        <Sidebar
          groups={groups}
          selectedGroup={selectedGroup}
          onSelectGroup={setSelectedGroup}
          onOpenModal={() => setShowModal(true)}
          isMobile={isMobile}
        />
      )}

      {showNotes && (
        <div className={styles.rightPanel}>
          {selectedGroup ? (
            <NotesArea
              group={groups.find((g) => g.id === selectedGroup)}
              onAddNote={handleAddNote}
              onBack={() => setSelectedGroup(null)}
              isMobile={isMobile}
            />
          ) : (
            <WelcomeScreen />
          )}
        </div>
      )}

      {showModal && (
        <CreateGroupModal
          onClose={() => setShowModal(false)}
          onCreate={handleCreateGroup}
        />
      )}
    </div>
  );
}