import { Activity, BookOpen, Heart, UploadCloud } from "lucide-react";
import { useEffect, useState } from "react";
import StatsCard from "../components/notes/StatsCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

export default function Profile() {
  const { user } = useAuth();
  const [data, setData] = useState({ stats: {}, uploads: [] });

  useEffect(() => {
    api.get("/profile").then((res) => setData(res.data)).catch(() => {});
  }, []);

  return (
    <div className="space-y-8">
      <section className="glass rounded-2xl p-6">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">Student profile</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">{user?.name}</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">{user?.email}</p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <StatsCard label="Uploads" value={data.stats.uploads || 0} detail="Published notes" icon={UploadCloud} />
        <StatsCard label="Favorites" value={data.stats.favorites || 0} detail="Saved notes" icon={Heart} />
        <StatsCard label="Activity" value={data.stats.activity || 0} detail="Recent actions" icon={Activity} />
      </section>

      <section className="glass rounded-2xl p-6">
        <div className="mb-5 flex items-center gap-3">
          <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-300" />
          <h2 className="text-2xl font-extrabold tracking-tight">Upload history</h2>
        </div>
        <div className="divide-y divide-slate-200 dark:divide-white/10">
          {(data.uploads || []).map((note) => (
            <div key={note.id} className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-bold">{note.title}</p>
                <p className="text-sm text-slate-500">{note.subject}</p>
              </div>
              <p className="text-sm font-semibold text-slate-500">{new Date(note.created_at).toLocaleDateString()}</p>
            </div>
          ))}
          {data.uploads?.length === 0 && <p className="py-10 text-center text-sm text-slate-500">Your published notes will appear here.</p>}
        </div>
      </section>
    </div>
  );
}
