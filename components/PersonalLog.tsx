"use client";

import {
  useState,
  useEffect,
  useRef,
  forwardRef,
  useImperativeHandle,
} from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import dynamic from "next/dynamic";

const BarChart = dynamic(
  () => import("recharts").then((m) => m.BarChart),
  { ssr: false }
);
const Bar = dynamic(
  () => import("recharts").then((m) => m.Bar),
  { ssr: false }
);
const XAxis = dynamic(
  () => import("recharts").then((m) => m.XAxis),
  { ssr: false }
);
const YAxis = dynamic(
  () => import("recharts").then((m) => m.YAxis),
  { ssr: false }
);
const Tooltip = dynamic(
  () => import("recharts").then((m) => m.Tooltip),
  { ssr: false }
);
const ResponsiveContainer = dynamic(
  () => import("recharts").then((m) => m.ResponsiveContainer),
  { ssr: false }
);

const STORAGE_KEY = "hai_log_entries";

const AI_USAGE_LABELS: Record<string, string> = {
  none: "Didn't use AI",
  after: "Consulted AI after attempting",
  scaffold: "Used AI to scaffold",
  heavy: "Used AI heavily",
};

const TASK_LABELS: Record<string, string> = {
  pset: "Problem set",
  essay: "Essay / writing",
  studying: "Studying for exam",
  coding: "Coding project",
  reading: "Reading / research",
  brainstorming: "Brainstorming",
  admin: "Admin / logistics",
  other: "Other",
};

type LogEntry = {
  id: string;
  date: string;
  taskType: string;
  aiUsage: string;
  note: string;
  retentionScore?: number;
  prefilled?: boolean;
};

export type PersonalLogHandle = {
  prefill: (taskType: string, aiUsage: string, note: string) => void;
};

function useLocalStorage<T>(key: string, init: T) {
  const [value, setValue] = useState<T>(init);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {}
    setLoaded(true);
  }, [key]);

  function set(next: T | ((prev: T) => T)) {
    setValue((prev) => {
      const newVal = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      try { localStorage.setItem(key, JSON.stringify(newVal)); } catch {}
      return newVal;
    });
  }

  return [value, set, loaded] as const;
}

