import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="
      relative
      flex
      min-h-screen
      flex-col
      items-center
      justify-center
      overflow-hidden
      bg-gradient-to-br
      from-slate-900
      via-slate-800
      to-emerald-700
      p-10
      text-green
    ">
      <h1 className="text-3xl font-bold mb-4">📚 Exam Prep Hub</h1>
      <p className="mb-6">Choose an exam to get started:</p>
      <ul className="space-y-3">
        <li>
          <Link href="/exam/2016" className="text-blue-500 underline" aria-label="Go to MPSC 2016 Questions">
            ➡️ MPSC 2016 Questions
          </Link>
        </li>
        <li>
          <Link href="/flashcards" className="text-blue-500 underline" aria-label="Go to Flashcard Mode">
            ➡️ Flashcard Mode
          </Link>
        </li>
      </ul>
    </main>
  );
}
