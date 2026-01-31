import React from "react";

/**
 * Loader: simple spinner/loading indicator
 */
export default function Loader({ message = "Loading..." }) {
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <div
        style={{
          display: "inline-block",
          width: 40,
          height: 40,
          border: "4px solid #7a7a7a",
          borderTop: "4px solid #3498db",
          borderRadius: "50%",
          animation: "spin 0.9s linear infinite"
        }}
      />
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg);}
          100% { transform: rotate(360deg);}
        }
      `}</style>
      <div style={{ marginTop: 14 }}>{message}</div>
    </div>
  );
}
