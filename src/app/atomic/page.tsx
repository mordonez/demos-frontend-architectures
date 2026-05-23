"use client";

import { useState } from "react";
import DemoNav from "@/components/DemoNav";

// ══════════════════════════════════════════════════════════════════════════════
// ATOMS  — single-purpose building blocks
// ══════════════════════════════════════════════════════════════════════════════

// ── Button ───────────────────────────────────────────────────────────────────
interface ButtonAtomProps {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

const BUTTON_STYLES = {
  base: {
    border: "none",
    borderRadius: 7,
    cursor: "pointer",
    fontFamily: "var(--font-mono)",
    fontWeight: 600,
    transition: "all 0.15s",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.35rem",
  },
  variant: {
    primary:   { background: "linear-gradient(135deg, #84cc16, #65a30d)", color: "#0a0a0a" },
    secondary: { background: "rgba(132,204,22,0.1)", color: "#84cc16", border: "1px solid rgba(132,204,22,0.35)" },
    ghost:     { background: "transparent", color: "#9ca3af", border: "1px solid #252535" },
    danger:    { background: "rgba(239,68,68,0.12)", color: "#f87171", border: "1px solid rgba(239,68,68,0.3)" },
  },
  size: {
    sm: { padding: "0.25rem 0.65rem", fontSize: "0.72rem" },
    md: { padding: "0.4rem 0.9rem",  fontSize: "0.82rem" },
    lg: { padding: "0.6rem 1.25rem", fontSize: "0.95rem" },
  },
};

function Button({ variant = "primary", size = "md", disabled = false, onClick, children }: ButtonAtomProps) {
  return (
    <button
      onClick={disabled ? undefined : onClick}
      style={{
        ...BUTTON_STYLES.base,
        ...BUTTON_STYLES.variant[variant],
        ...BUTTON_STYLES.size[size],
        opacity: disabled ? 0.45 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
      } as React.CSSProperties}
    >
      {children}
    </button>
  );
}

// ── Input ────────────────────────────────────────────────────────────────────
interface InputAtomProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (v: string) => void;
  error?: string;
}

function Input({ type = "text", placeholder, value = "", onChange, error }: InputAtomProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      style={{
        background: "#0d0d16",
        border: `1px solid ${error ? "rgba(239,68,68,0.6)" : "#252535"}`,
        borderRadius: 7,
        padding: "0.45rem 0.75rem",
        color: "#e2e8f0",
        fontFamily: "var(--font-mono)",
        fontSize: "0.82rem",
        outline: "none",
        width: "100%",
        boxSizing: "border-box" as const,
        transition: "border-color 0.15s",
      }}
    />
  );
}

// ── Badge ────────────────────────────────────────────────────────────────────
type BadgeColor = "blue" | "green" | "red" | "yellow" | "purple" | "gray" | "lime";
interface BadgeAtomProps { label: string; color?: BadgeColor }

const BADGE_COLORS: Record<BadgeColor, { bg: string; text: string; border: string }> = {
  blue:   { bg: "rgba(59,130,246,0.12)",  text: "#60a5fa", border: "rgba(59,130,246,0.3)"  },
  green:  { bg: "rgba(34,197,94,0.12)",   text: "#4ade80", border: "rgba(34,197,94,0.3)"   },
  red:    { bg: "rgba(239,68,68,0.12)",   text: "#f87171", border: "rgba(239,68,68,0.3)"   },
  yellow: { bg: "rgba(234,179,8,0.12)",   text: "#fbbf24", border: "rgba(234,179,8,0.3)"   },
  purple: { bg: "rgba(168,85,247,0.12)",  text: "#c084fc", border: "rgba(168,85,247,0.3)"  },
  gray:   { bg: "rgba(107,114,128,0.12)", text: "#9ca3af", border: "rgba(107,114,128,0.3)" },
  lime:   { bg: "rgba(132,204,22,0.12)",  text: "#84cc16", border: "rgba(132,204,22,0.3)"  },
};

function Badge({ label, color = "lime" }: BadgeAtomProps) {
  const c = BADGE_COLORS[color];
  return (
    <span
      style={{
        display: "inline-block",
        background: c.bg,
        color: c.text,
        border: `1px solid ${c.border}`,
        borderRadius: 5,
        padding: "0.12rem 0.5rem",
        fontFamily: "var(--font-mono)",
        fontSize: "0.68rem",
        fontWeight: 600,
        whiteSpace: "nowrap" as const,
      }}
    >
      {label}
    </span>
  );
}