function sevenDaysAgo() {
  const d = new Date();
  d.setDate(d.getDate() - 7);
  return d.toISOString();
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function RetentionDashboard({ entries }: { entries: LogEntry[] }) {
  const rated = entries.filter((e) => e.retentionScore !== undefined);
  if (rated.length < 5) return null;

  const byUsage: Record<string, { total: number; count: number }> = {};
  for (const e of rated) {
    if (!byUsage[e.aiUsage]) byUsage[e.aiUsage] = { total: 0, count: 0 };
    byUsage[e.aiUsage].total += e.retentionScore!;
    byUsage[e.aiUsage].count += 1;
  }

  const chartData = Object.entries(byUsage).map(([usage, { total, count }]) => ({
    name: AI_USAGE_LABELS[usage] ?? usage,
    avg: parseFloat((total / count).toFixed(1)),
  }));

  return (
    <div
      className="mt-8 rounded-xl p-6"
      style={{ backgroundColor: "var(--color-muted-bg)", border: "1px solid var(--color-border)" }}
    >
      <p
        className="text-xs font-medium tracking-widest uppercase mb-1"
        style={{ color: "var(--color-mit-red)" }}
      >
        Your retention data
      </p>
      <p className="text-sm mb-6" style={{ color: "var(--color-muted)" }}>
        Average retention score (1–5) by AI usage pattern, across {rated.length} rated entries.
      </p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData} barSize={32}>
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: "#6B6960" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis domain={[0, 5]} tick={{ fontSize: 11, fill: "#6B6960" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1A1A1A",
              border: "none",
              borderRadius: 8,
              color: "white",
              fontSize: 12,
            }}
          />
          <Bar dataKey="avg" fill="#A31F34" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

const PersonalLog = forwardRef<PersonalLogHandle, object>(function PersonalLog(
  _props,
  ref
) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const [entries, setEntries, loaded] = useLocalStorage<LogEntry[]>(STORAGE_KEY, []);
  const [taskType, setTaskType] = useState("pset");
  const [aiUsage, setAiUsage] = useState("after");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [cleared, setCleared] = useState(false);

  useImperativeHandle(ref, () => ({
    prefill(t, u, n) {
      setTaskType(t);
      setAiUsage(u);
      setNote(n);
      setSubmitted(false);
    },
  }));

  function addEntry() {
    const entry: LogEntry = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      taskType,
      aiUsage,
      note,
    };
    setEntries((prev) => [entry, ...prev]);
    setNote("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  }

  function rateEntry(id: string, score: number) {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, retentionScore: score } : e))
    );
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(entries, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hai-log.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function clearData() {
    setEntries([]);
    setCleared(true);
    setTimeout(() => setCleared(false), 2500);
  }

  const threshold = sevenDaysAgo();
  const pendingRating = entries.filter(
    (e) => e.date < threshold && e.retentionScore === undefined
  );

  return (
    <section
      id="log"
      ref={sectionRef}
      className="py-28 px-6 md:px-16"
      style={{ backgroundColor: "var(--color-muted-bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
          <div className="md:col-span-3">
            <motion.p
              className="text-sm font-medium tracking-widest uppercase sticky top-12"
              style={{ color: "var(--color-mit-red)" }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
            >
              Your log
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
                Track your usage.
              </h2>
              <p className="text-base md:text-lg" style={{ color: "var(--color-muted)" }}>
                A week from now, were you glad you used AI that way? Log your
                decisions and find out what your own data says.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Form */}
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div
                className="rounded-xl p-6 border"
                style={{
                  backgroundColor: "var(--color-card)",
                  borderColor: "var(--color-border)",
                }}
              >
                <p
                  className="text-xs font-medium tracking-widest uppercase mb-6"
                  style={{ color: "var(--color-muted)" }}
                >
                  Log an entry
                </p>

                {/* Task type */}
                <div className="mb-5">
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "var(--color-foreground)" }}
                  >
                    Task type
                  </label>
                  <select
                    value={taskType}
                    onChange={(e) => setTaskType(e.target.value)}
                    className="w-full rounded-lg px-3 py-2.5 text-sm border appearance-none"
                    style={{
                      backgroundColor: "var(--color-background)",
                      borderColor: "var(--color-border)",
                      color: "var(--color-foreground)",
                    }}
                  >
                    {Object.entries(TASK_LABELS).map(([v, l]) => (
                      <option key={v} value={v}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>

                {/* AI usage */}
                <div className="mb-5">
                  <label
                    className="block text-sm font-medium mb-3"
                    style={{ color: "var(--color-foreground)" }}
                  >
                    How did you use AI?
                  </label>
                  <div className="flex flex-col gap-2">
                    {Object.entries(AI_USAGE_LABELS).map(([v, l]) => (
                      <label
                        key={v}
                        className="flex items-center gap-3 cursor-pointer text-sm"
                        style={{ color: "var(--color-muted)" }}
                      >
                        <input
                          type="radio"
                          name="aiUsage"
                          value={v}
                          checked={aiUsage === v}
                          onChange={() => setAiUsage(v)}
                          className="accent-[#A31F34]"
                        />
                        {l}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Note */}
                <div className="mb-6">
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "var(--color-foreground)" }}
                  >
                    Note{" "}
                    <span className="font-normal" style={{ color: "var(--color-muted)" }}>
                      (optional)
                    </span>
                  </label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    placeholder="What did you work on? Anything you'd do differently?"
                    className="w-full rounded-lg px-3 py-2.5 text-sm border resize-none outline-none focus:ring-2"
                    style={{
                      backgroundColor: "var(--color-background)",
                      borderColor: "var(--color-border)",
                      color: "var(--color-foreground)",
                    }}
                  />
                </div>

                <button
                  onClick={addEntry}
                  className="w-full py-3 rounded-full text-sm font-medium text-white transition-all hover:opacity-90 active:scale-95"
                  style={{ backgroundColor: "var(--color-mit-red)" }}
                >
                  {submitted ? "Logged ✓" : "Log entry"}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Entries list */}
          <div className="md:col-span-7">
            {/* Pending retention ratings */}
            {pendingRating.length > 0 && (
              <motion.div
                className="mb-8 rounded-xl p-6 border"
                style={{
                  backgroundColor: "#FFF9F0",
                  borderColor: "#F0D090",
                }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p
                  className="text-xs font-medium tracking-widest uppercase mb-1"
                  style={{ color: "#8B6000" }}
                >
                  1-week check-in
                </p>
                <p className="text-sm mb-4" style={{ color: "#8B6000" }}>
                  These entries are 7+ days old. How well do you understand the
                  material now?
                </p>
                <div className="flex flex-col gap-4">
                  {pendingRating.map((e) => (
                    <div key={e.id}>
                      <p className="text-sm font-medium mb-2" style={{ color: "#5a3a00" }}>
                        {TASK_LABELS[e.taskType] ?? e.taskType} ·{" "}
                        {AI_USAGE_LABELS[e.aiUsage] ?? e.aiUsage} ·{" "}
                        {formatDate(e.date)}
                      </p>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((score) => (
                          <button
                            key={score}
                            onClick={() => rateEntry(e.id, score)}
                            className="w-9 h-9 rounded-full text-sm font-medium border transition-all hover:opacity-80"
                            style={{
                              borderColor: "#F0D090",
                              backgroundColor: "transparent",
                              color: "#8B6000",
                            }}
                          >
                            {score}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Log list */}
            {loaded && entries.length === 0 ? (
              <div
                className="rounded-xl p-8 text-center border"
                style={{
                  borderColor: "var(--color-border)",
                  borderStyle: "dashed",
                }}
              >
                <p className="text-sm" style={{ color: "var(--color-muted)" }}>
                  Your log is empty. Use the decision guide above and hit
                  &ldquo;Log this decision&rdquo; — or add an entry manually.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <AnimatePresence>
                  {entries.map((e) => (
                    <motion.div
                      key={e.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="rounded-xl p-5 border"
                      style={{
                        backgroundColor: "var(--color-card)",
                        borderColor: "var(--color-border)",
                      }}
                    >
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex gap-2 flex-wrap">
                          <span
                            className="text-xs px-2.5 py-1 rounded-full font-medium"
                            style={{
                              backgroundColor: "var(--color-muted-bg)",
                              color: "var(--color-foreground)",
                            }}
                          >
                            {TASK_LABELS[e.taskType] ?? e.taskType}
                          </span>
                          <span
                            className="text-xs px-2.5 py-1 rounded-full font-medium"
                            style={{
                              backgroundColor:
                                e.aiUsage === "none"
                                  ? "#E8F5E9"
                                  : e.aiUsage === "after"
                                  ? "#E3F0F8"
                                  : e.aiUsage === "scaffold"
                                  ? "#FFF3E0"
                                  : "#FDECEA",
                              color:
                                e.aiUsage === "none"
                                  ? "#2E7D32"
                                  : e.aiUsage === "after"
                                  ? "#1565C0"
                                  : e.aiUsage === "scaffold"
                                  ? "#E65100"
                                  : "#B71C1C",
                            }}
                          >
                            {AI_USAGE_LABELS[e.aiUsage] ?? e.aiUsage}
                          </span>
                          {e.retentionScore !== undefined && (
                            <span
                              className="text-xs px-2.5 py-1 rounded-full font-medium"
                              style={{
                                backgroundColor: "#F3E8FF",
                                color: "#6B21A8",
                              }}
                            >
                              Retention: {e.retentionScore}/5
                            </span>
                          )}
                        </div>
                        <span
                          className="text-xs shrink-0"
                          style={{ color: "var(--color-muted)" }}
                        >
                          {formatDate(e.date)}
                        </span>
                      </div>
                      {e.note && (
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: "var(--color-muted)" }}
                        >
                          {e.note}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}

            {/* Dashboard */}
            <RetentionDashboard entries={entries} />

            {/* Actions */}
            {entries.length > 0 && (
              <div className="flex gap-3 mt-6">
                <button
                  onClick={exportData}
                  className="px-5 py-2.5 rounded-full text-sm border transition-all hover:bg-black/5"
                  style={{
                    borderColor: "var(--color-border)",
                    color: "var(--color-muted)",
                  }}
                >
                  Export data (JSON)
                </button>
                <button
                  onClick={clearData}
                  className="px-5 py-2.5 rounded-full text-sm border transition-all hover:bg-red-50"
                  style={{
                    borderColor: "var(--color-border)",
                    color: "var(--color-muted)",
                  }}
                >
                  {cleared ? "Cleared" : "Clear all data"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
});

export default PersonalLog;
