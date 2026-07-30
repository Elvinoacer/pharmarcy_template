"use client";

import { FormEvent, useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
  }

  if (done) {
    return (
      <div className="mt-4 rounded-2xl border border-emerald-300/30 bg-emerald-400/10 px-4 py-4 text-sm text-emerald-100">
        You&apos;re on the list — we&apos;ll ping{" "}
        <span className="font-semibold text-white">{email}</span> when delivery opens near you.
      </div>
    );
  }

  return (
    <form className="mt-4 flex flex-col gap-2 sm:flex-row" onSubmit={onSubmit}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@email.com"
        className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-teal-300/50 focus:ring-2 focus:ring-teal-300/20"
      />
      <button
        type="submit"
        className="rounded-full bg-gradient-to-r from-amber-300 to-amber-400 px-5 py-3 text-sm font-bold text-[#3b2a05] transition hover:brightness-105"
      >
        Notify me
      </button>
    </form>
  );
}
