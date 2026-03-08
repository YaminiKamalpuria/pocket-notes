import styles from "../styles/WelcomeScreen.module.css";

export default function WelcomeScreen() {
  return (
    <div className={styles.welcome}>
      <div className={styles.content}>
        <svg
          viewBox="0 0 420 260"
          className={styles.heroSvg}
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="150" y="20" width="120" height="165" rx="8" fill="#f5f0e0" stroke="#d4c9a0" strokeWidth="2"/>
          <rect x="150" y="20" width="15" height="165" rx="4" fill="#d4c9a0"/>
          {[35,55,75,95,115,135,155,175].map((y, i) => (
            <circle key={i} cx="157" cy={y} r="5" fill="none" stroke="#a09070" strokeWidth="2"/>
          ))}
          {[65,85,105,125,145].map((y, i) => (
            <line key={i} x1="175" y1={y} x2="255" y2={y} stroke="#e0d8b8" strokeWidth="1.5"/>
          ))}
          {/* Person Left */}
          <g transform="translate(65,100)">
            <circle cx="0" cy="-22" r="13" fill="#5b6af5"/>
            <rect x="-9" y="-9" width="18" height="26" rx="4" fill="#5b6af5"/>
            <line x1="-9" y1="2" x2="-22" y2="12" stroke="#5b6af5" strokeWidth="4" strokeLinecap="round"/>
            <line x1="9" y1="2" x2="18" y2="-8" stroke="#5b6af5" strokeWidth="4" strokeLinecap="round"/>
            <line x1="-4" y1="17" x2="-5" y2="38" stroke="#5b6af5" strokeWidth="4" strokeLinecap="round"/>
            <line x1="4" y1="17" x2="5" y2="38" stroke="#5b6af5" strokeWidth="4" strokeLinecap="round"/>
            <rect x="16" y="-20" width="6" height="26" rx="2" fill="#ffd700" transform="rotate(-28 19 -7)"/>
          </g>
          {/* Person Center */}
          <g transform="translate(210,85)">
            <circle cx="0" cy="-22" r="13" fill="#4a4a5a"/>
            <rect x="-9" y="-9" width="18" height="26" rx="4" fill="#7c5cbf"/>
            <line x1="-9" y1="2" x2="-20" y2="-6" stroke="#7c5cbf" strokeWidth="4" strokeLinecap="round"/>
            <line x1="9" y1="2" x2="20" y2="-6" stroke="#7c5cbf" strokeWidth="4" strokeLinecap="round"/>
            <line x1="-4" y1="17" x2="-6" y2="38" stroke="#7c5cbf" strokeWidth="4" strokeLinecap="round"/>
            <line x1="4" y1="17" x2="6" y2="38" stroke="#7c5cbf" strokeWidth="4" strokeLinecap="round"/>
          </g>
          {/* Person Right */}
          <g transform="translate(340,95)">
            <circle cx="0" cy="-22" r="13" fill="#f9a8b0"/>
            <rect x="-9" y="-9" width="18" height="26" rx="4" fill="#f9a8b0"/>
            <line x1="-9" y1="2" x2="-22" y2="12" stroke="#f9a8b0" strokeWidth="4" strokeLinecap="round"/>
            <line x1="9" y1="2" x2="20" y2="-8" stroke="#f9a8b0" strokeWidth="4" strokeLinecap="round"/>
            <line x1="-4" y1="17" x2="-4" y2="38" stroke="#f9a8b0" strokeWidth="4" strokeLinecap="round"/>
            <line x1="4" y1="17" x2="4" y2="38" stroke="#f9a8b0" strokeWidth="4" strokeLinecap="round"/>
            <rect x="-26" y="-16" width="6" height="26" rx="2" fill="#ffd700" transform="rotate(28 -23 -3)"/>
          </g>
        </svg>
        <h2 className={styles.heading}>Pocket Notes</h2>
        <p className={styles.subtext}>
          Send and receive messages without keeping your phone online.
          <br />
          Use Pocket Notes on up to 4 linked devices and 1 mobile phone
        </p>
      </div>
      <div className={styles.footer}>
        <span>🔒</span>
        <span>end-to-end encrypted</span>
      </div>
    </div>
  );
}