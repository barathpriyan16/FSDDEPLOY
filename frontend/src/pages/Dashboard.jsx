import { ArrowUpRight, BookOpen, Download, Heart, Plus, Sparkles, UploadCloud } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import NoteCard from "../components/notes/NoteCard.jsx";
import StatsCard from "../components/notes/StatsCard.jsx";
import Button from "../components/ui/Button.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";
import api from "../services/api.js";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/dashboard").then((res) => setData(res.data)).catch(() => setData({ recent: [], recommended: [], stats: {} }));
  }, []);

  const stats = data?.stats || {};

  return (
    <div className="space-y-6">
      <section className="glass overflow-hidden rounded-2xl p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-indigo-600 dark:text-indigo-300">Command center</p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">Your academic workspace</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-300">
              Track uploads, discover useful material, and jump back into saved study notes from one organized dashboard.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row xl:items-center">
            <Link to="/app/explore">
              <Button variant="secondary" className="w-full sm:w-auto">
                <BookOpen className="h-4 w-4" />
                Explore library
              </Button>
            </Link>
            <Link to="/app/upload">
              <Button className="w-full sm:w-auto">
                <Plus className="h-4 w-4" />
                Upload notes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatsCard label="Uploaded notes" value={stats.uploads || 0} detail="Files contributed to the shared library" icon={UploadCloud} />
        <StatsCard label="Saved notes" value={stats.favorites || 0} detail="Materials in your personal collection" icon={Heart} />
        <StatsCard label="Downloads" value={stats.downloads || 0} detail="Community access events tracked" icon={Download} />
      </section>

      <section className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="glass rounded-2xl p-5 sm:p-6">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Latest resources</p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight">Recently uploaded</h2>
            </div>
            <Link to="/app/explore" className="inline-flex items-center gap-1 text-sm font-bold text-indigo-600 dark:text-indigo-300">
              View all <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          {!data ? (
            <div className="grid gap-4 lg:grid-cols-2"><Skeleton className="h-72" /><Skeleton className="h-72" /></div>
          ) : data.recent.length ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {data.recent.map((note) => <NoteCard key={note.id} note={note} compact />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-8 text-center dark:border-white/10 dark:bg-white/5">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                <UploadCloud className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold">No notes uploaded yet</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">Upload your first PDF to populate the dashboard and unlock recommendations.</p>
              <Link to="/app/upload"><Button className="mt-5">Upload notes</Button></Link>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-indigo-500/10 p-3 text-indigo-600 dark:text-indigo-300"><Sparkles className="h-5 w-5" /></div>
              <div>
                <h2 className="font-extrabold">Recommended</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Based on note similarity</p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {(data?.recommended || []).slice(0, 4).map((note) => (
                <Link key={note.id} to={`/app/notes/${note.id}`} className="block rounded-2xl border border-slate-200 p-4 transition hover:border-indigo-200 hover:bg-indigo-50 dark:border-white/10 dark:hover:bg-white/10">
                  <p className="font-bold">{note.title}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">{note.subject}</p>
                </Link>
              ))}
              {data?.recommended?.length === 0 && <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-500 dark:bg-white/5 dark:text-slate-400">Upload or save notes to train recommendations.</p>}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
