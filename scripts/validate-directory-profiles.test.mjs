import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { root, validateDirectories } from "./validate-directories.mjs";

function packages(t) {
  const parent = realpathSync(tmpdir());
  const target = mkdtempSync(join(parent, "platic-directories-"));
  t.after(() => {
    assert.equal(dirname(realpathSync(target)), parent);
    rmSync(target, { recursive: true });
  });
  for (const entry of ["claude", "grok", "LICENSE"]) {
    cpSync(join(root, entry), join(target, entry), { recursive: true });
  }
  return target;
}

test("Claude and Grok packages pass as independently released plugins", (t) => {
  validateDirectories(packages(t));
});

test("a plugin cannot connect to another platform's resource", (t) => {
  const dir = packages(t);
  cpSync(join(dir, "grok/.mcp.json"), join(dir, "claude/.mcp.json"));
  assert.throws(() => validateDirectories(dir), /claude: .mcp.json must point/);
});

test("a packaged Grok server cannot add authorization headers", (t) => {
  const dir = packages(t);
  const path = join(dir, "grok/.mcp.json");
  const config = JSON.parse(readFileSync(path, "utf8"));
  config.mcpServers.platica.headers = { "X-Extra": "fixture" };
  writeFileSync(path, JSON.stringify(config));
  assert.throws(() => validateDirectories(dir), /grok: .mcp.json must point/);
});

test("undeclared files are excluded from a directory package", (t) => {
  const dir = packages(t);
  writeFileSync(join(dir, "claude/extra.txt"), "fixture");
  assert.throws(() => validateDirectories(dir), /Unexpected or missing package file/);
});
