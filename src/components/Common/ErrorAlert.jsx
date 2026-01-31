import React from "react";

/**
 * ErrorAlert: shows error or informational message.
 * Props:
 * - message: string
 * - type: "error" | "info" | "success"
 * - onClose: optional callback (display X button)
 */
export default function ErrorAlert({ message, type = "error", onClose }) {
  if (!message) return null;

  const color = type === "error" ? "#ffdddd"
    : type === "success" ? "#dbffdd"
    : "#eef7ff";
  const borderLeft = type === "error" ? "4px solid #b22222"
    : type === "success" ? "4px solid #28a745"
    : "4px solid #337ab7";

  return (
    <div style={{
      background: color,
      borderLeft,
      padding: "12px 16px",
      margin: "12px 0",
      position: "relative"
    }}>
      {onClose &&
        <button
          style={{
            position: "absolute", right: 10, top: 8, border: "none",
            background: "none", fontSize: 20, cursor: "pointer"
          }}
          aria-label="Close"
          onClick={onClose}
        >×</button>
      }
      <div>{message}</div>
    </div>
  );
}
