import assert from "node:assert/strict";
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Independent release targets. The reviewed 1.1.9 packages use the original resource.
export const endpoints = {
  chatgpt: "https://api.platic.ai/mcp/chatgpt",
  cursor: "https://api.platic.ai/mcp/cursor",
  claude: "https://api.platic.ai/mcp/claude",
  grok: "https://api.platic.ai/mcp/grok",
};

export function directoryEndpoint(platform, version) {
  return version === "1.1.9" ? "https://api.platica.mx/mcp/apps" : endpoints[platform];
}

export function validatePackageFiles(root, expected) {
  const found = [];
  function visit(directory, prefix) {
    const stat = lstatSync(directory);
    assert(stat.isDirectory() && !stat.isSymbolicLink(), "Package must use real directories");
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const name = prefix + entry.name;
      const path = join(directory, entry.name);
      if (entry.isDirectory()) visit(path, name + "/");
      else {
        assert(entry.isFile(), "Package entries must be regular files");
        found.push(name);
      }
    }
  }
  visit(root, "");
  assert.deepEqual(found.sort(), [...expected].sort(), "Unexpected or missing package file");
}

export function validateOnboardingSkill(root, endpoint) {
  const skill = readFileSync(join(root, "skills/use-platica/SKILL.md"), "utf8").replaceAll("\r\n", "\n");
  assert.match(skill, /^---\nname: use-platica\ndescription: .+\n---\n/);
  assert(skill.includes(endpoint), "The onboarding skill must identify this package's MCP endpoint");
}
