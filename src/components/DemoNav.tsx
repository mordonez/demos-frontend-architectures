import Link from "next/link";

interface DemoNavProps {
  title: string;
  subtitle: string;
}

export default function DemoNav({ title, subtitle }: DemoNavProps) {
  return (
    <nav
      className="w-full sticky top-0 z-50"
      style={{
        background: "#13131f",
        borderBottom: "1px solid #252535",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center gap-6">
        {/* Back link */}
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm font-medium shrink-0 group transition-colors duration-150"
          style={{ color: "#64748b" }}
        >
          <span
            className="inline-block transition-transform duration-150 group-hover:-translate-x-0.5"
            aria-hidden="true"
          >
            ←
          </span>
          <span className="group-hover:text-purple-400 transition-colors duration-150">
            Back
          </span>
        </Link>

        {/* Divider */}
        <div
          className="h-5 w-px shrink-0"
          style={{ background: "#252535" }}
          aria-hidden="true"
        />

        {/* Title + subtitle */}
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-3 truncate">
            <h1
              className="text-base font-bold truncate"
              style={{ color: "#e2e8f0" }}
            >
              {title}
            </h1>
            {subtitle && (
              <span
                className="text-sm truncate hidden sm:block"
                style={{ color: "#64748b" }}
              >
                {subtitle}
              </span>
            )}
          </div>
        </div>

        {/* Purple accent dot */}
        <div
          className="shrink-0 w-2 h-2 rounded-full"
          style={{
            background: "#7c3aed",
            boxShadow: "0 0 8px rgba(124,58,237,0.6)",
          }}
          aria-hidden="true"
        />
      </div>
    </nav>
  );
}
