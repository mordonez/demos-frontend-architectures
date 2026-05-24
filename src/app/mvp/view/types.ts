// ── VIEW TYPES ──────────────────────────────
// Pure TypeScript — no React imports.

import type { UserModel } from "../model/UserModel";

export interface IUserView {
  showLoading(): void;
  showUser(user: UserModel): void;
  showError(msg: string): void;
}

export type ViewState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "user"; user: UserModel; followed: boolean }
  | { status: "error"; message: string };
