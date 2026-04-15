import { useState, useEffect } from "react";

export default function Editor({
  note,
  updateNote,
  saveStatus,
  setSaveStatus,
}) {
  useEffect(() => {
    if (!note) return;

    // Simulate auto-saving after 1 second of inactivity
    const timeout = setTimeout(() => {
      setSaveStatus("Saved");
    }, 1000);

    return () => clearTimeout(timeout);
  }, [note?.title, note?.content]);
  if (!note) {
    return <div className="flex-1 p-6">No note selected</div>;
  }

  return (
    <div className="flex-1 p-6">
      {/* Header */}
      <div className="mb-4">
        <input
          className="text-2xl font-bold bg-transparent outline-none"
          value={note.title}
          onChange={(e) => updateNote({ title: e.target.value })}
        />
        <p
          className={`text-sm mb-4 ${
            saveStatus === "Saving..." ? "text-yellow-400" : "text-green-400"
          }`}
        >
          {saveStatus}
        </p>
      </div>

      {/* Editor */}
      <textarea
        className="w-full h-[80%] bg-slate-800 p-4 rounded outline-none"
        value={note.content || ""}
        onChange={(e) => updateNote({ content: e.target.value })}
      />
    </div>
  );
}
