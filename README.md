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

The plugin package lives in `chatgpt/`. To build the upload ZIP, run:

```sh
npm run zip:chatgpt
```

The output is `dist/platic-chatgpt.zip`, containing the manifest, MCP configuration, `use-platica` skill, icon, and license. The internal package name is `platic-apps`, matching the new OpenAI registration at `/mcp/apps`; the display name remains **platic**. Upload updates to that registration, not the older one bound to `/mcp`.

## Claude

Install the [Claude package](claude/README.md) in Claude Code or configure the hosted MCP connector for Claude.

## Grok Build

Try the [Grok Build package](grok/README.md) locally. Catalog distribution uses an index entry pinned to a public repository commit.

## Google Connected Apps and Meta Muse

These directories register a hosted MCP server. The [Google and Muse setup guide](docs/connected-directories.md) lists each candidate endpoint, the official console and steps for authorized testing.

## Release order

Deploy the matching `platica-api` directory-profile filter before uploading a new version or recording its walkthrough. Then reconnect the demo account if needed and run Rescan on `/mcp/apps`. The ChatGPT review cases (five positive, three negative) use the TestPlugins demo workspace. The generic service-message tool is not required by them. Package validation and local API tests do not prove OpenAI approval.

## Development

Each platform has its own package folder: `chatgpt/`, `cursor/` (catalog in `.cursor-plugin/marketplace.json`), `claude/` and `grok/`. Manage the release version, MCP endpoint and onboarding instructions independently for each marketplace. The expected endpoint for each package is in `scripts/package-files.mjs`.

Validate the packages and run the tests before opening a pull request:

```sh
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
