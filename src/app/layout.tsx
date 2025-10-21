// src/app/layout.tsx
import type { Metadata } from "next";
import Link from "next/link";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "My Exam Paper App",
  description: "An app for old question papers, contact, about, etc.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="bg-gray-100 p-4">
          <nav className="space-x-4">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/old-questions">Old Question Papers</Link>
          </nav>
        </header>

        <main className="main-content p-4">{children}</main>
      </body>
    </html>
  );
}
