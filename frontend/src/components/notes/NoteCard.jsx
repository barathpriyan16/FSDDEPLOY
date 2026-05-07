import { motion } from "framer-motion";
import { ArrowDownToLine, Bookmark, Clock, Eye, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function NoteCard({ note, onFavorite, compact = false }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      className="glass group overflow-hidden rounded-2xl p-5 transition"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <Sparkles className="h-3 w-3" />
            {note.subject}
          </span>
          <Link to={`/app/notes/${note.id}`} className="mt-4 block text-lg font-extrabold tracking-tight text-slate-950 transition group-hover:text-indigo-600 dark:text-white">
            {note.title}
          </Link>
        </div>
        <button onClick={() => onFavorite?.(note.id)} className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-white/10" aria-label="Save note">
          <Bookmark className="h-5 w-5" />
        </button>
      </div>
      <p className={`mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300 ${compact ? "line-clamp-2" : "line-clamp-3"}`}>{note.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {(note.tags || []).slice(0, 4).map((tag) => (
          <span key={tag} className="rounded-full border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-500 dark:border-white/10 dark:text-slate-300">
            #{tag}
          </span>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-xs font-semibold text-slate-500 dark:border-white/10 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{new Date(note.created_at || Date.now()).toLocaleDateString()}</span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{note.views || 0}</span>
          <a href={note.file_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-300">
            <ArrowDownToLine className="h-3.5 w-3.5" />
            PDF
          </a>
        </div>
      </div>
    </motion.article>
  );
}
