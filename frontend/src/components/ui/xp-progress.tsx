interface XPProgressProps {
    currentXP: number;
    nextLevelXP: number;
  }
  
  export function XPProgress({
    currentXP,
    nextLevelXP,
  }: XPProgressProps) {
    const percentage = (currentXP / nextLevelXP) * 100;
  
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-white/70">
          <span>{currentXP} XP</span>
          <span>{nextLevelXP} XP</span>
        </div>
  
        <div className="h-4 w-full overflow-hidden rounded-full bg-white/10 backdrop-blur-md">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  }