// ── PRESENTER ───────────────────────────────
// Orchestrates Model + View. Testable in isolation.

import type { UserModel } from "../model/UserModel";
import { fetchUser } from "../model/UserModel";
import type { IUserView, ViewState } from "../view/types";

export class UserPresenter implements IUserView {
  private setViewState: (state: ViewState) => void;

  constructor(setViewState: (state: ViewState) => void) {
    this.setViewState = setViewState;
  }

  // Implements IUserView — drives the view
  showLoading(): void {
    this.setViewState({ status: "loading" });
  }

  showUser(user: UserModel): void {
    this.setViewState({ status: "user", user, followed: false });
  }

  showError(msg: string): void {
    this.setViewState({ status: "error", message: msg });
  }

  // Called when user picks a profile
  async loadUser(id: number): Promise<void> {
    this.showLoading();
    try {
      const user = await fetchUser(id); // calls Model
      this.showUser(user);               // drives View
    } catch (err) {
      this.showError(err instanceof Error ? err.message : "Unknown error");
    }
  }

  onFollowClicked(currentState: ViewState): void {
    if (currentState.status !== "user") return;
    this.setViewState({
      ...currentState,
      followed: !currentState.followed,
    });
  }
}
