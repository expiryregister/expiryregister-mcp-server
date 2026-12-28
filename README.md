# ExpiryRegister MCP server for subcontractor COIs and licenses

[![ExpiryRegister MCP connector](https://glama.ai/mcp/connectors/com.expiryregister/expiryregister/badges/score.svg)](https://glama.ai/mcp/connectors/com.expiryregister/expiryregister)

[ExpiryRegister](https://expiryregister.com/?ref=github) helps small US general contractors track insurance certificates and licenses for 10 to 20 subcontractors. Start with your spreadsheet. Give each policy or license its own date and name a project manager to take over if the subcontractor does not respond. For 12 subcontractors with one COI and one license each, that’s 24 dates and 13 email addresses including one shared backup.

- **Server URL:** `https://mcp.expiryregister.com/mcp` (remote, streamable HTTP, OAuth sign-in)
- **Website:** https://expiryregister.com/?ref=github
- **Docs:** https://expiryregister.com/docs?ref=github
- **Claude directory:** https://claude.ai/directory/expiryregister
- **ChatGPT directory:** https://chatgpt.com/plugins/plugin_asdk_app_6b074483eb588191ba362d8b05a34379
- **[Pricing](https://expiryregister.com/pricing?ref=github)** Start free without a card. Pay $29 when you subscribe and monthly until you cancel in Billing.

This repository, the plugin and the skill are published by ExpiryRegister, which also operates the hosted service at `mcp.expiryregister.com`. The [terms](https://expiryregister.com/terms?ref=github) name the company behind it.

> The server runs at the URL above, so there is nothing to install or build. This repository holds the client configs and a small script that shows how a client finds the sign-in.

## What's in this repo

| Path | What it is |
|---|---|
| [`mcp.json`](mcp.json) | The server entry for clients that read an `mcpServers` file |
| [`configs/`](configs) | Configs for Claude Code, Kiro, Cursor and VS Code |
| [`plugin.json`](plugin.json), [`skills/`](skills) | Agent Plugins package for Hermes, Kiro and other clients that read the format |
| [`gemini-extension.json`](gemini-extension.json) | Gemini CLI extension |
| [`.grok-plugin/`](.grok-plugin), [`.mcp.json`](.mcp.json) | Grok Build plugin |
| [`dev.kiro/`](dev.kiro) | Overview Kiro shows when the power is active |
| [`examples/curl/mcp-discovery.sh`](examples/curl/mcp-discovery.sh) | Walks the OAuth discovery: 401, protected-resource metadata, authorization-server metadata. No account needed |
| [`glama.json`](glama.json) | Maintainer file for the Glama directory |

## Connect

You need an ExpiryRegister account (sign up at https://expiryregister.com/?ref=github). Your assistant signs in with OAuth in your browser and never sees a password or key. You approve three scopes: see whether the account is ready, read your items, and change them.

### Claude (claude.ai, Claude Desktop, mobile)

**One click:** open https://claude.ai/directory/expiryregister and choose **Connect**.

**Or by URL:** Customize → Connectors → **+ Add** → **Add custom connector**. Name it ExpiryRegister, paste `https://mcp.expiryregister.com/mcp`, choose **Register automatically** if asked, then **Connect** and allow the connection. In a chat, choose **+** → Connectors and turn ExpiryRegister on.

### ChatGPT

Open the [ChatGPT plugin](https://chatgpt.com/plugins/plugin_asdk_app_6b074483eb588191ba362d8b05a34379), sign in to ExpiryRegister and approve access.

For manual setup on the web, choose Plugins → **+** → **Add custom MCP server**. Name it ExpiryRegister, enter `https://mcp.expiryregister.com/mcp`, choose **OAuth**, confirm the warning, then **Create as a plugin**. Sign in and allow the connection. In a chat, type `@` and pick ExpiryRegister. OpenAI decides which plans may add custom servers.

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

This repository is also a Kiro power. In the Powers panel choose **Add Custom Power**, then **Import power from a repository URL**, and paste `https://github.com/expiryregister/expiryregister-mcp-server`.

### Gemini CLI

```sh
gemini extensions install https://github.com/expiryregister/expiryregister-mcp-server
```

Start Gemini CLI and run `/mcp auth expiryregister` to sign in.

### Hermes Agent

```sh
hermes plugins install expiryregister/expiryregister-mcp-server --enable
hermes mcp login expiryregister
```

The package marks the server `untrusted`, so Hermes asks you before its tools run. Calls are refused in cron and other unattended runs, where nobody can answer.

### Agent skill

```sh
npx skills add expiryregister/expiryregister-mcp-server
```

The skill explains when to use each tool. It tells the assistant to use ExpiryRegister only when you name it or have already chosen it for these dates. Connect the MCP server as well, because the skill has no tools of its own.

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

## Request a renewal PDF

Give the subcontractor’s office the owner role on a row such as “Acme Plumbing COI”. The reminder email includes a link to upload the renewed certificate without signing in. If nobody acknowledges within 24 hours, ExpiryRegister emails the next contact. Your office reviews the PDF and coverage in the web app, checks or enters the expiration date and accepts the renewal.

## Try these

Name ExpiryRegister in your first request, for example "Use ExpiryRegister for our renewal dates". After that you can ask:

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
| `acknowledge_item` | End the current reminder round by acknowledging it |
| `renew_item` | Record a renewal with its new due date; reminders start again |
| `get_item_history` | Show reminders sent, escalations, acknowledgements and renewals |
| `import_items` | Import pasted rows up to the number of open slots in your register |

Reminders go out on schedule whether or not anyone is in a chat. The people being reminded need no account: they acknowledge from a link in the email.

## How reminders work

- Include COI or certificate of insurance in the description for reminder emails 60, 30 and 7 days before expiration. Other dates use the account schedule, initially 90, 30, 7 and 1 days before. You can override each item's schedule. Reminders start at 08:00 UTC.
- If the owner does not acknowledge within 24 hours, the next escalation contact is emailed, one every 24 hours, up to 5 contacts per item.
- Every reminder names your organisation and carries a "stop emailing me" link.
- The account owner gets a weekly digest on Mondays: what is overdue, what nobody has acknowledged, and what is due in the next 30 days.

## Plan limits

- Free accounts cover 15 items, 3 people including you and 20 emails per day. Other recipients confirm by email before reminders begin.
- Paid accounts cover 150 items, 25 distinct email addresses including backups on file and emailed over any 30 days, and 200 reminder emails per day. Pay $29 when you subscribe and monthly until you cancel in Billing.

## What the plugin does with your data

- The plugin loads one server address and one skill. It runs no code and has no telemetry, background process or self-update.
- The skill does not select ExpiryRegister for a general request about dates. You name it or choose it first.
- Every tool call goes to `https://mcp.expiryregister.com/mcp`. ExpiryRegister stores the descriptions, dates, names and email addresses you add, and the reminder history.
- Your assistant's model provider sees what the tools return.
- You sign in with OAuth in your browser. Your client stores the token.
- Eight of the eleven tools change your register. `remove_item` permanently deletes an item and its history.
- Adding an item means ExpiryRegister later emails the people you name. Every reminder carries a "stop emailing me" link.
- The server provides the tool list, so a pinned commit of this repository does not cover it.

## Support and privacy

- Support: hello@expiryregister.com, https://expiryregister.com/support
- Privacy: https://expiryregister.com/privacy
- Terms: https://expiryregister.com/terms

Found a problem with a config here? Open an issue in this repository.
