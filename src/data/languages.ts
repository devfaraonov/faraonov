import type { SyntaxId } from "@/lib/highlight";

export interface Localized {
  ru: string;
  en: string;
}

export interface LanguageEntry {
  id: SyntaxId;
  /** Название целиком */
  name: string;
  /** Короткая метка для узла на орбите */
  short: string;
  /** Имя файла в «окне редактора» */
  file: string;
  description: Localized;
  tags: { ru: string[]; en: string[] };
  code: string;
}

export const LANGUAGES: readonly LanguageEntry[] = [
  {
    id: "cpp",
    name: "C++",
    short: "C++",
    file: "main.cpp",
    description: {
      ru: "Мощный язык для системного программирования, игр и высокопроизводительных приложений. Учит понимать память и то, как на самом деле работает компьютер.",
      en: "A powerful language for systems programming, games and high-performance software. It teaches how memory and the computer really work.",
    },
    tags: {
      ru: ["системы", "игры", "скорость"],
      en: ["systems", "games", "performance"],
    },
    code: `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> nums = {42, 7, 19, 3, 25};

    // sort from largest to smallest
    std::sort(nums.begin(), nums.end(),
              [](int a, int b) { return a > b; });

    for (int n : nums) std::cout << n << ' ';
    return 0;
}`,
  },
  {
    id: "python",
    name: "Python",
    short: "PY",
    file: "idea.py",
    description: {
      ru: "Читаемый и универсальный язык: скрипты, автоматизация, работа с данными и быстрые эксперименты с идеями.",
      en: "A readable, versatile language for scripts, automation, data work and fast experiments with ideas.",
    },
    tags: {
      ru: ["скрипты", "автоматизация", "данные"],
      en: ["scripts", "automation", "data"],
    },
    code: `from dataclasses import dataclass

@dataclass
class Idea:
    title: str
    difficulty: int = 1

def build(idea: Idea) -> str:
    steps = [f"step {i}" for i in range(1, 4)]
    return f"{idea.title}: " + " -> ".join(steps)

print(build(Idea("my first engine")))`,
  },
  {
    id: "javascript",
    name: "JavaScript",
    short: "JS",
    file: "learn.js",
    description: {
      ru: "Язык веба: оживляет интерфейсы в браузере, а через Node.js работает и на сервере.",
      en: "The language of the web: it brings interfaces to life in the browser and runs on servers through Node.js.",
    },
    tags: {
      ru: ["веб", "интерфейсы", "Node.js"],
      en: ["web", "interfaces", "Node.js"],
    },
    code: `const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function learn(topics) {
  for (const topic of topics) {
    console.log(\`studying \${topic}...\`);
    await wait(300);
  }
  return topics.length;
}

learn(["closures", "promises", "DOM"])
  .then((n) => console.log(n, "topics done"));`,
  },
  {
    id: "luau",
    name: "LuaU",
    short: "LuaU",
    file: "Stats.server.luau",
    description: {
      ru: "Типизированный диалект Lua от Roblox: добавляет типы и быстрый рантайм для создания игр на платформе Roblox.",
      en: "Roblox's typed dialect of Lua. It adds types and a fast runtime for building games on the Roblox platform.",
    },
    tags: {
      ru: ["Roblox", "типы", "игры"],
      en: ["Roblox", "types", "games"],
    },
    code: `--!strict
local Players = game:GetService("Players")

type Stats = { level: number, xp: number }

local function levelUp(stats: Stats): Stats
  return { level = stats.level + 1, xp = 0 }
end

Players.PlayerAdded:Connect(function(player: Player)
  print(\`{player.Name} joined the game\`)
end)`,
  },
  {
    id: "lua",
    name: "Lua",
    short: "LUA",
    file: "counter.lua",
    description: {
      ru: "Компактный и быстрый скриптовый язык, который любят встраивать в игры и приложения.",
      en: "A compact, fast scripting language that is often embedded into games and applications.",
    },
    tags: {
      ru: ["скрипты", "встраивание", "игры"],
      en: ["scripting", "embedding", "games"],
    },
    code: `local function counter()
  local count = 0
  return function()
    count = count + 1
    return count
  end
end

local tick = counter()
print(tick(), tick(), tick())  -- 1  2  3`,
  },
  {
    id: "csharp",
    name: "C#",
    short: "C#",
    file: "Program.cs",
    description: {
      ru: "Современный объектно-ориентированный язык экосистемы .NET: приложения, бэкенд и игры на Unity.",
      en: "A modern object-oriented language of the .NET ecosystem: apps, backends and Unity games.",
    },
    tags: {
      ru: [".NET", "Unity", "бэкенд"],
      en: [".NET", "Unity", "backend"],
    },
    code: `using System;
using System.Linq;

record Topic(string Name, int Hours);

class Program
{
    static void Main()
    {
        var topics = new[] { new Topic("LINQ", 3), new Topic("OOP", 5) };
        foreach (var t in topics.OrderBy(x => x.Hours))
            Console.WriteLine($"{t.Name}: {t.Hours}h");
    }
}`,
  },
  {
    id: "typescript",
    name: "TypeScript",
    short: "TS",
    file: "tasks.ts",
    description: {
      ru: "JavaScript со статическими типами: код получается надёжнее, а рефакторинг — спокойнее.",
      en: "JavaScript with static types: code gets more reliable and refactoring gets calmer.",
    },
    tags: {
      ru: ["типы", "веб", "надёжность"],
      en: ["types", "web", "reliability"],
    },
    code: `interface Task<T> {
  id: number;
  payload: T;
}

function first<T>(items: Task<T>[]): T | undefined {
  return items[0]?.payload;
}

const tasks: Task<string>[] = [
  { id: 1, payload: "learn generics" },
];
console.log(first(tasks));`,
  },
  {
    id: "java",
    name: "Java",
    short: "JAVA",
    file: "Main.java",
    description: {
      ru: "Строго типизированный объектно-ориентированный язык для больших систем, бэкенда и Android.",
      en: "A strongly typed object-oriented language for large systems, backends and Android.",
    },
    tags: {
      ru: ["ООП", "бэкенд", "Android"],
      en: ["OOP", "backend", "Android"],
    },
    code: `import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> skills = List.of("Java", "OOP", "Algorithms");

        skills.stream()
              .map(String::toUpperCase)
              .forEach(System.out::println);
    }
}`,
  },
  {
    id: "html",
    name: "HTML",
    short: "HTML",
    file: "index.html",
    description: {
      ru: "Скелет веб-страниц: семантическая разметка, на которой держится всё остальное в вебе.",
      en: "The skeleton of web pages: semantic markup that everything else on the web is built on.",
    },
    tags: {
      ru: ["разметка", "семантика", "доступность"],
      en: ["markup", "semantics", "accessibility"],
    },
    code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Hello, web</title>
  </head>
  <body>
    <main class="hero">
      <h1>Hello, world</h1>
      <button id="go">Start</button>
    </main>
  </body>
</html>`,
  },
  {
    id: "sql",
    name: "SQL",
    short: "SQL",
    file: "query.sql",
    description: {
      ru: "Язык запросов к базам данных: выбрать, связать и сгруппировать нужные данные.",
      en: "The query language of databases: select, join and aggregate exactly the data you need.",
    },
    tags: {
      ru: ["базы данных", "запросы", "JOIN"],
      en: ["databases", "queries", "JOIN"],
    },
    code: `SELECT l.name, COUNT(t.id) AS topics
FROM languages AS l
LEFT JOIN topics AS t ON t.language_id = l.id
WHERE l.is_active = 1
GROUP BY l.name
ORDER BY topics DESC
LIMIT 5;`,
  },
  {
    id: "php",
    name: "PHP",
    short: "PHP",
    file: "greet.php",
    description: {
      ru: "Серверный язык веба, на котором построена огромная часть интернета.",
      en: "A server-side web language that a huge part of the internet is built on.",
    },
    tags: {
      ru: ["сервер", "веб", "шаблоны"],
      en: ["server", "web", "templates"],
    },
    code: `<?php
declare(strict_types=1);

function greet(string $name): string {
    return "Hello, {$name}!";
}

$names = ['Ada', 'Linus', 'Grace'];
echo implode(PHP_EOL, array_map('greet', $names));`,
  },
];
