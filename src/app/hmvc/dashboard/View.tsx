"use client";

import React from "react";
import { DashboardState } from "./model";
import { SalesView } from "../modules/SalesWidget/View";
import { UsersView } from "../modules/UsersWidget/View";
import { RevenueView } from "../modules/RevenueWidget/View";
import { ActivityView } from "../modules/ActivityWidget/View";

const WIDGET_COMPONENTS: Record<string, () => React.ReactElement> = {
  sales: SalesView,
  users: UsersView,
  revenue: RevenueView,
  activity: ActivityView,
};

interface DashboardViewProps {
  model: DashboardState;
}

export function DashboardView({ model }: DashboardViewProps) {
  if (model.visibleWidgets.length === 0) {
    return (
      <div
        style={{
          background: "#13131f",
          border: "1px dashed #252535",
          borderRadius: "10px",
          padding: "3rem",
          textAlign: "center",
          fontFamily: "var(--font-mono)",
          fontSize: "0.8rem",
          color: "#4b5563",
        }}
      >
        No widgets visible. Toggle some above.
      </div>
    );
  }

  return (
    <div
      style={
        model.layout === "2x2"
          ? {
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }
          : {
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }
      }
    >
      {model.visibleWidgets.map((id) => {
        const Widget = WIDGET_COMPONENTS[id];
        return Widget ? <Widget key={id} /> : null;
      })}
    </div>
  );
}
