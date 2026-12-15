import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { root, validateChatgpt, validateSkills } from "./validate-chatgpt.mjs";

function fixture(t) {
  const parent = realpathSync(tmpdir());
  const directory = mkdtempSync(join(parent, "platic-chatgpt-test-"));
  t.after(() => {
    const target = realpathSync(directory);
    assert.equal(dirname(target), parent);
    assert(target.startsWith(join(parent, "platic-chatgpt-test-")));
    rmSync(target, { recursive: true, force: true });
  });
  cpSync(join(root, "chatgpt"), join(directory, "chatgpt"), { recursive: true });
  cpSync(join(root, "LICENSE"), join(directory, "LICENSE"));
  return directory;
}

function mutateJson(directory, name, update) {
  const path = join(directory, "chatgpt", name);
  const value = JSON.parse(readFileSync(path, "utf8"));
  update(value);
  writeFileSync(path, JSON.stringify(value));
}

test("the candidate validates independently of other marketplace packages", (t) => {
  assert.doesNotThrow(() => validateChatgpt(fixture(t)));
});

test("an extra file under the WhatsApp and CRM plugin cannot enter the archive", (t) => {
  const directory = fixture(t);
  writeFileSync(join(directory, "chatgpt", "skills", "reviewer-setup.txt"), "private fixture");
  assert.throws(() => validateChatgpt(directory), /Unexpected or missing package file/);
});

test("a legacy endpoint or static credential is rejected by the ChatGPT package", (t) => {
  const directory = fixture(t);
  mutateJson(directory, "mcp.json", (value) => { value.mcpServers.platica.url = "https://api.platica.mx/mcp/apps"; });
  assert.throws(() => validateChatgpt(directory), /dedicated remote endpoint/);
  mutateJson(directory, "mcp.json", (value) => {
    value.mcpServers.platica.url = "https://api.platic.ai/mcp/chatgpt";
    value.mcpServers.platica.headers = { Authorization: "invalid-fixture" };
  });
  assert.throws(() => validateChatgpt(directory), /OAuth DCR/);
});

test("review coverage and portal-only fields are checked before packaging", (t) => {
  const directory = fixture(t);
  mutateJson(directory, "plugin.json", (value) => { value.extensions["com.openai"].review.test_cases.positive.pop(); });
  assert.throws(() => validateChatgpt(directory), /five positive/);
  mutateJson(directory, "plugin.json", (value) => { value.extensions["com.openai"].review.test_credentials = "private fixture"; });
  assert.throws(() => validateChatgpt(directory), /private submission form/);
});

test("reviewers get an HTTPS link to the demo recording", (t) => {
  const directory = fixture(t);
  mutateJson(directory, "plugin.json", (value) => { delete value.extensions["com.openai"].review.demo_recording_url; });
  assert.throws(() => validateChatgpt(directory), /HTTPS link to the demo recording/);
  mutateJson(directory, "plugin.json", (value) => { value.extensions["com.openai"].review.demo_recording_url = "http://example.com/demo.mp4"; });
  assert.throws(() => validateChatgpt(directory), /HTTPS link to the demo recording/);
});

test("the candidate snapshot covers manual launch and omits deferred evaluation history and cancellation", () => {
  const manifest = JSON.parse(readFileSync(join(root, "chatgpt", "plugin.json"), "utf8"));
  const served = JSON.parse(readFileSync(join(root, "scripts", "chatgpt-tools.json"), "utf8"));
  const cases = manifest.extensions["com.openai"].review.test_cases.positive;
  const names = new Set(cases.flatMap((item) => item.tools_triggered.split(",").map((name) => name.trim())));
  assert(names.has("start_agent_eval_run"), "The manual launch must be exercised in a positive review case");
  const tools = Array.from(names, (name) => name === "start_agent_eval_run"
    ? { name, inputSchema: { type: "object", properties: { requestId: { type: "string" } }, required: ["requestId"] } }
    : { name });
  const extraTools = Array.from({ length: served.length - tools.length }, (_, index) => ({ name: `fixture_tool_${index}` }));
  tools.push(...extraTools);
  assert.doesNotThrow(() => validateChatgpt(root, { result: { tools } }));
  const missingRequestId = tools.map((tool) => tool.name === "start_agent_eval_run" ? { name: tool.name } : tool);
  assert.throws(() => validateChatgpt(root, { tools: missingRequestId }), /require a string requestId/);
  assert.throws(() => validateChatgpt(root, { result: { tools, nextCursor: "next" } }), /full tools\/list/);
  assert.throws(() => validateChatgpt(root, { result: { tools: tools.slice(1) } }), /Review tool missing/);
  assert.throws(() => validateChatgpt(root, { tools: tools.slice(0, -1) }), new RegExp(`Expected ${served.length} tools`));
  assert.throws(() => validateChatgpt(root, { tools: [...tools.slice(0, -1), { name: "get_whatsapp_template_analytics" }] }), /enable insights/);
  for (const name of ["list_agent_eval_runs", "get_agent_eval_run", "cancel_agent_eval_run"]) {
    assert.throws(() => validateChatgpt(root, { tools: [...tools.slice(0, -1), { name }] }), /Deferred evaluation tool/);
  }
});

test("skills only name tools that the ChatGPT connection serves", () => {
  const served = JSON.parse(readFileSync(join(root, "scripts", "chatgpt-tools.json"), "utf8"));
  assert.doesNotThrow(() => validateSkills(join(root, "chatgpt"), served));
  assert.throws(() => validateSkills(join(root, "chatgpt"), served.filter((name) => name !== "send_message")), /does not serve/);
});

test("skills that name deletion tools only delete individually named records", (t) => {
  const directory = fixture(t);
  const path = join(directory, "chatgpt", "skills", "platic-inbox", "SKILL.md");
  writeFileSync(path, readFileSync(path, "utf8").replace("Delete only records the user names individually.", ""));
  assert.throws(() => validateSkills(join(directory, "chatgpt")), /individual-deletion rule/);
});
