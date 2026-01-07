import { useEffect, useState } from "react";
import Header from "./components/Header";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import Loader from "./components/Loader";
import EmptyState from "./components/EmptyState";

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNotes, setShowNotes] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  const addNote = (note) => {
    setNotes((prev) => [...prev, note]);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  if (loading) return <Loader />;

  return (
    <div className="app">
      <Header />

      <NoteForm onAdd={addNote} />

      <button
        className="view-btn"
        onClick={() => setShowNotes(!showNotes)}
      >
        {showNotes ? "Hide Notes" : "View Notes"}
      </button>

      {showNotes && (
        notes.length === 0 ? (
          <EmptyState />
        ) : (
          <NoteList notes={notes} onDelete={deleteNote} />
        )
      )}
    </div>
  );
}

export default App;
