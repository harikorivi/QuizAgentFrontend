import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import ErrorAlert from "../Common/ErrorAlert";
import Loader from "../Common/Loader";

/**
 * RegisterForm: user signup. On success, logs in and calls onSuccess.
 * Props:
 * - onSuccess: callback after successful registration
 */
export default function RegisterForm({ onSuccess }) {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (password !== password2) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      // Backend expects {username, email, password}
      const resp = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
      });
      const data = await resp.json();
      if (!resp.ok || !data.success) {
        setError(data.message || "Registration failed");
        setLoading(false);
        return;
      }
      login({ username, email }, data.token); // Save token & user info
      if (onSuccess) onSuccess();
    } catch (err) {
      setError("Network or server error.");
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} style={{maxWidth: 400, margin: "2rem auto"}}>
      <h2>Register</h2>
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
          Email:<br />
          <input
            type="email" value={email}
            onChange={e => setEmail(e.target.value)} required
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
      <div>
        <label>
          Confirm Password:<br />
          <input
            type="password" value={password2}
            onChange={e => setPassword2(e.target.value)} required
            style={{width:"100%",marginBottom:12}}
          />
        </label>
      </div>
      <button type="submit" disabled={loading} style={{marginTop:10}}>Register</button>
      {loading && <Loader message="Registering..." />}
    </form>
  );
}
