import React, { useState, useEffect } from "react";
import HomeScreen from "./components/HomeScreen";
import QuizScreen from "./components/QuizScreen";
import ResultsScreen from "./components/ResultsScreen";
import { useQuiz } from "./hooks/useQuiz";
import { useProfile } from "./hooks/useProfile";

const DEFAULT_CONFIG = { topic: "All", difficulty: "all", count: 10 };

export default function App() {
  const [screen, setScreen] = useState("home");
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const { profile, updateAfterQuiz, getLevel } = useProfile();

  const {
    quizQuestions,
    currentIndex,
    currentQuestion,
    selected,
    showExplanation,
    answers,
    timeLeft,
    totalTime,
    status,
    score,
    totalQuestions,
    percentage,
    xpEarned,
    fastAnswers,
    startQuiz,
    handleAnswer,
    nextQuestion,
    resetQuiz,
  } = useQuiz(config);

  useEffect(() => {
    if (status === "finished") {
      updateAfterQuiz({ xpEarned, score, total: totalQuestions, fastAnswers });
      setScreen("results");
    }
  }, [status]);

  const handleStart = (cfg) => {
    setConfig(cfg);
    setScreen("quiz");
  };

  useEffect(() => {
    if (screen === "quiz") {
      startQuiz();
    }
  }, [config]);

  const handleHome = () => {
    resetQuiz();
    setScreen("home");
  };

  const handlePlayAgain = () => {
    resetQuiz();
    setTimeout(() => {
      startQuiz();
      setScreen("quiz");
    }, 50);
  };

  if (screen === "home") {
    return <HomeScreen profile={profile} getLevel={getLevel} onStart={handleStart} />;
  }

  if (screen === "quiz") {
    return (
      <QuizScreen
        currentQuestion={currentQuestion}
        currentIndex={currentIndex}
        totalQuestions={totalQuestions}
        timeLeft={timeLeft}
        totalTime={totalTime}
        selected={selected}
        showExplanation={showExplanation}
        score={score}
        onAnswer={handleAnswer}
        onNext={nextQuestion}
        onQuit={handleHome}
      />
    );
  }

  if (screen === "results") {
    return (
      <ResultsScreen
        score={score}
        totalQuestions={totalQuestions}
        percentage={percentage}
        xpEarned={xpEarned}
        answers={answers}
        quizQuestions={quizQuestions}
        newlyEarnedBadges={profile.newlyEarnedBadges || []}
        onPlayAgain={handlePlayAgain}
        onHome={handleHome}
      />
    );
  }

  return null;
}
