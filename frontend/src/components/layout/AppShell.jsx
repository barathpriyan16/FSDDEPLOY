import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronDown, Heart, Home, LogOut, Menu, Search, Settings, UploadCloud, UserRound, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import ThemeToggle from "../ui/ThemeToggle.jsx";

const nav = [
  { to: "/app", icon: Home, label: "Dashboard" },
  { to: "/app/explore", icon: BookOpen, label: "Explore" },
  { to: "/app/upload", icon: UploadCloud, label: "Upload" },
  { to: "/app/favorites", icon: Heart, label: "Favorites" },
  { to: "/app/profile", icon: UserRound, label: "Profile" }
];

function Sidebar({ open, onClose }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200/70 bg-white/95 p-4 shadow-premium backdrop-blur-2xl transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 dark:border-white/10 dark:bg-slate-950/95 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <p className="font-extrabold tracking-tight">StudyCloud</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Academic intelligence</p>
          </div>
        </div>
        <button className="lg:hidden" onClick={onClose} aria-label="Close menu">
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="mt-8 space-y-1">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            end={item.to === "/app"}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-slate-950 text-white shadow-glow dark:bg-white dark:text-slate-950"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
              }`
            }
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
        <p className="text-sm font-bold">{user?.name || "Student"}</p>
        <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
        <button
          onClick={() => {
            logout();
            navigate("/");
          }}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-rose-500"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}

function AccountMenu() {
  const [open, setOpen] = useState(false);
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const initials = (user?.name || "S")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  function signOut() {
    logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((value) => !value)}
        className="focus-ring flex h-11 items-center gap-2 rounded-2xl border border-slate-200 bg-white/85 px-2.5 text-left shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
        aria-label="Open profile menu"
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-slate-950 text-xs font-extrabold text-white dark:bg-white dark:text-slate-950">
          {initials}
        </span>
        <span className="hidden min-w-0 md:block">
          <span className="block max-w-32 truncate text-sm font-bold text-slate-900 dark:text-white">{user?.name || "Student"}</span>
          <span className="block max-w-32 truncate text-xs text-slate-500 dark:text-slate-400">Profile</span>
        </span>
        <ChevronDown className={`hidden h-4 w-4 text-slate-400 transition md:block ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 top-14 z-50 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-premium dark:border-white/10 dark:bg-slate-950"
          >
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
              <p className="font-extrabold text-slate-950 dark:text-white">{user?.name || "Student"}</p>
              <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
            </div>
            <Link
              to="/app/profile"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
            >
              <Settings className="h-4 w-4" />
              View profile
            </Link>
            <button
              onClick={signOut}
              className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-bold text-rose-600 transition hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-500/10"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AppShell() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen lg:flex">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <AnimatePresence>{open && <motion.div className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" onClick={() => setOpen(false)} />}</AnimatePresence>

      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/70 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/72">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
            <button className="rounded-xl p-2 hover:bg-slate-100 lg:hidden dark:hover:bg-white/10" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 dark:border-white/10 dark:bg-white/5">
              <Search className="h-4 w-4 text-slate-400" />
              <input className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" placeholder="Search notes, authors, tags..." />
            </div>
            <ThemeToggle />
            <AccountMenu />
          </div>
        </header>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}