// ── Avatar ────────────────────────────────────────────────────────────────────
interface AvatarAtomProps { initials: string; size?: "sm" | "md" | "lg"; color?: string }
const AVATAR_SIZES = { sm: 28, md: 40, lg: 56 };
const AVATAR_FS    = { sm: "0.62rem", md: "0.85rem", lg: "1.1rem" };

function Avatar({ initials, size = "md", color = "#84cc16" }: AvatarAtomProps) {
  const sz = AVATAR_SIZES[size];
  return (
    <div
      style={{
        width: sz,
        height: sz,
        borderRadius: "50%",
        background: `linear-gradient(135deg, ${color}cc, ${color}66)`,
        border: `1px solid ${color}44`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-mono)",
        fontSize: AVATAR_FS[size],
        fontWeight: 700,
        color: "#fff",
        flexShrink: 0,
        letterSpacing: "0.02em",
      }}
    >
      {initials}
    </div>
  );
}

// ── Icon ─────────────────────────────────────────────────────────────────────
const ICON_MAP: Record<string, string> = {
  search: "🔍", bell: "🔔", star: "⭐", check: "✅", warning: "⚠️",
  rocket: "🚀", chart: "📊", user: "👤", chat: "💬", heart: "❤️",
  code: "💻", fire: "🔥", lock: "🔒", arrow: "→", plus: "+",
  close: "✕", settings: "⚙️", home: "🏠", mail: "📧", eye: "👁",
};
interface IconAtomProps { name: string; size?: "sm" | "md" | "lg" }
const ICON_SIZES = { sm: "0.85rem", md: "1.1rem", lg: "1.4rem" };

function Icon({ name, size = "md" }: IconAtomProps) {
  return (
    <span style={{ fontSize: ICON_SIZES[size], lineHeight: 1, display: "inline-block" }}>
      {ICON_MAP[name] ?? "●"}
    </span>
  );
}

// ── Heading ───────────────────────────────────────────────────────────────────
interface HeadingAtomProps { level?: 1 | 2 | 3 | 4; children: React.ReactNode }
const HEADING_STYLES: Record<number, { fontSize: string; fontWeight: number; color: string }> = {
  1: { fontSize: "1.8rem", fontWeight: 800, color: "#e2e8f0" },
  2: { fontSize: "1.3rem", fontWeight: 700, color: "#e2e8f0" },
  3: { fontSize: "1rem",   fontWeight: 600, color: "#cbd5e1" },
  4: { fontSize: "0.85rem",fontWeight: 600, color: "#94a3b8" },
};

function Heading({ level = 2, children }: HeadingAtomProps) {
  const s = HEADING_STYLES[level];
  const style: React.CSSProperties = { margin: 0, ...s, fontFamily: "var(--font-mono)" };
  if (level === 1) return <h1 style={style}>{children}</h1>;
  if (level === 3) return <h3 style={style}>{children}</h3>;
  if (level === 4) return <h4 style={style}>{children}</h4>;
  return <h2 style={style}>{children}</h2>;
}

// ── Text ─────────────────────────────────────────────────────────────────────
interface TextAtomProps { variant?: "body" | "caption" | "label" | "error"; children: React.ReactNode }
const TEXT_STYLES = {
  body:    { fontSize: "0.88rem", color: "#94a3b8", lineHeight: 1.65 },
  caption: { fontSize: "0.72rem", color: "#6b7280", lineHeight: 1.5  },
  label:   { fontSize: "0.72rem", color: "#9ca3af", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.08em" },
  error:   { fontSize: "0.72rem", color: "#f87171", lineHeight: 1.5  },
};

function Text({ variant = "body", children }: TextAtomProps) {
  const s = TEXT_STYLES[variant];
  return <p style={{ margin: 0, fontFamily: "var(--font-mono)", ...s }}>{children}</p>;
}

// ══════════════════════════════════════════════════════════════════════════════
// MOLECULES  — 2-3 atoms combined
// ══════════════════════════════════════════════════════════════════════════════

// ── SearchBar ────────────────────────────────────────────────────────────────
interface SearchBarMoleculeProps { onSearch?: (q: string) => void }

function SearchBar({ onSearch }: SearchBarMoleculeProps) {
  const [q, setQ] = useState("");
  return (
    <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
      <div style={{ position: "relative", flex: 1 }}>
        <span style={{ position: "absolute", left: "0.6rem", top: "50%", transform: "translateY(-50%)", fontSize: "0.8rem" }}>
          <Icon name="search" size="sm" />
        </span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch?.(q)}
          placeholder="Search…"
          style={{
            background: "#0d0d16",
            border: "1px solid #252535",
            borderRadius: 7,
            padding: "0.4rem 0.75rem 0.4rem 2rem",
            color: "#e2e8f0",
            fontFamily: "var(--font-mono)",
            fontSize: "0.82rem",
            outline: "none",
            width: "100%",
            boxSizing: "border-box" as const,
          }}
        />
      </div>
      <Button size="sm" onClick={() => onSearch?.(q)}>Search</Button>
    </div>
  );
}

