import { FileSearch } from "lucide-react";
import Button from "./Button.jsx";

export default function EmptyState({ title, description, action, onAction }) {
  return (
    <div className="glass flex min-h-72 flex-col items-center justify-center rounded-2xl p-8 text-center">
      <div className="mb-4 rounded-2xl bg-indigo-500/10 p-4 text-indigo-600 dark:text-indigo-300">
        <FileSearch className="h-8 w-8" />
      </div>
      <h3 className="text-xl font-bold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
      {action && (
        <Button className="mt-6" onClick={onAction}>
          {action}
        </Button>
      )}
    </div>
  );
}
