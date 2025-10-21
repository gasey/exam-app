"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const sp = useSearchParams();
  const rawCb = sp.get("callbackUrl") || "/admin";
  // if callback is an API endpoint, send them to a real page instead
  const callbackUrl = rawCb.startsWith("/api/") ? "/admin/add-question" : rawCb;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await signIn("credentials", {
      redirect: true,
      callbackUrl,
      email,
      password,
    });
    // NextAuth handles redirects; no manual handling needed.
  }

  return (
    <form onSubmit={onSubmit} className="max-w-sm p-4">
      <h1 className="text-xl font-bold mb-3">Admin Login</h1>
      <input className="border p-2 w-full mb-2" placeholder="Email"
             value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="border p-2 w-full mb-4" type="password" placeholder="Password"
             value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="bg-black text-white p-2 w-full rounded">Sign In</button>
    </form>
  );
}
