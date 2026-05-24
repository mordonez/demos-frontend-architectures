import { AppState, Action, ActionLogEntry } from "./types";
import { cartReducer } from "./reducer";

const PRODUCTS = [
  { id: "p1", name: "Mechanical Keyboard", price: 149, emoji: "⌨️", category: "Hardware" },
  { id: "p2", name: "4K Webcam", price: 89, emoji: "📷", category: "Hardware" },
  { id: "p3", name: "TypeScript Pro Course", price: 49, emoji: "📘", category: "Courses" },
  { id: "p4", name: "Ergonomic Mouse", price: 69, emoji: "🖱️", category: "Hardware" },
  { id: "p5", name: "System Design Book", price: 35, emoji: "📗", category: "Books" },
  { id: "p6", name: "USB-C Hub (7-port)", price: 55, emoji: "🔌", category: "Hardware" },
  { id: "p7", name: "React Patterns Course", price: 39, emoji: "⚛️", category: "Courses" },
  { id: "p8", name: "Laptop Stand", price: 42, emoji: "💻", category: "Accessories" },
];

const initialState: AppState = {
  products: PRODUCTS,
  cart: [],
  couponCode: null,
  discount: 0,
  isCheckingOut: false,
  orderHistory: [],
};

export class Store {
  private state: AppState;
  private listeners: Array<() => void> = [];
  public actionLog: ActionLogEntry[] = [];
  private actionCounter = 0;

  constructor(state: AppState) {
    this.state = state;
  }

  dispatch(action: Action): void {
    const prevState = this.state;
    this.state = cartReducer(this.state, action);
    this.actionLog = [
      {
        id: ++this.actionCounter,
        timestamp: new Date().toLocaleTimeString("en-US", { hour12: false }),
        action,
        prevState,
        nextState: this.state,
      },
      ...this.actionLog.slice(0, 49),
    ];
    this.notify();
  }

  getState(): AppState {
    return this.state;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((l) => l());
  }
}

export const store = new Store(initialState);
