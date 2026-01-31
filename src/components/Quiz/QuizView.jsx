import React, { useState } from "react";

/**
 * QuizView: presents quiz questions and gathers user answers.
 * Props:
 * - questions: [{ questionId, questionText, options: [] }]
 * - onSubmitAnswers: function(userAnswers[]) -- array must be ordered by question as shown
 */
export default function QuizView({ questions = [], onSubmitAnswers }) {
  const [userAnswers, setUserAnswers] = useState(Array(questions.length).fill(""));

  const handleOptionChange = (qIdx, value) => {
    const copy = [...userAnswers];
    copy[qIdx] = value;
    setUserAnswers(copy);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitAnswers(userAnswers);
  };

  if (!questions.length) {
    return <p>No quiz questions loaded.</p>;
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 600, margin: "2rem auto" }}>
      <h2>Quiz</h2>
      {questions.map((q, idx) => (
        <div key={q.questionId} style={{ marginBottom: 24 }}>
          <div><b>Q{idx + 1}:</b> {q.questionText}</div>
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            {q.options.map((opt, oIdx) => (
              <li key={oIdx}>
                <label>
                  <input
                    type="radio"
                    name={`question-${q.questionId}`}
                    value={opt}
                    checked={userAnswers[idx] === opt}
                    onChange={() => handleOptionChange(idx, opt)}
                    required
                  />
                  {opt}
                </label>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <button type="submit" style={{ marginTop: 16 }}>Submit Answers</button>
    </form>
  );
}
