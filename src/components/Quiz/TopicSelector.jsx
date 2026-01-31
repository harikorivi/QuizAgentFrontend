import React, { useState } from "react";

/**
 * TopicSelector: lets user choose or enter a quiz topic and difficulty.
 * Props:
 * - onStartQuiz: function(topic, difficulty, count)
 */
export default function TopicSelector({ onStartQuiz }) {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [count, setCount] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (topic.trim()) {
      onStartQuiz(topic.trim(), difficulty, count);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h2>Select Quiz Topic</h2>
      <input
        type="text"
        placeholder="Enter topic (e.g., Java Generics)"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        required
        style={{ display: "block", width: "100%", marginBottom: 12 }}
      />
      <label>
        Difficulty:
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          style={{ marginLeft: 8 }}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </label>
      <div style={{ margin: "12px 0" }}>
        <label>
          Number of Questions:
          <input
            type="number"
            value={count}
            min={1}
            max={20}
            onChange={(e) => setCount(Number(e.target.value))}
            style={{ marginLeft: 8, width: 60 }}
          />
        </label>
      </div>
      <button type="submit" style={{ marginTop: 12 }}>Start Quiz</button>
    </form>
  );
}
