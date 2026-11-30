import { useEffect, useState } from "react";
import { calculateAge } from "@/utils/age";

/** Live age (Europe/Minsk). Recomputed on load and whenever the tab becomes visible again. */
export function useAge() {
  const [age, setAge] = useState(() => calculateAge());
  useEffect(() => {
    const refresh = () => setAge(calculateAge());
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => document.removeEventListener("visibilitychange", refresh);
  }, []);
  return age;
}
