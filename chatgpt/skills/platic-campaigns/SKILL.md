---
name: platic-campaigns
description: "Use for Platic WhatsApp templates and campaigns: find or submit a template and follow Meta's review, send one approved template to a contact, build a campaign with its audience and goals, review the send preview with its cost, send only after explicit approval, and read the funnel and results."
---

Select the workspace first, as described in `use-platica`. On WhatsApp a business can write free text only within 24 hours of the contact's last message. To write first, or after that window, it needs a template approved by Meta. A campaign sends one template to an audience and measures what happens next.

Every send costs money and reaches real people. Send only after the user explicitly approves it, and suggest a first test to their own number.

Delete only records the user names individually. When asked to delete all or many campaigns, templates or audiences without naming them, ask which exact records and which workspace. Do not search for or list records to delete, and do not offer to delete them all after a confirmation.

## Templates

1. Look before creating: `list_whatsapp_templates` filters by `status`, `category` and `name`; `get_whatsapp_template` shows one language variant with its text and status.
2. Create: `create_whatsapp_template` submits a fixed-text marketing or utility template with a body and an optional footer. Templates with variables, media or buttons are created in Platic.
3. Review: it starts `PENDING`. Check `get_whatsapp_template` until it is `APPROVED`; timing depends on Meta. A rejection includes its reason. `update_whatsapp_template` sends the revision to review again.

`delete_whatsapp_template` cannot be undone and breaks campaigns that use the template; confirm it first.

## Send one template to a contact

1. Resolve the recipient with `search_clients` or `list_clients`, the sending number with `list_channels`, and the approved template and language with `list_whatsapp_templates`. The channel must belong to the same WhatsApp Business account as the template.
2. Show the recipient, number, template and the exact text that will arrive, and wait for confirmation.
3. `send_template_message` sends it once. Use `conversation` for an existing Platic conversation, or `channelId` with the recipient's international number as `conversationId`. Report the returned ID and status without claiming it was delivered.

Templates that need values filled in at send time are sent from Platic.

## Campaigns

1. Create: `create_campaign` with a unique `title`, `category` (`marketing` or `utility`) and `templateName`. Each call creates a new campaign: after an uncertain answer, check `list_campaigns` before creating another. `update_campaign` changes it later.
2. Audience: `add_campaign_audience` takes one source per call: a `tag`, a `searchId` from `search_clients`, `clientIds` or `clients`. Review it with `get_campaign_audience`. `remove_campaign_audience` and `remove_campaign_audience_client` take people out; `clear_campaign_audience` empties it and needs the user's confirmation.
3. Goals: `create_campaign_goal` with a name and a criterion in plain words, such as "the customer asked for a quote". `list_campaign_goals` and `update_campaign_goal` manage them.
4. Preview: `preview_campaign_send` sends nothing. Agree with the user on who answers replies, the sending number and any variables. Show how many people receive it, from which number, the message with real data, the cost and the warnings.
5. Send: only after the user approves that preview, call `send_campaign` with its `confirmation` and the same decisions. The confirmation is single-use and expires; if anything changed, preview and ask again.
6. Do not call `send_campaign` again to check progress: it answers once the send is queued, and calling it again would send the campaign twice.

A draft campaign stays unsent until step 5. `delete_campaign` removes a campaign; confirm it first.

## Results

| Question | Tool |
|---|---|
| How is my campaign doing? | `get_campaign_funnel`: sent, delivered, read, clicked and purchased, per send |
| How many conversations met the goal? | `get_campaign_report` for a date range |
| What did a campaign send? | `get_campaign` |
| How many messages did the workspace use? | `get_usage_messages` or `get_usage_summary` |

Amounts come in cents. Matched orders without a prior click are an estimate: present them as such and never add them to attributed purchases.
