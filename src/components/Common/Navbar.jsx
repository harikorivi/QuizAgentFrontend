import React from "react";
import { useAuth } from "../../context/AuthContext";

/**
 * Navbar: Shows navigation and login/logout controls.
 * Consumes AuthContext for session.
 */
export default function Navbar({ onNavigate }) {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav style={{ background: "#e7ecee", padding: "0.5rem 2rem", marginBottom: 24 }}>
      <span style={{ fontWeight: "bold", fontSize: 20 }}>Quiz Agent</span>
      <span style={{ marginLeft: 24 }}>
        <button onClick={() => onNavigate && onNavigate("home")}>Home</button>
      </span>
      {isAuthenticated && (
        <>
          <span style={{ marginLeft: 10 }}>
            <button onClick={() => onNavigate && onNavigate("quiz")}>Take Quiz</button>
          </span>
          <span style={{ marginLeft: 10 }}>
            <button onClick={() => onNavigate && onNavigate("history")}>History</button>
          </span>
          <span style={{ marginLeft: 10 }}>
            <button onClick={logout}>Logout</button>
          </span>
        </>
      )}
      {!isAuthenticated &&
        <span style={{ marginLeft: 10 }}>
          <button onClick={() => onNavigate && onNavigate("login")}>Login/Register</button>
        </span>
      }
    </nav>
  );
}
