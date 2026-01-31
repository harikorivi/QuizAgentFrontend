import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import ErrorAlert from "../Common/ErrorAlert";
import Loader from "../Common/Loader";

/**
 * LoginForm: authenticates the user.
 * Props:
 * - onSuccess: callback after successful login
 */
export default function LoginForm({ onSuccess }) {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      // Backend expects {username, password} at /api/auth/login
      const resp = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await resp.json();
      if (!resp.ok || !data.success) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }
      login({ username }, data.token); // Save token & username
      if (onSuccess) onSuccess();
    } catch (err) {
      setError("Network or server error.");
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} style={{maxWidth: 400, margin: "2rem auto"}}>
      <h2>Login</h2>
      {error && <ErrorAlert message={error} onClose={() => setError("")} />}
      <div>
        <label>
          Username:<br />
          <input
            type="text" value={username}
            onChange={e => setUsername(e.target.value)} required autoFocus
            style={{width:"100%",marginBottom:12}}
          />
        </label>
      </div>
      <div>
        <label>
          Password:<br />
          <input
            type="password" value={password}
            onChange={e => setPassword(e.target.value)} required
            style={{width:"100%",marginBottom:12}}
          />
        </label>
      </div>
      <button type="submit" disabled={loading} style={{marginTop:10}}>Login</button>
      {loading && <Loader message="Logging in..." />}
    </form>
  );
}
