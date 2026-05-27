"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Lang = "en" | "bn";

interface XPStore {
  xp: number;
  completedRobots: string[];
  addXP: (amount: number) => void;
  markRobotComplete: (id: string) => void;
  resetXP: () => void;
}

interface LangStore {
  lang: Lang;
  toggleLang: () => void;
  t: (en: string, bn: string) => string;
}

export const useXP = create<XPStore>()(
  persist(
    (set, get) => ({
      xp: 0,
      completedRobots: [],
      addXP: (amount) => set((s) => ({ xp: s.xp + amount })),
      markRobotComplete: (id) => {
        const { completedRobots } = get();
        if (!completedRobots.includes(id)) {
          set((s) => ({
            xp: s.xp + 100,
            completedRobots: [...s.completedRobots, id],
          }));
        }
      },
      resetXP: () => set({ xp: 0, completedRobots: [] }),
    }),
    { name: "nex-xp-v2" }
  )
);

export const useLang = create<LangStore>()(
  persist(
    (set, get) => ({
      lang: "en" as Lang,
      toggleLang: () => set((s) => ({ lang: s.lang === "en" ? "bn" : "en" })),
      t: (en, bn) => (get().lang === "en" ? en : bn),
    }),
    { name: "nex-lang" }
  )
);

export function xpToLevel(xp: number): number {
  return Math.floor(Math.sqrt(xp / 100)) + 1;
}
export function xpToNextLevel(xp: number): number {
  const level = xpToLevel(xp);
  return level * level * 100;
}
export function xpProgress(xp: number): number {
  const level = xpToLevel(xp);
  const prev = (level - 1) * (level - 1) * 100;
  const next = level * level * 100;
  return ((xp - prev) / (next - prev)) * 100;
}
