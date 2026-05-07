import { ArrowDownToLine, Bookmark, Trash2, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import NoteCard from "../components/notes/NoteCard.jsx";
import Button from "../components/ui/Button.jsx";
import PageLoader from "../components/ui/PageLoader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

export default function NoteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [note, setNote] = useState(null);
  const [related, setRelated] = useState([]);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/notes/${id}`).then((res) => {
      setNote(res.data.note);
      setRelated(res.data.related || []);
    });
  }, [id]);

  if (!note) return <PageLoader />;

  const isOwner = user?.id === note.user_id;

  async function deleteUploadedNote() {
    const confirmed = window.confirm("Delete this uploaded note permanently? This removes the PDF and its favorites from SQL.");
    if (!confirmed) return;

    setDeleting(true);
    setError("");
    try {
      await api.delete(`/notes/${note.id}`);
      navigate("/app/explore");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete this note.");
      setDeleting(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
      <section className="space-y-5">
        <div className="glass rounded-2xl p-6">
          <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">{note.subject}</span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight">{note.title}</h1>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{note.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button onClick={() => window.open(note.file_url, "_blank")}><ArrowDownToLine className="h-4 w-4" />Download PDF</Button>
            <Button variant="secondary" onClick={() => api.post(`/favorites/${note.id}`)}><Bookmark className="h-4 w-4" />Save</Button>
            {isOwner && (
              <Button variant="secondary" loading={deleting} onClick={deleteUploadedNote} className="border-rose-200 text-rose-600 hover:border-rose-200 hover:bg-rose-50 dark:border-rose-400/20 dark:text-rose-300 dark:hover:bg-rose-500/10">
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            )}
          </div>
          {error && <p className="mt-4 rounded-2xl bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-600 dark:text-rose-300">{error}</p>}
        </div>
        <div className="glass overflow-hidden rounded-2xl p-3">
          <iframe title={note.title} src={note.file_url} className="h-[72vh] w-full rounded-xl border-0 bg-slate-100 dark:bg-slate-900" />
        </div>
      </section>

      <aside className="space-y-5">
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-slate-950 p-3 text-white dark:bg-white dark:text-slate-950"><UserRound className="h-5 w-5" /></div>
            <div>
              <p className="font-extrabold">{note.author_name || "StudyCloud Contributor"}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Uploaded {new Date(note.created_at).toLocaleDateString()}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {(note.tags || []).map((tag) => <span key={tag} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-bold text-slate-500 dark:border-white/10">#{tag}</span>)}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-extrabold tracking-tight">Related notes</h2>
          <div className="space-y-4">
            {related.map((item) => <NoteCard key={item.id} note={item} compact />)}
            {related.length === 0 && <p className="text-sm text-slate-500">No similar notes yet. Upload more material for this subject.</p>}
          </div>
        </div>
      </aside>
    </div>
  );
}
