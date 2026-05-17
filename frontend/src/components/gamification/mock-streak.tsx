// components/gamification/mock-streak.tsx

"use client";

import { useEffect, useState } from "react";

export function MockStreak() {
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem("mock-streak");

    if (stored) {
      setStreak(Number(stored));
    } else {
      localStorage.setItem("mock-streak", "1");
      setStreak(1);
    }
  }, []);

  const incrementStreak = () => {
    const updated = streak + 1;

    setStreak(updated);
    localStorage.setItem("mock-streak", updated.toString());
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-white/60">Mock Streak</p>

          <h2 className="font-syne text-4xl text-white">
            🔥 {streak}
          </h2>
        </div>

        <button
          onClick={incrementStreak}
          className="rounded-2xl bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/20"
        >
          Increment
        </button>
      </div>
    </div>
  );
}