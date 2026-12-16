#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio <-> Streamable HTTP proxy for https://trade.highgogo.uk/api/mcp
 * Usage in Cursor / Claude Desktop / Codex: npx -y sinobridge-mcp
 */
import readline from "node:readline";

const ENDPOINT = process.env.SINOBRIDGE_MCP_URL || "https://trade.highgogo.uk/api/mcp";
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n");
    return;
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(req),
    });
    const text = await res.text();
    if (text.trim()) process.stdout.write(text.trim() + "\n");
  } catch (err) {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id: req?.id ?? null,
        error: { code: -32603, message: err instanceof Error ? err.message : "Upstream MCP unreachable" },
      }) + "\n",
    );
  }
});
