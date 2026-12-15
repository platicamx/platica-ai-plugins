# Platic for Cursor

Use your Platic workspace from Cursor to investigate support conversations, manage campaigns and prepare agent changes. The package includes the `use-platica` skill and connects through the hosted MCP endpoint at `https://api.platic.ai/mcp/cursor`. Each user signs in with their own Platic account and chooses the workspaces to share. Their workspace role and OAuth grant govern each action.

## Try it locally

From a checkout of this release, run:

```sh
npm run validate:cursor
npm run install:cursor
```

Reload Cursor, open **Customize**, select the `platic` plugin and connect the Platic MCP server. The installer copies the package to `~/.cursor/plugins/local/platic` and refuses to overwrite an existing copy. A marketplace installation with the same name takes precedence. Some organizations require administrator approval for local plugins.

## Examples

- List the Platic workspaces I can access.
- Show recent conversations in my support workspace.
- Add the priority tag to the two conversation IDs I selected.
- Preview the audience, message and cost for my draft campaign.

The client discovers available tools after it connects. Sending a message requires an eligible channel and an authorized recipient. Review the exact audience, content and timing before a send. A queue response means the service accepted the request for processing.

## Data and support

Workspace calls go to `api.platic.ai` and can exchange the business contact details, conversation content and record identifiers needed for the requested task. Sign in through Platic's OAuth interface. Configure external service credentials in Platic.

[Setup documentation](https://docs.platic.ai/mcp) · [Privacy](https://platic.ai/privacy) · [Terms](https://platic.ai/terms-and-conditions) · [Support](https://platic.ai/support) · [Package issues](https://github.com/platicamx/platica-ai-plugins/issues)

Platica retains rights to its name and brand assets. [MIT license](LICENSE)
