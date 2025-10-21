import { BookOpen, Layers } from "lucide-react";

export interface PastPaperItem {
  year: string;
  description: string;
}

export interface PastPaperListProps {
  items: PastPaperItem[];
}

export function PastPaperList({ items }: PastPaperListProps) {
  return (
    <div className="rounded-2xl bg-slate-900/40 p-6 shadow-inner shadow-black/40">
      <div className="mb-4 flex items-center gap-3 text-emerald-200">
        <BookOpen className="h-6 w-6" />
        <h2 className="text-lg font-semibold uppercase tracking-wide">Past Papers</h2>
      </div>

      <ul className="space-y-4">
        {items.map(({ year, description }) => (
          <li
            key={year}
            className="rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-emerald-200/60 hover:bg-emerald-500/10"
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl font-semibold">{year}</span>
              <Layers className="h-5 w-5 text-emerald-200" />
            </div>
            <p className="mt-2 text-sm text-slate-100/80">{description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}