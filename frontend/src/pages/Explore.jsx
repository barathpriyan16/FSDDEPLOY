import { Filter, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import NoteCard from "../components/notes/NoteCard.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";
import api from "../services/api.js";

const subjects = ["All", "Computer Science", "Mathematics", "Physics", "Chemistry", "Management", "Data Science"];

export default function Explore() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("All");

  useEffect(() => {
    setLoading(true);
    api.get("/notes", { params: { q: query, subject: subject === "All" ? "" : subject } })
      .then((res) => setNotes(res.data.notes))
      .catch(() => setNotes([]))
      .finally(() => setLoading(false));
  }, [query, subject]);

  const activeSubjects = useMemo(() => subjects, []);

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">Library</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Explore study notes</h1>
      </section>

      <div className="glass sticky top-24 z-10 rounded-2xl p-3">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5">
            <Search className="h-4 w-4 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full bg-transparent text-sm outline-none" placeholder="Search title, description, tags..." />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto">
            <Filter className="hidden h-4 w-4 text-slate-400 sm:block" />
            {activeSubjects.map((item) => (
              <button key={item} onClick={() => setSubject(item)} className={`whitespace-nowrap rounded-2xl px-4 py-2 text-sm font-bold transition ${subject === item ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "bg-slate-100 text-slate-600 hover:bg-indigo-50 dark:bg-white/5 dark:text-slate-300"}`}>{item}</button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-72" />)}</div>
      ) : notes.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {notes.map((note) => <NoteCard key={note.id} note={note} onFavorite={(id) => api.post(`/favorites/${id}`)} />)}
        </div>
      ) : (
        <EmptyState title="No notes match this search" description="Try a broader phrase, clear the subject filter, or upload the first note for this topic." />
      )}
    </div>
  );
}
