import { useState, useRef, useEffect } from "react";
import styles from "../styles/NotesArea.module.css";
import { formatDate, formatTime, getInitials } from "../utils/helpers";
import SendIcon from "./SendIcon";

export default function NotesArea({ group, onAddNote, onBack, isMobile }) {
  const [inputText, setInputText] = useState("");
  const notesEndRef = useRef(null);

  useEffect(() => {
    notesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [group?.notes]);

  if (!group) return null;

  const hasText = inputText.trim().length > 0;

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    onAddNote(group.id, trimmed);
    setInputText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.notesArea}>
      {/* Header */}
      <div className={styles.header}>
        {isMobile && (
          <button className={styles.backBtn} onClick={onBack}>
            ←
          </button>
        )}
        <div
          className={styles.avatar}
          style={{ backgroundColor: group.color }}
        >
          {getInitials(group.name)}
        </div>
        <span className={styles.groupName}>{group.name}</span>
      </div>

      {/* Notes List */}
      <div className={styles.notesList}>
        {group.notes.length === 0 && (
          <div className={styles.emptyState}>
            No notes yet. Start typing below!
          </div>
        )}
        {group.notes.map((note) => (
          <div key={note.id} className={styles.noteCard}>
            <p className={styles.noteText}>{note.text}</p>
            <div className={styles.noteMeta}>
              <span>{formatDate(note.createdAt)}</span>
              <span className={styles.dot}>•</span>
              <span>{formatTime(note.createdAt)}</span>
            </div>
          </div>
        ))}
        <div ref={notesEndRef} />
      </div>

      {/* Input Area */}
      <div className={styles.inputArea}>
        <textarea
          className={styles.textarea}
          placeholder="Enter your text here..........."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={3}
        />
        <button
          className={`${styles.sendBtn} ${hasText ? styles.active : ""}`}
          onClick={handleSend}
          disabled={!hasText}
          aria-label="Send note"
        >
          <SendIcon active={hasText} />
        </button>
      </div>
    </div>
  );
}