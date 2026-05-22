#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { homedir, platform } from "node:os";
import { dirname, join, resolve } from "node:path";

const roots = [
  join(homedir(), ".agents", "skills"),
  join(homedir(), ".pi", "agent", "skills"),
];

const args = new Set(process.argv.slice(2));
const copyToClipboard = args.has("--clip") || args.has("--clipboard");
const namesOnly = args.has("--names");

const skills = new Map();

for (const root of roots) {
  if (!existsSync(root)) continue;

  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const name = entry.name;
    const path = resolve(root, name, "SKILL.md");
    if (!existsSync(path)) continue;

    // Prefer first root: ~/.agents/skills over Pi-bundled fallback.
    if (!skills.has(name)) {
      skills.set(name, { name, path });
    }
  }
}

const sortedSkills = [...skills.values()].sort((a, b) =>
  a.name.localeCompare(b.name),
);

if (namesOnly) {
  console.log(sortedSkills.map((skill) => skill.name).join("\n"));
  process.exit(0);
}

const output = sortedSkills
  .map((skill) => {
    const body = readFileSync(skill.path, "utf8").trimEnd();
    const dir = dirname(skill.path);

    return `<skill name="${skill.name}" location="${skill.path}">
References are relative to ${dir}.

${body}
</skill>`;
  })
  .join("\n\n");

if (copyToClipboard) {
  const os = platform();

  if (os === "win32") {
    execFileSync("powershell.exe", ["-NoProfile", "-Command", "$input | Set-Clipboard"], {
      input: output,
    });
  } else if (os === "darwin") {
    execFileSync("pbcopy", { input: output });
  } else {
    execFileSync("xclip", ["-selection", "clipboard"], { input: output });
  }

  console.error(`Copied ${sortedSkills.length} skills to clipboard.`);
} else {
  console.log(output);
}
