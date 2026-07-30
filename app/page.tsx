import Image from "next/image";
import AiChat from "./components/AiChat";
import AiScanner from "./components/AiScanner";
import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";
import WaitlistForm from "./components/WaitlistForm";

const SERVICES = [
  {
    title: "Smart Refills",
    desc: "AI predicts when you'll run low and queues refills before you notice — zero late-night pharmacy runs.",
    image:
      "https://images.unsplash.com/photo-1585435557343-3b348031e799?auto=format&fit=crop&w=800&q=80",
    tag: "Automation",
  },
  {
    title: "Interaction Guard",
    desc: "Every new med is cross-checked against your profile in seconds. Conflicts get flagged before they leave the shelf.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    tag: "Safety AI",
  },
  {
    title: "Care Consults",
    desc: "Licensed pharmacists on demand, with Aether AI pre-briefing them so every conversation starts informed.",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
    tag: "Human + AI",
  },
  {
    title: "Wellness Lab",
    desc: "Vitamins, OTC, and personal care curated by your goals — not a random aisle of noise.",
    image:
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=800&q=80",
    tag: "Lifestyle",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Tell Aether",
    body: "Describe a symptom, snap a bottle, or ask a medication question. Natural language — no forms.",
  },
  {
    n: "02",
    title: "AI reasons",
    body: "Our models check guidelines, interactions, and your history to surface clear next steps.",
  },
  {
    n: "03",
    title: "Pharmacist confirms",
    body: "When it matters, a real clinician reviews, advises, and fulfills — with full context already loaded.",
  },
];

const STATS = [
  { value: "2.4M+", label: "Questions answered by Aether AI" },
  { value: "98s", label: "Avg. time to pharmacist handoff" },
  { value: "41%", label: "Fewer missed refill windows" },
  { value: "24/7", label: "Always-on care guidance" },
];

const STORIES = [
  {
    quote:
      "I asked about mixing my migraine meds with a new antibiotic at 11pm. Aether walked me through it and a pharmacist confirmed in minutes. Felt like having a clinician in my pocket.",
    name: "Maya R.",
    role: "Patient · Austin",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "The label scanner is wild. My dad's polypharmacy list used to terrify me — now we scan, get a clean summary, and book a consult when anything looks off.",
    name: "Jordan K.",
    role: "Caregiver · Seattle",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "As a pharmacist, the AI pre-briefs save me 10 minutes per consult. I spend that time actually talking to people — not digging through notes.",
    name: "Dr. Priya N.",
    role: "PharmD · Aether Partner",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
  },
];

const MARQUEE = [
  "AI Medication Guidance",
  "Same-Day Delivery",
  "Licensed Pharmacists",
  "Interaction Screening",
  "Smart Refill Engine",
  "HIPAA-Aware Design",
  "Label Vision Scan",
  "24/7 Care Chat",
];

