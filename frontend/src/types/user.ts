export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string;
    unlocked: boolean;
  }
  
  export interface UserStats {
    id: string;
    username: string;
    avatar: string;
    xp: number;
    level: number;
    streak: number;
    badges: Badge[];
  }
