# Google Connected Apps and Meta Muse

Google and Meta register hosted Platic MCP endpoints in their developer consoles. These instructions cover the candidate connections. Directory availability depends on the deployed API profile, account eligibility and each provider's review.

## Google Connected Apps

1. In Google Connected Console, open the Platic connected app and choose an **MCP server** connection. For a new registration, confirm the category first. Google uses it to determine required capabilities.
2. Enter `https://api.platic.ai/mcp/google` as the server endpoint. Configure the OAuth connection using Platic's protected-resource and authorization-server metadata and the redirect URI shown in the console. Follow Google's domain verification and tester steps.
3. After deployment, use a test account authorized for a controlled workspace and sync its tools. In Gemini Apps Developer Mode, try finding a known contact, inspecting a service case and checking a campaign report. Verify that a second, unauthorized workspace cannot be accessed. Before submitting the version for review, inspect its synced tools and example prompts. Google takes a new snapshot when you sync.

[Google Connected Console](https://connected.google.com/) · [Register, test and publish a connected app](https://developers.google.com/connected-apps/gpc/perform-the-steps) · [Gemini Apps Developer Mode](https://developers.google.com/connected-apps/mcp/dev-mode)

## Meta Muse

1. Open the Platic connector in Meta's Muse Connector Platform. Select the existing MCP server integration and enter `https://api.platic.ai/mcp/muse` for the candidate.
2. Prove control of the exact API host using the challenge issued by the portal. The host `api.platic.ai` may require fresh verification. Configure OAuth and submit any requested reviewer access through the portal's secure fields.
3. After deployment, test a fresh connection and a read-only grant. Exercise a read, a denied action, and a sensitive write on controlled test records with a separate write-authorized user. Document each tool's actual inputs, outputs, permissions and effects. Show the target and content before an external send and verify that Muse requests approval for each sensitive write.
4. Complete the business-verification and data-processing sections and supply durable reviewer access. Check the portal for the submitted connector and its approved tools.

[Muse Connector Platform](https://platform.muse.ai/) · [Meta's connector requirements and review process](https://platform.muse.ai/docs)

[Platic MCP setup](https://docs.platic.ai/mcp) · [Privacy](https://platic.ai/privacy) · [Terms](https://platic.ai/terms-and-conditions) · [Support](https://platic.ai/support)
