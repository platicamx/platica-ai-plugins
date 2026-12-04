import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { directoryEndpoint, validateOnboardingSkill, validatePackageFiles } from "./package-files.mjs";

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const text = (path) => readFileSync(path, "utf8").replaceAll("\r\n", "\n");
const json = (path) => JSON.parse(text(path));

// Claude and Grok Build read the same layout: a manifest folder, `.mcp.json`
// with one remote HTTP server, an onboarding skill, a README and a license.
const packages = [
  { dir: "claude", manifest: ".claude-plugin/plugin.json", icon: ".claude-plugin/icon.png" },
  { dir: "grok", manifest: ".grok-plugin/plugin.json", icon: "assets/platic.png" },
];

export function validateDirectories(repositoryRoot = root) {
  for (const { dir, manifest: manifestPath, icon } of packages) {
    const base = join(repositoryRoot, dir);
    validatePackageFiles(base, [manifestPath, icon, ".mcp.json", "skills/use-platica/SKILL.md", "README.md", "LICENSE"]);
    const manifest = json(join(base, manifestPath));
    const appsUrl = directoryEndpoint(dir, manifest.version);
    assert.equal(manifest.name, "platic", `${dir}: name`);
    assert.match(manifest.version, /^\d+\.\d+\.\d+$/, `${dir}: invalid package version`);
    assert(manifest.description && manifest.author?.name, `${dir}: description and author`);
    assert.equal(manifest.license, "MIT", `${dir}: license`);
    assert.equal(manifest.repository, "https://github.com/platicamx/platica-ai-plugins", `${dir}: source`);
    if (manifest.version !== "1.1.9") {
      assert.equal(manifest.homepage, "https://platic.ai/", `${dir}: homepage`);
      assert.equal(manifest.author.name, "Platic", `${dir}: publisher`);
    }

    // Only the hosted URL: no headers, tokens, commands or environment.
    assert.deepEqual(
      json(join(base, ".mcp.json")),
      { mcpServers: { platica: { type: "http", url: appsUrl } } },
      `${dir}: .mcp.json must point at ${appsUrl} and nothing else`,
    );

    validateOnboardingSkill(base, appsUrl);
    assert.equal(text(join(base, "LICENSE")), text(join(repositoryRoot, "LICENSE")), `${dir}: LICENSE`);

    // Claude's directory blocks a README under 40 words outside code blocks.
    const readme = text(join(base, "README.md")).replace(/```[\s\S]*?```/g, "");
    assert(readme.split(/\s+/).filter(Boolean).length >= 40, `${dir}: README needs at least 40 words`);
    assert(readme.includes(appsUrl), `${dir}: README must name the endpoint it connects to`);

    if (manifest.logo) assert(existsSync(join(base, manifest.logo)), `${dir}: logo file`);
  }
  console.log(`Directory package checks passed: ${packages.map((p) => p.dir).join(", ")}.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) validateDirectories();
