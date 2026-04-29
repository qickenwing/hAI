"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const MANIFESTO = [
  {
    heading: "AI use isn't binary.",
    body: "The question isn't whether to use AI — it's when. The same tool that will quietly hollow out your problem-solving ability on a math pset can be genuinely useful when you're stuck on a literature review or need to draft a scheduling email. The difference isn't the tool; it's what cognitive work the task is asking you to do.",
  },
  {
    heading: "The struggle is the point.",
    body: "Cognitive load theory makes a useful distinction: germane load (challenge that builds durable schemas) versus extraneous load (confusion that doesn't lead anywhere). When you use AI to bypass the germane load — the friction of working through a problem before you know how — you lose the exact process that creates long-term retention. The generation effect is blunt: knowledge you produced yourself sticks; knowledge you passively received doesn't.",
    footnote: [
      { text: "Sweller, J. (1988). Cognitive load during problem solving.", href: "https://link.springer.com/article/10.1007/BF00608906" },
      { text: "Slamecka & Graf (1978). The generation effect.", href: "https://psycnet.apa.org/record/1979-20045-001" },
    ],
  },
  {
    heading: "Where you are in the process matters as much as what the task is.",
    body: "Using AI after you've written a draft is different from using it to start one. Using it to check a completed proof is different from using it to set up the approach. This guide tries to make those distinctions concrete — not by giving you rules, but by helping you reason about what the task is actually testing, and where you are in relation to that.",
  },
];

export default function Premise() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="premise"
      ref={ref}
      className="py-28 px-6 md:px-16 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-3">
          <motion.p
            className="text-sm font-medium tracking-widest uppercase sticky top-12"
            style={{ color: "var(--color-mit-red)" }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            The premise
          </motion.p>
        </div>

        <div className="md:col-span-9 space-y-14">
          {MANIFESTO.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <h3
                className="font-serif text-2xl md:text-3xl font-semibold mb-4 leading-snug"
                style={{ color: "var(--color-foreground)" }}
              >
                {item.heading}
              </h3>
              <p
                className="text-base md:text-lg leading-relaxed"
                style={{ color: "var(--color-muted)" }}
              >
                {item.body}
              </p>
              {item.footnote && (
                <div className="mt-4 flex flex-col gap-1">
                  {item.footnote.map((fn, j) => (
                    <a
                      key={j}
                      href={fn.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs underline underline-offset-2 transition-opacity hover:opacity-70"
                      style={{ color: "var(--color-muted)" }}
                    >
                      ↗ {fn.text}
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
