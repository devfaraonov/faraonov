import { BIRTH_DATE, TIMEZONE } from "@/config/profile";

interface YMD {
  year: number;
  month: number;
  day: number;
}

/** Returns today's calendar date as seen in the given timezone (Europe/Minsk by default). */
export function getDateInZone(now: Date = new Date(), timeZone: string = TIMEZONE): YMD {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(now);
    const pick = (type: string) => Number(parts.find((p) => p.type === type)?.value);
    const year = pick("year");
    const month = pick("month");
    const day = pick("day");
    if ([year, month, day].every(Number.isFinite)) return { year, month, day };
  } catch {
    /* fall through to local date */
  }
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}

function parseYMD(value: string): YMD {
  const [year, month, day] = value.split("-").map(Number);
  return { year, month, day };
}

/**
 * Full years elapsed between the birth date and "today" in Europe/Minsk.
 * Takes month and day into account, so the age grows exactly on the birthday.
 */
export function calculateAge(birthDate: string = BIRTH_DATE, now: Date = new Date()): number {
  const birth = parseYMD(birthDate);
  const today = getDateInZone(now);
  let age = today.year - birth.year;
  const birthdayPassed =
    today.month > birth.month || (today.month === birth.month && today.day >= birth.day);
  if (!birthdayPassed) age -= 1;
  return Math.max(age, 0);
}

/** Current year in Europe/Minsk — used by the footer. */
export function getCurrentYear(now: Date = new Date()): number {
  return getDateInZone(now).year;
}
