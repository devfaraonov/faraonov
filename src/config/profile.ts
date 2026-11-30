/**
 * Single source of truth for personal data.
 *
 * BIRTH_DATE is the only place where the date of birth lives (YYYY-MM-DD).
 * It is never rendered — the site only displays the computed age.
 */
export const BIRTH_DATE = "2011-06-14";

/** Timezone used to decide "what day is it today" for age calculation. */
export const TIMEZONE = "Europe/Minsk";

export const PHRASE = "the path to the dream isn't so difficult.";

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "technologies", label: "Technologies" },
  { id: "contact", label: "Contact" },
] as const;

export const SECTIONS = [
  { id: "top", label: "Hello" },
  { id: "about", label: "About" },
  { id: "technologies", label: "Technologies" },
  { id: "code", label: "Code" },
  { id: "mindset", label: "Mindset" },
  { id: "contact", label: "Contact" },
] as const;

export const CONTACTS = [
  {
    id: "github",
    name: "GitHub",
    username: "@devfaraonov",
    url: "https://github.com/devfaraonov",
    hint: "Open profile",
  },
  {
    id: "telegram",
    name: "Telegram",
    username: "@metahook",
    url: "https://t.me/metahook",
    hint: "Send a message",
  },
  {
    id: "discord",
    name: "Discord",
    username: "@dev_faraonov",
    url: null,
    hint: "Copy username",
  },
] as const;