// ── UserInfo ─────────────────────────────────────────────────────────────────
interface UserInfoMoleculeProps {
  name: string;
  role: string;
  status?: "online" | "away" | "offline";
  avatarColor?: string;
}

function UserInfo({ name, role, status = "online", avatarColor = "#84cc16" }: UserInfoMoleculeProps) {
  const statusColors = { online: "#4ade80", away: "#fbbf24", offline: "#6b7280" };
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
      <div style={{ position: "relative" }}>
        <Avatar initials={initials} size="md" color={avatarColor} />
        <div
          style={{
            position: "absolute",
            bottom: 1,
            right: 1,
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: statusColors[status],
            border: "2px solid #13131f",
          }}
        />
      </div>
      <div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", fontWeight: 600, color: "#e2e8f0" }}>{name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", marginTop: "0.1rem" }}>
          <Text variant="caption">{role}</Text>
          <Badge label={status} color={status === "online" ? "green" : status === "away" ? "yellow" : "gray"} />
        </div>
      </div>
    </div>
  );
}

// ── StatCard ──────────────────────────────────────────────────────────────────
interface StatCardMoleculeProps {
  icon: string;
  value: string;
  label: string;
  trend?: string;
  trendUp?: boolean;
}

function StatCard({ icon, value, label, trend, trendUp }: StatCardMoleculeProps) {
  return (
    <div
      style={{
        background: "rgba(132,204,22,0.04)",
        border: "1px solid rgba(132,204,22,0.15)",
        borderRadius: 10,
        padding: "1rem 1.25rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.3rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Icon name={icon} size="md" />
        {trend && (
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              color: trendUp ? "#4ade80" : "#f87171",
            }}
          >
            {trendUp ? "↑" : "↓"} {trend}
          </span>
        )}
      </div>
      <Heading level={2}>{value}</Heading>
      <Text variant="caption">{label}</Text>
    </div>
  );
}

// ── FormField ─────────────────────────────────────────────────────────────────
interface FormFieldMoleculeProps {
  label: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: (v: string) => void;
  error?: string;
}

function FormField({ label, placeholder, type, value, onChange, error }: FormFieldMoleculeProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
      <Text variant="label">{label}</Text>
      <Input type={type} placeholder={placeholder} value={value} onChange={onChange} error={error} />
      {error && <Text variant="error">{error}</Text>}
    </div>
  );
}

// ── NotificationItem ──────────────────────────────────────────────────────────
interface NotificationMoleculeProps {
  icon: string;
  message: string;
  time: string;
  unread?: boolean;
  onDismiss?: () => void;
}

function NotificationItem({ icon, message, time, unread = false, onDismiss }: NotificationMoleculeProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.6rem",
        padding: "0.6rem 0.8rem",
        background: unread ? "rgba(132,204,22,0.05)" : "transparent",
        border: `1px solid ${unread ? "rgba(132,204,22,0.2)" : "#1e1e30"}`,
        borderRadius: 8,
      }}
    >
      <Icon name={icon} size="sm" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <Text variant="body">{message}</Text>
        <Text variant="caption">{time}</Text>
      </div>
      {unread && <Badge label="new" color="lime" />}
      {onDismiss && (
        <button
          onClick={onDismiss}
          style={{ background: "none", border: "none", color: "#4b5563", cursor: "pointer", padding: "0.1rem", fontSize: "0.75rem" }}
        >
          ✕
        </button>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ORGANISMS  — complex sections built from molecules/atoms
// ══════════════════════════════════════════════════════════════════════════════

// ── Header Organism ────────────────────────────────────────────────────────────
interface HeaderOrganismProps {
  user: { name: string; role: string; avatarColor: string };
  notificationCount: number;
}

function Header({ user, notificationCount }: HeaderOrganismProps) {
  return (
    <header
      style={{
        background: "#13131f",
        border: "1px solid #252535",
        borderRadius: 10,
        padding: "0.75rem 1.25rem",
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        flexWrap: "wrap",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginRight: "1rem" }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 6,
            background: "linear-gradient(135deg, #84cc16, #65a30d)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.75rem",
            fontWeight: 800,
            color: "#000",
          }}
        >
          A
        </div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", fontWeight: 700, color: "#84cc16" }}>AtomicUI</span>
      </div>

      {/* Nav */}
      <nav style={{ display: "flex", gap: "0.25rem", flex: 1, flexWrap: "wrap" }}>
        {["Dashboard", "Projects", "Team", "Settings"].map((item, i) => (
          <button
            key={item}
            style={{
              background: i === 0 ? "rgba(132,204,22,0.1)" : "transparent",
              border: "none",
              borderRadius: 6,
              padding: "0.3rem 0.7rem",
              color: i === 0 ? "#84cc16" : "#6b7280",
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              cursor: "pointer",
            }}
          >
            {item}
          </button>
        ))}
      </nav>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <SearchBar />
        <div style={{ position: "relative" }}>
          <Button variant="ghost" size="sm">
            <Icon name="bell" size="sm" />
          </Button>
          {notificationCount > 0 && (
            <div
              style={{
                position: "absolute",
                top: -4,
                right: -4,
                background: "#ef4444",
                color: "#fff",
                fontSize: "0.55rem",
                fontWeight: 700,
                borderRadius: "50%",
                width: 14,
                height: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-mono)",
              }}
            >
              {notificationCount}
            </div>
          )}
        </div>
        <UserInfo name={user.name} role={user.role} avatarColor={user.avatarColor} />
      </div>
    </header>
  );
}

