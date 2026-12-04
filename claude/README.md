# Platic for Claude

Work with conversations, contacts, campaigns, service cases and agent drafts in your authorized Platic workspaces from Claude. The package includes the `use-platica` skill and connects through the hosted MCP endpoint at `https://api.platic.ai/mcp/claude`. Each user signs in with their own Platic account and chooses the workspaces to share. Their workspace role and OAuth grant govern each action.

## Try it locally

From the repository root, start Claude Code with this package and connect its remote MCP server through the OAuth prompt.

```sh
claude --plugin-dir ./claude
```

The Claude connector directory also accepts a hosted server. Use the profile URL above when configuring the remote connector. [Claude Code plugin guide](https://code.claude.com/docs/en/plugins)

## Examples

- List the Platic workspaces I can access.
- Show recent conversations in my support workspace.
- Show the required items in my support agent's draft template checklist.
- Preview the audience, message and cost for my draft campaign.

The client discovers available tools after it connects. Sending a message requires an eligible channel and an authorized recipient. Review the exact audience, content and timing before a send. A queue response means the service accepted the request for processing.

## Data and support

Workspace calls go to `api.platic.ai` and can exchange the business contact details, conversation content and record identifiers needed for the requested task. Sign in through Platic's OAuth interface. Configure external service credentials in Platic.

[Setup documentation](https://docs.platic.ai/mcp) · [Privacy](https://platic.ai/privacy) · [Terms](https://platic.ai/terms-and-conditions) · [Support](https://platic.ai/support) · [Package issues](https://github.com/platicamx/platica-ai-plugins/issues)

Platica retains rights to its name and brand assets. [MIT license](LICENSE)
