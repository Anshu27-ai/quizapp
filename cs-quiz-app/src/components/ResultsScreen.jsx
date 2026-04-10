import React from "react";
import { BADGES } from "../data/questions";

function getGrade(pct) {
  if (pct >= 90) return { label: "Excellent!", color: "text-green-600", emoji: "🏆" };
  if (pct >= 75) return { label: "Great job!", color: "text-blue-600", emoji: "🎉" };
  if (pct >= 50) return { label: "Not bad", color: "text-yellow-600", emoji: "👍" };
  return { label: "Keep practicing", color: "text-red-500", emoji: "💪" };
}

export default function ResultsScreen({
  score,
  totalQuestions,
  percentage,
  xpEarned,
  answers,
  quizQuestions,
  newlyEarnedBadges = [],
  onPlayAgain,
  onHome,
}) {
  const grade = getGrade(percentage);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Score Hero */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center mb-5">
          <div className="text-5xl mb-3">{grade.emoji}</div>
          <h2 className={`text-2xl font-bold mb-1 ${grade.color}`}>{grade.label}</h2>
          <p className="text-gray-500 text-sm mb-6">Quiz complete</p>

          <div className="flex justify-center items-end gap-1 mb-2">
            <span className="text-6xl font-bold text-gray-900">{percentage}</span>
            <span className="text-2xl text-gray-400 mb-2">%</span>
          </div>
          <p className="text-gray-500 text-sm mb-6">
            {score} correct out of {totalQuestions}
          </p>

          {/* Score ring visual */}
          <div className="relative w-28 h-28 mx-auto mb-5">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#e5e7eb" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="42" fill="none"
                stroke={percentage >= 75 ? "#16a34a" : percentage >= 50 ? "#ca8a04" : "#dc2626"}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 42}`}
                strokeDashoffset={`${2 * Math.PI * 42 * (1 - percentage / 100)}`}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-gray-800">{score}/{totalQuestions}</span>
            </div>
          </div>

          {/* XP earned */}
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-5 py-2.5">
            <span className="text-amber-500 text-lg">⚡</span>
            <span className="font-bold text-amber-700">+{xpEarned} XP earned</span>
          </div>
        </div>

        {/* Newly earned badges */}
        {newlyEarnedBadges.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-5">
            <h3 className="text-sm font-semibold text-amber-800 mb-3">🎖 New Badges Unlocked!</h3>
            <div className="flex flex-wrap gap-2">
              {newlyEarnedBadges.map((badgeId) => {
                const badge = BADGES.find((b) => b.id === badgeId);
                if (!badge) return null;
                return (
                  <div key={badgeId} className="flex items-center gap-2 bg-white border border-amber-300 rounded-xl px-3 py-2">
                    <span className="text-xl">{badge.icon}</span>
                    <div>
                      <p className="text-xs font-semibold text-amber-800">{badge.label}</p>
                      <p className="text-xs text-amber-600">{badge.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Question Breakdown */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Answer Breakdown</h3>
          <div className="space-y-3">
            {answers.map((answer, i) => {
              const q = quizQuestions.find((q) => q.id === answer.questionId);
              if (!q) return null;
              return (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold ${
                      answer.correct ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                    }`}
                  >
                    {answer.correct ? "✓" : "✗"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700 leading-snug line-clamp-2">{q.question}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-400">{q.topic}</span>
                      <span className="text-gray-300">·</span>
                      <span className={`text-xs capitalize ${
                        q.difficulty === "easy" ? "text-green-600" :
                        q.difficulty === "medium" ? "text-yellow-600" : "text-red-500"
                      }`}>{q.difficulty}</span>
                      {answer.timedOut && (
                        <>
                          <span className="text-gray-300">·</span>
                          <span className="text-xs text-orange-500">Timed out</span>
                        </>
                      )}
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0">{answer.timeUsed}s</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onHome}
            className="flex-1 py-3.5 rounded-2xl border border-gray-200 bg-white text-gray-700 font-semibold text-sm hover:bg-gray-50 active:scale-[0.98] transition-all"
          >
            ← Home
          </button>
          <button
            onClick={onPlayAgain}
            className="flex-1 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm active:scale-[0.98] transition-all"
          >
            Play Again →
          </button>
        </div>
      </div>
    </div>
  );
}
