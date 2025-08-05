import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

export type Habit = {
  title: string;
  description: string;
  frequency: string;
  userId: string;
  streak_count: number;
  last_completed?: string;
};

type HabitStreak = {
  habit: Habit;
  streak: number;
  bestStreak: number;
  total: number;
};

type HabitState = {
  habits: Habit[];
  completedHabits: string[];
  loadHabits: (userId: string) => Promise<void>;
  addHabit: (habit: Omit<Habit, "streak_count" | "last_completed">) => Promise<void>;
  completeHabit: (title: string) => Promise<void>;
  deleteHabit: (title: string) => Promise<void>;
  getStreaks: () => HabitStreak[];
};

export const useHabitStore = create<HabitState>((set, get) => ({
  habits: [],
  completedHabits: [],

  loadHabits: async (userId: string) => {
    try {
      const raw = await AsyncStorage.getItem(`habits:${userId}`);
      const userHabits: Habit[] = raw ? JSON.parse(raw) : [];

      const completed: string[] = [];
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      userHabits.forEach((h) => {
        if (h.last_completed) {
          const last = new Date(h.last_completed);
          last.setHours(0, 0, 0, 0);
          if (last.getTime() === today.getTime()) {
            completed.push(h.title);
          }
        }
      });

      set({ habits: userHabits, completedHabits: completed });
    } catch (e) {
      console.error("Failed to load habits", e);
    }
  },

  addHabit: async (habitData) => {
    const { habits } = get();
    const newHabit: Habit = {
      ...habitData,
      streak_count: 0,
      last_completed: undefined,
    };

    const updated = [...habits, newHabit];
    await AsyncStorage.setItem(`habits:${habitData.userId}`, JSON.stringify(updated));
    set({ habits: updated });
  },

  completeHabit: async (title: string) => {
    const { habits, completedHabits } = get();
    const target = habits.find((h) => h.title === title);
    if (!target || completedHabits.includes(title)) return;

    const updated = habits.map((habit) =>
      habit.title === title
        ? {
            ...habit,
            streak_count: habit.streak_count + 1,
            last_completed: new Date().toISOString(),
          }
        : habit
    );

    await AsyncStorage.setItem(`habits:${target.userId}`, JSON.stringify(updated));
    set({ habits: updated });
    await get().loadHabits(target.userId);
  },

  deleteHabit: async (title: string) => {
    const { habits } = get();
    const target = habits.find((h) => h.title === title);
    if (!target) return;

    const updated = habits.filter((h) => h.title !== title);
    await AsyncStorage.setItem(`habits:${target.userId}`, JSON.stringify(updated));
    set({ habits: updated });
  },

  getStreaks: () => {
    const { habits } = get();

    return habits.map((habit) => {
      const completions = habit.last_completed ? [habit.last_completed] : [];

      let streak = 0;
      let bestStreak = 0;
      let currentStreak = 0;
      let lastDate: Date | null = null;

      completions
        .map((c) => new Date(c))
        .sort((a, b) => a.getTime() - b.getTime())
        .forEach((date) => {
          if (lastDate) {
            const diff = (date.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24);
            if (diff <= 1.5) {
              currentStreak += 1;
            } else {
              currentStreak = 1;
            }
          } else {
            currentStreak = 1;
          }

          if (currentStreak > bestStreak) {
            bestStreak = currentStreak;
          }

          streak = currentStreak;
          lastDate = date;
        });

      return {
        habit,
        streak,
        bestStreak,
        total: completions.length,
      };
    });
  },
}));
