# Platic for Grok Build

Connect Grok Build to Platic with OAuth to find conversations, manage customer support and campaigns, and work with agent versions. The package includes the `use-platica` skill and connects through the hosted MCP endpoint at `https://api.platic.ai/mcp/grok`. Each user signs in with their own Platic account and chooses the workspaces to share. Their workspace role and OAuth grant govern each action.

## Try it locally

From a checkout of this release, validate and install the bundled plugin.

```sh
grok plugin validate ./grok
grok plugin install ./grok
```

Open the MCP settings in Grok Build and authenticate the hosted server. The xAI index uses a pinned revision. Catalog installations receive this package after its pin is updated. [xAI plugin index](https://github.com/xai-org/plugin-marketplace)

## Examples

- List the Platic workspaces I can access.
- Show recent conversations in my support workspace.
- Compare two saved versions of my support agent.
- Preview the audience, message and cost for my draft campaign.

The client discovers available tools after it connects. Sending a message requires an eligible channel and an authorized recipient. Review the exact audience, content and timing before a send. A queue response means the service accepted the request for processing.

## Data and support

Workspace calls go to `api.platic.ai` and can exchange the business contact details, conversation content and record identifiers needed for the requested task. Sign in through Platic's OAuth interface. Configure external service credentials in Platic.

[Setup documentation](https://docs.platic.ai/mcp) · [Privacy](https://platic.ai/privacy) · [Terms](https://platic.ai/terms-and-conditions) · [Support](https://platic.ai/support) · [Package issues](https://github.com/platicamx/platica-ai-plugins/issues)

Platica retains rights to its name and brand assets. [MIT license](LICENSE)
