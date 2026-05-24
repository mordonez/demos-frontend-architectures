"use client";

import { useState } from "react";
import DemoNav from "@/components/DemoNav";

// Atoms
import { Button, ButtonAtomProps } from "./atoms/Button";
import { Input } from "./atoms/Input";
import { Badge, BadgeColor, BADGE_COLORS } from "./atoms/Badge";
import { Avatar, AvatarAtomProps } from "./atoms/Avatar";
import { Icon, ICON_MAP } from "./atoms/Icon";
import { Heading, Text } from "./atoms/Typography";

// Molecules
import { SearchBar } from "./molecules/SearchBar";
import { UserInfo } from "./molecules/UserInfo";
import { StatCard } from "./molecules/StatCard";
import { FormField } from "./molecules/FormField";
import { NotificationItem } from "./molecules/NotificationItem";

// Organisms
import { Header } from "./organisms/Header";
import { ProductCard } from "./organisms/ProductCard";
import { UserDashboardStats } from "./organisms/UserDashboardStats";
import { CommentSection } from "./organisms/CommentSection";

// Templates
import { DashboardTemplate } from "./templates/DashboardTemplate";

// Pages
import { DashboardPage } from "./pages/DashboardPage";

// ──────────────────────────────────────────────────────────────────────────────
// COMPONENT EXPLORER
// ──────────────────────────────────────────────────────────────────────────────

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
          {lastSearch && <Text variant="caption">Last search: &quot;{lastSearch}&quot;</Text>}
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
              <Heading level={2}>{activeLevel}</Heading>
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
              <DashboardTemplate
                user={DEMO_DATA.user}
                stats={DEMO_DATA.stats}
                products={DEMO_DATA.products}
                comments={DEMO_DATA.comments}
                notifications={DEMO_DATA.notifications}
              />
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
              <DashboardPage />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
