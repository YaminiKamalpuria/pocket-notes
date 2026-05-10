# Pocket Notes

A clean, minimal note-taking app that lets you organise notes into colour-coded groups. All data is persisted in the browser via `localStorage` — no backend, no login, no setup.

🔗 **[Live Demo](https://pocket-notes-five-steel.vercel.app)** · **[GitHub Repo](https://github.com/YaminiKamalpuria/pocket-notes)**

---

## Features

### 🗂️ Group Management
- Create named note groups with a custom colour (6 colour options)
- Duplicate group names are rejected with an inline error
- Group avatar auto-generates initials from the name (first 2 chars for single-word names, first letter of each word for multi-word)
- Groups persist across browser sessions via `localStorage`

### 📝 Note Taking
- Add notes to any group via a textarea input
- **Send on Enter** — `Shift+Enter` adds a new line, plain `Enter` sends the note
- Send button activates only when there is non-empty text
- Each note stores a timestamp — displayed as formatted date (`15 May 2025`) and time (`04:30 PM`)
- Notes list auto-scrolls to the latest entry on every new addition

### 📱 Responsive Layout
- **Desktop**: sidebar and notes panel displayed side by side
- **Mobile** (≤ 768px): sidebar and notes panel shown alternately — tap a group to open notes, back arrow to return to the group list
- Layout switches reactively on window resize

### 🎨 UI Details
- CSS Modules for scoped, collision-free styling
- Modal closes on `Escape` key or clicking outside the overlay
- Empty state message shown when a group has no notes yet

---

## Tech Stack

| | |
|---|---|
| Framework | React 18 |
| Build Tool | Vite 5 |
| Styling | CSS Modules |
| Storage | Browser `localStorage` |
| Deployment | Vercel |

---

## Project Structure

```
pocket-notes/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx           # Group list + create group button
│   │   ├── NotesArea.jsx         # Notes list + input area
│   │   ├── CreateGroupModal.jsx  # Modal for creating a new group
│   │   ├── WelcomeScreen.jsx     # Shown on desktop when no group is selected
│   │   └── SendIcon.jsx          # SVG send button icon
│   ├── styles/                   # CSS Modules (one per component)
│   ├── utils/
│   │   └── helpers.js            # getInitials, formatDate, formatTime
│   ├── App.jsx                   # Root — state, localStorage sync, responsive logic
│   └── main.jsx                  # React entry point
├── index.html
└── vite.config.js
```

---

## Getting Started

```bash
git clone https://github.com/YaminiKamalpuria/pocket-notes.git
cd pocket-notes
npm install
npm run dev
```

App runs at `http://localhost:5173`

---

## Key Implementation Highlights

- **localStorage lazy initialisation** — groups state is initialised from `localStorage` using a React lazy initialiser function, so it only parses once on mount and never on re-renders
- **One-way mobile navigation** — on mobile, `showSidebar` and `showNotes` are derived booleans computed from `isMobile` and `selectedGroup`, keeping navigation logic entirely in `App.jsx` with no extra state
- **Enter to send, Shift+Enter for newline** — handled via `onKeyDown` with `e.shiftKey` check, matching the UX pattern users expect from modern messaging apps
- **Initials utility** — `getInitials()` in `helpers.js` handles both single-word (first 2 chars) and multi-word (first letter of each) group names, used consistently across Sidebar and NotesArea headers

