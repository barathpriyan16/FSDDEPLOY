import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Brain, CheckCircle2, CloudUpload, Database, GraduationCap, LogIn, Search, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button.jsx";
import ThemeToggle from "../components/ui/ThemeToggle.jsx";

const features = [
  { icon: CloudUpload, title: "SQL-backed uploads", text: "Store PDF notes and metadata directly in MySQL with clean ownership controls." },
  { icon: Brain, title: "Intelligent discovery", text: "TF-IDF recommendations help students move from one useful note to the next." },
  { icon: ShieldCheck, title: "Secure workspace", text: "JWT authentication, protected routes, owner delete, and saved favorites." }
];

const trending = ["Operating Systems", "DBMS Normalization", "Neural Networks", "React Patterns"];

export default function Landing() {
  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <nav className="fixed left-1/2 top-4 z-40 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 rounded-2xl border border-slate-200/80 bg-white/90 px-3 py-3 shadow-premium backdrop-blur-2xl sm:px-4 dark:border-white/10 dark:bg-slate-950/86">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 font-extrabold tracking-tight text-slate-950 dark:text-white">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950"><BookOpen className="h-5 w-5" /></span>
            StudyCloud
          </Link>
          <div className="hidden items-center gap-6 text-sm font-bold text-slate-600 md:flex dark:text-slate-300">
            <a className="transition hover:text-slate-950 dark:hover:text-white" href="#features">Features</a>
            <a className="transition hover:text-slate-950 dark:hover:text-white" href="#trending">Trending</a>
            <a className="transition hover:text-slate-950 dark:hover:text-white" href="#testimonials">Stories</a>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <Link to="/auth">
              <Button className="h-10 w-10 rounded-xl p-0 sm:h-auto sm:w-auto sm:px-4 sm:py-2">
                <LogIn className="h-4 w-4 sm:hidden" />
                <span className="hidden sm:inline">Launch app</span>
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <header className="relative pt-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_12%,rgba(79,70,229,0.18),transparent_30rem),radial-gradient(circle_at_80%_24%,rgba(14,165,233,0.14),transparent_26rem)]" />
        <div className="section-shell grid min-h-[82vh] items-center gap-12 pb-16 lg:grid-cols-[1fr_0.92fr]">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-extrabold text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-200">
              <Sparkles className="h-4 w-4" />
              Smart academic note sharing for serious study
            </span>
            <h1 className="mt-7 max-w-4xl text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
              Cloud-based collaborative study notes platform
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-700 dark:text-slate-200">
              Upload PDFs, explore subject libraries, save favorites, and get related-note recommendations from a polished student workspace.
            </p>
            <div className="mt-8 flex max-w-xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-premium sm:flex-row sm:items-center dark:border-white/10 dark:bg-slate-900">
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2">
                <Search className="h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400" />
                <input className="min-w-0 flex-1 bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-500 dark:text-white dark:placeholder:text-slate-400" placeholder="Search notes..." />
              </div>
              <Link to="/auth"><Button className="w-full rounded-xl sm:w-auto">Explore</Button></Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              {trending.map((item) => (
                <span key={item} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-200">{item}</span>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.12, duration: 0.65 }} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-premium dark:border-white/10 dark:bg-slate-900">
            <div className="rounded-2xl bg-slate-950 p-5 text-white shadow-glow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-indigo-200">Live recommendation engine</p>
                  <h2 className="mt-2 text-2xl font-extrabold">Related notes</h2>
                </div>
                <Brain className="h-8 w-8 text-indigo-200" />
              </div>
              <div className="mt-8 space-y-3">
                {["Graph theory quick revision", "Dijkstra visual notes", "Discrete math formulas"].map((title, index) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-bold text-white">{title}</p>
                      <span className="text-sm font-extrabold text-indigo-200">{94 - index * 7}%</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-white/10">
                      <div className="h-2 rounded-full bg-indigo-300" style={{ width: `${94 - index * 7}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {["SQL files", "JWT auth", "TF-IDF"].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 text-center text-xs font-bold text-slate-200">{item}</div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      <section id="features" className="section-shell py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-indigo-700 dark:text-indigo-300">Built for review velocity</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">Every workflow students expect, without the clutter.</h2>
          <p className="mt-4 text-base font-medium leading-7 text-slate-700 dark:text-slate-300">A complete full-stack project with the product polish of a modern SaaS dashboard.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium transition hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900">
              <feature.icon className="h-6 w-6 text-indigo-700 dark:text-indigo-300" />
              <h3 className="mt-5 text-lg font-extrabold text-slate-950 dark:text-white">{feature.title}</h3>
              <p className="mt-3 text-sm font-medium leading-6 text-slate-700 dark:text-slate-300">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="trending" className="section-shell py-16">
        <div className="rounded-2xl bg-slate-950 p-8 text-white shadow-premium lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <GraduationCap className="h-8 w-8 text-indigo-200" />
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white">Trending this week</h2>
              <p className="mt-3 font-medium leading-7 text-slate-300">Notes with the strongest recent download and save activity.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {trending.map((item) => <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4 font-bold text-white"><CheckCircle2 className="h-4 w-4 text-indigo-200" />{item}</div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="section-shell grid gap-4 py-16 md:grid-cols-3">
        {["Found a semester of notes in minutes.", "The related-note suggestions actually help.", "Feels cleaner than our LMS."].map((quote) => (
          <blockquote key={quote} className="rounded-2xl border border-slate-200 bg-white p-6 text-lg font-extrabold leading-8 text-slate-950 shadow-premium dark:border-white/10 dark:bg-slate-900 dark:text-white">"{quote}"<p className="mt-4 text-sm font-bold text-slate-600 dark:text-slate-300">Verified student reviewer</p></blockquote>
        ))}
      </section>

      <section className="section-shell pb-20">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-premium dark:border-white/10 dark:bg-slate-900">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <Database className="h-7 w-7 text-indigo-700 dark:text-indigo-300" />
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">Ready to organize your notes?</h2>
              <p className="mt-3 max-w-2xl font-medium leading-7 text-slate-700 dark:text-slate-300">Create an account, upload your first PDF, and build a searchable SQL-backed study library.</p>
            </div>
            <Link to="/auth"><Button className="w-full sm:w-auto">Start studying <ArrowRight className="h-4 w-4" /></Button></Link>
          </div>
        </div>
      </section>

      <footer className="section-shell pb-10">
        <div className="flex flex-col justify-between gap-4 border-t border-slate-200 py-8 text-sm font-semibold text-slate-600 md:flex-row dark:border-white/10 dark:text-slate-300">
          <p>StudyCloud collaborative notes platform</p>
          <Link to="/auth" className="inline-flex items-center gap-2 font-extrabold text-indigo-700 dark:text-indigo-300">Launch workspace <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </footer>
    </div>
  );
}
