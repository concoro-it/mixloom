const LEVEL_TABLE: Array<{ level: number; xp: number }> = [
  { level: 1, xp: 0 },
  { level: 2, xp: 50 },
  { level: 3, xp: 100 },
  { level: 4, xp: 200 },
  { level: 5, xp: 350 },
  { level: 6, xp: 500 },
  { level: 7, xp: 700 },
  { level: 8, xp: 900 },
  { level: 9, xp: 1100 },
  { level: 10, xp: 1300 },
  { level: 11, xp: 1500 },
  { level: 12, xp: 1800 },
  { level: 13, xp: 2100 },
  { level: 14, xp: 2500 },
  { level: 15, xp: 3000 },
  { level: 16, xp: 3500 },
  { level: 17, xp: 4000 },
  { level: 18, xp: 4500 },
  { level: 19, xp: 4800 },
  { level: 20, xp: 5000 },
  { level: 21, xp: 5000 },
  { level: 22, xp: 5500 },
  { level: 23, xp: 6000 },
  { level: 24, xp: 6500 },
  { level: 25, xp: 7500 },
  { level: 26, xp: 8500 },
  { level: 27, xp: 9500 },
  { level: 28, xp: 10000 },
  { level: 29, xp: 10500 },
  { level: 30, xp: 11000 },
  { level: 31, xp: 12000 },
  { level: 32, xp: 13000 },
  { level: 33, xp: 14000 },
  { level: 34, xp: 15500 },
  { level: 35, xp: 17000 },
  { level: 36, xp: 18500 },
  { level: 37, xp: 20000 },
  { level: 38, xp: 21500 },
  { level: 39, xp: 22000 },
  { level: 40, xp: 23000 },
  { level: 41, xp: 22000 },
  { level: 42, xp: 24000 },
  { level: 43, xp: 26000 },
  { level: 44, xp: 28000 },
  { level: 45, xp: 30000 },
  { level: 46, xp: 32000 },
  { level: 47, xp: 34000 },
  { level: 48, xp: 36000 },
  { level: 49, xp: 38000 },
  { level: 50, xp: 40000 },
];

export function getLevelFromXp(xp: number): number {
  const reversed = [...LEVEL_TABLE].reverse();
  const hit = reversed.find((entry) => xp >= entry.xp);
  return hit?.level ?? 1;
}

export function getTierFromLevel(level: number): 'apprentice' | 'mixologist' | 'connoisseur' | 'master' | 'legend' {
  if (level <= 5) return 'apprentice';
  if (level <= 15) return 'mixologist';
  if (level <= 30) return 'connoisseur';
  if (level <= 50) return 'master';
  return 'legend';
}

export function calculateCheckinXp(input: { firstTime: boolean; hasPhoto: boolean; hasNote: boolean }): number {
  let total = 20;
  if (input.firstTime) total += 20;
  if (input.hasPhoto) total += 15;
  if (input.hasNote) total += 10;
  return Math.min(total, 60);
}
