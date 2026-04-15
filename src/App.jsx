import { useEffect, useState } from "react";
import { NOTES } from "./data/NOTES";
import Sidebar from "./components/Sidebar";
import Editor from "./components/Editor";
import { connectSocket, sendMessage } from "./services/socket";

export default function App() {
  const [notes, setNotes] = useState(NOTES);
  const [activeNoteId, setActiveNoteId] = useState(notes[0]?.id);
  const [saveStatus, setSaveStatus] = useState("Saved");

  const activeNote = notes.find((note) => note.id === activeNoteId);

  //connect to WebSocket
  useEffect(() => {
    connectSocket((data) => {
      //when message comes from server
      const { noteId, content, title } = data;
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note.id === noteId
            ? {
                ...note,
                content: content ?? note.content,
                title: title ?? note.title,
              }
            : note,
        ),
      );
    });
  }, []);
  const handleNewNote = () => {
    const newNote = {
      id: Date.now(),
      title: "Untitled Note",
      content: "",
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
  };
  const updateNote = (updatedFields) => {
    setSaveStatus("Saving...");
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === activeNoteId ? { ...note, ...updatedFields } : note,
      ),
    );
    //send messages to websocket server
    sendMessage({
      noteId: activeNoteId,
      ...updatedFields,
    });
  };

  return (
    <div className="flex h-screen bg-slate-900 text-white">
      <Sidebar
        notes={notes}
        activeNoteId={activeNoteId}
        setActiveNoteId={setActiveNoteId}
        handleNewNote={handleNewNote}
      />
      <Editor
        note={activeNote}
        updateNote={updateNote}
        saveStatus={saveStatus}
        setSaveStatus={setSaveStatus}
      />
    </div>
  );
}
