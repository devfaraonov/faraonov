import type { ReactNode } from "react";
import type { TechId } from "@/data/technologies";

/**
 * Tiny monochrome syntax highlighter.
 * No colours — hierarchy is expressed through brightness, weight and style.
 */

type TokenType = "comment" | "string" | "number" | "keyword" | "type" | "func" | "punct" | "plain";

interface Token {
  type: TokenType;
  text: string;
}

const KEYWORDS: Record<TechId, string[]> = {
  cpp: "int const auto for return void class using namespace new if else while bool char double float".split(" "),
  python: "def for in yield from import return if else class while True False None".split(" "),
  javascript: "const let var function return if else for of new class true false null".split(" "),
  luau: "local function end for in do if then else return type and or not true false nil while repeat until".split(
    " ",
  ),
  lua: "local function end for in do if then else return and or not true false nil while repeat until".split(
    " ",
  ),
  csharp: "using var foreach in new public class static void return string int bool true false".split(" "),
  typescript: "type interface const let function return number string boolean true false".split(" "),
  java: "import public class static void new return final int boolean true false".split(" "),
  html: [],
};

const COMMENT: Record<TechId, string> = {
  cpp: "\\/\\/.*",
  python: "#.*",
  javascript: "\\/\\/.*",
  luau: "--.*",
  lua: "--.*",
  csharp: "\\/\\/.*",
  typescript: "\\/\\/.*",
  java: "\\/\\/.*",
  html: "<!--.*?-->",
};

const STRING: Record<TechId, string> = {
  cpp: `"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'`,
  python: `[fF]?"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'`,
  javascript: "`(?:\\\\.|[^`\\\\])*`|\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'",
  luau: `"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'`,
  lua: `"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'`,
  csharp: `\\$?"(?:\\\\.|[^"\\\\])*"`,
  typescript: `"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'`,
  java: `"(?:\\\\.|[^"\\\\])*"`,
  html: `"[^"]*"`,
};

const EXTRA_KEYWORD: Partial<Record<TechId, string>> = {
  cpp: "#\\s*[a-z]+",
  html: "<[!\\/]?[A-Za-z][\\w-]*",
};

const EXTRA_STRING: Partial<Record<TechId, string>> = {
  cpp: "<[\\w./]+>",
};

const cache = new Map<TechId, { re: RegExp; kw: Set<string> }>();

function getMatcher(lang: TechId) {
  let entry = cache.get(lang);
  if (!entry) {
    const groups = [
      COMMENT[lang],
      EXTRA_KEYWORD[lang] ?? "(?!)",
      EXTRA_STRING[lang] ?? "(?!)",
      STRING[lang],
      "\\b\\d+(?:\\.\\d+)?\\b",
      "[A-Za-z_][\\w]*",
      "\\s+",
      "[\\s\\S]",
    ];
    entry = {
      re: new RegExp(groups.map((g) => `(${g})`).join("|"), "g"),
      kw: new Set(KEYWORDS[lang]),
    };
    cache.set(lang, entry);
  }
  return entry;
}

export function tokenizeLine(line: string, lang: TechId): Token[] {
  const { re, kw } = getMatcher(lang);
  const tokens: Token[] = [];
  re.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    const text = m[0];
    if (text === "") {
      re.lastIndex++;
      continue;
    }
    if (m[1]) tokens.push({ type: "comment", text });
    else if (m[2]) tokens.push({ type: "keyword", text });
    else if (m[3] || m[4]) tokens.push({ type: "string", text });
    else if (m[5]) tokens.push({ type: "number", text });
    else if (m[6]) {
      if (kw.has(text)) tokens.push({ type: "keyword", text });
      else if (/^[A-Z]/.test(text)) tokens.push({ type: "type", text });
      else if (line[re.lastIndex] === "(") tokens.push({ type: "func", text });
      else tokens.push({ type: "plain", text });
    } else if (m[7]) tokens.push({ type: "plain", text });
    else tokens.push({ type: /[\w]/.test(text) ? "plain" : "punct", text });
  }
  return tokens;
}

const CLASSES: Record<TokenType, string> = {
  comment: "text-white/30 italic",
  string: "text-white/60",
  number: "text-white underline decoration-white/30 underline-offset-4",
  keyword: "text-white font-semibold",
  type: "text-white/90 italic",
  func: "text-white/95 underline decoration-white/20 decoration-dotted underline-offset-[5px]",
  punct: "text-white/40",
  plain: "text-white/70",
};

export function renderLine(line: string, lang: TechId): ReactNode {
  if (line === "") return "\u00A0";
  return tokenizeLine(line, lang).map((t, i) => (
    <span key={i} className={CLASSES[t.type]}>
      {t.text}
    </span>
  ));
}
