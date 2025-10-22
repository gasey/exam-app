// src/app/admin/add-question/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";

type FormState = {
  year: string;
  examSlug: string;
  examName: string;
  text: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: "A" | "B" | "C" | "D";
  explanation?: string;
  type?: string;
  subject?: string;
  tags?: string;
  difficulty?: string;
};

type QuestionPayload = {
  year: number;
  examSlug: string;
  examName: string;
  text: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: FormState["correctAnswer"];
  explanation?: string;
  type?: string;
  subject?: string;
  tags: string[];
  difficulty: number | null;
};

const initialForm: FormState = {
  year: "",
  examSlug: "",
  examName: "",
  text: "",
  optionA: "",
  optionB: "",
  optionC: "",
  optionD: "",
  correctAnswer: "A",
  explanation: "",
  type: "",
  subject: "",
  tags: "",
  difficulty: "",
};

const LABEL_CLASS = "block text-sm font-medium text-slate-700";
const INPUT_CLASS =
  "mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";
const SECTION_CLASS =
  "rounded-xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm";

const REQUIRED_FIELDS: (keyof FormState)[] = [
  "year",
  "examSlug",
  "examName",
  "text",
  "optionA",
  "optionB",
  "optionC",
  "optionD",
];

function parseTags(value?: string): string[] {
  return (
    value
      ?.split(",")
      .map((tag) => tag.trim())
      .filter(Boolean) ?? []
  );
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function AddQuestionPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [autoSlug, setAutoSlug] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const requiredCompletion = useMemo(() => {
    const completed = REQUIRED_FIELDS.filter((field) => form[field]?.trim().length).length;
    return Math.round((completed / REQUIRED_FIELDS.length) * 100);
  }, [form]);

  const summary = useMemo(
    () => ({
      examName: form.examName.trim() || "Untitled exam",
      year: form.year.trim() || "Year TBD",
      subject: form.subject?.trim() || "General subject",
      tags: parseTags(form.tags).slice(0, 6),
    }),
    [form.examName, form.year, form.subject, form.tags],
  );

  const update =
    (name: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = e.target.value;
      setForm((prev) => {
        const next = { ...prev, [name]: value };
        if (autoSlug && name === "examName") {
          next.examSlug = slugify(value);
        }
        return next;
      });
    };

  useEffect(() => {
    if (!autoSlug) return;
    setForm((prev) => ({
      ...prev,
      examSlug: slugify(prev.examName),
    }));
  }, [autoSlug]);

  const handleShortcutSubmit = (event: React.KeyboardEvent<HTMLFormElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      const { currentTarget } = event;
      if (typeof currentTarget.requestSubmit === "function") {
        currentTarget.requestSubmit();
      } else {
        currentTarget.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
      }
    }
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    const yearInt = Number(form.year);

    if (!Number.isInteger(yearInt) || yearInt <= 0) {
      setMessage({ ok: false, text: "Year must be a valid integer (e.g., 2025)." });
      return;
    }

    const difficultyNumber = form.difficulty ? Number(form.difficulty) : null;
    if (
      form.difficulty &&
      (!Number.isInteger(difficultyNumber) || difficultyNumber < 1 || difficultyNumber > 5)
    ) {
      setMessage({ ok: false, text: "Difficulty must be an integer between 1 and 5." });
      return;
    }

    const tags = parseTags(form.tags);

    const payload: QuestionPayload = {
      year: yearInt,
      examSlug: form.examSlug.trim(),
      examName: form.examName.trim(),
      text: form.text.trim(),
      optionA: form.optionA.trim(),
      optionB: form.optionB.trim(),
      optionC: form.optionC.trim(),
      optionD: form.optionD.trim(),
      correctAnswer: form.correctAnswer,
      explanation: form.explanation?.trim() || undefined,
      type: form.type?.trim() || undefined,
      subject: form.subject?.trim() || undefined,
      tags,
      difficulty: difficultyNumber,
    };

    try {
      setSubmitting(true);
      const res = await fetch("/api/admin/addQuestion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };

      if (!res.ok) {
        setMessage({ ok: false, text: data?.error || "Failed to add question." });
        return;
      }

      setMessage({ ok: true, text: "Question added successfully." });
      setForm(initialForm);
      setAutoSlug(true);
    } catch (error: unknown) {
      const text = error instanceof Error ? error.message : "Network error.";
      setMessage({ ok: false, text });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto mt-8 max-w-6xl px-4 pb-16">
      <header className="mb-10 flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-blue-500">Administration</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            Create a new exam question
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-500">
            Provide clear metadata, question content, and supporting details below. Required fields are labelled with
            <span className="font-semibold text-rose-500"> *</span>.
          </p>
        </div>
        <div className="inline-flex items-center gap-3 rounded-full bg-blue-50 px-4 py-2 text-xs font-medium text-blue-700">
          <span className="inline-flex h-2 w-2 rounded-full bg-blue-500" aria-hidden />
          All changes stay local until submitted
        </div>
      </header>

      {message && (
        <div
          role="status"
          aria-live="polite"
          className={`mb-10 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-sm ${
            message.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          <span className="mt-0.5 text-lg" aria-hidden>
            {message.ok ? "✅" : "⚠️"}
          </span>
          <div>
            <p className="font-medium">{message.ok ? "Question saved" : "Unable to save"}</p>
            <p className="mt-1 text-xs text-slate-600">{message.text}</p>
          </div>
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
        <form onSubmit={handleSubmit} onKeyDown={handleShortcutSubmit} className="space-y-10">
          <section className={SECTION_CLASS}>
            <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Exam information</h2>
                <p className="text-sm text-slate-500">Capture the core metadata that identifies the exam session.</p>
              </div>
              <label htmlFor="autoSlug" className="flex items-center gap-3 text-sm font-medium text-slate-600">
                <input
                  id="autoSlug"
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  checked={autoSlug}
                  onChange={() => setAutoSlug((prev) => !prev)}
                />
                Sync slug with exam name
              </label>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="year" className={LABEL_CLASS}>
                  Exam year<span className="text-rose-500"> *</span>
                </label>
                <input
                  id="year"
                  name="year"
                  type="number"
                  inputMode="numeric"
                  placeholder="e.g. 2025"
                  className={INPUT_CLASS}
                  value={form.year}
                  onChange={update("year")}
                  required
                />
              </div>

              <div>
                <label htmlFor="examName" className={LABEL_CLASS}>
                  Exam name<span className="text-rose-500"> *</span>
                </label>
                <input
                  id="examName"
                  name="examName"
                  placeholder="MCS 2025"
                  className={INPUT_CLASS}
                  value={form.examName}
                  onChange={update("examName")}
                  required
                />
              </div>

              <div>
                <label htmlFor="examSlug" className={LABEL_CLASS}>
                  Exam slug<span className="text-rose-500"> *</span>
                </label>
                <input
                  id="examSlug"
                  name="examSlug"
                  placeholder="mcs-2025"
                  className={INPUT_CLASS}
                  value={form.examSlug}
                  onChange={update("examSlug")}
                  required
                  aria-describedby="examSlug-help"
                  pattern="[a-z0-9-]+"
                  title="Use lowercase letters, numbers, and hyphens only"
                />
                <p id="examSlug-help" className="mt-1 text-xs text-slate-500">
                  Used in URLs and API lookups. Keep it unique and lowercase.
                </p>
              </div>

              <div>
                <label htmlFor="subject" className={LABEL_CLASS}>
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  placeholder="e.g. Mathematics"
                  className={INPUT_CLASS}
                  value={form.subject ?? ""}
                  onChange={update("subject")}
                />
              </div>

              <div>
                <label htmlFor="type" className={LABEL_CLASS}>
                  Question type
                </label>
                <input
                  id="type"
                  name="type"
                  placeholder="Multiple choice"
                  className={INPUT_CLASS}
                  value={form.type ?? ""}
                  onChange={update("type")}
                />
              </div>

              <div>
                <label htmlFor="difficulty" className={LABEL_CLASS}>
                  Difficulty (1-5)
                </label>
                <input
                  id="difficulty"
                  name="difficulty"
                  type="number"
                  min="1"
                  max="5"
                  placeholder="3"
                  className={INPUT_CLASS}
                  value={form.difficulty ?? ""}
                  onChange={update("difficulty")}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="tags" className={LABEL_CLASS}>
                  Tags
                </label>
                <input
                  id="tags"
                  name="tags"
                  placeholder="algebra, functions, calculus"
                  className={INPUT_CLASS}
                  value={form.tags ?? ""}
                  onChange={update("tags")}
                  aria-describedby="tags-help"
                />
                <p id="tags-help" className="mt-1 text-xs text-slate-500">
                  Separate each tag with a comma to improve filtering and search.
                </p>
              </div>
            </div>
          </section>

          <section className={SECTION_CLASS}>
            <div className="border-b border-slate-200 pb-4">
              <h2 className="text-lg font-semibold text-slate-900">Question content</h2>
              <p className="mt-1 text-sm text-slate-500">Write the prompt and supply each answer choice.</p>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <label htmlFor="text" className={LABEL_CLASS}>
                  Question text<span className="text-rose-500"> *</span>
                </label>
                <textarea
                  id="text"
                  name="text"
                  placeholder="Enter the question exactly as it should appear to candidates."
                  className={`${INPUT_CLASS} min-h-[140px] resize-y whitespace-pre-wrap`}
                  value={form.text}
                  onChange={update("text")}
                  required
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {([
                  ["optionA", "Option A"],
                  ["optionB", "Option B"],
                  ["optionC", "Option C"],
                  ["optionD", "Option D"],
                ] as const).map(([key, label]) => (
                  <div key={key}>
                    <label htmlFor={key} className={LABEL_CLASS}>
                      {label}
                      <span className="text-rose-500"> *</span>
                    </label>
                    <input
                      id={key}
                      name={key}
                      placeholder={`${label} text`}
                      className={INPUT_CLASS}
                      value={form[key]}
                      onChange={update(key)}
                      required
                      aria-describedby={`${key}-help`}
                    />
                    <p id={`${key}-help`} className="mt-1 text-xs text-slate-500">
                      Provide the exact wording as it should appear to candidates.
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="correctAnswer" className={LABEL_CLASS}>
                    Correct answer<span className="text-rose-500"> *</span>
                  </label>
                  <select
                    id="correctAnswer"
                    name="correctAnswer"
                    className={`${INPUT_CLASS} cursor-pointer`}
                    value={form.correctAnswer}
                    onChange={update("correctAnswer")}
                  >
                    <option value="A">Option A</option>
                    <option value="B">Option B</option>
                    <option value="C">Option C</option>
                    <option value="D">Option D</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="explanation" className={LABEL_CLASS}>
                    Explanation
                  </label>
                  <textarea
                    id="explanation"
                    name="explanation"
                    placeholder="Provide a short rationale to support the correct answer."
                    className={`${INPUT_CLASS} min-h-[110px] resize-y`}
                    value={form.explanation ?? ""}
                    onChange={update("explanation")}
                    aria-describedby="explanation-help"
                  />
                  <p id="explanation-help" className="mt-1 text-xs text-slate-500">
                    Share why the selected option is correct to help learners review mistakes.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={() => {
                setForm(initialForm);
                setAutoSlug(true);
                setMessage(null);
              }}
              className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:border-slate-400 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
              disabled={submitting}
            >
              Clear form
            </button>
            <button
              className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={submitting}
              type="submit"
            >
              {submitting ? (
                <>
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/60 border-t-transparent" aria-hidden />
                  Submitting…
                </>
              ) : (
                <>
                  <span aria-hidden>Publish question</span>
                  <span className="text-xs font-normal text-white/70">⌘⏎</span>
                </>
              )}
            </button>
          </div>
        </form>

        <aside className="space-y-6">
          <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 text-sm shadow-sm">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-100/50 blur-2xl" aria-hidden />
            <div className="absolute -bottom-6 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-indigo-100/60 blur-2xl" aria-hidden />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-500">Overview</p>
              <h2 className="mt-2 text-lg font-semibold text-slate-900">Submission summary</h2>
              <p className="mt-1 text-xs text-slate-500">
                Review the key details before publishing. This panel updates as you type.
              </p>

              <dl className="mt-6 space-y-4">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Exam</dt>
                  <dd className="text-sm font-medium text-slate-900">
                    {summary.examName} <span className="text-slate-400">•</span> {summary.year}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Subject</dt>
                  <dd className="text-sm text-slate-700">{summary.subject}</dd>
                </div>
                {summary.tags && summary.tags.length > 0 && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Tags</dt>
                    <dd className="mt-1 flex flex-wrap gap-2">
                      {summary.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full bg-white/70 px-2.5 py-1 text-xs font-medium text-blue-700 shadow-sm ring-1 ring-blue-100"
                        >
                          #{tag}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                  <span>Required fields completed</span>
                  <span>{requiredCompletion}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all"
                    style={{ width: `${requiredCompletion}%` }}
                    role="progressbar"
                    aria-valuenow={requiredCompletion}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuetext={`${requiredCompletion}% complete`}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-5 text-xs text-slate-500 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-base" aria-hidden>
                💡
              </span>
              <p>
                Tip: Press <kbd className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[0.65rem] font-semibold text-slate-600">Tab</kbd>
                to move between fields quickly. When ready, submit with <kbd className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[0.65rem] font-semibold text-slate-600">⌘⏎</kbd> or
                <kbd className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[0.65rem] font-semibold text-slate-600">Ctrl+Enter</kbd>.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-base" aria-hidden>
                ✅
              </span>
              <p>Double-check the correct answer and explanation to keep the review team efficient.</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-base" aria-hidden>
                🔒
              </span>
              <p>Your draft stays on this device until you submit it to the database.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
