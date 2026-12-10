"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowRight, BookOpenCheck, Bot, BrainCircuit, CalendarDays, Check, CheckCircle2, ChevronDown, Crown, Flag,
  GraduationCap, Lock, MessageSquareText, Route, Sparkles, Swords, Target, Trophy, Users, X, Zap, 
} from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { Badge, Progress } from "@/components/ui/primitives";
import { BadgeMedal, CreditCoin, DynIcon, Flame, XPGem, fireConfetti } from "@/components/ui/fun";
import { Markdown } from "@/components/ui/markdown";
import { cn, naira } from "@/lib/utils";

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function SectionHead({ eyebrow, title, body, dark, center = true }: { eyebrow: string; title: React.ReactNode; body?: string; dark?: boolean; center?: boolean }) {
  return (
    <Reveal className={cn("mb-12 max-w-2xl", center && "mx-auto text-center")}>
      <p className={cn("eyebrow", dark && "text-brand-400")}>{eyebrow}</p>
      <h2 className={cn("mt-3 text-3xl font-extrabold leading-tight sm:text-[2.6rem]", dark && "text-white")}>{title}</h2>
      {body && <p className={cn("mt-4 text-lg", dark ? "text-white/65" : "text-muted")}>{body}</p>}
    </Reveal>
  );
}

/* ---------------------------------------------------------------- exams strip */
export const EXAMS = [
  { code: "JAMB", name: "UTME", logo: "/logo/jamb.png", color: "#16A34A" }, 
  { code: "Post-UTME", name: "Screening", color: "#14532D" },
  { code: "WAEC", name: "WASSCE", logo: "/logo/waec.png", color: "#0EA5E9" },
  { code: "GCE", name: "Private", color: "#F59E0B" },
  { code: "NECO", name: "SSCE", logo: "/logo/neco.png", color: "#8B5CF6" },
  { code: "NABTEB", name: "Business & Technical", color: "#EF4444" }, 
];

