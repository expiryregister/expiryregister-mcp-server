---
name: expiryregister
description: Keep a register of business expiry and renewal dates (certificates, licences, contracts, insurance, domains) with named owners and email reminders that escalate to the next contact until someone acknowledges. Uses the hosted ExpiryRegister MCP server.
version: 1.0.0
homepage: https://expiryregister.com
---

# ExpiryRegister

ExpiryRegister is a hosted register of business expiry and renewal dates. Every item has a description, a due date, a named owner and optional escalation contacts. The owner is emailed before the date (90, 30, 7 and 1 days before by default). If nobody acknowledges within 24 hours, the next contact is emailed, then the next, until someone does, and the acknowledgement is recorded. Reminders are sent by the service on schedule, whether or not an agent is running.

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

The user needs an ExpiryRegister account (https://expiryregister.com). If `get_account_status` says the account needs setting up, send the user to the account page it returns; do not try to set it up for them.

## When to use it

Use it when the user wants to track when something expires or renews and make sure a named person deals with it: "add our fire certificate, due 3 March, owner Priya", "what is due in the next 60 days?", "which reminders has nobody acknowledged?", "the domain is renewed until March 2028".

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
| `acknowledge_item` | Record that the user has seen the reminder; escalation stops |
| `renew_item` | Record a renewal with the new due date; reminders restart |
| `get_item_history` | Show reminders sent, escalations, acknowledgements and renewals |
| `remove_item` | Delete an item and its history (cannot be undone) |

## Rules

- Only use email addresses the user gave you. Reminder emails go to real people.
- Use `renew_item`, not `update_item`, when something has actually been renewed, so the renewal is recorded.
- Only call `acknowledge_item` when the user says they have seen the reminder and are dealing with it.
- Confirm before `remove_item`; it deletes the history too.

Docs: https://expiryregister.com/docs. Support: hello@expiryregister.com.
