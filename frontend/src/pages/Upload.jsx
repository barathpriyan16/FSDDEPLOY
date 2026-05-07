import { FileText, Tags, UploadCloud } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button.jsx";
import api from "../services/api.js";

const subjects = ["Computer Science", "Mathematics", "Physics", "Chemistry", "Management", "Data Science", "Other"];

export default function Upload() {
  const [form, setForm] = useState({ title: "", subject: subjects[0], description: "", tags: "" });
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (!file || !form.title || !form.description) {
      setError("Add a title, description, and PDF before uploading.");
      return;
    }
    setLoading(true);
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    payload.append("file", file);
    try {
      const { data } = await api.post("/notes", payload, { headers: { "Content-Type": "multipart/form-data" } });
      navigate(`/app/notes/${data.note.id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">New contribution</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Upload study notes</h1>
        <p className="mt-3 max-w-xl text-slate-600 dark:text-slate-300">Add context-rich PDFs so search and recommendations can understand the material.</p>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); setFile(e.dataTransfer.files?.[0]); }}
          className={`mt-8 grid min-h-80 place-items-center rounded-2xl border-2 border-dashed p-8 text-center transition ${dragging ? "border-indigo-400 bg-indigo-500/10" : "border-slate-300 bg-white/60 dark:border-white/10 dark:bg-white/5"}`}
        >
          <div>
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"><UploadCloud className="h-8 w-8" /></div>
            <h2 className="mt-5 text-xl font-extrabold">{file ? file.name : "Drop your PDF here"}</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">PDF files are uploaded to Cloudinary and indexed for recommendations.</p>
            <label className="mt-5 inline-flex cursor-pointer rounded-2xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white dark:bg-white dark:text-slate-950">
              Browse PDF
              <input type="file" accept="application/pdf" className="sr-only" onChange={(e) => setFile(e.target.files?.[0])} />
            </label>
          </div>
        </div>
      </section>

      <section className="glass rounded-2xl p-6">
        <div className="grid gap-4">
          <label>
            <span className="mb-2 block text-sm font-semibold">Title</span>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="focus-ring w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-white/5" placeholder="Data structures exam revision" />
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold">Subject</span>
            <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="focus-ring w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-white/5">
              {subjects.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold">Description</span>
            <textarea rows="6" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="focus-ring w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-white/5" placeholder="Summarize concepts, chapters, exam relevance, and prerequisites." />
          </label>
          <label>
            <span className="mb-2 flex items-center gap-2 text-sm font-semibold"><Tags className="h-4 w-4" />Tags</span>
            <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="focus-ring w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-white/5" placeholder="algorithms, graphs, revision" />
          </label>
        </div>
        {file && <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5"><FileText className="mb-2 h-5 w-5 text-indigo-600" /><p className="text-sm font-bold">{file.name}</p><p className="text-xs text-slate-500">{Math.round(file.size / 1024)} KB</p></div>}
        {error && <p className="mt-4 rounded-2xl bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-600">{error}</p>}
        <Button loading={loading} className="mt-6 w-full">Publish note</Button>
      </section>
    </form>
  );
}
