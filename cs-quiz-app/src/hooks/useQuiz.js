import { useState, useEffect, useCallback } from "react";
import { questions } from "../data/questions";

const QUESTION_TIME = 20; // seconds per question

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function useQuiz(config) {
  const { topic, difficulty, count } = config;

  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [timerActive, setTimerActive] = useState(false);
  const [status, setStatus] = useState("idle"); 
  useEffect(() => {
    let filtered = questions;
    if (topic !== "All") filtered = filtered.filter((q) => q.topic === topic);
    if (difficulty !== "all") filtered = filtered.filter((q) => q.difficulty === difficulty);
    const picked = shuffle(filtered).slice(0, count);
    setQuizQuestions(picked);
  }, [topic, difficulty, count]);

  // Timer countdown
  useEffect(() => {
    if (!timerActive || status !== "playing") return;
    if (timeLeft <= 0) {
      handleTimeout();
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  });

  const startQuiz = useCallback(() => {
    setCurrentIndex(0);
    setSelected(null);
    setShowExplanation(false);
    setAnswers([]);
    setTimeLeft(QUESTION_TIME);
    setTimerActive(true);
    setStatus("playing");
  }, []);

  const handleTimeout = useCallback(() => {
    setTimerActive(false);
    setSelected(-1); // -1 means timed out
    setShowExplanation(true);
    const q = quizQuestions[currentIndex];
    setAnswers((prev) => [
      ...prev,
      { questionId: q.id, selected: -1, correct: false, timeUsed: QUESTION_TIME, timedOut: true },
    ]);
  }, [currentIndex, quizQuestions]);

  const handleAnswer = useCallback(
    (optionIndex) => {
      if (selected !== null) return;
      const timeUsed = QUESTION_TIME - timeLeft;
      setTimerActive(false);
      setSelected(optionIndex);
      setShowExplanation(true);
      const q = quizQuestions[currentIndex];
      const isCorrect = optionIndex === q.answer;
      setAnswers((prev) => [
        ...prev,
        { questionId: q.id, selected: optionIndex, correct: isCorrect, timeUsed, timedOut: false },
      ]);
    },
    [selected, timeLeft, currentIndex, quizQuestions]
  );

  const nextQuestion = useCallback(() => {
    if (currentIndex + 1 >= quizQuestions.length) {
      setStatus("finished");
      setTimerActive(false);
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelected(null);
    setShowExplanation(false);
    setTimeLeft(QUESTION_TIME);
    setTimerActive(true);
  }, [currentIndex, quizQuestions.length]);

  const resetQuiz = useCallback(() => {
    setStatus("idle");
    setCurrentIndex(0);
    setSelected(null);
    setShowExplanation(false);
    setAnswers([]);
    setTimeLeft(QUESTION_TIME);
    setTimerActive(false);
  }, []);

  // Derived scoring
  const score = answers.filter((a) => a.correct).length;
  const totalQuestions = quizQuestions.length;
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  // XP Calculation
  const calculateXP = useCallback(() => {
    let xp = 0;
    answers.forEach((a) => {
      if (!a.correct) return;
      const q = quizQuestions.find((q) => q.id === a.questionId);
      if (!q) return;
      const diffMultiplier = { easy: 10, medium: 15, hard: 25 }[q.difficulty] || 10;
      const timeBonus = a.timeUsed <= 5 ? 10 : a.timeUsed <= 10 ? 5 : 0;
      xp += diffMultiplier + timeBonus;
    });
    return xp;
  }, [answers, quizQuestions]);

  const fastAnswers = answers.filter((a) => a.correct && a.timeUsed <= 5).length;

  return {
    quizQuestions,
    currentIndex,
    currentQuestion: quizQuestions[currentIndex],
    selected,
    showExplanation,
    answers,
    timeLeft,
    totalTime: QUESTION_TIME,
    status,
    score,
    totalQuestions,
    percentage,
    xpEarned: calculateXP(),
    fastAnswers,
    startQuiz,
    handleAnswer,
    nextQuestion,
    resetQuiz,
  };
}
