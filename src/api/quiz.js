import api from "./apiClient";

// Start/generate a quiz
export async function generateQuiz(topic, difficulty = "medium", count = 5) {
  try {
    const resp = await api.post("/api/quiz", { topic, difficulty, count });
    return resp.data;
  } catch (e) {
    return { success: false, message: e.response?.data?.message || "Failed to generate quiz" };
  }
}

// Submit completed quiz answers
export async function submitQuiz(quizId, answers) {
  try {
    const resp = await api.post("/api/quiz/submit", { quizId, answers });
    return resp.data;
  } catch (e) {
    return { success: false, message: e.response?.data?.message || "Failed to submit quiz" };
  }
}

// Fetch quiz attempt history for current user
export async function getQuizHistory() {
  try {
    const resp = await api.get("/api/quiz/history");
    return resp.data;
  } catch (e) {
    return { success: false, message: e.response?.data?.message || "Failed to get quiz history", data: [] };
  }
}
