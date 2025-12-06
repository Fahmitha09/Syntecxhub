import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [input, setInput] = useState("");
  const [isEditing, setIsEditing] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addOrUpdateNote = () => {
    if (input.trim() === "") return;

    if (isEditing !== null) {
      const updatedNotes = [...notes];
      updatedNotes[isEditing] = input;
      setNotes(updatedNotes);
      setIsEditing(null);
    } else {
      setNotes([...notes, input]);
    }

    setInput("");
  };

  const deleteNote = (index) => {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);

    if (isEditing === index) {
      setIsEditing(null);
      setInput("");
    }
  };

  const editNote = (index) => {
    setInput(notes[index]);
    setIsEditing(index);
  };

  return (
    <div className="app-container">
      <h1>📝 My Notes</h1>

      <div className="input-area">
        <textarea
          value={input}
          placeholder="Write your note..."
          onChange={(e) => setInput(e.target.value)}
        ></textarea>

        <button onClick={addOrUpdateNote}>
          {isEditing !== null ? "Update Note" : "Add Note"}
        </button>
      </div>

      <div className="notes-grid">
        {notes.map((note, index) => (
          <div className="note-card" key={index}>
            <p>{note}</p>
            <div className="btn-group">
              <button className="edit-btn" onClick={() => editNote(index)}>
                ✏️
              </button>
              <button className="delete-btn" onClick={() => deleteNote(index)}>
                ❌
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
