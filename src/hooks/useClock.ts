import { useEffect, useState } from "react";

function formatNow(): string {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

/** Локальное время посетителя в формате HH:MM. Один интервал, очищается при размонтировании. */
export function useClock(): string {
  const [time, setTime] = useState(formatNow);
  useEffect(() => {
    const id = window.setInterval(() => setTime(formatNow()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}
