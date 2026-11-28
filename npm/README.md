# expiryregister-mcp

Stdio launcher for the hosted [ExpiryRegister](https://expiryregister.com) MCP server: a register of business expiry and renewal dates where every date has a named owner who is emailed before it is due, and the next contact is emailed until someone acknowledges.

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

Needs Node.js 20 or later and an ExpiryRegister account ($9 a month for 150 tracked items, after a 7-day free trial that needs a card; the card is charged when the trial ends unless you cancel from Billing in your account).

Source: https://github.com/expiryregister/expiryregister-mcp-server/tree/main/npm. Support: hello@expiryregister.com.
