"use client";

import { useState } from "react";
import { XPProgress } from "@/components/ui/xp-progress";
import { BadgeCabinet } from "@/components/gamification/badge-cabinet";
import { MockStreak } from "@/components/gamification/mock-streak";
import mockData from "@/data/mockUserStats.json";

export default function ProfilePage() {
  const user = mockData[0];

  const [xp] = useState(user.xp);

  return (
    <main className="min-h-screen bg-[#050816] p-10 text-white">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl">
          <div className="flex items-center gap-5">
            <img
              src={user.avatar}
              alt={user.username}
              className="h-20 w-20 rounded-full"
            />

            <div>
              <h1 className="font-syne text-4xl font-bold">
                {user.username}
              </h1>

              <p className="text-white/60">
                Level {user.level}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <XPProgress
              currentXP={xp}
              nextLevelXP={3000}
            />
          </div>
        </div>

        <MockStreak />

        <div className="rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl">
          <div className="mb-6">
            <h2 className="font-syne text-3xl font-bold">
              Badge Cabinet
            </h2>

            <p className="mt-2 text-white/60">
              Earn badges as you complete milestones.
            </p>
          </div>

          <BadgeCabinet badges={user.badges} />
        </div>
      </div>
    </main>
  );
}