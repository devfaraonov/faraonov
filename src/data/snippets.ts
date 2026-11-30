import type { TechId } from "./technologies";

export interface Snippet {
  id: TechId;
  label: string;
  file: string;
  code: string;
}

/** Order matters — this is the auto-play order of the code showcase. */
export const SNIPPETS: Snippet[] = [
  {
    id: "cpp",
    label: "C++",
    file: "main.cpp",
    code: `#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> goals = {"learn", "build", "grow"};

    for (const auto& goal : goals) {
        std::cout << "Next step: " << goal << '\\n';
    }
    return 0;
}`,
  },
  {
    id: "python",
    label: "Python",
    file: "main.py",
    code: `from itertools import count


def steps():
    for day in count(1):
        yield f"Day {day}: a little better than yesterday"


journey = steps()
for _ in range(3):
    print(next(journey))`,
  },
  {
    id: "javascript",
    label: "JavaScript",
    file: "script.js",
    code: `const curiosity = ["how", "why", "what if"];

const ask = (question) =>
  \`Let's find out: \${question}?\`;

curiosity.forEach((q) => {
  console.log(ask(q));
});`,
  },
  {
    id: "luau",
    label: "Luau",
    file: "script.luau",
    code: `type Goal = {
    name: string,
    done: boolean,
}

local goals: { Goal } = {
    { name = "Learn", done = true },
    { name = "Build", done = false },
}

for index, goal in goals do
    print(index, goal.name, goal.done)
end`,
  },
  {
    id: "lua",
    label: "Lua",
    file: "main.lua",
    code: `-- a tiny closure: remembers every step
local function counter()
    local steps = 0
    return function()
        steps = steps + 1
        return steps
    end
end

local step = counter()
step()
step()
print("Steps taken: " .. step())`,
  },
  {
    id: "csharp",
    label: "C#",
    file: "Program.cs",
    code: `using System;
using System.Linq;

var languages = new[] { "C#", "Lua", "Python" };

foreach (var name in languages.OrderBy(n => n))
{
    Console.WriteLine($"Learning {name}");
}`,
  },
  {
    id: "typescript",
    label: "TypeScript",
    file: "index.ts",
    code: `type Mindset = "curiosity" | "consistency" | "progress";

interface Step {
  title: Mindset;
  day: number;
}

const next = (day: number): Step => ({
  title: "progress",
  day: day + 1,
});

console.log(next(0));`,
  },
  {
    id: "java",
    label: "Java",
    file: "Main.java",
    code: `import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> goals = List.of("Learn", "Build", "Grow");

        goals.forEach(goal ->
            System.out.println("Next: " + goal));
    }
}`,
  },
  {
    id: "html",
    label: "HTML",
    file: "index.html",
    code: `<!DOCTYPE html>
<html lang="en">
  <body>
    <h1>Hello, world.</h1>
    <p>
      the path to the dream
      isn't so difficult.
    </p>
  </body>
</html>`,
  },
];

export const SNIPPET_BY_ID = Object.fromEntries(SNIPPETS.map((s) => [s.id, s])) as Record<
  TechId,
  Snippet
>;

export const MAX_LINES = Math.max(...SNIPPETS.map((s) => s.code.split("\n").length));
