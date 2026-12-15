---
name: platic-inbox
description: "Use for day-to-day work in the Platic inbox: find, read, search and count customer conversations, hand a conversation to the team and back to the agent, reply as an operator (web chat included), tag, assign, finish or archive, work escalation cases, manage contacts and notes, and check channels and which agent answers them."
---

Select the workspace first, as described in `use-platica`. Conversations are identified by the `id` that `list_conversations_v2` returns, never by a phone number.

Delete only records the user names individually. When asked to delete all or many contacts, conversations or other records without naming them, ask which exact records and which workspace. Do not search for or list records to delete, and do not offer to delete them all after a confirmation.

## Read a conversation

- `status` is what the team sees: `initiated`, `active`, `finished`, `archived` or `spam`.
- `operation` says who answers: `automatic` (the agent), `supervised` (the team) or `assistance` (the agent escalated and waits for a person). A supervised conversation is still active.
- `list_conversation_messages_v2` returns only visible messages: `user` is the contact and `assistant` is the brand; `sender` tells whether the contact, the agent or a team member wrote it.

## Find what matters

| Need | Tool |
|---|---|
| Latest activity | `list_conversations_v2`, then `list_conversation_messages_v2` for the ones that matter |
| Waiting for the team | `list_conversations_v2` with `operation` `supervised` or `assistance`; `list_cases` with `status` `open` |
| By topic or meaning | `search_conversations_v2` (`hybrid` by default) |
| How many, grouped | `count_conversations_v2` with `groupBy` |
| Everything about one contact | `search_clients` or `get_client`, then `list_client_conversations` |

Read a few messages per conversation and fetch more only when needed. When quoting a contact, leave out personal data the user did not ask for.

## Take over and hand back

| Goal | Tool | Effect |
|---|---|---|
| The team answers | `pause_conversation_v2` | Becomes `supervised` and stops a reply in progress |
| The agent takes it back | `resume_conversation` or `wait_conversation_v2` | The agent answers the contact's next message; neither writes to the contact now |
| Another agent takes it | `set_conversation_agent_v2` | Contact and memory stay where they are |

To have the agent reply right away instead of waiting for the contact, the user resumes the conversation from the Platic inbox.

`CONVERSATION_BUSY` or `AGENT_STOPPING` means the agent is finishing a turn: wait a few seconds and retry with the same `requestId`. `CASE_OPEN` means the conversation has open cases; work them first.

## Reply to a contact

- `send_message` sends one plain-text message as an operator in an existing WhatsApp, Instagram, Facebook or web chat conversation. WhatsApp, Instagram and Facebook only accept it within 24 hours of the contact's last message; outside that window, use an approved WhatsApp template (see `platic-campaigns`).
- `send_email` writes from a connected mailbox: a recipient and subject open a new thread; a conversation ID replies.
- Before sending, show the exact text, the recipient and the channel, and wait for confirmation. A sent message cannot be deleted. Scheduled messages are reviewed with `list_scheduled_messages` and changed with `reschedule_scheduled_message` or `cancel_scheduled_message`.

## Organize and close

- Tags: `patch_conversation_tags_v2` adds and removes, `set_conversation_tags_v2` leaves the exact list. Tags must exist (`list_tags`); create one with `create_tag` only when the user asks.
- Assignees: `patch_conversation_assignees_v2` or `set_conversation_assignees_v2`, by member ID or email.
- `finish_conversation_v2` marks it `finished` and keeps the thread open; `archive_conversation_v2` closes it; `reopen_conversation_v2` makes it active and supervised without writing to the contact.
- `set_conversation_spam_v2` with `spam: true` requires deciding `blockContact` with the user.
- Act on conversations one at a time. For many at once, list them first and confirm each action with the user.

## Escalation cases

1. `list_cases` filters by status, escalation, contact, assignee or priority; `get_case` shows the log.
2. `accept_case` assigns it and makes the conversation supervised. It does not write to the contact.
3. `add_case_note` records progress; `update_case` changes priority, assignees or summary.
4. `close_case` with `resolved` or `unresolved` (the latter needs a note). Returning the conversation to the agent takes effect on the contact's next message.

`open_case` opens a case by hand with an existing escalation. A contact has at most one open case per escalation.

## Contacts

- Find: `search_clients` returns a `searchId` that `tag_clients`, `untag_clients` and campaign audiences reuse without copying the list.
- `get_client`, `create_client` (updates a contact with the same phone or email), `update_client`, `add_client_note` and `list_client_notes`.
- Moderation: `block_client`, `unblock_client`, `reset_client_strikes`. `delete_client` erases personal data and notes for good: use it only for a contact the user named, and confirm that contact first.

## Channels and web chats

- `list_channels` shows each channel, its default agent and its health; `get_channel` explains a health problem. `assign_channel_agent` sets or removes the agent that answers a channel and applies at once.
- Connecting a new channel or reconnecting one that lost authorization is done in Platic, under Integrations. For a connection already started there, `get_channel_connection` shows its status, `select_channel_assets` picks the pages or numbers, and `cancel_channel_connection` abandons it.
- Web chats: `create_webchat` (name, agent, allowed domains) publishes a hosted page and a widget; give the user `embed.script` or `embed.pageUrl` from `get_webchat` exactly as returned. `update_webchat` changes it and `publish_webchat` publishes appearance changes.
- `disconnect_channel`, `delete_channel` and `delete_webchat` stop customers from being served on that channel; explain the effect and confirm first.

## Comments

`list_posts` shows Instagram and Facebook posts with open threads; `list_comment_threads` and `get_comment_thread` read them. `reply_to_comment` and `publish_comment` are public; `send_private_reply` messages the author once. Show the exact text and confirm before posting.
