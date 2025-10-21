"use client";

import { useState } from "react";
import questions from "@/data/mpsc-2016.json";

export default function FlashcardsPage() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const nextCard = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % questions.length);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-6">Flashcards</h1>
      <div
        className="w-96 h-48 flex items-center justify-center border rounded-lg shadow-md cursor-pointer bg-white"
        onClick={() => setFlipped(!flipped)}
      >
        {!flipped ? (
          <p className="text-lg">{questions[index].question}</p>
        ) : (
          <p className="text-lg text-green-600">
            {questions[index].answer}
          </p>
        )}
      </div>
      <button
        onClick={nextCard}
        className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Next
      </button>
    </main>
  );
}
