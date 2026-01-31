import React from "react";

/**
 * QuizResult: shows final score, per-question feedback, explanations, and weak areas.
 * Props:
 * - result: { score, feedback: [{questionId, userAnswer, correctAnswer, explanation}], weakAreas: [] }
 */
export default function QuizResult({ result, onRestart }) {
  if (!result) return <p>No result to display.</p>;

  return (
    <div style={{maxWidth: 600, margin: "2rem auto"}}>
      <h2>Quiz Result</h2>
      <p>
        <strong>Score:</strong> {result.score}
      </p>
      <h3>Per-Question Feedback</h3>
      <ul>
        {result.feedback.map((fb, idx) => (
          <li key={fb.questionId} style={{marginBottom: 12}}>
            <div><b>Q{idx + 1}:</b></div>
            <div>Your Answer: <span style={{color: fb.userAnswer === fb.correctAnswer ? "green" : "red"}}>{fb.userAnswer}</span></div>
            <div>Correct Answer: {fb.correctAnswer}</div>
            <div><i>Explanation:</i> {fb.explanation}</div>
          </li>
        ))}
      </ul>
      <h3>Weak Areas</h3>
      {result.weakAreas && result.weakAreas.length > 0
        ? <ul>
            {result.weakAreas.map((area, i) => <li key={i}>{area}</li>)}
          </ul>
        : <p>No weak areas detected!</p>
      }
      {onRestart &&
        <button style={{marginTop: 24}} onClick={onRestart}>Try Another Quiz</button>
      }
    </div>
  );
}
