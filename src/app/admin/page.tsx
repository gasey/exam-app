// src/app/admin/page.tsx

import React from "react";

export default function AdminDashboardPage() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Welcome to the Admin Dashboard</h2>
      <p className="mb-4">
        Use the navigation links on the left to add new questions or view existing ones.
      </p>
      <ul className="list-disc pl-5 text-gray-700">
        <li>➤ Add a new MCQ question to the database.</li>
        <li>➤ View, edit or delete existing questions.</li>
        <li>➤ Filter questions by Year or Exam.</li>
      </ul>
    </div>
  );
}
