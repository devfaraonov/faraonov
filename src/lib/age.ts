export interface BirthDate {
  year: number;
  /** 1–12 */
  month: number;
  day: number;
}

/**
 * Вычисляет полное количество лет на указанную дату.
 * Если день рождения в этом году ещё не наступил — год не прибавляется.
 * Поэтому каждый год в день рождения возраст растёт на 1 автоматически.
 */
export function calculateAge(birth: BirthDate, now: Date = new Date()): number {
  let age = now.getFullYear() - birth.year;
  const currentMonth = now.getMonth() + 1;
  const birthdayPassed =
    currentMonth > birth.month ||
    (currentMonth === birth.month && now.getDate() >= birth.day);
  if (!birthdayPassed) age -= 1;
  return Math.max(age, 0);
}
