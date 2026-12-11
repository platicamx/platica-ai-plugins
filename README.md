# platica-ai-plugins

Official source for **Platic**, the workspace plugin for ChatGPT, Codex, Cursor, Claude, and Grok Build.

Connect your Platic account to work with conversations, clients, templates, campaigns, AI agents, public comments and usage. Messages, changes and deletions happen only when you explicitly request them, using your existing workspace permissions. Each user signs in through OAuth.

Each package declares its hosted MCP endpoint in its platform folder. Inspect the [ChatGPT configuration](chatgpt/mcp.json), [Claude configuration](claude/.mcp.json), [Cursor configuration](cursor/mcp.json) or [Grok Build configuration](grok/.mcp.json) for the version you are installing. Manual connections use https://api.platic.ai/mcp.

## Cursor

See the [Cursor setup guide](cursor/README.md) for installation and examples.

To try the plugin locally, run these commands from the repository root with Node.js installed:

```sh
npm run validate:cursor
npm run install:cursor
```

Reload Cursor, enable the plugin, and connect your Platic account through OAuth.

## ChatGPT and Codex

ChatGPT 1.2.0 targets `https://api.platic.ai/mcp/chatgpt`. OpenAI approved 1.1.9 against `https://api.platica.mx/mcp/apps`. Coordinate the registered URL change with OpenAI support.

The plugin package lives in `chatgpt/`. Build the candidate from this repository root with Node.js:

```sh
npm run zip:chatgpt
```

The build validates the manifest, OAuth configuration, onboarding skill and archive contents, then writes `dist/platic-chatgpt.zip`. It contains `plugin.json`, `mcp.json`, `skills/use-platica/SKILL.md`, `assets/platic.png` and `LICENSE`. Upload updates to the existing **platic-apps** registration. The candidate uses **Platic** as its display name.

## Claude

Install the [Claude package](claude/README.md) in Claude Code or configure the hosted MCP connector for Claude.

## Grok Build

Try the [Grok Build package](grok/README.md) locally. Catalog distribution uses an index entry pinned to a public repository commit.

## Google Connected Apps and Meta Muse

These directories register a hosted MCP server. The [Google and Muse setup guide](docs/connected-directories.md) lists each candidate endpoint, the official console and steps for authorized testing.

## ChatGPT release order

1. Create a draft from the ZIP in the existing OpenAI registration to review the imported English listing, skills and eight test cases. Record the candidate version shown in the portal.
2. Prepare a dedicated review account with access only to the controlled **TestPlugins** workspace in production. Seed an agent named **Review Agent** with exact versions **v1** and **v2**, publish v2, and save completed runs of **Review Suite** for both versions. Use controlled integrations for this agent and suite. Include a known difference between versions. Provide a controlled WhatsApp channel, the approved **test_welcome_message** template and a unique contact named **Review Recipient** whose number the team controls.
3. Deploy the candidate catalog in `platica-api`. Verify the production OAuth resource metadata and complete a fresh connection to `https://api.platic.ai/mcp/chatgpt` using the dedicated account. This candidate exposes 230 of the 281 registered tools. Collect the full authenticated `tools/list` and run `npm run validate:chatgpt -- --catalog path/to/tools-list.json`. Publish the updated privacy and support pages on `platic.ai` and notify users by email and in the app before the revised terms take effect.
4. Coordinate the registered MCP URL change with OpenAI support. Reconnect the review account in the portal, run Rescan and compare its tools with the production catalog. Run the five positive and three negative cases in ChatGPT against **TestPlugins** in production. Verify the single WhatsApp send. Check the agent's Evaluations history in Platic before and after confirming the manual run, then match the single new launch to the ID ChatGPT returned. Verify that estimating usage and comparing saved results create no additional launch. Record the English walkthrough and enter the reviewer access details in the private form.
5. Test agent writes on a separate demo agent in **TestPlugins** with controlled integrations. Verify that saving a draft leaves the published version unchanged. With suites off, confirm and publish an exact version and check in Platic that it went live without starting an evaluation. Enable one controlled suite in Platic. For both publication and rollback, verify that ChatGPT identifies the exact version, reports the configured suite and explains internal message use and possible tool calls before confirmation. Confirm each action separately and check in Platic that the requested version is live and its configured suite started. Use a previously published version as the rollback target.
6. Submit the candidate after resolving the required checks. After approval, publish the selected version and verify a fresh installation.

[OpenAI submission and endpoint migration guide](https://developers.openai.com/plugins/deploy/submission)

## Development

Each platform has its own package folder: `chatgpt/`, `cursor/` (catalog in `.cursor-plugin/marketplace.json`), `claude/` and `grok/`. Manage the release version, MCP endpoint and onboarding instructions independently for each marketplace. The expected endpoint for each package is in `scripts/package-files.mjs`.

Validate the packages and run the tests before opening a pull request:

```sh
npm run validate:chatgpt
npm run test:chatgpt
npm run validate:cursor
npm run test:cursor
npm run validate:directories
npm run test:directories
```

These checks validate the package structure. To check account access and tools, connect the plugin in the target application and try it with a test account.

## Support and license

- [MCP documentation](https://docs.platic.ai/mcp)
- [Issues](https://github.com/platicamx/platica-ai-plugins/issues)

| Language | Privacy | Terms | Support |
| --- | --- | --- | --- |
| English | [Privacy notice](https://platic.ai/privacy) | [Terms and conditions](https://platic.ai/terms-and-conditions) | [Support](https://platic.ai/support) |
| Português | [Aviso de privacidade](https://platic.ai/pt/privacidade) | [Termos e condições](https://platic.ai/pt/termos-e-condicoes) | [Suporte](https://platic.ai/pt/suporte) |
| Español | [Aviso de privacidad](https://platica.mx/privacidad) | [Términos y condiciones](https://platica.mx/terminos-y-condiciones) | [Soporte](https://platica.mx/soporte) |

The source is licensed under [MIT](LICENSE). Platica retains rights to its name and brand assets.
