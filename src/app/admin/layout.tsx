// src/app/admin/layout.tsx

import Link from "next/link";
import React from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow p-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
        </div>
      </header>
      <div className="max-w-4xl mx-auto flex mt-6">
        <nav className="w-1/4 space-y-4 p-4 bg-white rounded shadow-sm">
          <Link href="/admin" className="block text-blue-600 hover:underline">
            Dashboard
          </Link>
          <Link href="/admin/add-question" className="block text-blue-600 hover:underline">
            Add a Question
          </Link>
          <Link href="/admin/questions" className="block text-blue-600 hover:underline">
            View All Questions
          </Link>
        </nav>
        <main className="flex-1 p-4 bg-white rounded shadow-sm ml-6">
          {children}
        </main>
      </div>
    </div>
  );
}