// ── ProductCard Organism ───────────────────────────────────────────────────────
interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  rating: string;
  users: string;
  status: "active" | "beta" | "deprecated";
}

function ProductCard({ product }: { product: Product }) {
  const statusColor: Record<string, BadgeColor> = { active: "green", beta: "yellow", deprecated: "red" };
  const initials = product.name.split(" ").map((w: string) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div
      style={{
        background: "#0d0d16",
        border: "1px solid #252535",
        borderRadius: 10,
        padding: "1.25rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.5rem" }}>
        <Avatar initials={initials} size="md" color="#84cc16" />
        <Badge label={product.status} color={statusColor[product.status]} />
      </div>
      <div>
        <Heading level={3}>{product.name}</Heading>
        <div style={{ marginTop: "0.25rem" }}>
          <Text variant="body">{product.description}</Text>
        </div>
      </div>
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        <Badge label={product.category} color="lime" />
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <StatCard icon="star" value={product.rating} label="Rating" trendUp />
        <StatCard icon="user" value={product.users} label="Users" trendUp trend="12%" />
      </div>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <Button size="sm">View Details</Button>
        <Button variant="ghost" size="sm">Share</Button>
      </div>
    </div>
  );
}

// ── UserDashboardStats Organism ────────────────────────────────────────────────
interface DashStats {
  totalUsers: string;
  revenue: string;
  activeProjects: string;
  deployments: string;
}

function UserDashboardStats({ stats }: { stats: DashStats }) {
  return (
    <div>
      <div style={{ marginBottom: "0.75rem" }}>
        <Heading level={3}>Overview</Heading>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "0.75rem" }}>
        <StatCard icon="user"   value={stats.totalUsers}      label="Total Users"      trend="8.1%"  trendUp />
        <StatCard icon="fire"   value={stats.revenue}         label="Revenue"          trend="14.2%" trendUp />
        <StatCard icon="code"   value={stats.activeProjects}  label="Active Projects"  trend="2.3%"  trendUp={false} />
        <StatCard icon="rocket" value={stats.deployments}     label="Deployments"      trend="22.5%" trendUp />
      </div>
    </div>
  );
}

// ── CommentSection Organism ────────────────────────────────────────────────────
interface Comment {
  id: string;
  author: string;
  role: string;
  avatarColor: string;
  text: string;
  time: string;
}

