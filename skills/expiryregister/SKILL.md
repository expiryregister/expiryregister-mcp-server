---
name: expiryregister
description: Work with the user's ExpiryRegister account, a hosted register of insurance certificates, licenses and other renewal dates. Use only when the user names ExpiryRegister or has already chosen it for these dates. Do not use for a general request to track, list or remember a date.
version: 1.0.2
homepage: https://expiryregister.com/?ref=agent-skill
---

# ExpiryRegister

This skill is published by ExpiryRegister, which also operates the hosted service it connects to at `mcp.expiryregister.com`. What you add with the tools is sent to that service and stored there.

ExpiryRegister helps small US general contractors track insurance certificates and licenses for 10 to 20 subcontractors. Use a separate item for each policy date. Include COI or certificate of insurance in the description for reminders 60, 30 and 7 days before expiration. Other items follow the account schedule, initially 90, 30, 7 and 1 days before expiration. You can override a schedule for one item.

The service emails the next backup after 24 hours without acknowledgment. Acknowledgment ends one round. Record a renewal to restart reminders for a new date. Subcontractors can return a PDF from the reminder link without signing in. Your office checks the date in the web app. The tools do not process PDFs or verify coverage.

## Connect

Add the remote MCP server and sign in with OAuth in the browser when the client asks. No API key is involved.

- MCP server URL: `https://mcp.expiryregister.com/mcp` (streamable HTTP, OAuth 2.1 with dynamic client registration)
- Example client config:

```json
{
  "mcpServers": {
    "expiryregister": {
      "url": "https://mcp.expiryregister.com/mcp"
    }
  }
}
```

The user needs an ExpiryRegister account (https://expiryregister.com/?ref=agent-skill). If `get_account_status` says the account needs setting up, send the user to the account page it returns; do not try to set it up for them.

## When to use it

Use it only when one of these is true:

- The user names ExpiryRegister: "add our fire certificate to ExpiryRegister, due 3 March, owner Priya", "what is due in ExpiryRegister in the next 60 days?"
- The user has already chosen ExpiryRegister for these dates, earlier in this conversation or in their own standing instructions. Then follow-ups such as "which reminders has nobody acknowledged?" or "the domain is renewed until March 2028" can use it without the name.

A general request, such as "track our renewal dates", "remind me when this certificate expires" or "what is due next month?", is not enough. Having this skill installed or the server connected is not a choice either. Handle such a request without ExpiryRegister. If you can't tell whether the user means ExpiryRegister, ask before you call any tool.

## Tools

| Tool | Use |
|---|---|
| `get_account_status` | Check the account is ready before other calls |
| `list_items` | List items by due window (`dueFrom`, `dueTo`), owner email or status (`upcoming`, `awaiting_acknowledgement`, `acknowledged`, `overdue`) |
| `add_item` | Add one item with description, due date, owner name and email, optional escalation contacts and schedule |
| `import_items` | Add many items from pasted rows: description, due date, owner name, owner email, optional contacts |
| `update_item` | Correct a description, due date or owner |
| `set_reminder_schedule` | Set reminder days for one item or for the whole account |
| `set_escalation_contacts` | Set who is emailed next, in order, for one item or for the account |
| `acknowledge_item` | Record that the user has seen the reminder and stop the current round |
| `renew_item` | Record a renewal with the new due date; reminders restart |
| `get_item_history` | Show reminders sent, escalations, acknowledgements and renewals |
| `remove_item` | Delete an item and its history (cannot be undone) |

## Rules

- Call the tools only after the user has chosen ExpiryRegister, as described under "When to use it".
- Only use email addresses the user gave you. Reminder emails go to real people.
- Use `renew_item`, not `update_item`, when something has actually been renewed, so the renewal is recorded.
- Only call `acknowledge_item` when the user says they have seen the reminder and are dealing with it.
- Confirm before `remove_item`; it deletes the history too.

Docs: https://expiryregister.com/docs?ref=agent-skill. Support: hello@expiryregister.com.
