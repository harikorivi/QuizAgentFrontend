import React, { useEffect, useState } from "react";

/**
 * HistoryList: displays recent quiz attempts.
 * Props:
 * - fetchHistory: function() returns Promise<array> (if not provided, tries GET /api/quiz/history)
 */
export default function HistoryList({ fetchHistory }) {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        let data;
        if (fetchHistory) {
          data = await fetchHistory();
        } else {
          const resp = await fetch("/api/quiz/history", {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("quizToken") || ""}`,
            },
          });
          if (!resp.ok) throw new Error("Failed to fetch history");
          data = await resp.json();
        }
        if (!ignore) setAttempts(data);
      } catch (err) {
        if (!ignore) setError(err.message || "Error loading history");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [fetchHistory]);

  if (loading) return <p>Loading history...</p>;
  if (error) return <p style={{color:"red"}}>{error}</p>;
  if (!attempts.length) return <p>No previous quiz attempts found.</p>;

  return (
    <div style={{maxWidth: 600, margin: "2rem auto"}}>
      <h2>Quiz History</h2>
      <ul>
        {attempts.map((attempt, i) => (
          <li key={attempt.attemptId || i} style={{marginBottom: 18}}>
            <div><b>Topic:</b> {attempt.quiz?.topic || "?"}</div>
            <div><b>Date:</b> {attempt.takenAt ? new Date(attempt.takenAt).toLocaleString() : "?"}</div>
            <div><b>Score:</b> {attempt.score != null ? attempt.score : "?"}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
