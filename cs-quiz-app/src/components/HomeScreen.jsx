import React, { useState } from "react";
import { TOPICS, DIFFICULTIES } from "../data/questions";

const topicColors = {
  DSA: "bg-purple-100 text-purple-700 border-purple-200",
  OS: "bg-blue-100 text-blue-700 border-blue-200",
  Networking: "bg-green-100 text-green-700 border-green-200",
  "Web Dev": "bg-yellow-100 text-yellow-700 border-yellow-200",
  "Python/OOP": "bg-orange-100 text-orange-700 border-orange-200",
  Databases: "bg-red-100 text-red-700 border-red-200",
  All: "bg-gray-100 text-gray-700 border-gray-200",
};

export default function HomeScreen({ profile, getLevel, onStart }) {
  const [topic, setTopic] = useState("All");
  const [difficulty, setDifficulty] = useState("all");
  const [count, setCount] = useState(10);

  const levelInfo = getLevel(profile.totalXP);
  const xpProgress = levelInfo.next
    ? ((profile.totalXP % (levelInfo.next - (levelInfo.level === 1 ? 0 : [0,100,300,600,1000][levelInfo.level - 1]))) /
        (levelInfo.next - [0,100,300,600,1000][levelInfo.level - 1])) * 100
    : 100;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">CS Quiz</h1>
          <p className="text-gray-500 text-sm">Test your computer science knowledge</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold text-gray-800">Level {levelInfo.level}</span>
                <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">
                  {levelInfo.title}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-0.5">{profile.totalXP} XP total</p>
            </div>
            <div className="flex gap-4 text-center">
              <div>
                <p className="text-xl font-bold text-gray-900">{profile.quizzesCompleted}</p>
                <p className="text-xs text-gray-400">Quizzes</p>
              </div>
              <div>
                <p className="text-xl font-bold text-orange-500">{profile.streak} 🔥</p>
                <p className="text-xs text-gray-400">Streak</p>
              </div>
              <div>
                <p className="text-xl font-bold text-gray-900">{profile.bestScore}%</p>
                <p className="text-xs text-gray-400">Best</p>
              </div>
            </div>
          </div>

          {/* XP Progress Bar */}
          {levelInfo.next && (
            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>{profile.totalXP} XP</span>
                <span>{levelInfo.next} XP to Level {levelInfo.level + 1}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(xpProgress, 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Badges */}
        {profile.earnedBadges.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Your Badges</h3>
            <div className="flex flex-wrap gap-2">
              {profile.earnedBadges.map((badgeId) => {
                const badge = require("../data/questions").BADGES.find((b) => b.id === badgeId);
                if (!badge) return null;
                return (
                  <div
                    key={badgeId}
                    title={badge.desc}
                    className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 rounded-lg px-3 py-1.5 text-sm"
                  >
                    <span>{badge.icon}</span>
                    <span className="font-medium">{badge.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Quiz Config */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Set up your quiz</h3>

          {/* Topic */}
          <div className="mb-5">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">Topic</p>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTopic(t)}
                  className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                    topic === t
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : `${topicColors[t] || "bg-gray-100 text-gray-600 border-gray-200"} hover:opacity-80`
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div className="mb-5">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">Difficulty</p>
            <div className="flex gap-2">
              {DIFFICULTIES.map((d) => {
                const colors = {
                  all: "bg-gray-100 text-gray-700 border-gray-200",
                  easy: "bg-green-100 text-green-700 border-green-200",
                  medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
                  hard: "bg-red-100 text-red-700 border-red-200",
                };
                return (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`px-4 py-1.5 rounded-lg text-sm border capitalize transition-all ${
                      difficulty === d
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : `${colors[d]} hover:opacity-80`
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question Count */}
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">
              Questions: <span className="text-indigo-600 font-semibold">{count}</span>
            </p>
            <input
              type="range"
              min={5}
              max={20}
              step={5}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>5</span><span>10</span><span>15</span><span>20</span>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={() => onStart({ topic, difficulty, count })}
          className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-semibold py-4 rounded-2xl text-base transition-all"
        >
          Start Quiz →
        </button>

        {/* Recent History */}
        {profile.history.length > 0 && (
          <div className="mt-6 bg-white rounded-2xl border border-gray-200 p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Recent Quizzes</h3>
            <div className="space-y-2">
              {profile.history.slice(0, 5).map((h, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">{h.date}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-indigo-600 font-medium">+{h.xp} XP</span>
                    <span
                      className={`font-semibold ${
                        h.score >= 80 ? "text-green-600" : h.score >= 50 ? "text-yellow-600" : "text-red-500"
                      }`}
                    >
                      {h.score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
