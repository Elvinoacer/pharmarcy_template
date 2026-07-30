"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Message = {
  id: string;
  role: "user" | "ai";
  text: string;
};

const QUICK_PROMPTS = [
  "Can I take ibuprofen with my blood pressure meds?",
  "When should I refill my prescription?",
  "What helps with seasonal allergies?",
  "Is this safe while breastfeeding?",
];

const RESPONSES: Record<string, string> = {
  default:
    "I've reviewed your question against our clinical knowledge base. Based on common guidelines, I recommend speaking with a licensed pharmacist for personalized advice — but here's what I can share: always check interactions, follow dosing on the label, and never double-dose. Want me to connect you with a pharmacist now?",
  ibuprofen:
    "Great question. Ibuprofen (NSAIDs) can sometimes reduce the effectiveness of certain blood pressure medications and may raise blood pressure slightly. If you're on ACE inhibitors, ARBs, or diuretics, check with your pharmacist first. I can flag this for a same-day consult — shall I?",
  refill:
    "Most maintenance prescriptions can be refilled when ~75% of the days' supply is used. Aether AI watches your refill window and can auto-request when you're due. Share your medication name and I'll estimate your next eligible date.",
  allergies:
    "For seasonal allergies, non-drowsy antihistamines (like loratadine or cetirizine) are first-line for many adults. Saline rinses and HEPA filtration help too. If symptoms include wheezing or facial swelling, seek care immediately. Want product options available at your nearest Aether location?",
  breastfeeding:
    "Many medications are compatible with breastfeeding, but it depends on the specific drug, dose, and infant age. I can cross-check against lactation safety databases — tell me the medication name and I'll walk you through what the evidence says, then confirm with a pharmacist.",
};

function matchResponse(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("ibuprofen") || q.includes("blood pressure")) return RESPONSES.ibuprofen;
  if (q.includes("refill") || q.includes("prescription")) return RESPONSES.refill;
  if (q.includes("allerg")) return RESPONSES.allergies;
  if (q.includes("breast") || q.includes("nurs") || q.includes("safe while"))
    return RESPONSES.breastfeeding;
  return RESPONSES.default;
}

export default function AiChat({
  embedded = false,
  initialOpen = false,
}: {
  embedded?: boolean;
  initialOpen?: boolean;
}) {
  const [open, setOpen] = useState(initialOpen || embedded);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "ai",
      text: "Hi, I'm Aether AI — your 24/7 pharmacy guide. Ask about meds, refills, interactions, or symptoms. I'm not a doctor, but I'll get you clear answers fast.",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (open && !embedded) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [open, embedded]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);

    const delay = 900 + Math.random() * 900;
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: `a-${Date.now()}`,
          role: "ai",
          text: matchResponse(trimmed),
        },
      ]);
      setTyping(false);
    }, delay);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  const panel = (
    <div
      className={`flex flex-col overflow-hidden ${
        embedded
          ? "h-full min-h-[520px] rounded-3xl border border-white/60 shadow-[0_24px_80px_rgba(8,40,32,0.12)]"
          : "h-[min(640px,78vh)] w-[min(400px,calc(100vw-2rem))] rounded-3xl shadow-[0_28px_80px_rgba(8,40,32,0.28)]"
      } bg-white`}
    >
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#084c3f] via-[#0d6e5a] to-[#0f766e] px-5 py-4 text-white">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-teal-300/20 blur-2xl" />
        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="ai-pulse relative flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M12 3c-1.5 3.5-4 5.5-7.5 6.5C8 10.5 10.5 12.5 12 16c1.5-3.5 4-5.5 7.5-6.5C16 8.5 13.5 6.5 12 3Z"
                  fill="#5eead4"
                  stroke="#99f6e4"
                  strokeWidth="1"
                />
                <circle cx="12" cy="19" r="1.5" fill="#fcd34d" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide">Aether AI</p>
              <p className="flex items-center gap-1.5 text-xs text-teal-100/90">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_#6ee7b7]" />
                Online · Clinical knowledge base synced
              </p>
            </div>
          </div>
          {!embedded && (
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
              aria-label="Close chat"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          )}
        </div>
        <div className="relative mt-3 flex items-center gap-2 rounded-xl bg-black/15 px-3 py-1.5 text-[11px] font-medium text-teal-50/90 ring-1 ring-white/10">
          <span className="font-mono text-teal-200">AI</span>
          <span className="opacity-70">·</span>
          <span>Guidance only — always verify critical decisions with a pharmacist</span>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-scroll flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-[#f3faf7] to-white px-4 py-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                m.role === "user"
                  ? "rounded-br-md bg-[#0d6e5a] text-white shadow-md shadow-teal-900/15"
                  : "rounded-bl-md border border-teal-900/5 bg-white text-[#0c1a14] shadow-sm"
              }`}
            >
              {m.role === "ai" && (
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-teal-700/70">
                  Aether AI
                </p>
              )}
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-teal-900/5 bg-white px-4 py-3 shadow-sm">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      <div className="flex gap-2 overflow-x-auto border-t border-teal-900/5 bg-white px-3 py-2.5 scrollbar-none">
        {QUICK_PROMPTS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => send(p)}
            className="shrink-0 rounded-full border border-teal-800/10 bg-[#e6f4ef] px-3 py-1.5 text-[11px] font-medium text-[#084c3f] transition hover:border-teal-700/25 hover:bg-teal-100"
          >
            {p.length > 36 ? p.slice(0, 34) + "…" : p}
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={onSubmit} className="border-t border-teal-900/5 bg-white p-3">
        <div className="flex items-center gap-2 rounded-2xl border border-teal-900/10 bg-[#f6f8f5] px-3 py-1.5 focus-within:border-teal-600/40 focus-within:ring-2 focus-within:ring-teal-500/15">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about meds, refills, interactions…"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#0c1a14] outline-none placeholder:text-[#5a6b62]/70"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0d6e5a] to-[#084c3f] text-white transition enabled:hover:scale-105 disabled:opacity-40"
            aria-label="Send message"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );

  if (embedded) return panel;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="animate-fade-up origin-bottom-right">{panel}</div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="ai-pulse group relative flex h-14 items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#084c3f] to-[#0d6e5a] pl-2 pr-5 text-white shadow-[0_16px_40px_rgba(13,110,90,0.45)] transition hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(13,110,90,0.55)]"
        aria-label={open ? "Close Aether AI" : "Open Aether AI"}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/20">
          {open ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M12 3c-1.5 3.5-4 5.5-7.5 6.5C8 10.5 10.5 12.5 12 16c1.5-3.5 4-5.5 7.5-6.5C16 8.5 13.5 6.5 12 3Z"
                fill="#5eead4"
              />
            </svg>
          )}
        </span>
        <span className="text-sm font-semibold tracking-wide">
          {open ? "Close" : "Ask Aether AI"}
        </span>
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-70" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-amber-400 ring-2 ring-white" />
          </span>
        )}
      </button>
    </div>
  );
}
