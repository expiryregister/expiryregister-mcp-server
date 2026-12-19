# expiryregister-mcp

Use this launcher to connect a stdio client to [ExpiryRegister](https://expiryregister.com/coi-tracking). Track subcontractor insurance certificates and licenses, import spreadsheet rows and email a backup after 24 hours without acknowledgment.

Most clients (Claude, ChatGPT, Cursor, VS Code, Claude Code) connect to the remote server directly at `https://mcp.expiryregister.com/mcp`; see the [docs](https://expiryregister.com/docs). Use this package only for clients that run local stdio servers. It starts [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) against the hosted server, and the first run opens your browser to sign in with OAuth.

```json
{
  "mcpServers": {
    "expiryregister": {
      "command": "npx",
      "args": ["-y", "expiryregister-mcp"]
    }
  }
}
```

Requires Node.js 20 or later and an ExpiryRegister account. [Start free](https://expiryregister.com/pricing) without a card for 15 dates, 3 people including you and 20 emails per day. Other recipients confirm by email first. The paid plan covers 150 dates, 25 distinct addresses including backups in any 30 days and 200 reminder emails per day. Pay $29 when you subscribe and monthly until you cancel in Billing.

Source: https://github.com/expiryregister/expiryregister-mcp-server/tree/main/npm. Support: hello@expiryregister.com.
