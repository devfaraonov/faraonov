import { useEffect, useState } from "react";
import { SITE } from "@/config/site";
import { calculateAge } from "@/lib/age";

/**
 * Актуальный возраст, вычисляемый из даты рождения (SITE.birthDate).
 * Пересчитывается при возвращении на вкладку и раз в час — на случай,
 * если страница была открыта в момент дня рождения.
 */
export function useAge(): number {
  const [age, setAge] = useState(() => calculateAge(SITE.birthDate));

  useEffect(() => {
    const update = () => setAge(calculateAge(SITE.birthDate));
    document.addEventListener("visibilitychange", update);
    const id = window.setInterval(update, 60 * 60 * 1000);
    return () => {
      document.removeEventListener("visibilitychange", update);
      window.clearInterval(id);
    };
  }, []);

  return age;
}
