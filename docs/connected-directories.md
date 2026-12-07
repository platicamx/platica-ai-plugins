# Google Connected Apps and Meta Muse

Google and Meta register hosted Platic MCP endpoints in their developer consoles. These instructions cover the candidate connections. Directory availability depends on the deployed API profile, account eligibility and each provider's review.

## Google Connected Apps

1. In Google Connected Console, open the Platic connected app and choose an **MCP server** connection. For a new registration, confirm the category first. Google uses it to determine required capabilities.
2. Enter `https://api.platic.ai/mcp/google` as the server endpoint. Configure OAuth using Platic's protected-resource and authorization-server metadata and the redirect URI shown in the console. Request `offline_access` if the connection needs to renew access, and include it in the user's consent.
3. When Connected Console issues the public domain verification token, configure it in the Platic API and deploy it. Check that `https://api.platic.ai/.well-known/google-connected-apps` returns HTTP 200 with the token in the JSON array `verification_tokens`. An empty token list returns HTTP 404. Complete domain verification in the console.
4. After deployment, sync the server in Google Connected Console. The candidate has 112 tools, including 45 reads and 67 actions that require write access. Independently check the deployed tool list, annotations and example prompts against the console's new snapshot before submitting it.

### Verify both grants in Gemini Apps Developer Mode

Use a reviewer account with permission to edit one synthetic inbox conversation in a test workspace. Prepare an existing test tag that the conversation does not have. Supply the reviewer with the workspace, conversation and tag identifiers through the console's tester instructions.

1. **Read with the default grant.** Start a fresh connection with the default `platica:read` scope. Use `get_conversation_v2` to read the test conversation and record its current tags. Use `list_tags` to find the test tag. Other sample lookups include a known contact, a service case and a campaign report. Verify that a lookup in a second test workspace outside the account's access is denied.
2. **Check the read-only grant.** Ask Gemini to add the test tag using `add_conversation_tags`. A write reaching the API with the read-only grant receives HTTP 403. The `WWW-Authenticate` header carries `insufficient_scope` and points to the Google profile's resource metadata. Gemini may show a consent prompt. Decline it for this attempt, record the challenge or prompt you observed, then read the conversation again and verify its tags are unchanged.
3. **Authorize and confirm one change.** Have Gemini show the workspace, conversation and exact tag, and confirm the intended addition. Approve `platica:read platica:write` for the same account and Google resource when prompted, or reconnect with those scopes. The client may retry the original request after consent. Read the conversation. If the tag is still absent, request the confirmed addition once and verify it appears.
4. **Undo and verify.** Ask Gemini to remove that same tag with `remove_conversation_tags`. Confirm the workspace, conversation and tag before removal. Read the conversation once more and compare its tags with the original set. Record the challenge or consent prompt, the successful addition and the restored state.

[Google Connected Console](https://connected.google.com/) · [Register, test and publish a connected app](https://developers.google.com/connected-apps/gpc/perform-the-steps) · [Gemini Apps Developer Mode](https://developers.google.com/connected-apps/mcp/dev-mode)

## Meta Muse

1. Open the Platic connector in Meta's Muse Connector Platform. Select the existing MCP server integration and enter `https://api.platic.ai/mcp/muse` for the candidate.
2. Prove control of the exact API host using the challenge issued by the portal. The host `api.platic.ai` may require fresh verification. Configure OAuth and submit any requested reviewer access through the portal's secure fields.
3. After deployment, test a fresh connection and a read-only grant. Exercise a read, a denied action, and a sensitive write on controlled test records with a separate write-authorized user. Document each tool's actual inputs, outputs, permissions and effects. Show the target and content before an external send and verify that Muse requests approval for each sensitive write.
4. Complete the business-verification and data-processing sections and supply durable reviewer access. Check the portal for the submitted connector and its approved tools.

[Muse Connector Platform](https://platform.muse.ai/) · [Meta's connector requirements and review process](https://platform.muse.ai/docs)

[Platic MCP setup](https://docs.platic.ai/mcp) · [Privacy](https://platic.ai/privacy) · [Terms](https://platic.ai/terms-and-conditions) · [Support](https://platic.ai/support)
