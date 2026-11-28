# ExpiryRegister MCP server: renewal reminders that escalate until someone acknowledges

[![ExpiryRegister MCP connector](https://glama.ai/mcp/connectors/com.expiryregister/expiryregister/badges/score.svg)](https://glama.ai/mcp/connectors/com.expiryregister/expiryregister)

**ExpiryRegister is a hosted register of business expiry and renewal dates** — subcontractor and vendor certificates of insurance (COIs), licenses, contracts, insurance policies, domains and subscriptions. Every date has a named owner who is emailed before it is due. If they do not acknowledge within 24 hours, the next contact is emailed, then the next, until someone does, and the acknowledgement is recorded. Connect it to Claude, ChatGPT, Claude Code, Kiro, Cursor or VS Code and run the register by asking.

- **Server URL:** `https://mcp.expiryregister.com/mcp` (remote, streamable HTTP, OAuth sign-in)
- **Website:** https://expiryregister.com
- **Docs:** https://expiryregister.com/docs
- **Claude directory:** https://claude.ai/directory/expiryregister
- **Pricing:** $9 a month for 150 tracked items, after a 7-day free trial that needs a card. The card is charged $9 when the trial ends, then every month, unless you cancel first; cancel any time from Billing in your account. Try the reminder timeline without signing in on the home page. https://expiryregister.com/pricing

> The server runs at the URL above, so there is nothing to install or build. This repository holds the client configs and a small script that shows how a client finds the sign-in.

## What's in this repo

| Path | What it is |
|---|---|
| [`mcp.json`](mcp.json) | The server entry for clients that read an `mcpServers` file |
| [`configs/`](configs) | Configs for Claude Code, Kiro, Cursor and VS Code |
| [`examples/curl/mcp-discovery.sh`](examples/curl/mcp-discovery.sh) | Walks the OAuth discovery: 401, protected-resource metadata, authorization-server metadata. No account needed |
| [`glama.json`](glama.json) | Maintainer file for the Glama directory |

## Connect

You need an ExpiryRegister account (sign up at https://expiryregister.com). Your assistant signs in with OAuth in your browser and never sees a password or key. You approve three scopes: see whether the account is ready, read your items, and change them.

### Claude (claude.ai, Claude Desktop, mobile)

**One click:** open https://claude.ai/directory/expiryregister and choose **Connect**.

**Or by URL:** Customize → Connectors → **+ Add** → **Add custom connector**. Name it ExpiryRegister, paste `https://mcp.expiryregister.com/mcp`, choose **Register automatically** if asked, then **Connect** and allow the connection. In a chat, choose **+** → Connectors and turn ExpiryRegister on.

### ChatGPT

On the web: Plugins → **+** → **Add custom MCP server**. Name it ExpiryRegister, enter `https://mcp.expiryregister.com/mcp`, choose **OAuth**, confirm the warning, then **Create as a plugin**. Sign in and allow the connection. In a chat, type `@` and pick ExpiryRegister. OpenAI decides which plans may add custom servers.

### Claude Code

```sh
claude mcp add --transport http expiryregister https://mcp.expiryregister.com/mcp
```

Then run `/mcp` inside Claude Code and choose **expiryregister** to sign in. Same as [`configs/claude-code.sh`](configs/claude-code.sh).

### Kiro

[![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=expiryregister&config=%7B%22url%22%3A%22https%3A%2F%2Fmcp.expiryregister.com%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)

One click opens Kiro with the server filled in. Or add to `~/.kiro/settings/mcp.json` or the workspace's `.kiro/settings/mcp.json` ([`configs/kiro.json`](configs/kiro.json)):

```json
{
  "mcpServers": {
    "expiryregister": {
      "url": "https://mcp.expiryregister.com/mcp"
    }
  }
}
```

Kiro opens the sign-in in your browser the first time it connects.

### Cursor

Add to `~/.cursor/mcp.json` or the project's `.cursor/mcp.json` ([`configs/cursor.json`](configs/cursor.json)):

```json
{
  "mcpServers": {
    "expiryregister": {
      "url": "https://mcp.expiryregister.com/mcp"
    }
  }
}
```

### VS Code

Add to `.vscode/mcp.json` ([`configs/vscode.json`](configs/vscode.json)):

```json
{
  "servers": {
    "expiryregister": {
      "type": "http",
      "url": "https://mcp.expiryregister.com/mcp"
    }
  }
}
```

## Try these

- "Add Acme Plumbing's general liability COI, expires 30 June 2027, owner office@acme.example.com, escalate to dana@example.com."
- "Which subcontractor COIs expire in the next 60 days, soonest first?"
- "Brightline sent their new workers' comp certificate. Renew it to 1 March 2028."
- "Which items are awaiting acknowledgement?"
- "Change the reminders for the ISO certificate to 60, 14 and 3 days before."
- "The domain renewal is done. New due date is 1 March 2028."
- "Show me the history of the fire safety certificate."
- "Import these rows: licence A, 2027-02-01, Pat, pat@example.com; licence B, 2027-05-15, Lee, lee@example.com."

## Tools

| Tool | What it does |
|---|---|
| `get_account_status` | Check the account is ready to use |
| `add_item` | Add an expiry or renewal date with an owner and optional escalation contacts |
| `update_item` | Correct an item's description, due date or owner |
| `remove_item` | Delete an item and its history |
| `list_items` | List items by due window, owner or status (upcoming, awaiting acknowledgement, acknowledged, overdue) |
| `set_reminder_schedule` | Set the reminder days, for the account or one item |
| `set_escalation_contacts` | Set who is emailed next, in order, for the account or one item |
| `acknowledge_item` | Record that you have seen a reminder; escalation stops |
| `renew_item` | Record a renewal with its new due date; reminders start again |
| `get_item_history` | Show reminders sent, escalations, acknowledgements and renewals |
| `import_items` | Add up to 150 items from pasted spreadsheet rows |

Reminders go out on schedule whether or not anyone is in a chat. The people being reminded need no account: they acknowledge from a link in the email.

## How reminders work

- Reminders go to the owner 90, 30, 7 and 1 days before the due date by default, from 08:00 UTC. Change the schedule for the account or for one item (up to 8 reminder days, at most 365 days before).
- If the owner does not acknowledge within 24 hours, the next escalation contact is emailed, one every 24 hours, up to 5 contacts per item.
- Every reminder names your organisation and carries a "stop emailing me" link.
- The account owner gets a weekly digest on Mondays: what is overdue, what nobody has acknowledged, and what is due in the next 30 days.

## Limits and what it does not do

- 150 tracked items, 25 recipient addresses, 25 different people emailed in any 30 days (10 during the trial) and 200 reminder emails a day (50 during the trial).
- It tracks descriptions, dates and email addresses and sends email. It does not store documents, send SMS, sync to a calendar, or offer single sign-on.

## Support and privacy

- Support: hello@expiryregister.com, https://expiryregister.com/support
- Privacy: https://expiryregister.com/privacy
- Terms: https://expiryregister.com/terms

Found a problem with a config here? Open an issue in this repository.
