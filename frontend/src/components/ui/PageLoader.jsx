import { motion } from "framer-motion";

export default function PageLoader() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 1.4, repeat: Infinity }}
        className="glass rounded-2xl px-6 py-4 text-sm font-semibold"
      >
        Preparing your study workspace
      </motion.div>
    </div>
  );
}
