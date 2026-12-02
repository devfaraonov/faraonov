/**
 * ЕДИНОЕ МЕСТО ДЛЯ ГЛАВНЫХ НАСТРОЕК САЙТА.
 * Здесь можно поменять дату рождения, контакты, девиз и интервал автосмены кода.
 */

export const SITE = {
  nickname: "faraonov",

  /** Девиз всегда отображается в оригинале (не переводится). */
  motto: "the path to the dream isn't so difficult.",

  repoUrl: "https://github.com/devfaraonov/faraonov",

  /**
   * Дата рождения для автоматического расчёта возраста.
   * month: 1–12 (6 = июнь). Полная дата на сайте НЕ показывается —
   * отображается только вычисленный возраст.
   */
  birthDate: { year: 2011, month: 6, day: 14 },

  /** Через сколько миллисекунд автоматически меняется пример кода. */
  codeAutoplayMs: 9000,
} as const;

export type ContactId = "github" | "telegram" | "discord";

export interface ContactConfig {
  id: ContactId;
  /** Название платформы */
  label: string;
  /** Ник, который копируется */
  handle: string;
  /** Ссылка на профиль. null — прямой ссылки нет (например, Discord) */
  url: string | null;
}

export const CONTACTS: readonly ContactConfig[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@devfaraonov",
    url: "https://github.com/devfaraonov",
  },
  {
    id: "telegram",
    label: "Telegram",
    handle: "@metahook",
    url: "https://t.me/metahook",
  },
  {
    id: "discord",
    label: "Discord",
    handle: "@dev_faraonov",
    // Discord ID не предоставлен, поэтому прямой ссылки нет — только копирование ника.
    url: null,
  },
];
