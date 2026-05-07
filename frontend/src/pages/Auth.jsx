import { motion } from "framer-motion";
import { BookOpen, Lock, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button.jsx";
import ThemeToggle from "../components/ui/ThemeToggle.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (!form.email || !form.password || (mode === "register" && !form.name)) {
      setError("Please complete all required fields.");
      return;
    }
    setLoading(true);
    try {
      if (mode === "login") await auth.login({ email: form.email, password: form.password });
      else await auth.register(form);
      navigate("/app");
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-35" />
        <div className="relative flex items-center gap-3 text-xl font-extrabold"><BookOpen className="h-7 w-7" />StudyCloud</div>
        <div className="relative max-w-xl">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-indigo-200">Knowledge, organized</p>
          <h1 className="mt-5 text-5xl font-extrabold tracking-tight">A smarter note library for ambitious students.</h1>
          <p className="mt-5 text-lg leading-8 text-slate-200">Upload trusted material, build a personal library, and let the recommendation engine guide your next revision session.</p>
        </div>
      </div>
      <div className="grid place-items-center px-4 py-12">
        <div className="fixed right-4 top-4"><ThemeToggle /></div>
        <motion.form initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} onSubmit={submit} className="glass w-full max-w-md rounded-2xl p-6 sm:p-8">
          <div className="mb-8">
            <p className="text-sm font-bold text-indigo-600 dark:text-indigo-300">{mode === "login" ? "Welcome back" : "Create your workspace"}</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">{mode === "login" ? "Sign in to StudyCloud" : "Start sharing notes"}</h2>
          </div>
          <div className="space-y-4">
            {mode === "register" && (
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Name</span>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5">
                  <UserRound className="h-4 w-4 text-slate-400" />
                  <input className="w-full bg-transparent text-sm outline-none" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
              </label>
            )}
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Email</span>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5">
                <Mail className="h-4 w-4 text-slate-400" />
                <input type="email" className="w-full bg-transparent text-sm outline-none" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Password</span>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5">
                <Lock className="h-4 w-4 text-slate-400" />
                <input type="password" minLength={6} className="w-full bg-transparent text-sm outline-none" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </div>
            </label>
          </div>
          {error && <p className="mt-4 rounded-2xl bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-600 dark:text-rose-300">{error}</p>}
          <Button loading={loading} className="mt-6 w-full">{mode === "login" ? "Sign in" : "Create account"}</Button>
          <button type="button" onClick={() => setMode(mode === "login" ? "register" : "login")} className="mt-5 w-full text-sm font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-300">
            {mode === "login" ? "New here? Create an account" : "Already have an account? Sign in"}
          </button>
        </motion.form>
      </div>
    </div>
  );
}
