// src/app/admin/questions/page.tsx
import prisma from "@/lib/prisma";

export default async function QuestionsListPage() {
  const questions = await prisma.question.findMany({
    include: { exam: { include: { year: true } } },
    orderBy: [{ createdAt: "desc" }],
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Questions</h1>
      <table className="min-w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Year</th>
            <th className="border p-2">Exam</th>
            <th className="border p-2">Question</th>
            <th className="border p-2">Correct</th>
          </tr>
        </thead>
        <tbody>
          {questions.map((q) => (
            <tr key={q.id} className="border-b align-top">
              <td className="border p-2">{q.exam.year.year}</td>
              <td className="border p-2">{q.exam.name}</td>
              <td className="border p-2">{q.text}</td>
              <td className="border p-2 font-semibold">{q.correctAnswer}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
