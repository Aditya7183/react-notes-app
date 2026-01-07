import { useState } from "react";

function NoteForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    onAdd({
      id: Date.now(),
      title,
      description
    });

    setTitle("");
    setDescription("");
    setError("");
  };

  return (
    <form className="form" onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Note Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Note Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {error && <span className="error">{error}</span>}

      <button type="submit">Add Note</button>
    </form>
  );
}

export default NoteForm;
