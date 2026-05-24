"use client";

import { useRef, useEffect } from "react";
import { useActionLog } from "../store/useStore";

const ACTION_COLORS: Record<string, string> = {
  ADD_TO_CART: "#4ade80",
  REMOVE_FROM_CART: "#f87171",
  UPDATE_QUANTITY: "#60a5fa",
  APPLY_COUPON: "#fbbf24",
  REMOVE_COUPON: "#fb923c",
  CHECKOUT: "#c084fc",
  CLEAR_CHECKOUT: "#94a3b8",
};

export function ActionLog() {
  const log = useActionLog();
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = 0;
    }
  }, [log.length]);

  return (
    <div
      style={{
        background: "#0a0a12",
        border: "1px solid #1e2535",
        borderRadius: 10,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          padding: "12px 14px",
          borderBottom: "1px solid #1e2535",
          display: "flex",
          alignItems: "center",
          gap: 8,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#4ade80",
            boxShadow: "0 0 6px #4ade80",
            animation: log.length > 0 ? "pulse 1s ease-out" : undefined,
          }}
        />
        <span
          style={{
            color: "#e2e8f0",
            fontWeight: 700,
            fontSize: 12,
            fontFamily: "monospace",
          }}
        >
          Action Log
        </span>
        <span
          style={{
            color: "#475569",
            fontSize: 11,
            fontFamily: "monospace",
          }}
        >
          ({log.length} dispatched)
        </span>
      </div>

      {log.length === 0 ? (
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#334155",
            fontSize: 12,
            fontFamily: "monospace",
          }}
        >
          Waiting for actions...
        </div>
      ) : (
        <div
          ref={logRef}
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "10px",
          }}
        >
          {log.map((entry, idx) => {
            const color = ACTION_COLORS[entry.action.type] || "#94a3b8";
            const isLatest = idx === 0;
            const payload =
              "payload" in entry.action ? entry.action.payload : null;

            return (
              <div
                key={entry.id}
                style={{
                  background: isLatest ? "#13131f" : "transparent",
                  border: `1px solid ${isLatest ? "#1e2535" : "transparent"}`,
                  borderRadius: 6,
                  padding: "8px 10px",
                  marginBottom: 6,
                  fontFamily: "monospace",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: payload ? 6 : 0,
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      color: "#475569",
                      fontSize: 10,
                    }}
                  >
                    {entry.timestamp}
                  </span>
                  <span
                    style={{
                      background: color + "22",
                      color,
                      border: `1px solid ${color}44`,
                      borderRadius: 4,
                      padding: "1px 7px",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {entry.action.type}
                  </span>
                  {isLatest && (
                    <span
                      style={{
                        background: "#4ade8022",
                        color: "#4ade80",
                        border: "1px solid #4ade8044",
                        borderRadius: 3,
                        padding: "0px 5px",
                        fontSize: 9,
                        fontWeight: 700,
                        textTransform: "uppercase",
                      }}
                    >
                      latest
                    </span>
                  )}
                </div>
                {payload && (
                  <pre
                    style={{
                      color: "#64748b",
                      fontSize: 10,
                      margin: 0,
                      padding: "4px 8px",
                      background: "#0d0d16",
                      borderRadius: 4,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-all",
                    }}
                  >
                    {JSON.stringify(payload, null, 1).slice(0, 200)}
                    {JSON.stringify(payload).length > 200 ? "…" : ""}
                  </pre>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