function CommentSection({ comments: initial }: { comments: Comment[] }) {
  const [comments, setComments] = useState<Comment[]>(initial);
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim()) return;
    setComments((cs) => [
      ...cs,
      { id: Date.now().toString(), author: "You", role: "Viewer", avatarColor: "#84cc16", text: text.trim(), time: "just now" },
    ]);
    setText("");
  };

  return (
    <div>
      <div style={{ marginBottom: "0.75rem" }}>
        <Heading level={3}>Discussion</Heading>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1rem" }}>
        {comments.map((c) => (
          <div key={c.id} style={{ display: "flex", gap: "0.75rem" }}>
            <Avatar
              initials={c.author.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
              size="sm"
              color={c.avatarColor}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", fontWeight: 600, color: "#e2e8f0" }}>{c.author}</span>
                <Badge label={c.role} color="gray" />
                <Text variant="caption">{c.time}</Text>
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid #1e1e30",
                  borderRadius: 8,
                  padding: "0.6rem 0.85rem",
                }}
              >
                <Text variant="body">{c.text}</Text>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <FormField
          label="Add a comment"
          placeholder="Write something…"
          value={text}
          onChange={setText}
        />
        <div>
          <Button onClick={submit} disabled={!text.trim()}>Post Comment</Button>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// TEMPLATE  — page layout with organisms
// ══════════════════════════════════════════════════════════════════════════════

const DEMO_DATA = {
  user: { name: "Morgan Chen", role: "Product Designer", avatarColor: "#84cc16" },
  stats: { totalUsers: "12,841", revenue: "$48.2k", activeProjects: "37", deployments: "284" },
  products: [
    { id: "p1", name: "Design System", description: "Atomic component library with full theming support.", category: "UI",      rating: "4.9", users: "2.1k", status: "active"     as const },
    { id: "p2", name: "API Gateway",   description: "Scalable request routing and rate-limiting layer.",  category: "Backend", rating: "4.7", users: "840",  status: "active"     as const },
    { id: "p3", name: "Analytics SDK", description: "Drop-in event tracking with privacy controls.",      category: "SDK",     rating: "4.5", users: "590",  status: "beta"       as const },
  ],
  comments: [
    { id: "c1", author: "Alex Rivera",   role: "Engineer",  avatarColor: "#3b82f6", text: "Love the new atomic structure — makes it so much easier to compose new screens.", time: "2h ago" },
    { id: "c2", author: "Sam Park",      role: "Designer",  avatarColor: "#a855f7", text: "The organisms feel really natural. Heading → Text → Button flows well.", time: "1h ago" },
    { id: "c3", author: "Jamie Foster",  role: "PM",        avatarColor: "#f97316", text: "Can we get a template for the settings page next?", time: "30m ago" },
  ],
  notifications: [
    { id: "nn1", icon: "check",   message: "Design system v2.0 shipped",             time: "2m ago",  unread: true  },
    { id: "nn2", icon: "chat",    message: "New comment on your PR",                  time: "12m ago", unread: true  },
    { id: "nn3", icon: "rocket",  message: "Deployment to staging completed",         time: "1h ago",  unread: false },
    { id: "nn4", icon: "warning", message: "API latency spike detected",              time: "2h ago",  unread: false },
  ],
};

function DashboardTemplate() {
  const [notifList, setNotifList] = useState(DEMO_DATA.notifications);
  const unreadCount = notifList.filter((n) => n.unread).length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <Header user={DEMO_DATA.user} notificationCount={unreadCount} />

      <UserDashboardStats stats={DEMO_DATA.stats} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
        {DEMO_DATA.products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "1.25rem", alignItems: "start" }}>
        <CommentSection comments={DEMO_DATA.comments} />

        <div>
          <div style={{ marginBottom: "0.75rem" }}>
            <Heading level={3}>Notifications</Heading>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            {notifList.map((n) => (
              <NotificationItem
                key={n.id}
                icon={n.icon}
                message={n.message}
                time={n.time}
                unread={n.unread}
                onDismiss={() => setNotifList((ls) => ls.filter((l) => l.id !== n.id))}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// COMPONENT EXPLORER
// ══════════════════════════════════════════════════════════════════════════════

type Level = "Atoms" | "Molecules" | "Organisms" | "Templates" | "Pages";

const LEVELS: Level[] = ["Atoms", "Molecules", "Organisms", "Templates", "Pages"];

const LEVEL_DESCRIPTIONS: Record<Level, string> = {
  Atoms:     "The smallest indivisible UI elements. No dependencies on other components.",
  Molecules: "Simple groups of UI elements functioning together as a unit.",
  Organisms: "Relatively complex components composed of groups of molecules and atoms.",
  Templates: "Page-level structures that place organisms into a layout.",
  Pages:     "Specific instances of templates filled with real data.",
};

const LEVEL_COLORS: Record<Level, string> = {
  Atoms:     "#84cc16",
  Molecules: "#22d3ee",
  Organisms: "#a855f7",
  Templates: "#f97316",
  Pages:     "#ec4899",
};

// ── Atom Explorer ──────────────────────────────────────────────────────────────
function AtomExplorer() {
  const [btnVariant, setBtnVariant] = useState<ButtonAtomProps["variant"]>("primary");
  const [btnSize, setBtnSize] = useState<ButtonAtomProps["size"]>("md");
  const [badgeColor, setBadgeColor] = useState<BadgeColor>("lime");
  const [avatarSize, setAvatarSize] = useState<AvatarAtomProps["size"]>("md");
  const [inputVal, setInputVal] = useState("Hello Atoms");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

      {/* Button */}
      <AtomShowcase name="Button" uses={[]} description="Triggers actions. Supports 4 variants and 3 sizes.">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            {(["primary","secondary","ghost","danger"] as const).map((v) => (
              <button key={v} onClick={() => setBtnVariant(v)}
                style={{ background: btnVariant === v ? "rgba(132,204,22,0.15)" : "transparent", border: `1px solid ${btnVariant === v ? "#84cc16" : "#252535"}`, borderRadius: 5, padding: "0.2rem 0.55rem", color: btnVariant === v ? "#84cc16" : "#6b7280", fontFamily: "var(--font-mono)", fontSize: "0.68rem", cursor: "pointer" }}>
                {v}
              </button>
            ))}
            <span style={{ marginLeft: "0.5rem", display: "flex", gap: "0.3rem" }}>
              {(["sm","md","lg"] as const).map((s) => (
                <button key={s} onClick={() => setBtnSize(s)}
                  style={{ background: btnSize === s ? "rgba(132,204,22,0.15)" : "transparent", border: `1px solid ${btnSize === s ? "#84cc16" : "#252535"}`, borderRadius: 5, padding: "0.2rem 0.5rem", color: btnSize === s ? "#84cc16" : "#6b7280", fontFamily: "var(--font-mono)", fontSize: "0.68rem", cursor: "pointer" }}>
                  {s}
                </button>
              ))}
            </span>
          </div>
          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", alignItems: "center" }}>
            <Button variant={btnVariant} size={btnSize}>Click me</Button>
            <Button variant={btnVariant} size={btnSize} disabled>Disabled</Button>
          </div>
        </div>
      </AtomShowcase>

      {/* Input */}
      <AtomShowcase name="Input" uses={[]} description="Text input field. Supports error state.">
        <div style={{ maxWidth: 300, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <Input value={inputVal} onChange={setInputVal} placeholder="Type something…" />
          <Input value="" placeholder="With error" error="This field is required" />
        </div>
      </AtomShowcase>

      {/* Badge */}
      <AtomShowcase name="Badge" uses={[]} description="Compact label for status, categories, or tags.">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            {(Object.keys(BADGE_COLORS) as BadgeColor[]).map((c) => (
              <button key={c} onClick={() => setBadgeColor(c)}
                style={{ background: badgeColor === c ? "rgba(132,204,22,0.1)" : "transparent", border: `1px solid ${badgeColor === c ? "#84cc16" : "#252535"}`, borderRadius: 5, padding: "0.2rem 0.5rem", color: badgeColor === c ? "#84cc16" : "#6b7280", fontFamily: "var(--font-mono)", fontSize: "0.68rem", cursor: "pointer" }}>
                {c}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {["Active", "Beta", "Stable", "v2.0", "New"].map((l) => <Badge key={l} label={l} color={badgeColor} />)}
          </div>
        </div>
      </AtomShowcase>

      {/* Avatar */}
      <AtomShowcase name="Avatar" uses={[]} description="User representation with initials and color.">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <div style={{ display: "flex", gap: "0.4rem" }}>
            {(["sm","md","lg"] as const).map((s) => (
              <button key={s} onClick={() => setAvatarSize(s)}
                style={{ background: avatarSize === s ? "rgba(132,204,22,0.15)" : "transparent", border: `1px solid ${avatarSize === s ? "#84cc16" : "#252535"}`, borderRadius: 5, padding: "0.2rem 0.5rem", color: avatarSize === s ? "#84cc16" : "#6b7280", fontFamily: "var(--font-mono)", fontSize: "0.68rem", cursor: "pointer" }}>
                {s}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
            {["#84cc16","#3b82f6","#a855f7","#f97316","#ec4899"].map((c) => (
              <Avatar key={c} initials={c[1].toUpperCase()+"C"} size={avatarSize} color={c} />
            ))}
          </div>
        </div>
      </AtomShowcase>

      {/* Icon */}
      <AtomShowcase name="Icon" uses={[]} description="Emoji-based icon system with size control.">
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
          {Object.keys(ICON_MAP).slice(0, 12).map((n) => (
            <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.2rem" }}>
              <Icon name={n} size="md" />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "#4b5563" }}>{n}</span>
            </div>
          ))}
        </div>
      </AtomShowcase>

      {/* Typography */}
      <AtomShowcase name="Typography" uses={[]} description="Heading levels and Text variants.">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {([1,2,3,4] as const).map((l) => <Heading key={l} level={l}>Heading {l}</Heading>)}
          {(["body","caption","label","error"] as const).map((v) => (
            <Text key={v} variant={v}>Text variant: {v}</Text>
          ))}
        </div>
      </AtomShowcase>
    </div>
  );
}

// ── Molecule Explorer ──────────────────────────────────────────────────────────
function MoleculeExplorer() {
  const [lastSearch, setLastSearch] = useState("");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

      <AtomShowcase name="SearchBar" uses={["Input", "Button", "Icon"]} description="Search field with trigger button and icon prefix.">
        <div style={{ maxWidth: 360 }}>
          <SearchBar onSearch={(q) => setLastSearch(q)} />
          {lastSearch && <Text variant="caption">Last search: "{lastSearch}"</Text>}
        </div>
      </AtomShowcase>

      <AtomShowcase name="UserInfo" uses={["Avatar", "Text", "Badge"]} description="Displays user identity with status indicator.">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          <UserInfo name="Alex Rivera" role="Senior Engineer" status="online" avatarColor="#3b82f6" />
          <UserInfo name="Sam Park"    role="Product Designer" status="away"   avatarColor="#a855f7" />
          <UserInfo name="Jordan Kim"  role="Tech Lead"        status="offline" avatarColor="#f97316" />
        </div>
      </AtomShowcase>

      <AtomShowcase name="StatCard" uses={["Icon", "Heading", "Text"]} description="Numeric metric with icon, trend, and label.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: "0.75rem" }}>
          <StatCard icon="user"    value="12.4k" label="Total Users"  trend="8.1%" trendUp />
          <StatCard icon="fire"    value="$48k"  label="Revenue"      trend="14%"  trendUp />
          <StatCard icon="rocket"  value="284"   label="Deployments"  trend="3.2%" trendUp={false} />
          <StatCard icon="star"    value="4.8"   label="Avg Rating"   trend="0.2"  trendUp />
        </div>
      </AtomShowcase>

      <AtomShowcase name="FormField" uses={["Text (label)", "Input", "Text (error)"]} description="Labeled input with optional inline error message.">
        <div style={{ maxWidth: 320, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <FormField label="Email" type="email" placeholder="you@example.com" />
          <FormField label="Password" type="password" placeholder="••••••••" error="Must be at least 8 characters" />
        </div>
      </AtomShowcase>

      <AtomShowcase name="NotificationItem" uses={["Icon", "Text", "Badge", "Button"]} description="Single notification row with dismiss action.">
        <div style={{ maxWidth: 360, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
          <NotificationItem icon="check"   message="Build passed successfully"    time="2m ago"  unread />
          <NotificationItem icon="warning" message="API response time elevated"   time="15m ago" unread={false} />
          <NotificationItem icon="chat"    message="New comment on your PR #482"  time="1h ago"  unread />
        </div>
      </AtomShowcase>
    </div>
  );
}

// ── Organism Explorer ─────────────────────────────────────────────────────────
function OrganismExplorer() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <AtomShowcase name="Header" uses={["Logo", "Navigation", "SearchBar", "UserInfo", "Badge"]} description="Full application header with nav, search, and user info.">
        <Header user={DEMO_DATA.user} notificationCount={3} />
      </AtomShowcase>

      <AtomShowcase name="UserDashboardStats" uses={["Heading", "StatCard ×4"]} description="Stats overview section composed of multiple StatCards.">
        <UserDashboardStats stats={DEMO_DATA.stats} />
      </AtomShowcase>

      <AtomShowcase name="ProductCard" uses={["Avatar", "Heading", "Text", "Badge", "StatCard ×2", "Button ×2"]} description="Rich product/project card with rating, user count, and actions.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
          {DEMO_DATA.products.slice(0,2).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </AtomShowcase>

      <AtomShowcase name="CommentSection" uses={["Avatar", "Text", "Badge", "FormField", "Button"]} description="Threaded comment section with submission form.">
        <CommentSection comments={DEMO_DATA.comments.slice(0,2)} />
      </AtomShowcase>
    </div>
  );
}

// ── AtomShowcase wrapper ──────────────────────────────────────────────────────
function AtomShowcase({
  name, uses, description, children,
}: {
  name: string; uses: string[]; description: string; children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: "#13131f",
        border: "1px solid #252535",
        borderRadius: 10,
        overflow: "hidden",
      }}
    >
      {/* Header bar */}
      <div
        style={{
          padding: "0.65rem 1rem",
          borderBottom: "1px solid #1e1e30",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          flexWrap: "wrap",
        }}
      >
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", fontWeight: 700, color: "#e2e8f0" }}>{name}</span>
        {uses.length > 0 && (
          <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap" }}>
            {uses.map((u) => <Badge key={u} label={u} color="gray" />)}
          </div>
        )}
        <span style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#6b7280" }}>{description}</span>
      </div>

      {/* Preview */}
      <div style={{ padding: "1.25rem" }}>
        {children}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// PAGE
// ──────────────────────────────────────────────────────────────────────────────

export default function AtomicPage() {
  const [activeLevel, setActiveLevel] = useState<Level>("Atoms");

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d16", color: "#e2e8f0" }}>
      <DemoNav title="Atomic Design" subtitle="Atoms → Molecules → Organisms → Templates → Pages" />

      <div style={{ display: "flex", minHeight: "calc(100vh - 64px)" }}>

        {/* ── Left Sidebar ── */}
        <aside
          style={{
            width: 220,
            flexShrink: 0,
            borderRight: "1px solid #252535",
            background: "#0d0d16",
            padding: "1.5rem 1rem",
            position: "sticky",
            top: 64,
            height: "calc(100vh - 64px)",
            overflowY: "auto",
          }}
        >
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
            Component Levels
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            {LEVELS.map((level, i) => {
              const color = LEVEL_COLORS[level];
              const isActive = activeLevel === level;
              return (
                <button
                  key={level}
                  onClick={() => setActiveLevel(level)}
                  style={{
                    background: isActive ? `${color}12` : "transparent",
                    border: `1px solid ${isActive ? color + "55" : "transparent"}`,
                    borderRadius: 7,
                    padding: "0.5rem 0.75rem",
                    textAlign: "left",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.6rem",
                    transition: "all 0.15s",
                  }}
                >
                  <span
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 4,
                      background: `${color}20`,
                      border: `1px solid ${color}44`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.6rem",
                      fontWeight: 700,
                      color,
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.8rem",
                      fontWeight: isActive ? 600 : 400,
                      color: isActive ? color : "#6b7280",
                    }}
                  >
                    {level}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Composition arrow */}
          <div
            style={{
              marginTop: "1.5rem",
              padding: "0.75rem",
              background: "rgba(132,204,22,0.04)",
              border: "1px solid rgba(132,204,22,0.12)",
              borderRadius: 8,
            }}
          >
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.5rem" }}>
              Composition
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem", alignItems: "center" }}>
              {LEVELS.map((l, i) => (
                <div key={l} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.1rem" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: LEVEL_COLORS[l] }}>{l}</span>
                  {i < LEVELS.length - 1 && <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#374151" }}>↓</span>}
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main style={{ flex: 1, padding: "1.5rem 1.5rem", overflowY: "auto", maxWidth: "100%" }}>

          {/* Level header */}
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
              <Heading level={2} >{activeLevel}</Heading>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  color: LEVEL_COLORS[activeLevel],
                  background: `${LEVEL_COLORS[activeLevel]}12`,
                  border: `1px solid ${LEVEL_COLORS[activeLevel]}35`,
                  borderRadius: 4,
                  padding: "0.15rem 0.5rem",
                  letterSpacing: "0.06em",
                }}
              >
                Level {LEVELS.indexOf(activeLevel) + 1} of 5
              </span>
            </div>
            <Text variant="body">{LEVEL_DESCRIPTIONS[activeLevel]}</Text>
          </div>

          {/* Level content */}
          {activeLevel === "Atoms" && <AtomExplorer />}
          {activeLevel === "Molecules" && <MoleculeExplorer />}
          {activeLevel === "Organisms" && <OrganismExplorer />}
          {activeLevel === "Templates" && (
            <AtomShowcase
              name="DashboardTemplate"
              uses={["Header", "UserDashboardStats", "ProductCard ×3", "CommentSection", "NotificationItem ×4"]}
              description="Full page layout with real organisms composed into a coherent structure."
            >
              <DashboardTemplate />
            </AtomShowcase>
          )}
          {activeLevel === "Pages" && (
            <div>
              <div
                style={{
                  background: "rgba(236,72,153,0.06)",
                  border: "1px solid rgba(236,72,153,0.2)",
                  borderRadius: 8,
                  padding: "0.75rem 1rem",
                  marginBottom: "1.25rem",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  color: "#f9a8d4",
                  lineHeight: 1.65,
                }}
              >
                <strong style={{ color: "#ec4899" }}>Pages</strong> = DashboardTemplate + real data. This is the final assembled product — fully functional, interactive, and indistinguishable from production UI.
              </div>
              <DashboardTemplate />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
