import Link from "next/link";

const RESEARCH = [
  {
    concept: "Cognitive Load Theory",
    summary:
      "Sweller's framework distinguishes germane load (productive struggle that builds schemas) from extraneous load (confusion that doesn't). The key implication for AI use: when a task is building a new skill or schema, the difficulty is the learning — offloading it to AI removes the process that creates retention.",
    papers: [
      {
        title: "Sweller, J. (1988). Cognitive load during problem solving: Effects on learning.",
        href: "https://link.springer.com/article/10.1007/BF00608906",
      },
      {
        title: "Sweller, J., van Merriënboer, J., & Paas, F. (1998). Cognitive architecture and instructional design.",
        href: "https://link.springer.com/article/10.1023/A:1022193728205",
      },
    ],
  },
  {
    concept: "The Generation Effect",
    summary:
      "Memory for information is stronger when you generate it yourself rather than read it. The effect holds even when generation produces errors — the act of trying to produce information, even unsuccessfully, creates stronger encoding than passive exposure.",
    papers: [
      {
        title: "Slamecka, N. J., & Graf, P. (1978). The generation effect: Delineation of a phenomenon.",
        href: "https://psycnet.apa.org/record/1979-20045-001",
      },
      {
        title: "Bertsch, S., Pesta, B. J., Wiscott, R., & McDaniel, M. A. (2007). The generation effect: A meta-analytic review.",
        href: "https://psycnet.apa.org/record/2007-06029-008",
      },
    ],
  },
  {
    concept: "The Testing Effect",
    summary:
      "Retrieval practice — being tested on material — produces more durable learning than re-studying the same material for the same amount of time. This is the strongest evidence for how to study for closed-book exams: practice retrieval, don't re-read. It also motivates the 'Socratic AI' use pattern in the decision guide.",
    papers: [
      {
        title: "Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention.",
        href: "https://journals.sagepub.com/doi/10.1111/j.1467-9280.2006.01693.x",
      },
      {
        title: "Karpicke, J. D., & Blunt, J. R. (2011). Retrieval practice produces more learning than elaborative studying with concept mapping.",
        href: "https://www.science.org/doi/10.1126/science.1199327",
      },
    ],
  },
  {
    concept: "Desirable Difficulties",
    summary:
      "Bjork's framework for learning interventions that slow acquisition but improve long-term retention. These include spacing, interleaving, and retrieval practice — all of which feel less effective in the moment but produce better outcomes. Relevant here: the difficulty of working through a problem before looking things up is often a desirable difficulty, not an obstacle to be removed.",
    papers: [
      {
        title: "Bjork, R. A. (1994). Memory and metamemory considerations in the training of human beings.",
        href: "https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/07/RBjork_1994.pdf",
      },
      {
        title: "Kornell, N., & Bjork, R. A. (2008). Learning concepts and categories: Is spacing the 'enemy of induction'?",
        href: "https://psycnet.apa.org/record/2008-13321-008",
      },
    ],
  },
  {
    concept: "Impasse-Driven Learning",
    summary:
      "VanLehn's research on tutored problem solving found that the learning that occurs at impasse points — when students are genuinely stuck — is qualitatively different from and more durable than learning that occurs during smooth problem solving. This underpins the 'stuck_helper' recommendation: getting unstuck is fine, but the impasse itself has value.",
    papers: [
      {
        title: "VanLehn, K. (1999). Rule-learning events in the acquisition of a complex skill: An evaluation of cascade.",
        href: "https://onlinelibrary.wiley.com/doi/10.1207/s15516709cog2304_2",
      },
    ],
  },
];

export default function AboutPage() {
  return (
    <main
      className="min-h-screen py-16 px-6 md:px-16"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-block mb-12 text-sm transition-opacity hover:opacity-70"
          style={{ color: "var(--color-muted)" }}
        >
          ← Back
        </Link>

        <p
          className="text-sm font-medium tracking-widest uppercase mb-6"
          style={{ color: "var(--color-mit-red)" }}
        >
          Research grounding
        </p>

        <h1
          className="font-serif text-4xl md:text-5xl font-semibold leading-tight mb-6"
          style={{ color: "var(--color-foreground)" }}
        >
          The cognitive science behind hAI
        </h1>

        <p
          className="text-base md:text-lg leading-relaxed mb-16"
          style={{ color: "var(--color-muted)" }}
        >
          This guide is grounded in decades of cognitive science research on
          learning and memory — not in productivity heuristics or AI company
          guidelines. The five frameworks below are the ones that most directly
          inform the decision logic and playbook recommendations.
        </p>

        <div className="flex flex-col gap-16">
          {RESEARCH.map((r, i) => (
            <div key={i}>
              <div
                className="h-px mb-8"
                style={{ backgroundColor: "var(--color-border)" }}
              />
              <h2
                className="font-serif text-2xl md:text-3xl font-semibold mb-4"
                style={{ color: "var(--color-foreground)" }}
              >
                {r.concept}
              </h2>
              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: "var(--color-muted)" }}
              >
                {r.summary}
              </p>
              <div className="flex flex-col gap-2">
                {r.papers.map((p, j) => (
                  <a
                    key={j}
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm underline underline-offset-2 transition-opacity hover:opacity-70"
                    style={{ color: "var(--color-muted)" }}
                  >
                    ↗ {p.title}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-20 pt-8 border-t"
          style={{ borderColor: "var(--color-border)" }}
        >
          <p className="text-sm" style={{ color: "var(--color-muted)" }}>
            Questions or corrections?{" "}
            <a
              href="mailto:qqouyang77@gmail.com"
              className="underline underline-offset-2 hover:opacity-70 transition-opacity"
              style={{ color: "var(--color-mit-red)" }}
            >
              qqouyang77@gmail.com
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
