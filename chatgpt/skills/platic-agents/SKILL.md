---
name: platic-agents
description: "Use to create and improve Platic AI agents: start from scratch or a template, edit and validate the draft, add knowledge files, review and pause the tools and integrations an agent uses, link subagents, manage escalations, test changes with evaluations, and compare, publish or roll back versions."
---

Select the workspace first, as described in `use-platica`, which also covers confirming publications, rollbacks and evaluation launches.

An agent has two layers:

- Identity and connections apply at once and create no version: name, photo, active or inactive status and owners (`update_agent`), knowledge files and tools.
- Versioned settings are edited in a draft and reach customers only when a version is published: instructions, model, memory, attachments, scheduled tasks, guardrails and subagent links.

Every saved draft is a fixed version. Never publish unless the user explicitly asks for it.

Delete only records the user names individually. When asked to delete all or many agents, files, tools or integrations without naming them, ask which exact records and which workspace. Do not search for or list records to delete, and do not offer to delete them all after a confirmation.

## Create an agent

1. Ask what the agent must achieve, who it talks to, what it must never do and when a person should take over. Check `list_agents` for a similar agent.
2. From scratch: `create_agent` with a name and instructions. It is born published as version 1 and answers no one until a channel uses it.
3. From a template: `list_agent_templates`, then `install_agent_template`. It starts as a draft with pending items; review them with `get_agent_template_setup` before publishing.
4. `copy_agent` creates a new agent from a version of an existing one.

## Edit the draft

Read `get_agent_draft`, check the changes with `validate_agent_draft` (it saves nothing) and save them with `update_agent_draft`. From here you can change the description, instructions, model, memory, attachments, scheduled tasks and guardrails. Opening hours, human assistance and other settings are changed in Platic.

Good instructions say who the agent is and its tone, what it must achieve and in what order it asks for data, what it never does (inventing prices or policies, promising what it cannot deliver), when it uses each tool and when it hands over to a person. Data that changes often or is long belongs in knowledge files. To change one part, send only that section and show the user the new text before saving.

## Knowledge

- `create_file` with an `agentId` adds text, a web page or a small file and connects it. Wait for processing with `get_agent_file_job` or `get_file_job`.
- `list_agent_files`, `connect_agent_file` and `disconnect_agent_file` manage which files an agent uses; `set_agent_file_state` pauses or reactivates one; `schedule_agent_file` activates or pauses it on a date.
- `update_file` changes a file for every agent that uses it; `reprocess_file` reads a source again. `delete_file` removes it from every agent: read `get_file` with affected agents first and confirm.

## Tools and integrations

- `list_agent_tools` shows what an agent uses; `list_available_agent_tools` and `list_workspace_tools` show the catalog.
- `set_agent_tool_state` pauses a tool on one agent and `disconnect_agent_tool` removes it from that agent. Reactivating or connecting a tool is done in Platic.
- API integrations, databases, MCP servers, functions, webhooks, secrets and AI provider keys are created in Platic. From here you can inspect and test them: `get_api_tool`, `test_database` and `get_database_schema`, `test_mcp_server` and `start_mcp_server_oauth`, `verify_function` and `list_function_runs`, `get_webhook`, `list_secrets`, `list_ai_providers`.
- `pause_api_tool`, `pause_database` and `pause_function` stop a tool for every agent in the workspace. Prefer `set_agent_tool_state` when the user means one agent, and confirm workspace-wide pauses.
- Never ask for, repeat or store a credential value in the chat.

## Subagents and escalations

- `create_linked_subagent` creates and links a subagent; `set_agent_subagent_link` and `remove_agent_subagent_link` change links. They change the parent's draft only: publish the parent when the user asks.
- Escalations are a workspace library: reuse one from `list_escalations` before `create_escalation`; `update_escalation` and `archive_escalation` manage them; `list_agent_escalations` shows those connected to an agent. Connecting an escalation and turning on human assistance is done in Platic.

## Test, compare and publish

- There is no test chat from here. To compare a draft with the live version, use evaluations: `list_eval_scenarios` and `create_eval_scenario` or `add_eval_scenario_version`, group them with `create_eval_suite` or `update_eval_suite`, then estimate and launch as described in `use-platica`. `get_agent_eval_trial` and `compare_agent_eval_runs` read saved results. The user can also try the agent in Platic or through a web chat.
- `get_agent_publication` and `list_agent_versions` resolve the live version and the draft; `compare_agent_versions` shows what changed; `list_agent_publications` shows the history.
- `restore_agent_version` makes an old version the new draft without publishing. `publish_agent_version` and `rollback_agent_publication` change what customers receive; follow the confirmation steps in `use-platica`.
- `update_agent` with `status: inactive` stops an agent without losing anything. `delete_agent` is permanent; confirm it first.
