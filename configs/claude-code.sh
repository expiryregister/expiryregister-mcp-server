#!/usr/bin/env bash
set -euo pipefail
claude mcp add --transport http expiryregister https://mcp.expiryregister.com/mcp
echo "Now run /mcp in Claude Code and choose expiryregister to sign in."
