import { type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export interface HeaderAction {
  href: string;
  label: string;
}

export interface IntroHeaderProps {
  eyebrow: string;
  eyebrowIcon?: ReactNode;
  title: string;
  subtitle: string;
  description: string;
  primaryAction: HeaderAction;
  secondaryAction?: HeaderAction;
}

export function IntroHeader({
  eyebrow,
  eyebrowIcon,
  title,
  subtitle,
  description,
  primaryAction,
  secondaryAction,
}: IntroHeaderProps) {
  return (
    <header className="flex-1 space-y-6 text-center md:text-left">
      <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-4 py-1 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-100">
        {eyebrowIcon}
        {eyebrow}
      </div>

      <h1 className="text-4xl font-bold leading-tight md:text-5xl">
        {title}
        <span className="block text-lg font-medium text-emerald-100 md:text-xl">
          {subtitle}
        </span>
      </h1>

      <p className="text-base text-slate-100/80 md:text-lg">{description}</p>

      <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
        <Link
          to={primaryAction.href}
          className="group inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-base font-semibold text-slate-900 shadow-lg shadow-emerald-900/30 transition hover:translate-y-[-2px] hover:bg-emerald-300"
        >
          {primaryAction.label}
          <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </Link>

        {secondaryAction ? (
          <Link
            to={secondaryAction.href}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-300/60 px-6 py-3 text-base font-semibold text-emerald-100 transition hover:border-white hover:bg-white/10"
          >
            {secondaryAction.label}
          </Link>
        ) : null}
      </div>
    </header>
  );
}
