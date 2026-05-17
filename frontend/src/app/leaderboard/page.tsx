// app/leaderboard/page.tsx

"use client";

import { useGamification } from "@/hooks/useGamification";

export default function LeaderboardPage() {
  const { users, loading } = useGamification();

  const sortedUsers = [...users].sort((a, b) => b.xp - a.xp);

  if (loading) {
    return (
      <div className="p-10 text-white">Loading leaderboard...</div>
    );
  }

  return (
    <main className="min-h-screen bg-[#050816] p-10 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-syne text-5xl font-bold">
          Leaderboard
        </h1>

        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/10 backdrop-blur-xl">
          <table className="w-full">
            <thead className="border-b border-white/10">
              <tr className="text-left text-white/60">
                <th className="p-5">Rank</th>
                <th className="p-5">User</th>
                <th className="p-5">Level</th>
                <th className="p-5">XP</th>
                <th className="p-5">Streak</th>
              </tr>
            </thead>

            <tbody>
              {sortedUsers.map((user, index) => (
                <tr
                  key={user.id}
                  className="border-b border-white/5 transition hover:bg-white/5"
                >
                  <td className="p-5 font-bold">#{index + 1}</td>

                  <td className="flex items-center gap-3 p-5">
                    <img
                      src={user.avatar}
                      alt={user.username}
                      className="h-10 w-10 rounded-full"
                    />

                    <span>{user.username}</span>
                  </td>

                  <td className="p-5">{user.level}</td>

                  <td className="p-5 font-semibold text-cyan-300">
                    {user.xp}
                  </td>

                  <td className="p-5">🔥 {user.streak}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}