import { useState, useRef, useEffect } from "react";
import styles from "../styles/CreateGroupModal.module.css";

const COLORS = [
  "#b5a5f5",
  "#f075a0",
  "#43c6c6",
  "#f4a27d",
  "#3d4cf0",
  "#b8c4f5",
];

export default function CreateGroupModal({ onClose, onCreate }) {
  const [name, setName] = useState("");
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [error, setError] = useState("");
  const overlayRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  const handleCreate = () => {
    if (name.trim().length < 2) {
      setError("Group name must be at least 2 characters.");
      return;
    }
    const result = onCreate({ name: name.trim(), color: selectedColor });
    if (result?.error) {
      setError(result.error);
    }
  };

  return (
    <div
      className={styles.overlay}
      ref={overlayRef}
      onClick={handleOverlayClick}
    >
      <div className={styles.modal}>
        <h2 className={styles.title}>Create New group</h2>

        <div className={styles.field}>
          <label className={styles.label}>Group Name</label>
          <input
            className={styles.input}
            type="text"
            placeholder="Enter group name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            autoFocus
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Choose colour</label>
          <div className={styles.colorRow}>
            {COLORS.map((color) => (
              <button
                key={color}
                className={`${styles.colorBtn} ${
                  selectedColor === color ? styles.selected : ""
                }`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
                aria-label={`Select color ${color}`}
              />
            ))}
          </div>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.actions}>
          <button className={styles.createBtn} onClick={handleCreate}>
            Create
          </button>
        </div>
      </div>
    </div>
  );
}