"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { getRecommendation } from "@/lib/recommendations";

const QUESTIONS = [
  {
    id: "task",
    text: "What kind of task?",
    options: [
      { value: "pset", label: "Problem set (math / physics / chem)" },
      { value: "essay", label: "Essay or writing assignment" },
      { value: "studying", label: "Studying for an exam" },
      { value: "coding", label: "Coding project" },
      { value: "reading", label: "Reading dense material" },
      { value: "brainstorming", label: "Brainstorming / open-ended" },
      { value: "admin", label: "Admin / logistics" },
    ],
  },
  {
    id: "recall",
    text: "Will you need to recall this material later — on an exam, in a future class, or in an interview?",
    options: [
      { value: "yes", label: "Yes, definitely" },
      { value: "maybe", label: "Maybe / not sure" },
      { value: "no", label: "No, this is a one-off" },
    ],
  },
  {
    id: "position",
    text: "Where are you in the process?",
    options: [
      { value: "start", label: "Haven't started yet" },
      { value: "stuck", label: "Stuck partway through" },
      { value: "done", label: "Done — want to check my work" },
    ],
  },
];

type Answers = {
  task?: string;
  recall?: string;
  position?: string;
};

type Recommendation = {
  id: string;
  verdict: string;
  why: string;
  workflow: string[];
};

const VERDICT_COLORS: Record<string, string> = {
  scaffold_danger: "#7a1626",
  verifier: "#2C7873",
  stuck_helper: "#5a4a1a",
  low_stakes: "#2C7873",
  study_guide: "#4a2c6b",
  brainstorm: "#2C7873",
  writing_scaffold: "#7a1626",
  reading_assist: "#1a3a5a",
};

const slideVariants = {
  enter: { opacity: 0, x: 24 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -24 },
};

interface Props {
  onLogDecision: (answers: Answers, recommendation: Recommendation) => void;
}

