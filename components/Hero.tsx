"use client";

import { motion } from "framer-motion";

export default function Hero() {
  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 max-w-6xl mx-auto">
      {/* Top nav bar */}
      <div className="absolute top-8 left-6 md:left-16 right-6 md:right-16 flex justify-between items-center">
        <span
          className="font-serif text-xl font-semibold tracking-tight"
          style={{ color: "var(--color-mit-red)" }}
        >
          hAI
        </span>
        <nav className="hidden md:flex gap-8 text-sm" style={{ color: "var(--color-muted)" }}>
          <button
            onClick={() => scrollTo("quiz")}
            className="hover:text-foreground transition-colors cursor-pointer"
          >
            Decision guide
          </button>
          <button
            onClick={() => scrollTo("playbook")}
            className="hover:text-foreground transition-colors cursor-pointer"
          >
            Playbook
          </button>
          <button
            onClick={() => scrollTo("log")}
            className="hover:text-foreground transition-colors cursor-pointer"
          >
            Your log
          </button>
        </nav>
      </div>

      {/* Hero content */}
      <div className="pt-24 pb-16 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p
            className="text-sm font-medium tracking-widest uppercase mb-6"
            style={{ color: "var(--color-mit-red)" }}
          >
            MIT · AI Use Guide
          </p>
          <h1
            className="font-serif text-5xl md:text-7xl font-semibold leading-[1.05] tracking-tight mb-8"
            style={{ color: "var(--color-foreground)" }}
          >
            Use AI without
            <br />
            losing your edge.
          </h1>
          <p
            className="text-lg md:text-xl max-w-2xl leading-relaxed mb-12"
            style={{ color: "var(--color-muted)" }}
          >
            A decision guide for MIT undergrads who want to use AI as a tool,
            not a crutch — grounded in cognitive science, not productivity hype.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        >
          <button
            onClick={() => scrollTo("quiz")}
            className="px-8 py-4 text-sm font-medium text-white rounded-full transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "var(--color-mit-red)" }}
          >
            Take the 30-second quiz →
          </button>
          <button
            onClick={() => scrollTo("playbook")}
            className="px-8 py-4 text-sm font-medium rounded-full border transition-all hover:bg-black/5 active:scale-95"
            style={{
              borderColor: "var(--color-border)",
              color: "var(--color-foreground)",
            }}
          >
            Browse the playbook
          </button>
        </motion.div>
      </div>

      {/* Footer note */}
      <motion.p
        className="absolute bottom-8 left-6 md:left-16 text-xs"
        style={{ color: "var(--color-muted)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Built by an MIT junior. Grounded in cognitive science research.
      </motion.p>

      {/* Decorative rule */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ backgroundColor: "var(--color-border)" }}
      />
    </section>
  );
}
