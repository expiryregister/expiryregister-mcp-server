#!/usr/bin/env node
import { spawn } from "node:child_process"
import { createRequire } from "node:module"

const endpoint = "https://mcp.expiryregister.com/mcp"
const args = process.argv.slice(2)

if (args.includes("--help") || args.includes("-h")) {
    process.stdout.write(`expiryregister-mcp: ExpiryRegister MCP server for stdio MCP clients

Connects Claude Desktop, Cursor, VS Code or any stdio MCP client to ExpiryRegister's
hosted MCP server (${endpoint}): business expiry and renewal dates with named owners
and email reminders that escalate until someone acknowledges.
The first run opens your browser to sign in to ExpiryRegister with OAuth.

Usage: expiryregister-mcp

Docs: https://expiryregister.com/docs
`)
    process.exit(0)
}

const proxy = createRequire(import.meta.url).resolve("mcp-remote/dist/proxy.js")
const child = spawn(process.execPath, [proxy, endpoint, ...args], { stdio: "inherit" })

for (const signal of ["SIGINT", "SIGTERM"] as const) {
    process.on(signal, () => child.kill(signal))
}

child.on("exit", (code, signal) => {
    if (signal !== null) {
        process.kill(process.pid, signal)
        return
    }
    process.exit(code ?? 1)
})
