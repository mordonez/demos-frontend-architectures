"use client";

import { Heading } from "../atoms/Typography";
import { StatCard } from "../molecules/StatCard";

export interface DashStats {
  totalUsers: string;
  revenue: string;
  activeProjects: string;
  deployments: string;
}

export function UserDashboardStats({ stats }: { stats: DashStats }) {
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
