"use client";

import { useSyncExternalStore } from "react";
import { AppState, ActionLogEntry } from "./types";
import { Store, store } from "./Store";

export function useStore<T>(
  storeInstance: Store,
  selector: (state: AppState) => T
): T {
  return useSyncExternalStore(
    storeInstance.subscribe.bind(storeInstance),
    () => selector(storeInstance.getState()),
    () => selector(storeInstance.getState())
  );
}

export function useActionLog(): ActionLogEntry[] {
  return useSyncExternalStore(
    store.subscribe.bind(store),
    () => store.actionLog,
    () => store.actionLog
  );
}
