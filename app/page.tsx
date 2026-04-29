"use client";

import { useRef } from "react";
import Hero from "@/components/Hero";
import Premise from "@/components/Premise";
import DecisionTree from "@/components/DecisionTree";
import Playbook from "@/components/Playbook";
import PersonalLog, { PersonalLogHandle } from "@/components/PersonalLog";
import Footer from "@/components/Footer";

const AI_USAGE_MAP: Record<string, string> = {
  low_stakes: "none",
  brainstorm: "scaffold",
  verifier: "after",
  scaffold_danger: "none",
  stuck_helper: "after",
  study_guide: "after",
  writing_scaffold: "scaffold",
  reading_assist: "after",
};

export default function Home() {
  const logRef = useRef<PersonalLogHandle>(null);

  function handleLogDecision(
    answers: { task?: string; recall?: string; position?: string },
    recommendation: { id: string; verdict: string }
  ) {
    const taskType = answers.task ?? "other";
    const aiUsage = AI_USAGE_MAP[recommendation.id] ?? "after";
    const note = `Via decision guide: "${recommendation.verdict}"`;
    logRef.current?.prefill(taskType, aiUsage, note);
  }

  return (
    <main>
      <Hero />
      <Premise />
      <DecisionTree onLogDecision={handleLogDecision} />
      <Playbook />
      <PersonalLog ref={logRef} />
      <Footer />
    </main>
  );
}