export function ExamStrip() {
  return (
    <section id="exams" className="border-y border-line bg-white py-10">
      <div className="container">
        <p className="text-center text-sm font-semibold text-muted">
          One account. Every major Nigerian examination — each with its own
          date, subjects and roadmap.
        </p>

        <div className="mt-6 overflow-hidden">
          <div className="flex w-max animate-marquee gap-5 hover:[animation-play-state:paused]">
            {[...EXAMS, ...EXAMS].map((e, i) => (
              <Reveal key={`${e.code}-${i}`} delay={0}>
                <div className="group flex w-[200px] shrink-0 items-center gap-3 rounded-2xl border border-line bg-canvas px-4 py-3 transition hover:-translate-y-0.5 hover:border-brand-300 hover:bg-white hover:shadow-card">
                  <span
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl",
                      e.logo ? "bg-white p-1" : "text-white",
                    )}
                    style={!e.logo ? { background: e.color } : undefined}
                  >
                    {e.logo ? (
                      <img
                        src={e.logo}
                        alt={`${e.code} logo`}
                        className="block h-full w-full object-contain"
                      />
                    ) : (
                      <GraduationCap className="h-5 w-5" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="font-extrabold leading-tight">{e.code}</p>
                    <p className="truncate text-xs text-muted">{e.name}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-6 mb-8 text-center">
          <h3 className="text-xl font-extrabold text-ink sm:text-2xl">
            Every core subject. Every examination rule.
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
            Explore subjects across different academic paths. Your subject
            requirements depend on your examination and intended course.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- how it works */
const STEPS = [
  { icon: Target, title: "Pick your exams", body: "Choose JAMB, WAEC, NECO or more, your exam date and your subjects — the rules are checked for you." },
  { icon: BrainCircuit, title: "Take a diagnostic", body: "A short assessment finds exactly what you know and which topics need work." },
  { icon: Route, title: "Get your roadmap", body: "A day-by-day plan built around your weak topics, your free time and your exam date." },
  { icon: Trophy, title: "Learn, play and pass", body: "Bite-size lessons, instant-feedback quizzes, streaks, XP and an AI tutor on call." },
];


export function HowItWorks() {
  return (
    <section id="how" className="py-20 sm:py-28">
      <div className="container">
        <SectionHead
          eyebrow="How Kwado AI works"
          title={
            <>
              From “where do I start?” to{" "}
              <span className="text-brand-600">exam-ready</span>
            </>
          }
          body="Four simple steps. Kwado figures out what you need, so every minute of study counts."
        />

        <div className="relative flex flex-col gap-6">
          {STEPS.map((s, i) => (
            <div
              key={s.title}
              className="sticky rounded-3xl border border-line bg-white p-6 shadow-card"
              style={{
                top: `${100 + i * 20}px`,
                zIndex: i + 1,
                minHeight: "220px",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-glow">
                  <s.icon className="h-6 w-6" />
                </span>

                <span className="text-5xl font-extrabold text-slate-100">
                  0{i + 1}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-[15px] text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- interactive quiz */
const DEMO = {
  q: "A bag costs ₦5,000 and is sold at a discount of 20%. What is the selling price?",
  options: ["₦1,000", "₦4,000", "₦4,800"],
  answer: 1,
  explain: "Discount = 20% of ₦5,000 = ₦1,000. Selling price = ₦5,000 − ₦1,000 = **₦4,000**.",
};

export function InteractivePreview() {
  const [pick, setPick] = useState<number | null>(null);
  const [xp, setXp] = useState(0);
  const correct = pick === DEMO.answer;
  const choose = (i: number) => {
    if (pick !== null) return;
    setPick(i);
    if (i === DEMO.answer) { setXp(15); fireConfetti(); }
  };
  return (
    <section id="features" className="bg-white py-20 sm:py-28">
      <div className="container grid items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
        <div>
          <SectionHead center={false} eyebrow="Learning that feels like play" title="Every mistake is a lesson."
            body="Answer a question and you instantly see if you were right, the correct answer, and a clear step-by-step explanation. Try one now — no sign-up needed." />
          <ul className="space-y-3">
            {["Instant feedback in practice mode", "Exam mode hides answers until you submit — just like the real thing",
              "Explanations written and verified by teachers", "Ask the AI tutor about any question in one tap"].map((t) => (
              <li key={t} className="flex items-start gap-3 text-[15px]"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />{t}</li>
            ))}
          </ul>
        </div>
        <Reveal>
          <div className="rounded-3xl border border-line bg-canvas p-5 shadow-lift sm:p-7">
            <div className="flex items-center justify-between">
              <Badge>Mathematics · Percentages</Badge>
              <div className="flex items-center gap-1.5 text-sm font-bold"><XPGem size={18} />
                <AnimatePresence mode="popLayout"><motion.span key={xp} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{xp} XP</motion.span></AnimatePresence>
              </div>
            </div>
            <p className="mt-4 text-lg font-bold">{DEMO.q}</p>
            <div className="mt-5 grid gap-2.5">
              {DEMO.options.map((o, i) => {
                const state = pick === null ? "idle" : i === DEMO.answer ? "correct" : i === pick ? "wrong" : "dim";
                return (
                  <motion.button key={o} onClick={() => choose(i)} whileTap={pick === null ? { scale: 0.98 } : {}}
                    animate={state === "wrong" ? { x: [0, -6, 6, -4, 4, 0] } : {}}
                    className={cn("flex items-center gap-3 rounded-2xl border-2 bg-white px-4 py-3.5 text-left font-semibold transition",
                      state === "idle" && "border-line hover:border-brand-400 hover:bg-brand-50",
                      state === "correct" && "border-brand-500 bg-brand-50 text-brand-900",
                      state === "wrong" && "border-red-400 bg-red-50 text-red-800",
                      state === "dim" && "border-line opacity-60")}>
                    <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 text-sm",
                      state === "correct" ? "border-brand-500 bg-brand-500 text-white" : state === "wrong" ? "border-red-400 bg-red-400 text-white" : "border-line")}>
                      {state === "correct" ? <Check className="h-4 w-4" /> : state === "wrong" ? <X className="h-4 w-4" /> : "ABCD"[i]}
                    </span>
                    {o}
                  </motion.button>
                );
              })}
            </div>
            <AnimatePresence>
              {pick !== null && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={cn("mt-4 rounded-2xl p-4", correct ? "bg-brand-600 text-white" : "bg-ink text-white")}>
                  <p className="font-bold">{correct ? "Brilliant! +15 XP" : "Not quite — here's how it works"}</p>
                  <Markdown className="mt-1 text-white/90 [&_strong]:text-white">{DEMO.explain}</Markdown>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button onClick={() => { setPick(null); setXp(0); }} className="rounded-xl bg-white/15 px-3 py-1.5 text-sm font-semibold hover:bg-white/25">Try again</button>
                    <Link href="/register" className="rounded-xl bg-white px-3 py-1.5 text-sm font-semibold text-ink">Practise 1,000s more →</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- study exprience */

export function StudyExperience() {
  const tasks = [
    { title: "Quadratic equations", type: "Lesson", status: "Done" },
    { title: "Genetics", type: "20-question practice", status: "Next" },
    { title: "Concord & Lexis", type: "Revision", status: "Later" },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-ink-deep py-14 text-white sm:py-16">

      {/* Retained dark grid background */}
      <div className="pointer-events-none absolute inset-0 grid-bg-dark" />
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-brand-600/25 blur-[120px]" />

      <div className="container relative grid items-center gap-8 lg:grid-cols-2">

        {/* LEFT: Main information */}
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-brand-400">
            Your study experience
          </p>

          <h2 className="max-w-xl text-3xl font-extrabold leading-tight sm:text-4xl">
            Guidance, a plan, and progress — all in one place.
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/60 sm:text-base">
            Everything you need to prepare with direction,
            understand difficult topics and stay consistent.
          </p>

          <div className="mt-7 space-y-5">

            <div className="flex gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600/15 text-brand-400">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold">AI tutor</p>
                <p className="mt-1 text-sm text-white/60">
                  Step-by-step explanations based on your exam,
                  subject and syllabus.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600/15 text-brand-400">
                <Target className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold">Personalised roadmap</p>
                <p className="mt-1 text-sm text-white/60">
                  Prioritises weak topics and adapts to your
                  available time and exam date.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600/15 text-brand-400">
                <Flame className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold">Progress that keeps you going</p>
                <p className="mt-1 text-sm text-white/60">
                  Build streaks, earn XP and complete daily missions.
                </p>
              </div>
            </div>

          </div>

          <p className="mt-6 text-xs text-white/40">
            Official answer keys remain the source of truth.
          </p>
        </div>

        {/* RIGHT: Combined Kwado interface preview */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-4 shadow-2xl backdrop-blur sm:p-5">

          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600">
              <Bot className="h-5 w-5" />
            </span>

            <div>
              <p className="font-bold">Kwado study space</p>
              <p className="text-xs text-white/50">Your learning at a glance</p>
            </div>

            <span className="ml-auto rounded-full bg-white/10 px-3 py-1 text-xs">
              JAMB · Maths
            </span>
          </div>

          {/* Tutor preview */}
          <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-400">
              Ask your tutor
            </p>

            <p className="mt-2 rounded-xl rounded-tr-sm bg-brand-600 px-3 py-2 text-sm">
              Why does x² − 9 have two roots?
            </p>

            <div className="mt-3 rounded-xl rounded-tl-sm bg-white p-3 text-ink">
              <p className="text-sm font-bold">Let&apos;s break it down.</p>
              <p className="mt-1 text-sm">
                x² − 9 = (x − 3)(x + 3)
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Therefore, x = 3 or x = −3.
              </p>
            </div>
          </div>

          {/* Roadmap preview */}
          <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-bold">Today&apos;s roadmap</p>
              <span className="text-xs text-brand-400">3 tasks</span>
            </div>

            <div className="space-y-3">
              {tasks.map((task, i) => (
                <div key={task.title} className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs",
                      i === 0
                        ? "bg-brand-600 text-white"
                        : "bg-white/10 text-white/60"
                    )}
                  >
                    {i === 0 ? <Check className="h-4 w-4" /> : i + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{task.title}</p>
                    <p className="text-xs text-white/40">{task.type}</p>
                  </div>

                  <span
                    className={cn(
                      "text-xs font-semibold",
                      i === 0 ? "text-brand-400" : "text-white/40"
                    )}
                  >
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Gamification preview */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 rounded-xl bg-white/[0.06] p-3">
              <Flame className="h-6 w-6 text-orange-400" />
              <div>
                <p className="font-bold">12-day streak</p>
                <p className="text-xs text-white/40">Keep showing up</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-white/[0.06] p-3">
              <Zap className="h-6 w-6 text-brand-400" />
              <div>
                <p className="font-bold">Level 7</p>
                <p className="text-xs text-white/40">2,640 XP</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- subjects */
// const SUBJECTS = [["English Language", "languages"], ["Mathematics", "sigma"], ["Physics", "atom"], ["Chemistry", "flask-conical"], ["Biology", "leaf"],
//   ["Economics", "trending-up"], ["Government", "landmark"], ["Literature in English", "book-open"], ["Geography", "globe"], ["Commerce", "store"],
//   ["Agricultural Science", "sprout"], ["Civic Education", "users"], ["Further Mathematics", "pi"], ["Financial Accounting", "calculator"],
//   ["Christian Religious Studies", "church"], ["Islamic Studies", "moon-star"]];

// export function SubjectCoverage() {
//   return (
//     <section className="py-20 sm:py-28">
//       <div className="container">
//         <SectionHead eyebrow="Subject coverage" title="Every core subject. Every examination rule." body="Science, arts and commercial subjects, with each exam's compulsory subjects and subject limits built in." />
//         <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
//           {SUBJECTS.map(([n, i], idx) => (
//             <Reveal key={n} delay={(idx % 4) * 0.04}>
//               <div className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5 transition hover:border-brand-300 hover:shadow-card">
//                 <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white"><DynIcon name={i} className="h-5 w-5" /></span>
//                 <span className="text-sm font-semibold leading-tight">{n}</span>
//               </div>
//             </Reveal>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

/* ---------------------------------------------------------------- pricing */
const PACKAGES = [
  { name: "Starter", credits: 100, price: 1000 }, { name: "Basic", credits: 250, price: 2500 },
  { name: "Standard", credits: 500, price: 5000, featured: true }, { name: "Advanced", credits: 1000, price: 10000 },
  { name: "Premium", credits: 2500, price: 25000 },
];
const COSTS = [["Daily practice quiz (10 questions)", 5], ["Topic quiz (20 questions)", 10], ["Subject assessment (40 questions)", 15],
  ["Full mock examination", 25], ["Diagnostic assessment", 20], ["AI tutor response", 2], ["AI-generated practice set", 5],
  ["AI topic explanation", 3], ["AI roadmap generation", 15], ["Uploaded document analysis", 10]];

export function Pricing() {
  const [showCosts, setShowCosts] = useState(false);
  useEffect(() => {
    if (!showCosts) return;

    let startY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;

      if (Math.abs(currentY - startY) > 80) {
        setShowCosts(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [showCosts]);
  return (
    <section id="pricing" className=" bg-inherit py-20 sm:py-28 ">
      <div className="absolute inset-0 grid-bg-dark" />
      <div className="container">
        <SectionHead
          eyebrow="Simple credit pricing"
          title="Pay only for what you use."
          body="No subscriptions. 1 credit = ₦10. Every new student gets 100 free credits — and you always see the cost before you start."
        />

        <div className="mb-8 flex justify-center">
          <button
            onClick={() => setShowCosts(true)}
            className="rounded-full border border-brand-600 px-5 py-2.5 text-sm font-bold text-brand-700 transition hover:bg-brand-600 hover:text-white"
          >
            View credit costs
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto  scrollbar-none max-lg:-mx-4 max-lg:snap-x max-lg:px-4 lg:grid lg:grid-cols-5 lg:overflow-visible ">
          {PACKAGES.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 0.05}
              className="w-[230px] shrink-0 snap-center lg:w-auto"
            >
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-6 transition hover:-translate-y-1",
                  p.featured
                    ? "border-brand-600 bg-ink text-white shadow-glow"
                    : "border-line bg-canvas hover:shadow-lift",
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">
                    Most popular
                  </span>
                )}
                <p
                  className={cn(
                    "font-bold",
                    p.featured ? "text-brand-400" : "text-brand-700",
                  )}
                >
                  {p.name}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <CreditCoin size={26} />
                  <span className="text-4xl font-extrabold">
                    {p.credits.toLocaleString()}
                  </span>
                </div>
                <p
                  className={cn(
                    "text-sm",
                    p.featured ? "text-white/60" : "text-muted",
                  )}
                >
                  credits
                </p>
                <p className="mt-5 text-2xl font-extrabold">{naira(p.price)}</p>
                <p
                  className={cn(
                    "text-xs",
                    p.featured ? "text-white/60" : "text-muted",
                  )}
                >
                  ≈ {Math.floor(p.credits / 5)} daily quizzes
                </p>
                <Link
                  href="/register"
                  className={cn(
                    "mt-6",
                    buttonClass(
                      p.featured ? "primary" : "secondary",
                      "md",
                      "w-full",
                    ),
                  )}
                >
                  Choose {p.name}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        
<div
  className={cn(
    "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5 transition-all duration-700",
    showCosts
      ? "visible opacity-100"
      : "invisible pointer-events-none opacity-0"
  )}
  onClick={() => setShowCosts(false)}
>
  <div
    className={cn(
      "relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-line bg-canvas p-6 shadow-2xl transition-all duration-500 sm:p-8",
      showCosts
        ? "translate-y-0 scale-100"
        : "translate-y-12 scale-90"
    )}
    onClick={(e) => e.stopPropagation()}
  >
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <p className="text-lg font-bold">What things cost</p>
        <p className="text-sm text-muted">
          Prices are shown before every paid activity. Failed AI responses
          are refunded automatically.
        </p>
      </div>

      <p className="flex items-center gap-1.5 text-sm font-semibold text-brand-700">
        <Users className="h-4 w-4" />
        Earn 20% back in credits on friends&apos; purchases
      </p>
    </div>

    <button
      onClick={() => setShowCosts(false)}
      className="absolute right-5 top-5 rounded-full bg-white p-2 text-muted hover:text-ink"
      aria-label="Close"
    >
      ✕
    </button>

    <div className="mt-6 grid gap-x-10 sm:grid-cols-2">
      {COSTS.map(([a, c]) => (
        <div
          key={a as string}
          className="flex items-center justify-between border-b border-dashed border-line py-3 text-[15px]"
        >
          <span>{a}</span>
          <span className="flex items-center gap-1 font-bold">
            <CreditCoin size={16} />
            {c}
          </span>
        </div>
      ))}
    </div>
  </div>
</div>

      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- testimonials */
const STORIES = [
  { n: "Chiamaka", r: "SS3 · Enugu", q: "The streaks got me studying every single day. My maths finally clicked when the tutor broke quadratics into steps." },
  { n: "Ibrahim", r: "UTME candidate · Kano", q: "I didn't know Physics was my weakest subject until the diagnostic. The roadmap told me exactly what to fix." },
  { n: "Toluwani", r: "WAEC candidate · Lagos", q: "Exam mode feels like the real thing. Seeing explanations after each mock helped me stop repeating mistakes." },
];

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container">
        <SectionHead
          eyebrow="Student stories"
          title="Built for how Nigerian students really study."
        />

        <p className="-mt-8 mb-10 text-center text-xs font-semibold uppercase tracking-wider text-muted">
          Sample stories for illustration — real student testimonials coming soon
        </p>

        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6 scrollbar-hide">
          {STORIES.map((s, i) => (
            <Reveal key={s.n} delay={0}>
              <figure className="w-[300px] shrink-0 snap-start rounded-3xl border border-line bg-white p-6 shadow-card sm:w-[350px]">
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <svg key={j} viewBox="0 0 20 20" className="h-4 w-4 fill-current">
                      <path d="m10 1.5 2.6 5.6 6 .7-4.5 4.1 1.2 6L10 15l-5.3 2.9 1.2-6L1.4 7.8l6-.7z" />
                    </svg>
                  ))}
                </div>

                <blockquote className="mt-4 text-[15px] leading-relaxed">
                  “{s.q}”
                </blockquote>

                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-800">
                    {s.n[0]}
                  </span>
                  <div>
                    <p className="font-bold">{s.n}</p>
                    <p className="text-xs text-muted">{s.r} · sample</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- FAQ */
const FAQ = [
  ["Is Kwado AI free?", "Creating an account is free and you get 100 free credits — enough for a diagnostic, several quizzes and plenty of AI tutor questions. After that you top up with credits from ₦1,000; there's no subscription."],
  ["Which examinations are supported?", "JAMB UTME, WAEC WASSCE, NECO SSCE, GCE, NABTEB and Post-UTME screening. You can prepare for several at once, each with its own date, subjects and roadmap."],
  ["Are the questions official past questions?", "Questions are clearly labelled. Practice questions are original Kwado content written to examination standard, and every answer is verified by a person before it's published. AI never marks official questions."],
  ["How do I log in without a password?", "Enter your email and we send a 6-digit code that expires in 5 minutes. No passwords to forget or leak."],
  ["What happens if the AI tutor fails to answer?", "You're never charged for an incomplete AI response — credits are refunded automatically."],
  ["How do referrals work?", "Share your link. Whenever a friend you referred buys credits, you get 20% of the credits they purchased — for example 100 credits when they buy 500. Referral credits can't be withdrawn as cash."],
  ["Is my data safe?", "Your documents are private by default, payments are verified directly with Paystack, and we follow the Nigeria Data Protection Act. You control how you appear on leaderboards."],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="container max-w-5xl">
        <SectionHead eyebrow="FAQ" title="Questions, answered." />
        <div className="divide-y divide-line rounded-3xl border border-line bg-canvas">
          {FAQ.map(([q, a], i) => (
            <div key={q}>
              <button className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold sm:px-6" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                {q}<ChevronDown className={cn("h-5 w-5 shrink-0 text-muted transition", open === i && "rotate-180 text-brand-600")} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-5 pb-5 text-[15px] text-muted sm:px-6">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- CTA */


export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F5F8F5] px-4 py-10 sm:py-14">
      {/* Grid covers the entire section */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(22, 163, 74, 0.16) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(22, 163, 74, 0.16) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
        }}
      />

      <Reveal>
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-8 text-center text-ink sm:py-10">
          <p className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-700">
            <Zap className="h-4 w-4" />
            Learn. Play. Practise. Pass.
          </p>

          <h2 className="mx-auto max-w-2xl text-2xl font-extrabold leading-tight sm:text-4xl">
            Ready to prepare smarter?
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm text-muted">
            Your next exam starts with a better plan. Get started with 100 free
            credits.
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/register" className={buttonClass("primary", "md")}>
              Start Learning Free
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/login"
              className="text-sm font-semibold text-brand-700 hover:underline"
            >
              Already have an account? Sign in
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}


export function Footer() {
  const cols = [
    ["Product", [["How it works", "#how"], ["Features", "#features"], ["Pricing", "#pricing"], ["FAQ", "#faq"]]],
    ["Examinations", [["JAMB UTME", "#exams"], ["WAEC WASSCE", "#exams"], ["NECO SSCE", "#exams"], ["GCE & NABTEB", "#exams"]]],
    ["Account", [["Create account", "/register"], ["Login", "/login"], ["Dashboard", "/app"], ["Refer a friend", "/app/referrals"]]],
    ["Company", [["Privacy policy", "/legal/privacy"], ["Terms of use", "/legal/terms"], ["Contact", "mailto:hello@kwado.ai"]]],
  ] as const;
  return (
    <footer className="bg-ink-deep pt-16 text-white">
      <div className="container grid gap-10 pb-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <div className="flex items-center gap-2.5"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 font-extrabold">K</span><span className="text-lg font-extrabold">Kwado <span className="text-brand-400">AI</span></span></div>
          <p className="mt-4 max-w-xs text-sm text-white/60">Learn. Play. Practise. Pass. Every mistake is a lesson. Every lesson brings you closer to success.</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs text-white/60"><Lock className="h-3.5 w-3.5" /> Payments secured by Paystack</p>
        </div>
        {cols.map(([h, ls]) => (
          <div key={h}>
            <p className="text-sm font-bold">{h}</p>
            <ul className="mt-4 space-y-2.5">
              {ls.map(([l, href]) => <li key={l}><a href={href} className="text-sm text-white/60 transition hover:text-white">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Kwado AI. Made in Nigeria for Nigerian students.</p>
          <p>Kwado AI is independent and not affiliated with JAMB, WAEC, NECO or NABTEB.</p>
        </div>
      </div>
    </footer>
  );
}

