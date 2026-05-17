import { Badge } from "@/types/user";

interface Props {
  badges: Badge[];
}

export function BadgeCabinet({ badges }: Props) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {badges.map((badge) => (
        <div
          key={badge.id}
          className={`rounded-3xl border border-white/10 p-5 backdrop-blur-xl transition ${
            badge.unlocked
              ? "bg-white/10"
              : "bg-white/5 opacity-50 grayscale"
          }`}
        >
          <div className="mb-3 text-4xl">{badge.icon}</div>

          <h3 className="font-syne text-lg text-white">
            {badge.name}
          </h3>

          <p className="mt-1 text-sm text-white/60">
            {badge.description}
          </p>

          <div className="mt-4 text-xs font-medium text-cyan-300">
            {badge.unlocked ? "Unlocked" : "Locked"}
          </div>
        </div>
      ))}
    </div>
  );
}