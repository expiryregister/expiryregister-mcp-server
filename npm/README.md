# expiryregister-mcp

Small general contractors can use [ExpiryRegister](https://expiryregister.com/?ref=npm) to track subcontractor certificates of insurance (COIs) and licenses. Import one spreadsheet row per policy or license. Name the subcontractor’s office as the owner and your project manager as the backup. After 24 hours without acknowledgment, ExpiryRegister emails the backup.

Include “COI” in the description to request a renewal PDF by email 60, 30 and 7 days before expiration by default. Subcontractors upload the PDF from the email link without signing in. Your office reviews the certificate and confirms or enters the date in the web app. License reminders follow the account schedule, initially 90, 30, 7 and 1 days before expiration.

## Connect a stdio MCP client

Most clients (Claude, ChatGPT, Cursor, VS Code, Claude Code) connect to the remote server directly at `https://mcp.expiryregister.com/mcp`; see the [docs](https://expiryregister.com/docs?ref=npm). Use this package only for clients that run local stdio servers. It starts [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) against the hosted server, and the first run opens your browser to sign in with OAuth.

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

Requires Node.js 20 or later and an ExpiryRegister account. [Start free](https://expiryregister.com/pricing?ref=npm) without a card for 15 dates, 3 people including you and 20 emails per day. Other recipients confirm by email first. The paid plan covers 150 dates, 25 distinct addresses including backups in any 30 days and 200 reminder emails per day. Pay $29 when you subscribe and monthly until you cancel in Billing.

Source: https://github.com/expiryregister/expiryregister-mcp-server/tree/main/npm. Support: hello@expiryregister.com.
