import { useEffect, useState } from "react";
import NoteCard from "../components/notes/NoteCard.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import api from "../services/api.js";

export default function Favorites() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    api.get("/favorites").then((res) => setNotes(res.data.notes)).catch(() => setNotes([]));
  }, []);

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">Personal library</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Favorite notes</h1>
      </section>
      {notes.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {notes.map((note) => <NoteCard key={note.id} note={note} />)}
        </div>
      ) : (
        <EmptyState title="No saved notes yet" description="Save useful notes from Explore and they will appear here for focused revision." action="Explore notes" onAction={() => (window.location.href = "/app/explore")} />
      )}
    </div>
  );
}
