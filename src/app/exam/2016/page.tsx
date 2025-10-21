"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Mpsc2016Page() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [selected, setSelected] = useState<{ [key: number]: string }>({});

  useEffect(() => {
    const fetchQuestions = async () => {
      const { data, error } = await supabase
        .from("questions")
        .select("*")
        .eq("year", 2016); // ✅ only fetch 2016 questions

      if (error) {
        console.error("Supabase error:", error.message);
      } else {
        console.log("Fetched data:", data);
        setQuestions(data || []);
      }
    };

    fetchQuestions();
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">MPSC 2016 Questions</h1>

      {questions.length === 0 ? (
        <p>No questions found for this year.</p>
      ) : (
        <ul className="space-y-6">
          {questions.map((q, index) => (
            <li key={q.id} className="p-4 border rounded-md">
              {/* Question */}
              <p className="font-medium">
                {index + 1}. {q.question}
              </p>

              {/* Render options from JSON */}
              <ul className="mt-2 space-y-1">
                {q.options &&
                  Object.entries(q.options).map(([key, option]) => (
                    <li key={key}>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`q-${index}`}
                          value={key}
                          checked={selected[index] === key}
                          onChange={() =>
                            setSelected((prev) => ({ ...prev, [index]: key }))
                          }
                        />
                        {key}. {option as string}
                      </label>
                    </li>
                  ))}
              </ul>

              {/* Answer check */}
              {selected[index] && (
                <p
                  className={`mt-2 ${
                    selected[index] === q.answer
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {selected[index] === q.answer
                    ? "✅ Correct!"
                    : `❌ Wrong. Correct answer: ${
                        q.options?.[q.answer] || q.answer
                      }`}
                </p>
              )}

              {/* Explanation */}
              {selected[index] && q.explanation && (
                <p className="mt-2 text-gray-600 italic">
                  Explanation: {q.explanation}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
