// hooks/useGamification.ts

"use client";

import { useEffect, useState } from "react";
import mockData from "@/data/mockUserStats.json";
import { UserStats } from "@/types/user";

export function useGamification() {
  const [users, setUsers] = useState<UserStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Later:
        // const res = await fetch("/api/gamification")
        // const data = await res.json()

        await new Promise((resolve) => setTimeout(resolve, 300));

        setUsers(mockData as UserStats[]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return { users, loading };
}