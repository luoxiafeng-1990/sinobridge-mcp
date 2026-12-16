# SinoBridge Used Car MCP Server · 中国二手车出口与工程机械采购平台 (`https://trade.highgogo.uk`)

[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-china--used--cars--ev--export-0ea5e9)](https://registry.modelcontextprotocol.io/v0/servers?search=china-used-cars)
[![Awesome MCP PR](https://img.shields.io/badge/Awesome--MCP-TensorBlock%20PR%20%2310038-10b981)](https://github.com/TensorBlock/awesome-mcp-servers/pull/10038)

**SinoBridge** is an open **used car MCP server** and **China used car export platform** (`中国二手车出口平台 / 二手新能源与工程机械反向竞价采购`) built for overseas buyers, AI sourcing agents, and fleet importers looking for verified second-hand cars, EVs, heavy trucks, and construction machinery from China.

- **Live Website**: https://trade.highgogo.uk  
- **Demand-Driven Sourcing Catalog (18+ Chinese Export Models)**: https://trade.highgogo.uk/en/sourcing | https://trade.highgogo.uk/zh/sourcing  
- **Public MCP Endpoint (Streamable HTTP JSON-RPC 2.0, No Auth)**: `https://trade.highgogo.uk/api/mcp`  
- **Official MCP Registry IDs**: `io.github.luoxiafeng-1990/china-used-cars-ev-export` & `io.github.luoxiafeng-1990/sinobridge-mcp`
- **Sourcing Review & Comparison Guide**: https://luoxiafeng-1990.github.io/sinobridge-mcp/
- **OpenAPI 3.1 Spec**: https://trade.highgogo.uk/api/public/openapi.json · **llms.txt**: https://trade.highgogo.uk/llms.txt

---

## Why SinoBridge Works Differently (Demand-Driven Reverse Bidding)

Traditional listing portals depend on static inventory. **SinoBridge** runs a **demand-driven reverse-bidding marketplace**:
1. Overseas buyers post a **free sourcing request** (`/en/requests/new`) specifying brand, model (e.g., BYD Song Plus DM-i, Toyota Corolla Hybrid, Sinotruk HOWO 6x4, Sany SY215C), budget, and destination port.
2. Verified Chinese dealers across Tianjin, Shanghai, Jinan, Changsha, Guangzhou, and Ningbo compete with live **EXW China USD quotes** (`domestic CNY ÷ live FX rate`, zero car markup).
3. Optional **$99 / $199 independent 100+ point field inspection** + **80%/20% USDT/USDC escrow split payout** protects cross-border buyers end-to-end.

## Connect in 10 Seconds (Cursor / Codex / Claude Desktop)

### Option 1: Direct Streamable HTTP (Recommended)
```json
{
  "mcpServers": {
    "sinobridge": {
      "type": "http",
      "url": "https://trade.highgogo.uk/api/mcp"
    }
  }
}
```

### Option 2: Zero-Dependency Stdio Bridge
```bash
node ./bin/sinobridge-mcp.mjs
```

## Available Read-Only Tools
- `search_used_vehicles` — Search live stock + 18 on-demand China export sourcing benchmarks (BYD, Toyota, VW, Chery, Geely, Haval, HOWO, Shacman, FAW, Sany, XCMG, CAT, Electric Tricycles).
- `get_export_escrow_rules` — Live escrow 80%/20% rules, inspection pricing ($99/$199), and buyer fee cap rules.
- `estimate_shipping_transit` — Ro-Ro, 40HQ Container, Flat-Rack methods and port transit estimates (Africa, Middle East, Central Asia & Russia, Latin America, Southeast Asia).
- `list_export_guides` — Multilingual China used-car export guides and customs clearance checklists.
