"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import playbookData from "@/data/playbook.json";

type PlaybookEntry = {
  id: string;
  title: string;
  subtitle: string;
  testing: string;
  helps: { use: string; prompt: string }[];
  hurts: { trap: string; mechanism: string }[];
  workflow: string[];
};

const entries = playbookData as PlaybookEntry[];

function PlaybookCard({ entry, index }: { entry: PlaybookEntry; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="rounded-xl border overflow-hidden"
      style={{
        borderColor: open ? "var(--color-foreground)" : "var(--color-border)",
        backgroundColor: "var(--color-card)",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 transition-colors"
        style={{ backgroundColor: open ? "var(--color-foreground)" : "transparent" }}
      >
        <div>
          <h3
            className="font-serif text-lg font-semibold leading-tight mb-1"
            style={{ color: open ? "var(--color-background)" : "var(--color-foreground)" }}
          >
            {entry.title}
          </h3>
          <p
            className="text-sm"
            style={{ color: open ? "rgba(255,255,255,0.5)" : "var(--color-muted)" }}
          >
            {entry.subtitle}
          </p>
        </div>
        <span
          className="text-xl mt-0.5 shrink-0 transition-transform duration-200"
          style={{
            color: open ? "rgba(255,255,255,0.4)" : "var(--color-muted)",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <div className="px-6 pt-4 pb-8 space-y-8 border-t" style={{ borderColor: "var(--color-border)" }}>
              {/* What it tests */}
              <div>
                <p
                  className="text-xs font-medium tracking-widest uppercase mb-2"
                  style={{ color: "var(--color-mit-red)" }}
                >
                  What this actually tests
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
                  {entry.testing}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Where AI helps */}
                <div>
                  <p
                    className="text-xs font-medium tracking-widest uppercase mb-4"
                    style={{ color: "var(--color-accent-teal)" }}
                  >
                    Where AI helps
                  </p>
                  <div className="flex flex-col gap-5">
                    {entry.helps.map((h, i) => (
                      <div key={i}>
                        <p className="text-sm font-medium mb-1" style={{ color: "var(--color-foreground)" }}>
                          {h.use}
                        </p>
                        <p
                          className="text-xs leading-relaxed font-mono p-3 rounded-lg"
                          style={{
                            color: "var(--color-muted)",
                            backgroundColor: "var(--color-muted-bg)",
                          }}
                        >
                          {h.prompt}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Where AI hurts */}
                <div>
                  <p
                    className="text-xs font-medium tracking-widest uppercase mb-4"
                    style={{ color: "var(--color-mit-red)" }}
                  >
                    Where AI quietly hurts you
                  </p>
                  <div className="flex flex-col gap-5">
                    {entry.hurts.map((h, i) => (
                      <div key={i}>
                        <p className="text-sm font-medium mb-1" style={{ color: "var(--color-foreground)" }}>
                          {h.trap}
                        </p>
                        <p className="text-xs leading-relaxed" style={{ color: "var(--color-muted)" }}>
                          {h.mechanism}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Workflow */}
              <div>
                <p
                  className="text-xs font-medium tracking-widest uppercase mb-4"
                  style={{ color: "var(--color-muted)" }}
                >
                  Suggested workflow
                </p>
                <ol className="flex flex-col gap-2">
                  {entry.workflow.map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span
                        className="font-mono text-xs mt-0.5 shrink-0"
                        style={{ color: "var(--color-mit-red)" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Playbook() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="playbook" ref={ref} className="py-28 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
        <div className="md:col-span-3">
          <motion.p
            className="text-sm font-medium tracking-widest uppercase sticky top-12"
            style={{ color: "var(--color-mit-red)" }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
          >
            Playbook
          </motion.p>
        </div>
        <div className="md:col-span-9">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="font-serif text-4xl md:text-5xl font-semibold leading-tight mb-4"
              style={{ color: "var(--color-foreground)" }}
            >
              Task by task.
            </h2>
            <p className="text-base md:text-lg" style={{ color: "var(--color-muted)" }}>
              Click any card to see the underlying skill being tested, where AI helps, where it
              quietly sets you back, and a concrete workflow.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {entries.map((entry, i) => (
          <PlaybookCard key={entry.id} entry={entry} index={i} />
        ))}
      </div>
    </section>
  );
}
