import Link from "next/link";

const demos = [
  {
    name: "MVC",
    href: "/mvc",
    emoji: "🎮",
    desc: "Model-View-Controller — classic separation of concerns",
    tech: ["React", "TypeScript"],
    category: "Classic",
  },
  {
    name: "MVP",
    href: "/mvp",
    emoji: "🎯",
    desc: "Model-View-Presenter — testable presenter logic",
    tech: ["React", "TypeScript"],
    category: "Classic",
  },
  {
    name: "MVVM",
    href: "/mvvm",
    emoji: "🔁",
    desc: "Model-View-ViewModel — two-way reactive binding",
    tech: ["Vue 3", "Reactivity API"],
    category: "Classic",
  },
  {
    name: "HMVC",
    href: "/hmvc",
    emoji: "🏗️",
    desc: "Hierarchical MVC — nested self-contained modules",
    tech: ["React"],
    category: "Classic",
  },
  {
    name: "MVVM-C",
    href: "/mvvm-c",
    emoji: "🧭",
    desc: "MVVM + Coordinator — coordinator handles navigation flow",
    tech: ["React", "Context"],
    category: "Extended",
  },
  {
    name: "VIPER",
    href: "/viper",
    emoji: "🐍",
    desc: "View-Interactor-Presenter-Entity-Router",
    tech: ["React", "TypeScript"],
    category: "Extended",
  },
  {
    name: "Clean Architecture",
    href: "/clean",
    emoji: "🧅",
    desc: "Concentric layers with dependency inversion",
    tech: ["React", "TypeScript"],
    category: "Enterprise",
  },
  {
    name: "Hexagonal",
    href: "/hexagonal",
    emoji: "⬡",
    desc: "Ports & Adapters — isolate core domain from infra",
    tech: ["React", "TypeScript"],
    category: "Enterprise",
  },
  {
    name: "Screaming Architecture",
    href: "/screaming",
    emoji: "📢",
    desc: "Folder structure screams your domain, not frameworks",
    tech: ["React", "TypeScript"],
    category: "Enterprise",
  },
  {
    name: "Flux / Redux",
    href: "/flux-redux",
    emoji: "🔄",
    desc: "Unidirectional data flow with centralized state",
    tech: ["React", "Zustand"],
    category: "State",
  },
  {
    name: "Micro-Frontend",
    href: "/micro-frontend",
    emoji: "🧩",
    desc: "Compose independent mini-apps into one shell",
    tech: ["React"],
    category: "Scale",
  },
  {
    name: "Atomic Design",
    href: "/atomic",
    emoji: "⚛️",
    desc: "Build UIs from atoms up to pages",
    tech: ["React"],
    category: "Design System",
  },
] as const;

const categoryColors: Record<string, { bg: string; text: string }> = {
  Classic:       { bg: "rgba(59,130,246,0.15)",  text: "#60a5fa" },
  Extended:      { bg: "rgba(16,185,129,0.15)",  text: "#34d399" },
  Enterprise:    { bg: "rgba(245,158,11,0.15)",  text: "#fbbf24" },
  State:         { bg: "rgba(239,68,68,0.15)",   text: "#f87171" },
  Scale:         { bg: "rgba(168,85,247,0.15)",  text: "#c084fc" },
  "Design System":{ bg: "rgba(236,72,153,0.15)", text: "#f472b6" },
};

export default function HomePage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#0d0d16", color: "#e2e8f0" }}
    >
      {/* ── Hero ── */}
      <header className="w-full max-w-6xl mx-auto px-6 pt-20 pb-14 text-center">
        {/* Glow orb behind title */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 -translate-x-1/2"
          style={{
            top: 0,
            width: 600,
            height: 300,
            background:
              "radial-gradient(ellipse at center, rgba(124,58,237,0.18) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <div className="relative">
          <p
            className="inline-block text-sm font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#a78bfa" }}
          >
            Interactive Reference
          </p>
          <h1
            className="text-5xl sm:text-6xl font-bold tracking-tight mb-5"
            style={{
              background: "linear-gradient(135deg, #e2e8f0 30%, #a78bfa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Frontend Architecture Demos
          </h1>
          <p
            className="max-w-xl mx-auto text-lg leading-relaxed"
            style={{ color: "#94a3b8" }}
          >
            Explore 12 battle-tested architectural patterns — each one is a
            self-contained interactive demo you can read, run, and dissect.
          </p>
        </div>

        {/* Stats bar */}
        <div
          className="inline-flex gap-8 mt-10 px-8 py-4 rounded-2xl"
          style={{
            background: "#13131f",
            border: "1px solid #252535",
          }}
        >
          {[
            { value: "12", label: "Patterns" },
            { value: "5", label: "Categories" },
            { value: "100%", label: "Interactive" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div
                className="text-2xl font-bold"
                style={{ color: "#a78bfa" }}
              >
                {value}
              </div>
              <div className="text-xs mt-0.5" style={{ color: "#64748b" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </header>

      {/* ── Demo Grid ── */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {demos.map((demo) => {
            const cat = categoryColors[demo.category] ?? {
              bg: "rgba(124,58,237,0.15)",
              text: "#a78bfa",
            };
            return (
              <Link key={demo.href} href={demo.href} className="block group">
                <article
                  className="demo-card h-full flex flex-col p-6"
                >
                  {/* Top row: emoji + category badge */}
                  <div className="flex items-start justify-between mb-4">
                    <span
                      className="text-4xl leading-none select-none"
                      role="img"
                      aria-label={demo.name}
                    >
                      {demo.emoji}
                    </span>
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: cat.bg, color: cat.text }}
                    >
                      {demo.category}
                    </span>
                  </div>

                  {/* Name */}
                  <h2
                    className="text-lg font-bold mb-2 group-hover:text-purple-400 transition-colors duration-200"
                    style={{ color: "#e2e8f0" }}
                  >
                    {demo.name}
                  </h2>

                  {/* Description */}
                  <p
                    className="text-sm leading-relaxed flex-1 mb-4"
                    style={{ color: "#94a3b8" }}
                  >
                    {demo.desc}
                  </p>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {demo.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-md font-mono"
                        style={{
                          background: "#1e1e30",
                          color: "#94a3b8",
                          border: "1px solid #252535",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Arrow hint */}
                  <div
                    className="flex items-center gap-1 mt-4 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ color: "#7c3aed" }}
                  >
                    <span>Explore demo</span>
                    <span className="translate-x-0 group-hover:translate-x-1 transition-transform duration-200 inline-block">
                      →
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer
        className="w-full text-center py-8 px-6 text-sm"
        style={{
          borderTop: "1px solid #252535",
          color: "#64748b",
        }}
      >
        <p>
          Each demo is interactive —{" "}
          <span style={{ color: "#a78bfa" }}>see the pattern in action.</span>
        </p>
      </footer>
    </div>
  );
}
