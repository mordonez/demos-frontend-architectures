// Model — pure TypeScript, no React

export interface ActivityItem {
  id: number;
  user: string;
  action: string;
  time: string;
  type: "purchase" | "signup" | "refund" | "login";
}

export const ALL_ACTIVITIES: ActivityItem[] = [
  { id: 1, user: "alice@co.io", action: "purchased Laptop Pro", time: "2m ago", type: "purchase" },
  { id: 2, user: "bob@mail.com", action: "signed up", time: "5m ago", type: "signup" },
  { id: 3, user: "carol@org.net", action: "requested refund", time: "12m ago", type: "refund" },
  { id: 4, user: "dave@web.dev", action: "logged in", time: "18m ago", type: "login" },
  { id: 5, user: "eve@startup.io", action: "purchased Headphones", time: "25m ago", type: "purchase" },
  { id: 6, user: "frank@corp.co", action: "signed up", time: "31m ago", type: "signup" },
  { id: 7, user: "grace@lab.org", action: "purchased Keyboard", time: "44m ago", type: "purchase" },
  { id: 8, user: "heidi@io.dev", action: "logged in", time: "1h ago", type: "login" },
];

export const ACTIVITY_ICONS: Record<ActivityItem["type"], string> = {
  purchase: "💳",
  signup: "✨",
  refund: "↩️",
  login: "🔑",
};

export const ACTIVITY_COLORS: Record<ActivityItem["type"], string> = {
  purchase: "#f59e0b",
  signup: "#10b981",
  refund: "#ef4444",
  login: "#3b82f6",
};
