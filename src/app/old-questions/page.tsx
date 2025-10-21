import Link from "next/link";

const years = [2016, 2017, 2018, 2019, 2020];

export default function YearsPage() {
  return (
    <main className="p-4">
      <h1 className="text-3xl font-bold mb-4">Old Question Papers</h1>
      <ul className="list-disc ml-5 space-y-2">
        {years.map(year => (
          <li key={year}>
            <Link href={`/old-questions/${year}`} className="text-blue-500 underline">
              {year}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
