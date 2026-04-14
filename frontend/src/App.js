import { useState, useEffect } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

const API = "http://localhost:5000";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");

  // Fetch notes
  const fetchNotes = () => {
    axios.get(`${API}/notes`).then((res) => {
      setNotes(res.data);
    });
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Save or Update
  const saveNote = () => {
    const data = { title, content };

    const request = selectedId
      ? axios.put(`${API}/notes/${selectedId}`, data)
      : axios.post(`${API}/notes`, data);

    request.then(() => {
      fetchNotes();
      setTitle("");
      setContent("");
      setSelectedId(null);
    });
  };

  // Delete
  const deleteNote = (id) => {
    axios.delete(`${API}/notes/${id}`).then(fetchNotes);
  };

  // Select
  const selectNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setSelectedId(note.id);
  };

  // Filter notes (SEARCH)
 const filteredNotes = notes.filter((note) => {
  const title = note.title || "";
  const content = note.content || "";

  return (
    title.toLowerCase().includes(search.toLowerCase()) ||
    content.toLowerCase().includes(search.toLowerCase())
  );
});

  return (
    <div style={{ display: "flex", height: "100vh" }}>

      {/* LEFT - Notes List */}
      <div style={{ width: "25%", borderRight: "1px solid gray", padding: "10px" }}>
        <h3>Notes</h3>

        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        {filteredNotes.map((note) => (
          <div key={note.id} style={{ marginBottom: "10px" }}>
            <b
              onClick={() => selectNote(note)}
              style={{ cursor: "pointer" }}
            >
              {note.title}
            </b>
            <br />
            <button onClick={() => deleteNote(note.id)}>Delete</button>
          </div>
        ))}
      </div>

      {/* CENTER - Editor */}
      <div style={{ width: "35%", padding: "10px" }}>
        <h3>Editor</h3>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <textarea
          style={{ width: "100%", height: "70%" }}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={saveNote}>
          {selectedId ? "Update" : "Save"}
        </button>
      </div>

      {/* RIGHT - Preview */}
      <div style={{ width: "40%", padding: "10px" }}>
        <h3>Preview</h3>
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>

    </div>
  );
}

export default App;