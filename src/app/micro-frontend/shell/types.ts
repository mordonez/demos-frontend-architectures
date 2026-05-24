import type { ComponentType } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// SHARED TYPES  (shell types — do NOT import from MFEs)
// ─────────────────────────────────────────────────────────────────────────────

export interface MicroFrontend {
  id: string;
  name: string;
  team: string;
  version: string;
  color: string;
  dotColor: string;
  component: ComponentType;
}

export type MFEStatus = "loading" | "loaded" | "error";

export interface MFEEvent {
  id: string;
  source: string;
  type: string;
  payload: string;
  ts: Date;
}
