"use client";

import { useState } from "react";
import { Heading } from "../atoms/Typography";
import { NotificationItem } from "../molecules/NotificationItem";
import { Header } from "../organisms/Header";
import { ProductCard, Product } from "../organisms/ProductCard";
import { UserDashboardStats, DashStats } from "../organisms/UserDashboardStats";
import { CommentSection, Comment } from "../organisms/CommentSection";

export interface DashboardTemplateProps {
  user: { name: string; role: string; avatarColor: string };
  stats: DashStats;
  products: Product[];
  comments: Comment[];
  notifications: { id: string; icon: string; message: string; time: string; unread: boolean }[];
}

export function DashboardTemplate({ user, stats, products, comments, notifications: initialNotifications }: DashboardTemplateProps) {
  const [notifList, setNotifList] = useState(initialNotifications);
  const unreadCount = notifList.filter((n) => n.unread).length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <Header user={user} notificationCount={unreadCount} />

      <UserDashboardStats stats={stats} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "1.25rem", alignItems: "start" }}>
        <CommentSection comments={comments} />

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
