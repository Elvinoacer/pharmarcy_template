"use client";

import { useEffect, useState } from "react";

const STEPS = [
  { label: "Capturing label…", detail: "OCR pipeline online" },
  { label: "Reading NDC code…", detail: "Drug identifier matched" },
  { label: "Checking interactions…", detail: "Cross-ref 12 active meds" },
  { label: "Generating guidance…", detail: "Clinical summary ready" },
];

export default function AiScanner() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (step >= STEPS.length) {
      setDone(true);
      return;
    }
    const t = setTimeout(() => setStep((s) => s + 1), 1400);
    return () => clearTimeout(t);
  }, [step, done]);

  function replay() {
    setDone(false);
    setStep(0);
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/50 bg-[#071a16] p-1 shadow-[0_30px_80px_rgba(8,40,32,0.25)]">
      <div className="relative overflow-hidden rounded-[1.35rem] bg-gradient-to-b from-[#0c2a24] to-[#061411]">
        {/* Fake camera view */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-70"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061411] via-transparent to-[#061411]/40" />

          {/* Corner brackets */}
          <div className="absolute inset-8">
            <div className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-teal-300/80" />
            <div className="absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-teal-300/80" />
            <div className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-teal-300/80" />
            <div className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-teal-300/80" />
            {!done && <div className="scan-overlay" />}
          </div>

          {/* HUD chips */}
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-black/40 px-2.5 py-1 font-mono text-[10px] text-teal-200 ring-1 ring-teal-400/30 backdrop-blur">
              AETHER VISION · v2.4
            </span>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 font-mono text-[10px] text-emerald-200 ring-1 ring-emerald-400/30 backdrop-blur">
              LIVE
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <div className="rounded-2xl border border-white/10 bg-black/50 p-3 backdrop-blur-md">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-medium text-white/90">
                  {done ? "Analysis complete" : STEPS[Math.min(step, STEPS.length - 1)].label}
                </p>
                <p className="font-mono text-[10px] text-teal-300/80">
                  {done ? "100%" : `${Math.min(Math.round(((step + 1) / STEPS.length) * 100), 99)}%`}
                </p>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-400 to-amber-300 transition-all duration-700"
                  style={{
                    width: done ? "100%" : `${((step + 0.35) / STEPS.length) * 100}%`,
                  }}
                />
              </div>
              <p className="mt-2 font-mono text-[10px] text-white/50">
                {done
                  ? "No critical interactions detected · Pharmacist review available"
                  : STEPS[Math.min(step, STEPS.length - 1)].detail}
              </p>
            </div>
          </div>
        </div>

        {/* Result card */}
        <div className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-400/80">
                AI prescription read
              </p>
              <p className="mt-0.5 text-lg font-semibold text-white" style={{ fontFamily: "var(--font-display), serif" }}>
                Amoxicillin 500mg
              </p>
              <p className="text-sm text-white/55">Capsules · Take 1 capsule 3× daily with food</p>
            </div>
            <button
              type="button"
              onClick={replay}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-teal-100 transition hover:bg-white/10"
            >
              Rescan
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { k: "Interactions", v: "Clear", ok: true },
              { k: "Refill due", v: "12 days", ok: true },
              { k: "Adherence", v: "94%", ok: true },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-xl border border-white/8 bg-white/5 px-2.5 py-2 text-center"
              >
                <p className="text-[10px] text-white/45">{item.k}</p>
                <p className={`mt-0.5 text-sm font-semibold ${item.ok ? "text-emerald-300" : "text-amber-300"}`}>
                  {item.v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
