# Markdown Notes Application

## 📌 Overview

A full-stack Notes Application with Markdown support, built using React (frontend), Node.js (backend), and SQLite database. Users can create, edit, delete, and preview notes in real-time.

---

## 🚀 Features

### Core Features

* Create notes with title and content
* Edit existing notes
* Delete notes
* View all notes
* Markdown support:

  * Headings (#)
  * Bold (**text**)
  * Italic (*text*)
  * Lists
  * Links
  * Code blocks
* Live split-screen preview

### Additional Features

* Search notes
* Auto-refresh UI (no reload)

---

## 🛠️ Tech Stack

| Layer    | Technology        |
| -------- | ----------------- |
| Frontend | React.js          |
| Backend  | Node.js (Express) |
| Database | SQLite            |

---

## 📂 Project Structure

```
markdown-notes-app/
├── backend/
│   ├── server.js
│   ├── notes.db
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.js
    │   └── index.js
    └── package.json
```

---

## ⚙️ Setup Instructions

### 1. Clone Repository

```
git clone <your-repo-link>
cd markdown-notes-app
```

---

### 2. Backend Setup

```
cd backend
npm install
node server.js
```

Server runs on:

```
http://localhost:5000
```

---

### 3. Frontend Setup

```
cd frontend
npm install
npm install axios react-markdown
npm start
```

Frontend runs on:

```
http://localhost:3000
```

---

## 🔌 API Endpoints

| Method | Endpoint   | Description     |
| ------ | ---------- | --------------- |
| GET    | /notes     | Fetch all notes |
| POST   | /notes     | Create note     |
| PUT    | /notes/:id | Update note     |
| DELETE | /notes/:id | Delete note     |

---

## 🧠 Key Decisions

* Used SQLite for simplicity and fast setup
* Used Axios for API communication
* Implemented live preview using react-markdown
* Designed split UI for better UX
* Avoided page reloads for performance

---

## 📈 Future Improvements

* User authentication (JWT)
* Dark mode
* Tags/categories
* Deployment (Vercel/Render)

---

## 🎥 Demo

(Attach your demo video link here)

---

## ✅ Status

✔️ Completed core features
✔️ Implemented search
✔️ Ready for submission
