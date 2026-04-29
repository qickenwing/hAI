export default function Footer() {
  return (
    <footer
      className="py-16 px-6 md:px-16 border-t"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "var(--color-background)",
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p
            className="font-serif text-lg font-semibold mb-1"
            style={{ color: "var(--color-foreground)" }}
          >
            hAI
          </p>
          <p className="text-sm" style={{ color: "var(--color-muted)" }}>
            Built at MIT. Feedback welcome →{" "}
            <a
              href="mailto:qqouyang77@gmail.com"
              className="underline underline-offset-2 hover:opacity-70 transition-opacity"
              style={{ color: "var(--color-mit-red)" }}
            >
              qqouyang77@gmail.com
            </a>
          </p>
        </div>
        <div className="flex gap-6 text-sm" style={{ color: "var(--color-muted)" }}>
          <a
            href="/about"
            className="hover:opacity-70 transition-opacity underline underline-offset-2"
          >
            Research grounding
          </a>
          <a
            href="https://github.com/qqouyang77/hAI"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition-opacity underline underline-offset-2"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