export default function Home() {
  return (
    <div id="top" className="mesh-bg relative min-h-screen">
      <Navbar />
      <AiChat />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:pb-28">
        <div className="hero-glow -left-20 top-10" />
        <div className="hero-glow right-0 top-40 opacity-70" style={{ background: "radial-gradient(circle, rgba(201,162,39,0.22) 0%, transparent 70%)" }} />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-800/10 bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#084c3f] shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Aether AI is live in 180+ locations
            </div>

            <h1
              className="max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#0c1a14] sm:text-5xl lg:text-[3.4rem]"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Pharmacy care that{" "}
              <span className="gradient-text">thinks with you</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#5a6b62] sm:text-lg">
              Aether blends licensed pharmacists with an always-on AI guide —
              so you get answers at midnight, safer refills by morning, and care
              that actually feels personal.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#ai" className="btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M12 3c-1.5 3.5-4 5.5-7.5 6.5C8 10.5 10.5 12.5 12 16c1.5-3.5 4-5.5 7.5-6.5C16 8.5 13.5 6.5 12 3Z"
                    fill="#5eead4"
                  />
                </svg>
                Try Aether AI free
              </a>
              <a href="#how" className="btn-ghost">
                See how it works
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <div className="flex -space-x-3">
                {[
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
                  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80",
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80",
                ].map((src, i) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                    style={{ zIndex: 4 - i }}
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0c1a14]">Loved by 120k+ members</p>
                <p className="text-xs text-[#5a6b62]">★★★★★ 4.9 average care rating</p>
              </div>
            </div>
          </div>

          {/* Hero visual collage */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-teal-400/20 via-transparent to-amber-300/20 blur-2xl" />

            <div className="relative grid grid-cols-12 gap-3 sm:gap-4">
              <div className="col-span-7 row-span-2 overflow-hidden rounded-[1.5rem] shadow-2xl shadow-teal-900/20">
                <div className="relative aspect-[3/4] sm:aspect-[4/5]">
                  <Image
                    src="https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=900&q=80"
                    alt="Modern pharmacy interior with soft lighting"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 60vw, 320px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#084c3f]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xs font-medium uppercase tracking-wider text-teal-100/80">
                      Flagship care studio
                    </p>
                    <p className="text-lg font-semibold text-white" style={{ fontFamily: "var(--font-display), serif" }}>
                      Where shelves meet software
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-span-5 animate-float overflow-hidden rounded-[1.25rem] shadow-xl">
                <div className="relative aspect-square">
                  <Image
                    src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=600&q=80"
                    alt="Pharmacist preparing medication"
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
              </div>

              <div className="col-span-5 animate-float-slow rounded-[1.25rem] border border-white/60 bg-white/90 p-3.5 shadow-xl backdrop-blur">
                <div className="mb-2 flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M12 3c-1.2 2.8-3.2 4.4-6 5.2 2.8.8 4.8 2.4 6 5.2 1.2-2.8 3.2-4.4 6-5.2-2.8-.8-4.8-2.4-6-5.2Z" fill="#0d6e5a" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-teal-700/70">Aether AI</p>
                    <p className="text-xs font-medium text-[#0c1a14]">Just answered</p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[#5a6b62]">
                  “Your statin and grapefruit juice can interact — I&apos;d avoid citrus today. Want safer breakfast ideas?”
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[10px] text-emerald-700">Verified against clinical DB</span>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/70 bg-white px-4 py-2 shadow-lg sm:-left-2 sm:translate-x-0">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l2.4 7.2H22l-6 4.8 2.3 7.2L12 16.8 5.7 21.2 8 14 2 9.2h7.6L12 2z" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-semibold text-[#0c1a14]">AI + Pharmacist hybrid</p>
                <p className="text-[10px] text-[#5a6b62]">Not a chatbot bolted on — designed in</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ MARQUEE ═══════════ */}
      <div className="border-y border-teal-900/5 bg-white/50 py-4 backdrop-blur-sm">
        <div className="overflow-hidden">
          <div className="marquee-track">
            {[...MARQUEE, ...MARQUEE].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="flex items-center gap-2.5 text-sm font-medium tracking-wide text-[#3d4f46]/80"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500/50" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════ AI EXPERIENCE ═══════════ */}
      <section id="ai" className="relative px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
                Meet Aether AI
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#0c1a14] sm:text-4xl"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                Ask anything. Get clarity. Stay safe.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5a6b62] sm:text-lg">
                An interactive care companion that screens interactions, explains
                labels, and escalates to humans when the stakes rise — try it
                right here.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-2">
            <Reveal delay={80}>
              <div className="h-full">
                <AiChat embedded initialOpen />
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="flex h-full flex-col gap-5">
                <AiScanner />

                <div className="grid grid-cols-2 gap-3">
                  {[
                    {
                      title: "Vision scan",
                      body: "Point at any bottle — AI reads strength, SIG, and warnings.",
                      icon: "◎",
                    },
                    {
                      title: "Risk radar",
                      body: "Live interaction graph across your full medication list.",
                      icon: "◈",
                    },
                    {
                      title: "Plain English",
                      body: "No jargon walls. Explanations your family can follow.",
                      icon: "◇",
                    },
                    {
                      title: "Human backup",
                      body: "One tap to a PharmD with full AI context attached.",
                      icon: "✦",
                    },
                  ].map((f) => (
                    <div
                      key={f.title}
                      className="card-lift rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur"
                    >
                      <span className="text-lg text-teal-700">{f.icon}</span>
                      <p className="mt-2 text-sm font-semibold text-[#0c1a14]">{f.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#5a6b62]">{f.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════ STATS BAND ═══════════ */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#084c3f] via-[#0d6e5a] to-[#0f766e] px-6 py-12 text-white shadow-2xl shadow-teal-900/25 sm:px-12">
          <div className="pointer-events-none absolute inset-0 opacity-30">
            <div className="absolute -left-10 top-0 h-64 w-64 rounded-full bg-teal-300 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-amber-300/40 blur-3xl" />
          </div>
          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center sm:text-left">
                <p
                  className="text-3xl font-semibold tracking-tight sm:text-4xl"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-teal-100/80">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICES ═══════════ */}
      <section id="services" className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
                  Care, reimagined
                </p>
                <h2
                  className="mt-3 text-3xl font-semibold tracking-tight text-[#0c1a14] sm:text-4xl"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  Everything a great pharmacy should be — plus a brain
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#5a6b62]">
                From first fill to lifelong wellness, Aether wraps human expertise
                in intelligent systems that never clock out.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 70}>
                <article className="card-lift group relative overflow-hidden rounded-3xl border border-white/60 bg-white shadow-[0_16px_50px_rgba(8,40,32,0.08)]">
                  <div className="relative h-52 overflow-hidden sm:h-56">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#084c3f] backdrop-blur">
                      {s.tag}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3
                      className="text-xl font-semibold text-[#0c1a14]"
                      style={{ fontFamily: "var(--font-display), serif" }}
                    >
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5a6b62]">{s.desc}</p>
                    <a
                      href="#cta"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 transition group-hover:gap-2.5"
                    >
                      Explore
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ HOW IT WORKS ═══════════ */}
      <section id="how" className="relative px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
                How it works
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#0c1a14] sm:text-4xl"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                Three beats from question to care
              </h2>
            </div>
          </Reveal>

          <div className="relative mt-14 grid gap-6 md:grid-cols-3">
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-px bg-gradient-to-r from-transparent via-teal-600/25 to-transparent md:block" />
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 100}>
                <div className="relative rounded-3xl border border-white/70 bg-white/80 p-6 text-center shadow-sm backdrop-blur">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0d6e5a] to-[#084c3f] text-sm font-bold text-teal-100 shadow-lg shadow-teal-900/25">
                    {step.n}
                  </div>
                  <h3
                    className="mt-5 text-xl font-semibold text-[#0c1a14]"
                    style={{ fontFamily: "var(--font-display), serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5a6b62]">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Split feature */}
          <Reveal delay={120}>
            <div className="mt-16 grid overflow-hidden rounded-[2rem] border border-white/60 bg-white shadow-[0_24px_70px_rgba(8,40,32,0.1)] lg:grid-cols-2">
              <div className="relative min-h-[280px] lg:min-h-[420px]">
                <Image
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80"
                  alt="Healthcare professional using digital tablet"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                  Built for trust
                </span>
                <h3
                  className="mt-4 text-2xl font-semibold tracking-tight text-[#0c1a14] sm:text-3xl"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  AI that knows when to shut up and call a human
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#5a6b62] sm:text-base">
                  Aether is trained to escalate — red-flag symptoms, complex
                  regimens, pediatric dosing, pregnancy questions. The illusion
                  isn&apos;t magic; it&apos;s a carefully designed handoff so you
                  never feel alone with a machine.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Clinical knowledge continuously reviewed by PharmDs",
                    "Clear disclaimers — never masquerading as a diagnosis",
                    "Encrypted conversations with privacy-first defaults",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#0c1a14]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path d="M5 12l5 5L20 7" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ STORIES ═══════════ */}
      <section id="stories" className="px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
                Real voices
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#0c1a14] sm:text-4xl"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                Care people talk about
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {STORIES.map((t, i) => (
              <Reveal key={t.name} delay={i * 80}>
                <figure className="card-lift flex h-full flex-col rounded-3xl border border-white/70 bg-white/85 p-6 shadow-sm backdrop-blur">
                  <div className="mb-4 flex gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <svg key={si} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l2.4 7.2H22l-6 4.8 2.3 7.2L12 16.8 5.7 21.2 8 14 2 9.2h7.6L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="flex-1 text-sm leading-relaxed text-[#3d4f46]">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-teal-900/5 pt-5">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      width={44}
                      height={44}
                      className="h-11 w-11 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#0c1a14]">{t.name}</p>
                      <p className="text-xs text-[#5a6b62]">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FINAL CTA ═══════════ */}
      <section id="cta" className="px-4 pb-20 sm:px-6 sm:pb-28">
        <Reveal>
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/40">
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80"
                alt="Calm modern wellness space"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#041510]/92 via-[#084c3f]/85 to-[#0d6e5a]/75" />
            </div>

            <div className="relative grid gap-10 px-8 py-14 sm:px-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-16">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200/90">
                  Start today
                </p>
                <h2
                  className="mt-3 max-w-lg text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  Your next refill should feel this good
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-teal-50/80 sm:text-base">
                  Create a free Aether profile, chat with AI in seconds, and meet
                  a pharmacist who already knows your story.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#ai"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#084c3f] shadow-lg transition hover:scale-[1.02] hover:shadow-xl"
                  >
                    Open Aether AI
                  </a>
                  <a
                    href="#top"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                  >
                    Find a location
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl">
                <p className="text-sm font-semibold text-white">Join the waitlist for home delivery</p>
                <p className="mt-1 text-xs text-teal-100/70">We&apos;ll notify you when Aether ships to your zip.</p>
                <WaitlistForm />
                <p className="mt-3 font-mono text-[10px] text-teal-100/50">
                  No spam · Unsubscribe anytime · HIPAA-aware marketing
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="border-t border-teal-900/5 bg-white/60 px-4 py-12 backdrop-blur sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0d6e5a] to-[#084c3f]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3c-1.5 3.5-4 5.5-7.5 6.5C8 10.5 10.5 12.5 12 16c1.5-3.5 4-5.5 7.5-6.5C16 8.5 13.5 6.5 12 3Z"
                    fill="#5eead4"
                  />
                </svg>
              </span>
              <span
                className="text-lg font-semibold text-[#0c1a14]"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                Aether Pharmacy
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#5a6b62]">
              Intelligence meets care. A modern pharmacy experience powered by AI
              and grounded by licensed clinicians.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0c1a14]">Product</p>
              <ul className="mt-3 space-y-2 text-sm text-[#5a6b62]">
                <li><a href="#ai" className="hover:text-teal-800">Aether AI</a></li>
                <li><a href="#services" className="hover:text-teal-800">Services</a></li>
                <li><a href="#how" className="hover:text-teal-800">How it works</a></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0c1a14]">Care</p>
              <ul className="mt-3 space-y-2 text-sm text-[#5a6b62]">
                <li><a href="#cta" className="hover:text-teal-800">Book consult</a></li>
                <li><a href="#stories" className="hover:text-teal-800">Stories</a></li>
                <li><a href="#top" className="hover:text-teal-800">Locations</a></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0c1a14]">Legal</p>
              <ul className="mt-3 space-y-2 text-sm text-[#5a6b62]">
                <li>Privacy</li>
                <li>Terms</li>
                <li>AI disclaimer</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-6xl border-t border-teal-900/5 pt-6">
          <p className="text-xs leading-relaxed text-[#5a6b62]/80">
            <strong className="font-semibold text-[#3d4f46]">Important:</strong> Aether AI provides general
            information and is not a substitute for professional medical advice, diagnosis, or treatment.
            Always consult a licensed pharmacist or physician for decisions about your health.
          </p>
          <p className="mt-3 text-xs text-[#5a6b62]/60">
            © {new Date().getFullYear()} Aether Pharmacy. Demo landing page — stock imagery via Unsplash.
          </p>
        </div>
      </footer>
    </div>
  );
}