export default function DecisionTree({ onLogDecision }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [logged, setLogged] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  function handleAnswer(value: string) {
    const q = QUESTIONS[step];
    const newAnswers = { ...answers, [q.id]: value };
    setAnswers(newAnswers);

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      const rec = getRecommendation(
        newAnswers.task!,
        newAnswers.recall!,
        newAnswers.position!
      );
      setRecommendation(rec as Recommendation);
    }
  }

  function reset() {
    setStep(0);
    setAnswers({});
    setRecommendation(null);
    setLogged(false);
  }

  function handleLog() {
    if (!recommendation) return;
    onLogDecision(answers, recommendation);
    setLogged(true);
    document.getElementById("log")?.scrollIntoView({ behavior: "smooth" });
  }

  const accentColor =
    recommendation ? VERDICT_COLORS[recommendation.id] ?? "var(--color-mit-red)" : "var(--color-mit-red)";

  return (
    <section
      id="quiz"
      ref={ref}
      className="py-28 px-6 md:px-16"
      style={{ backgroundColor: "var(--color-foreground)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="md:col-span-3">
            <p
              className="text-sm font-medium tracking-widest uppercase"
              style={{ color: "var(--color-mit-red)" }}
            >
              Decision guide
            </p>
          </div>
          <div className="md:col-span-9">
            <h2
              className="font-serif text-4xl md:text-5xl font-semibold leading-tight"
              style={{ color: "var(--color-background)" }}
            >
              Three questions.
              <br />
              One clear answer.
            </h2>
          </div>
        </motion.div>

        {/* Quiz area */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            {/* Progress indicator */}
            {!recommendation && (
              <div className="sticky top-12 flex flex-row md:flex-col gap-3">
                {QUESTIONS.map((q, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-300"
                      style={{
                        backgroundColor:
                          i < step
                            ? "var(--color-mit-red)"
                            : i === step
                            ? "rgba(255,255,255,0.2)"
                            : "transparent",
                        border:
                          i <= step
                            ? "none"
                            : "1px solid rgba(255,255,255,0.2)",
                        color:
                          i < step
                            ? "white"
                            : i === step
                            ? "rgba(255,255,255,0.9)"
                            : "rgba(255,255,255,0.3)",
                      }}
                    >
                      {i < step ? "✓" : i + 1}
                    </div>
                    <span
                      className="hidden md:block text-xs"
                      style={{
                        color:
                          i === step
                            ? "rgba(255,255,255,0.7)"
                            : "rgba(255,255,255,0.3)",
                      }}
                    >
                      {["Task type", "Recall?", "Your stage"][i]}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="md:col-span-9">
            <AnimatePresence mode="wait">
              {!recommendation ? (
                <motion.div
                  key={`question-${step}`}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  <p
                    className="text-xs font-medium tracking-widest uppercase mb-4"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    Question {step + 1} of {QUESTIONS.length}
                  </p>
                  <h3
                    className="font-serif text-2xl md:text-3xl font-semibold mb-10 leading-snug"
                    style={{ color: "rgba(255,255,255,0.95)" }}
                  >
                    {QUESTIONS[step].text}
                  </h3>
                  <div className="flex flex-col gap-3">
                    {QUESTIONS[step].options.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => handleAnswer(opt.value)}
                        className="text-left px-6 py-4 rounded-xl border transition-all duration-200 hover:border-white/40 hover:bg-white/5 group"
                        style={{
                          borderColor: "rgba(255,255,255,0.12)",
                          color: "rgba(255,255,255,0.8)",
                        }}
                      >
                        <span className="text-sm md:text-base">{opt.label}</span>
                        <span
                          className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ color: "rgba(255,255,255,0.4)" }}
                        >
                          →
                        </span>
                      </button>
                    ))}
                  </div>

                  {step > 0 && (
                    <button
                      onClick={() => setStep(step - 1)}
                      className="mt-8 text-sm transition-opacity hover:opacity-70"
                      style={{ color: "rgba(255,255,255,0.35)" }}
                    >
                      ← Back
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="recommendation"
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {/* Recommendation card */}
                  <div
                    className="rounded-2xl p-8 md:p-10"
                    style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div
                        className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                        style={{ backgroundColor: `${accentColor}30`, color: accentColor }}
                      >
                        Recommendation
                      </div>
                      <button
                        onClick={reset}
                        className="text-xs transition-opacity hover:opacity-70"
                        style={{ color: "rgba(255,255,255,0.3)" }}
                      >
                        Start over
                      </button>
                    </div>

                    <h3
                      className="font-serif text-2xl md:text-3xl font-semibold mb-6 leading-snug"
                      style={{ color: "rgba(255,255,255,0.95)" }}
                    >
                      {recommendation.verdict}
                    </h3>

                    <p
                      className="text-sm md:text-base leading-relaxed mb-8"
                      style={{ color: "rgba(255,255,255,0.55)" }}
                    >
                      {recommendation.why}
                    </p>

                    <div className="mb-8">
                      <p
                        className="text-xs font-medium tracking-widest uppercase mb-4"
                        style={{ color: "rgba(255,255,255,0.35)" }}
                      >
                        Suggested workflow
                      </p>
                      <ol className="flex flex-col gap-3">
                        {recommendation.workflow.map((step, i) => (
                          <li key={i} className="flex gap-4">
                            <span
                              className="font-mono text-xs mt-0.5 shrink-0"
                              style={{ color: accentColor }}
                            >
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span
                              className="text-sm leading-relaxed"
                              style={{ color: "rgba(255,255,255,0.7)" }}
                            >
                              {step}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={handleLog}
                        disabled={logged}
                        className="px-6 py-3 rounded-full text-sm font-medium transition-all hover:opacity-90 disabled:opacity-50"
                        style={{ backgroundColor: "var(--color-mit-red)", color: "white" }}
                      >
                        {logged ? "Logged ✓" : "Log this decision →"}
                      </button>
                      <button
                        onClick={reset}
                        className="px-6 py-3 rounded-full text-sm border transition-all hover:bg-white/5"
                        style={{ borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.6)" }}
                      >
                        Try again
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
