import type { MFEEvent } from "./types";

// ─────────────────────────────────────────────────────────────────────────────
// EVENT BUS  (typed wrapper around EventTarget)
// ─────────────────────────────────────────────────────────────────────────────

const BUS_EVENT_NAME = "mfe-event";

type MFEEventHandler = (event: MFEEvent) => void;

export class EventBus {
  private target: EventTarget | null;

  constructor() {
    this.target = typeof window !== "undefined" ? new EventTarget() : null;
  }

  publish(source: string, type: string, payload: string): void {
    if (!this.target) return;
    const detail: MFEEvent = {
      id: Math.random().toString(36).slice(2),
      source,
      type,
      payload,
      ts: new Date(),
    };
    this.target.dispatchEvent(new CustomEvent(BUS_EVENT_NAME, { detail }));
  }

  subscribe(handler: MFEEventHandler): () => void {
    if (!this.target) return () => {};
    const listener = (e: Event) => {
      handler((e as CustomEvent<MFEEvent>).detail);
    };
    this.target.addEventListener(BUS_EVENT_NAME, listener);
    return () => this.target!.removeEventListener(BUS_EVENT_NAME, listener);
  }
}

export const eventBus = new EventBus();
