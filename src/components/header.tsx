"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Exams", href: "/exams" },
  { label: "Flashcards", href: "/flashcards" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggle = () => setMobileOpen(!mobileOpen);

  return (
    <header className="w-full bg-slate-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="text-2xl font-bold">
          <Link href="/">
            <a className="hover:text-emerald-400 transition">Exam Prep Hub</a>
          </Link>
        </div>
        <nav className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a className="hover:text-emerald-400 transition">{item.label}</a>
            </Link>
          ))}
        </nav>
        <button className="md:hidden" onClick={toggle} aria-label="Toggle menu">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {mobileOpen && (
        <nav className="md:hidden bg-slate-800">
          <ul className="flex flex-col px-6 py-4 space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <a onClick={() => setMobileOpen(false)} className="block text-lg hover:text-emerald-400 transition">
                    {item.label}
                  </a>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
