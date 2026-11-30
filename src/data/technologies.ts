export type TechId =
  | "cpp"
  | "python"
  | "javascript"
  | "luau"
  | "lua"
  | "csharp"
  | "typescript"
  | "java"
  | "html";

export interface Tech {
  id: TechId;
  name: string;
  kind: string;
  origin: string;
  /** one-liner shown on hover */
  blurb: string;
  about: string;
  interest: string;
  tags: string[];
}

/** Descriptions are factual and describe what I'm *exploring* — no skill levels claimed. */
export const TECHS: Tech[] = [
  {
    id: "cpp",
    name: "C++",
    kind: "Systems · Compiled",
    origin: "Bjarne Stroustrup · 1985",
    blurb: "Close to the metal. Fast and unforgiving.",
    about:
      "A compiled language that gives direct control over memory and performance. It powers game engines, operating systems and countless tools.",
    interest: "Fascinating for understanding what really happens under the hood of software.",
    tags: ["Performance", "Memory", "Game engines"],
  },
  {
    id: "python",
    name: "Python",
    kind: "Scripting · General-purpose",
    origin: "Guido van Rossum · 1991",
    blurb: "Readable by design.",
    about:
      "A language that reads almost like plain English. Widely used for automation, data work and learning the fundamentals of programming.",
    interest: "A great place to turn an idea into working code quickly.",
    tags: ["Readability", "Automation", "Data"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    kind: "Web · Dynamic",
    origin: "Brendan Eich · 1995",
    blurb: "The language of the browser.",
    about:
      "The language that brings the web to life. It runs in every browser and, thanks to Node.js, on servers as well.",
    interest: "Shows how fast an idea can become something interactive.",
    tags: ["Interactivity", "Browsers", "Node.js"],
  },
  {
    id: "luau",
    name: "LuaU",
    kind: "Game scripting · Typed",
    origin: "Roblox · derived from Lua 5.1",
    blurb: "Lua, with types and speed.",
    about:
      "Roblox's own language, evolved from Lua 5.1 with gradual typing and a faster runtime.",
    interest: "A friendly way to explore game logic and type systems together.",
    tags: ["Gradual typing", "Roblox", "Game logic"],
  },
  {
    id: "lua",
    name: "Lua",
    kind: "Embeddable · Lightweight",
    origin: "PUC-Rio · 1993",
    blurb: "Small, fast, elegant.",
    about:
      "A tiny scripting language designed to be embedded into other programs. Simple syntax, with powerful tables and closures.",
    interest: "Proof that a small language can be incredibly expressive.",
    tags: ["Embeddable", "Tables", "Simplicity"],
  },
  {
    id: "csharp",
    name: "C#",
    kind: "Object-oriented · .NET",
    origin: "Microsoft · 2000",
    blurb: "Modern, structured, versatile.",
    about:
      "A modern language for the .NET platform, used for desktop apps, backend services and game development with Unity.",
    interest: "Clean structure that teaches good habits of organising code.",
    tags: ["OOP", "Unity", ".NET"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    kind: "Typed superset of JS",
    origin: "Microsoft · 2012",
    blurb: "JavaScript with a safety net.",
    about:
      "JavaScript with static types. It catches mistakes before the code runs and makes larger codebases easier to reason about.",
    interest: "Shows how types can make code explain itself.",
    tags: ["Static types", "Tooling", "Scale"],
  },
  {
    id: "java",
    name: "Java",
    kind: "Object-oriented · JVM",
    origin: "James Gosling · 1995",
    blurb: "Write once, run anywhere.",
    about:
      "A long-standing, strongly typed language running on the JVM — from enterprise systems to Android apps.",
    interest: "A solid foundation for learning object-oriented design.",
    tags: ["JVM", "OOP", "Ecosystem"],
  },
  {
    id: "html",
    name: "HTML",
    kind: "Markup · Foundation of the web",
    origin: "Tim Berners-Lee · 1991",
    blurb: "The skeleton of every web page.",
    about:
      "Not a programming language, but the structure of every web page. Semantic markup keeps content meaningful and accessible.",
    interest: "Where every journey into the web begins.",
    tags: ["Structure", "Semantics", "Accessibility"],
  },
];

export const TECH_BY_ID = Object.fromEntries(TECHS.map((t) => [t.id, t])) as Record<TechId, Tech>;
