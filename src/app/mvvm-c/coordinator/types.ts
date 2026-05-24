// ── COORDINATOR TYPES ────────────────────────────────────────────────────────
// Pure TypeScript — no React imports. These are the shared types
// used by the coordinator hook and all views/viewmodels.

export type Step = "welcome" | "personal" | "account" | "preferences" | "confirm" | "done";

export const STEPS: Step[] = ["welcome", "personal", "account", "preferences", "confirm", "done"];

// Shared form data held at coordinator level (the "Model")
export interface FormData {
  name: string;
  age: string;
  email: string;
  password: string;
  theme: "light" | "dark";
  notifications: boolean;
}

export interface Coordinator {
  currentStep: Step;
  goToStep(step: Step): void;
  goNext(): void;
  goBack(): void;
  canGoNext: boolean;
  canGoBack: boolean;
}
