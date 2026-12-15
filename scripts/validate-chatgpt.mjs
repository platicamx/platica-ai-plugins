import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { endpoints, validateOnboardingSkill, validatePackageFiles } from "./package-files.mjs";

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const chatgptSkills = ["use-platica", "platic-inbox", "platic-campaigns", "platic-agents"];
export const chatgptFiles = [
  "plugin.json", "mcp.json", ...chatgptSkills.map((name) => `skills/${name}/SKILL.md`), "assets/platic.png", "LICENSE",
];
// Tools served by /mcp/chatgpt. Refresh it from tools/list when the catalog changes.
const chatgptTools = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "chatgpt-tools.json"), "utf8"));
const toolMention = /`((?:list|get|create|update|delete|send|set|add|remove|patch|pause|resume|publish|rollback|restore|start|estimate|compare|validate|archive|finish|reopen|search|count|connect|disconnect|cancel|assign|select|test|verify|bind|unbind|clone|enable|install|copy|block|unblock|reset|tag|untag|schedule|reschedule|clear|reply|moderate|wait|query|run|sync|rotate|revoke|reprocess|suggest|preview|accept|close|open|export)_[a-z0-9_]+)`/g;

/** Every skill names only tools this connection serves, so ChatGPT is never told to call one it cannot see. */
export function validateSkills(base, served = chatgptTools) {
  const names = new Set(served);
  for (const skill of chatgptSkills) {
    const text = readFileSync(join(base, "skills", skill, "SKILL.md"), "utf8").replaceAll("\r\n", "\n");
    assert.match(text, new RegExp(`^---\\nname: ${skill}\\ndescription: ".+"\\n---\\n`), `Skill ${skill} needs its name and a description`);
    const mentioned = [...text.matchAll(toolMention)].map((match) => match[1]);
    const missing = mentioned.filter((name) => !names.has(name));
    assert.deepEqual([...new Set(missing)], [], `Skill ${skill} names tools that /mcp/chatgpt does not serve`);
    if (skill !== "use-platica" && mentioned.some((name) => name.startsWith("delete_"))) {
      assert(text.includes("Delete only records the user names individually."), `Skill ${skill} needs the individual-deletion rule`);
    }
  }
}

const json = (path) => JSON.parse(readFileSync(path, "utf8"));

export function validateChatgpt(repositoryRoot = root, catalog) {
  const base = join(repositoryRoot, "chatgpt");
  validatePackageFiles(base, chatgptFiles);
  const manifest = json(join(base, "plugin.json"));
  const extension = manifest.extensions["com.openai"];
  const info = extension.interface;
  assert.equal(manifest.name, "platic-chatgpt");
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  assert.equal(manifest.homepage, "https://platic.ai/");
  assert.equal(manifest.author.url, manifest.homepage);
  assert.equal(info.websiteURL, manifest.homepage);
  assert.equal(info.supportURL, "https://platic.ai/support");
  assert.equal(info.privacyPolicyURL, "https://platic.ai/privacy");
  assert.equal(info.termsOfServiceURL, "https://platic.ai/terms-and-conditions");
  assert(info.shortDescription.trim() && [...info.shortDescription].length <= 30, "Subtitle must be 1–30 characters");
  assert(info.longDescription.trim() && info.displayName.trim() && info.developerName.trim() && info.category.trim());
  assert(info.capabilities.length > 0 && info.capabilities.length <= 20);
  assert(info.defaultPrompt.length > 0 && info.defaultPrompt.every((prompt) => prompt.trim()));
  assert.equal(info.logo, "./assets/platic.png");
  assert.equal(info.composerIcon, info.logo);
  const logo = readFileSync(join(base, info.logo));
  assert.equal(logo.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(logo.readUInt32BE(16), 512);
  assert.equal(logo.readUInt32BE(20), 512);
  assert.equal(manifest.license, "MIT");
  assert(readFileSync(join(base, "LICENSE")).equals(readFileSync(join(repositoryRoot, "LICENSE"))));
  assert.equal(extension.onboardingSkill, "./skills/use-platica/SKILL.md");
  validateOnboardingSkill(base, endpoints.chatgpt);
  validateSkills(base);

  assert.deepEqual(json(join(base, "mcp.json")), {
    $schema: "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
    mcpServers: {
      platica: {
        type: "streamable-http",
        url: endpoints.chatgpt,
        extensions: {
          "com.openai": {
            auth: {
              type: "oauth",
              authorizationUrl: new URL("/oauth/authorize", endpoints.chatgpt).href,
              tokenUrl: new URL("/oauth/token", endpoints.chatgpt).href,
              registrationUrl: new URL("/oauth/register", endpoints.chatgpt).href,
              client: { mode: "dcr" },
            },
          },
        },
      },
    },
  }, "ChatGPT requires the dedicated remote endpoint and OAuth DCR");

  const review = extension.review;
  assert(!Object.hasOwn(review, "test_credentials") && !Object.hasOwn(review, "reviewer_instructions"),
    "Reviewer access belongs in the private submission form");
  assert(URL.parse(review.demo_recording_url ?? "")?.protocol === "https:", "Reviewers need an HTTPS link to the demo recording");
  assert(extension.publication.release_notes.trim());
  const { positive, negative } = review.test_cases;
  assert.equal(positive.length, 5, "Expected five positive review cases");
  assert.equal(negative.length, 3, "Expected three negative review cases");
  for (const item of [...positive, ...negative]) {
    assert(item.description.trim() && item.prompt.trim() && item.expected_behavior.trim(), "Incomplete review case");
  }

  const names = new Set();
  for (const item of positive) {
    for (const entry of item.tools_triggered.split(",")) {
      const name = entry.trim();
      assert.match(name, /^[a-z][a-z_0-9]*$/, "Use tool identifiers in tools_triggered");
      names.add(name);
    }
  }
  if (catalog !== undefined) {
    const tools = catalog.result?.tools ?? catalog.tools;
    assert(Array.isArray(tools) && tools.length, "Expected a non-empty tools/list result");
    assert(!catalog.result?.nextCursor && !catalog.nextCursor, "Collect the full tools/list before validating");
    const available = new Set(tools.map((tool) => tool.name));
    for (const name of names) assert(available.has(name), `Review tool missing from the candidate catalog: ${name}`);
    const launch = tools.find((tool) => tool.name === "start_agent_eval_run");
    assert(launch?.inputSchema?.required?.includes("requestId") && launch.inputSchema.properties?.requestId?.type === "string",
      "Expected start_agent_eval_run to require a string requestId for safe retries");
    // History and the cancellation pre-check can dispatch pending evaluations.
    for (const name of ["list_agent_eval_runs", "get_agent_eval_run", "cancel_agent_eval_run"]) {
      assert(!available.has(name), `Deferred evaluation tool in the candidate catalog: ${name}`);
    }
    assert(!available.has("get_whatsapp_template_analytics"), "Template analytics can enable insights on the connected Meta account");
    assert.equal(available.size, tools.length, "Duplicate tool name in tools/list");
    assert.equal(available.size, chatgptTools.length, `Expected ${chatgptTools.length} tools in the ChatGPT 1.2.0 candidate catalog`);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  assert(args.length === 0 || (args.length === 2 && args[0] === "--catalog"), "Usage: validate-chatgpt.mjs [--catalog tools-list.json]");
  validateChatgpt(root, args.length ? json(args[1]) : undefined);
  console.log(args.length ? "ChatGPT package and review tool references verified." : "ChatGPT package verified.");
}
