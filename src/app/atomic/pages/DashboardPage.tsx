"use client";

import { DashboardTemplate } from "../templates/DashboardTemplate";

const DEMO_DATA = {
  user: { name: "Morgan Chen", role: "Product Designer", avatarColor: "#84cc16" },
  stats: { totalUsers: "12,841", revenue: "$48.2k", activeProjects: "37", deployments: "284" },
  products: [
    { id: "p1", name: "Design System", description: "Atomic component library with full theming support.", category: "UI",      rating: "4.9", users: "2.1k", status: "active"     as const },
    { id: "p2", name: "API Gateway",   description: "Scalable request routing and rate-limiting layer.",  category: "Backend", rating: "4.7", users: "840",  status: "active"     as const },
    { id: "p3", name: "Analytics SDK", description: "Drop-in event tracking with privacy controls.",      category: "SDK",     rating: "4.5", users: "590",  status: "beta"       as const },
  ],
  comments: [
    { id: "c1", author: "Alex Rivera",  role: "Engineer", avatarColor: "#3b82f6", text: "Love the new atomic structure — makes it so much easier to compose new screens.", time: "2h ago" },
    { id: "c2", author: "Sam Park",     role: "Designer", avatarColor: "#a855f7", text: "The organisms feel really natural. Heading → Text → Button flows well.", time: "1h ago" },
    { id: "c3", author: "Jamie Foster", role: "PM",       avatarColor: "#f97316", text: "Can we get a template for the settings page next?", time: "30m ago" },
  ],
  notifications: [
    { id: "nn1", icon: "check",   message: "Design system v2.0 shipped",             time: "2m ago",  unread: true  },
    { id: "nn2", icon: "chat",    message: "New comment on your PR",                  time: "12m ago", unread: true  },
    { id: "nn3", icon: "rocket",  message: "Deployment to staging completed",         time: "1h ago",  unread: false },
    { id: "nn4", icon: "warning", message: "API latency spike detected",              time: "2h ago",  unread: false },
  ],
};

export function DashboardPage() {
  return (
    <DashboardTemplate
      user={DEMO_DATA.user}
      stats={DEMO_DATA.stats}
      products={DEMO_DATA.products}
      comments={DEMO_DATA.comments}
      notifications={DEMO_DATA.notifications}
    />
  );
}
