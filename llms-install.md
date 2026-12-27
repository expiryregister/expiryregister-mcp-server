# Installing the ExpiryRegister MCP server

ExpiryRegister is a hosted MCP server. There is nothing to clone, build or run locally, and no API key to copy.

## 1. Add the server

In Cline, run this command in a terminal:

```bash
cline mcp add expiryregister https://mcp.expiryregister.com/mcp --transport streamableHttp --yes
```

Or add this entry to the MCP settings file (in the Cline extension: MCP Servers, then Remote Servers, or edit `cline_mcp_settings.json`):

```json
{
  "mcpServers": {
    "expiryregister": {
      "type": "streamableHttp",
      "url": "https://mcp.expiryregister.com/mcp"
    }
  }
}
```

Other clients that support remote MCP servers use the same URL: `https://mcp.expiryregister.com/mcp` (Streamable HTTP).

## 2. Sign in

The server uses OAuth 2.1 with PKCE and dynamic client registration. When the client first connects, it opens a browser window at `https://app.expiryregister.com`. Sign in or create a free account (no card), then allow the connection. The client stores the token, so nothing needs to be pasted into the settings file.

## 3. Check it works

Ask: "Show my ExpiryRegister account status."

Then ask: "Add the general liability certificate for Acme Plumbing, due 14 March 2027, owned by me, to ExpiryRegister."

Finally ask: "List my ExpiryRegister items due in the next 90 days."

The full tool list is in [README.md](README.md). Documentation: https://expiryregister.com/docs?ref=github. Support: hello@expiryregister.com.
