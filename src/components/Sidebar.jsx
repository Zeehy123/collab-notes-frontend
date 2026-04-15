export default function Sidebar({
  notes,
  activeNoteId,
  setActiveNoteId,
  handleNewNote,
}) {
  return (
    <div className="w-64 bg-slate-800 p-4">
      <h1 className="text-xl font-bold mb-4">Notes</h1>

      <button
        onClick={handleNewNote}
        className="w-full bg-indigo-600 py-2 rounded mb-4"
      >
        + New Note
      </button>

      <div className="space-y-2">
        {notes.map((note) => (
          <div
            key={note.id}
            onClick={() => setActiveNoteId(note.id)}
            className={`p-2 rounded cursor-pointer ${
              activeNoteId === note.id
                ? "bg-indigo-500"
                : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            {note.title || "Untitled Note"}
          </div>
        ))}
      </div>
    </div>
  );
}
