// src/app/admin/add-question/page.tsx
"use client";

import { useState } from "react";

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
    <div className="max-w-xl mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-4">Add Question</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="year"
          type="number"
          placeholder="Year"
          className="border p-2 w-full"
          value={form.year}
          onChange={update("year")}
          required
        />

        <div className="flex items-center gap-2">
          <input
            name="examName"
            placeholder="Exam Name (e.g., MCS 2025)"
            className="border p-2 w-full"
            value={form.examName}
            onChange={update("examName")}
            required
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={autoSlug}
              onChange={() => setAutoSlug(v => !v)}
            />
            Auto-slug
          </label>
        </div>

        <input
          name="examSlug"
          placeholder="Exam Slug (e.g., mcs-2025)"
          className="border p-2 w-full"
          value={form.examSlug}
          onChange={update("examSlug")}
          required
        />

        <textarea
          name="text"
          placeholder="Question Text"
          className="border p-2 w-full min-h-[120px]"
          value={form.text}
          onChange={update("text")}
          required
        />

        <input name="optionA" placeholder="Option A" className="border p-2 w-full"
          value={form.optionA} onChange={update("optionA")} required />
        <input name="optionB" placeholder="Option B" className="border p-2 w-full"
          value={form.optionB} onChange={update("optionB")} required />
        <input name="optionC" placeholder="Option C" className="border p-2 w-full"
          value={form.optionC} onChange={update("optionC")} required />
        <input name="optionD" placeholder="Option D" className="border p-2 w-full"
          value={form.optionD} onChange={update("optionD")} required />

        <select
          name="correctAnswer"
          className="border p-2 w-full"
          value={form.correctAnswer}
          onChange={update("correctAnswer")}
        >
          <option value="A">Correct: A</option>
          <option value="B">Correct: B</option>
          <option value="C">Correct: C</option>
          <option value="D">Correct: D</option>
        </select>

        {/* New fields */}
        <input
          name="subject"
          placeholder="Subject (e.g., Math)"
          className="border p-2 w-full"
          value={form.subject ?? ""}
          onChange={update("subject")}
        />

        <input
          name="type"
          placeholder="Question Type (e.g., MCQ)"
          className="border p-2 w-full"
          value={form.type ?? ""}
          onChange={update("type")}
        />

        <input
          name="tags"
          placeholder="Tags (comma separated)"
          className="border p-2 w-full"
          value={form.tags ?? ""}
          onChange={update("tags")}
        />

        <input
          name="difficulty"
          type="number"
          placeholder="Difficulty (1-5)"
          min="1" max="5"
          className="border p-2 w-full"
          value={form.difficulty ?? ""}
          onChange={update("difficulty")}
        />

        <textarea
          name="explanation"
          placeholder="Explanation of the correct answer"
          className="border p-2 w-full min-h-[80px]"
          value={form.explanation ?? ""}
          onChange={update("explanation")}
        />

        <button
          className="bg-blue-600 text-white p-2 w-full rounded disabled:opacity-60"
          disabled={submitting}
          type="submit"
        >
          {submitting ? "Submitting…" : "Submit Question"}
        </button>
      </form>

      {message && (
        <div className={`mt-4 ${message.ok ? "text-green-600" : "text-red-600"}`}>
          {message.text}
        </div>
      )}
    </div>
  );
}
