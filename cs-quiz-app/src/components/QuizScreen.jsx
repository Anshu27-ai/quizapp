import React from "react";

const difficultyStyles = {
  easy: "bg-green-100 text-green-700",
  medium: "bg-yellow-100 text-yellow-700",
  hard: "bg-red-100 text-red-700",
};

const topicStyles = {
  DSA: "bg-purple-100 text-purple-700",
  OS: "bg-blue-100 text-blue-700",
  Networking: "bg-green-100 text-green-700",
  "Web Dev": "bg-yellow-100 text-yellow-700",
  "Python/OOP": "bg-orange-100 text-orange-700",
  Databases: "bg-red-100 text-red-700",
};

export default function QuizScreen({
  currentQuestion,
  currentIndex,
  totalQuestions,
  timeLeft,
  totalTime,
  selected,
  showExplanation,
  score,
  onAnswer,
  onNext,
  onQuit,
}) {
  if (!currentQuestion) return null;

  const progress = ((currentIndex) / totalQuestions) * 100;
  const timerPercent = (timeLeft / totalTime) * 100;
  const timerColor =
    timeLeft > 10 ? "bg-green-500" : timeLeft > 5 ? "bg-yellow-500" : "bg-red-500";

  const optionLetters = ["A", "B", "C", "D"];

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Top bar */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onQuit}
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
          >
            ← Quit
          </button>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">
              {currentIndex + 1} / {totalQuestions}
            </span>
            <span className="text-sm font-semibold text-indigo-600">
              Score: {score}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 bg-gray-200 rounded-full mb-5 overflow-hidden">
          <div
            className="h-full bg-indigo-500 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Timer */}
        <div className="mb-5">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>Time left</span>
            <span
              className={`font-semibold ${
                timeLeft > 10 ? "text-green-600" : timeLeft > 5 ? "text-yellow-600" : "text-red-600"
              }`}
            >
              {timeLeft}s
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${timerColor}`}
              style={{ width: `${timerPercent}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <span
              className={`text-xs font-medium px-2 py-1 rounded-md ${
                topicStyles[currentQuestion.topic] || "bg-gray-100 text-gray-600"
              }`}
            >
              {currentQuestion.topic}
            </span>
            <span
              className={`text-xs font-medium px-2 py-1 rounded-md capitalize ${
                difficultyStyles[currentQuestion.difficulty]
              }`}
            >
              {currentQuestion.difficulty}
            </span>
            {currentQuestion.difficulty === "hard" && (
              <span className="text-xs text-amber-600 font-medium ml-auto">+25 XP</span>
            )}
            {currentQuestion.difficulty === "medium" && (
              <span className="text-xs text-amber-600 font-medium ml-auto">+15 XP</span>
            )}
            {currentQuestion.difficulty === "easy" && (
              <span className="text-xs text-amber-600 font-medium ml-auto">+10 XP</span>
            )}
          </div>

          <p className="text-gray-900 text-base font-medium leading-relaxed">
            {currentQuestion.question}
          </p>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-4">
          {currentQuestion.options.map((option, i) => {
            let baseStyle =
              "w-full text-left flex items-center gap-3 px-4 py-3.5 rounded-xl border text-sm transition-all ";

            if (selected === null) {
              baseStyle += "bg-white border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer";
            } else if (i === currentQuestion.answer) {
              baseStyle += "bg-green-50 border-green-400 text-green-800";
            } else if (i === selected && selected !== currentQuestion.answer) {
              baseStyle += "bg-red-50 border-red-400 text-red-800";
            } else {
              baseStyle += "bg-white border-gray-100 text-gray-400 cursor-default";
            }

            return (
              <button
                key={i}
                className={baseStyle}
                onClick={() => selected === null && onAnswer(i)}
                disabled={selected !== null}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    selected === null
                      ? "bg-gray-100 text-gray-500"
                      : i === currentQuestion.answer
                      ? "bg-green-500 text-white"
                      : i === selected
                      ? "bg-red-500 text-white"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {optionLetters[i]}
                </span>
                <span className="leading-snug">{option}</span>

                {selected !== null && i === currentQuestion.answer && (
                  <span className="ml-auto text-green-600 font-bold text-base">✓</span>
                )}
                {selected !== null && i === selected && selected !== currentQuestion.answer && (
                  <span className="ml-auto text-red-600 font-bold text-base">✗</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Timed out message */}
        {selected === -1 && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl px-4 py-3 mb-4 text-sm text-orange-700">
            ⏰ Time's up! The correct answer was highlighted above.
          </div>
        )}

        {/* Explanation */}
        {showExplanation && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3.5 mb-5">
            <p className="text-xs font-semibold text-blue-700 mb-1">💡 Explanation</p>
            <p className="text-sm text-blue-800 leading-relaxed">{currentQuestion.explanation}</p>
          </div>
        )}

        {/* Next Button */}
        {showExplanation && (
          <button
            onClick={onNext}
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-semibold py-3.5 rounded-2xl text-sm transition-all"
          >
            {currentIndex + 1 >= totalQuestions ? "See Results →" : "Next Question →"}
          </button>
        )}
      </div>
    </div>
  );
}
