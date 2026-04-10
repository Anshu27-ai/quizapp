import { useState, useEffect } from "react";
import { BADGES } from "../data/questions";

const DEFAULT_PROFILE = {
  totalXP: 0,
  quizzesCompleted: 0,
  bestScore: 0,
  streak: 0,
  lastPlayedDate: null,
  hasPerfect: false,
  fastAnswers: 0,
  earnedBadges: [],
  history: [],
};

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function isYesterday(dateStr) {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return dateStr === yesterday.toISOString().split("T")[0];
}

export function useProfile() {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem("cs_quiz_profile");
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  useEffect(() => {
    localStorage.setItem("cs_quiz_profile", JSON.stringify(profile));
  }, [profile]);

  const updateAfterQuiz = ({ xpEarned, score, total, fastAnswers }) => {
    const today = getToday();
    const percentage = Math.round((score / total) * 100);

    setProfile((prev) => {
      const newStreak =
        prev.lastPlayedDate === today
          ? prev.streak
          : isYesterday(prev.lastPlayedDate)
          ? prev.streak + 1
          : 1;

      const newFastAnswers = prev.fastAnswers + fastAnswers;
      const newHasPerfect = prev.hasPerfect || percentage === 100;
      const newTotalXP = prev.totalXP + xpEarned;
      const newCompleted = prev.quizzesCompleted + 1;
      const newBestScore = Math.max(prev.bestScore, percentage);

      const stats = {
        totalXP: newTotalXP,
        quizzesCompleted: newCompleted,
        streak: newStreak,
        hasPerfect: newHasPerfect,
        fastAnswers: newFastAnswers,
      };

      const newBadges = BADGES.filter(
        (b) => !prev.earnedBadges.includes(b.id) && b.condition(stats)
      ).map((b) => b.id);

      const historyEntry = {
        date: today,
        score: percentage,
        xp: xpEarned,
        total,
      };

      return {
        ...prev,
        totalXP: newTotalXP,
        quizzesCompleted: newCompleted,
        bestScore: newBestScore,
        streak: newStreak,
        lastPlayedDate: today,
        hasPerfect: newHasPerfect,
        fastAnswers: newFastAnswers,
        earnedBadges: [...prev.earnedBadges, ...newBadges],
        history: [historyEntry, ...prev.history].slice(0, 10),
        newlyEarnedBadges: newBadges,
      };
    });
  };

  const getLevel = (xp) => {
    if (xp < 100) return { level: 1, title: "Beginner", next: 100 };
    if (xp < 300) return { level: 2, title: "Learner", next: 300 };
    if (xp < 600) return { level: 3, title: "Developer", next: 600 };
    if (xp < 1000) return { level: 4, title: "Engineer", next: 1000 };
    return { level: 5, title: "Expert", next: null };
  };

  const resetProfile = () => {
    setProfile(DEFAULT_PROFILE);
  };

  return { profile, updateAfterQuiz, getLevel, resetProfile };
}
