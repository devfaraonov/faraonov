/**
 * Крошечный построчный подсветчик синтаксиса (без внешних библиотек).
 * Для витрины коротких примеров этого достаточно, а вес — минимальный.
 */

export type TokenType =
  | "kw"
  | "type"
  | "fn"
  | "str"
  | "num"
  | "com"
  | "punc"
  | "attr"
  | "tag"
  | "var"
  | "plain";

export interface Token {
  type: TokenType;
  text: string;
}

export type SyntaxId =
  | "cpp"
  | "python"
  | "javascript"
  | "luau"
  | "lua"
  | "csharp"
  | "typescript"
  | "java"
  | "html"
  | "sql"
  | "php";

interface SyntaxDef {
  comment: RegExp | null;
  keywords: Set<string>;
  types: Set<string>;
  backtick?: boolean;
  caseInsensitive?: boolean;
  preproc?: boolean;
  decorators?: boolean;
  html?: boolean;
}

const words = (s: string) => new Set(s.split(/\s+/).filter(Boolean));

const SYNTAX: Record<SyntaxId, SyntaxDef> = {
  cpp: {
    comment: /^\/\/.*/,
    preproc: true,
    keywords: words(
      "int return for while if else class struct auto const new delete using namespace void bool true false nullptr template typename public private static break continue switch case"
    ),
    types: words("string vector char double float long short size_t"),
  },
  python: {
    comment: /^#.*/,
    decorators: true,
    keywords: words(
      "def class return import from as if elif else for while in not and or is None True False lambda with try except finally pass yield async await"
    ),
    types: words("str int float bool list dict set tuple self"),
  },
  javascript: {
    comment: /^\/\/.*/,
    backtick: true,
    keywords: words(
      "const let var function return async await for of in if else new class extends import export from default true false null undefined this throw try catch"
    ),
    types: words("Promise Array Object Map Set console"),
  },
  luau: {
    comment: /^--.*/,
    backtick: true,
    keywords: words(
      "and break do else elseif end false for function goto if in local nil not or repeat return then true until while type export continue"
    ),
    types: words("number string boolean any Player Instance"),
  },
  lua: {
    comment: /^--.*/,
    keywords: words(
      "and break do else elseif end false for function goto if in local nil not or repeat return then true until while"
    ),
    types: words(""),
  },
  csharp: {
    comment: /^\/\/.*/,
    keywords: words(
      "using class record struct static void var new foreach for while if else return public private namespace in true false null async await string int bool double"
    ),
    types: words("string int bool double var"),
  },
  typescript: {
    comment: /^\/\/.*/,
    backtick: true,
    keywords: words(
      "const let var function return interface type extends implements import export from default new class public private readonly async await for of in if else true false null undefined"
    ),
    types: words("string number boolean void unknown any never Promise Array"),
  },
  java: {
    comment: /^\/\/.*/,
    decorators: true,
    keywords: words(
      "public private protected static final class interface extends implements import package void new return if else for while try catch throw true false null this int boolean double"
    ),
    types: words("String List Map Set Integer Object System int boolean double"),
  },
  html: {
    comment: null,
    keywords: words(""),
    types: words(""),
    html: true,
  },
  sql: {
    comment: /^--.*/,
    caseInsensitive: true,
    keywords: words(
      "select from where group by order having join left right inner outer on as and or not insert into values update set delete create table limit desc asc distinct count sum avg null is in like"
    ),
    types: words("int varchar text date"),
  },
  php: {
    comment: /^(\/\/|#).*/,
    keywords: words(
      "function return if else elseif foreach for while as echo declare new class public private static use namespace true false null array fn match"
    ),
    types: words("string int float bool array void"),
  },
};

const STRING = /^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/;
const STRING_BT = /^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/;
const IDENT = /^[A-Za-z_$][\w$]*/;
const NUMBER = /^\d[\d_]*(?:\.\d+)?[a-zA-Z]*/;
const PUNC = /^[{}()[\];,.<>=+\-*/%!&|^~?:\\]+/;

function pushToken(out: Token[], type: TokenType, text: string) {
  const last = out[out.length - 1];
  if (last && last.type === type && (type === "plain" || type === "punc")) {
    last.text += text;
  } else {
    out.push({ type, text });
  }
}

function tokenizeHtmlLine(line: string): Token[] {
  const out: Token[] = [];
  let i = 0;
  while (i < line.length) {
    const rest = line.slice(i);
    let m: RegExpExecArray | null;
    if ((m = /^<!--.*?-->/.exec(rest))) pushToken(out, "com", m[0]);
    else if ((m = /^<!DOCTYPE[^>]*>/i.exec(rest))) pushToken(out, "kw", m[0]);
    else if ((m = /^<\/?[A-Za-z][\w-]*/.exec(rest))) pushToken(out, "tag", m[0]);
    else if ((m = /^\/?>/.exec(rest))) pushToken(out, "tag", m[0]);
    else if ((m = /^[A-Za-z_:@-][\w:.-]*(?==)/.exec(rest))) pushToken(out, "attr", m[0]);
    else if ((m = STRING.exec(rest))) pushToken(out, "str", m[0]);
    else if ((m = /^=/.exec(rest))) pushToken(out, "punc", m[0]);
    else {
      m = [rest[0]] as unknown as RegExpExecArray;
      pushToken(out, "plain", m[0]);
    }
    i += m[0].length;
  }
  return out;
}

function tokenizeLine(line: string, def: SyntaxDef): Token[] {
  if (def.html) return tokenizeHtmlLine(line);
  const out: Token[] = [];
  const stringRe = def.backtick ? STRING_BT : STRING;
  let i = 0;

  while (i < line.length) {
    const rest = line.slice(i);
    let m: RegExpExecArray | null;

    if (def.comment && (m = def.comment.exec(rest))) {
      pushToken(out, "com", m[0]);
    } else if ((m = stringRe.exec(rest))) {
      pushToken(out, "str", m[0]);
    } else if (def.preproc && i === 0 && (m = /^#\w+/.exec(rest))) {
      pushToken(out, "kw", m[0]);
    } else if (def.decorators && (m = /^@\w+/.exec(rest))) {
      pushToken(out, "attr", m[0]);
    } else if ((m = IDENT.exec(rest))) {
      const word = m[0];
      const key = def.caseInsensitive ? word.toLowerCase() : word;
      const next = rest.slice(word.length).trimStart()[0];
      if (word.startsWith("$")) pushToken(out, "var", word);
      else if (def.keywords.has(key)) pushToken(out, "kw", word);
      else if (def.types.has(key)) pushToken(out, "type", word);
      else if (next === "(") pushToken(out, "fn", word);
      else if (/^[A-Z]/.test(word)) pushToken(out, "type", word);
      else pushToken(out, "plain", word);
    } else if ((m = NUMBER.exec(rest))) {
      pushToken(out, "num", m[0]);
    } else if ((m = PUNC.exec(rest))) {
      pushToken(out, "punc", m[0]);
    } else {
      m = [rest[0]] as unknown as RegExpExecArray;
      pushToken(out, "plain", m[0]);
    }
    i += m[0].length;
  }
  return out;
}

/** Возвращает массив строк, каждая строка — массив токенов. */
export function highlight(code: string, syntax: SyntaxId): Token[][] {
  const def = SYNTAX[syntax];
  return code.split("\n").map((line) => tokenizeLine(line, def));
}
