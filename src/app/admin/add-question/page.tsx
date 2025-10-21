// src/app/admin/add-question/page.tsx
"use client";

import { useEffect, useState } from "react";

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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    const yearInt = Number(form.year);

    if (!Number.isInteger(yearInt)) {
      setMessage({ ok: false, text: "Year must be a valid integer (e.g., 2025)." });
      return;
    }

    const payload: any = {
      year: yearInt,
      examSlug: form.examSlug.trim(),
      examName: form.examName.trim(),
      text: form.text.trim(),
      optionA: form.optionA.trim(),
      optionB: form.optionB.trim(),
      optionC: form.optionC.trim(),
      optionD: form.optionD.trim(),
      correctAnswer: form.correctAnswer,
      explanation: form.explanation?.trim(),
      type: form.type?.trim(),
      subject: form.subject?.trim(),
      tags: form.tags ? form.tags.split(",").map(t => t.trim()) : [],
      difficulty: form.difficulty ? Number(form.difficulty) : null,
    };

    try {
      setSubmitting(true);
      const res = await fetch("/api/admin/addQuestion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage({ ok: false, text: data?.error || "Failed to add question." });
        return;
      }

      setMessage({ ok: true, text: "✅ Question added successfully!" });
      setForm(initialForm);
      setAutoSlug(true);
    } catch (err: any) {
      setMessage({ ok: false, text: err?.message || "Network error." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto mt-8 max-w-4xl px-4 pb-16">
      <header className="mb-10 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Add a New Question
          </h1>
          <p className="mt-2 max-w-xl text-sm text-slate-500">
            Provide the exam details and question content below. Fields marked with
            <span className="font-semibold text-rose-500"> *</span> are required.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-medium text-blue-700">
          <span className="inline-flex h-2 w-2 rounded-full bg-blue-500" aria-hidden />
          Draft in progress
        </div>
      </header>

      {message && (
        <div
          className={`mb-10 flex items-start gap-3 rounded-lg border-l-4 px-4 py-3 text-sm shadow-sm ${
            message.ok
              ? "border-emerald-400 bg-emerald-50 text-emerald-700"
              : "border-rose-400 bg-rose-50 text-rose-700"
          }`}
        >
          <span className="mt-0.5 text-lg" aria-hidden>
            {message.ok ? "✅" : "⚠️"}
          </span>
          <p>{message.text}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-10">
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
                    {label}<span className="text-rose-500"> *</span>
                  </label>
                  <input
                    id={key}
                    name={key}
                    placeholder={`${label} text`}
                    className={INPUT_CLASS}
                    value={form[key]}
                    onChange={update(key)}
                    required
                  />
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
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={submitting}
            type="submit"
          >
            {submitting ? "Submitting…" : "Publish question"}
          </button>
        </div>
      </form>
    </div>
  );
}
