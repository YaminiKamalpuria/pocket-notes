import styles from "../styles/Sidebar.module.css";
import { getInitials } from "../utils/helpers";

export default function Sidebar({
  groups,
  selectedGroup,
  onSelectGroup,
  onOpenModal,
  isMobile,
}) {
  return (
    <div className={styles.sidebar}>
      <h1 className={styles.title}>Pocket Notes</h1>
      <ul className={styles.groupList}>
        {groups.map((group) => (
          <li
            key={group.id}
            className={`${styles.groupItem} ${
              selectedGroup === group.id ? styles.active : ""
            }`}
            onClick={() => onSelectGroup(group.id)}
          >
            <div
              className={styles.avatar}
              style={{ backgroundColor: group.color }}
            >
              {getInitials(group.name)}
            </div>
            <span className={styles.groupName}>{group.name}</span>
          </li>
        ))}
      </ul>
      <button
        className={`${styles.addBtn} ${isMobile ? styles.addBtnMobile : ""}`}
        onClick={onOpenModal}
        aria-label="Create new group"
      >
        +
      </button>
    </div>
  );
}