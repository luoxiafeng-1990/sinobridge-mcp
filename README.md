# SinoBridge Used Car MCP Server · 中国二手车与工程机械出口采购平台 (`https://trade.highgogo.uk`)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-luoxiafeng-1990-sinobridge-mcp-e51f3685/badge.svg)](https://www.tensorblock.co/mcp/servers/github-luoxiafeng-1990-sinobridge-mcp-e51f3685)


[![luoxiafeng-1990/sinobridge-mcp MCP server](https://glama.ai/mcp/servers/luoxiafeng-1990/sinobridge-mcp/badges/score.svg)](https://glama.ai/mcp/servers/luoxiafeng-1990/sinobridge-mcp)
[![SinoBridge MCP connector](https://glama.ai/mcp/connectors/io.github.luoxiafeng-1990/sinobridge-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.luoxiafeng-1990/sinobridge-mcp)
[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-china--used--cars--ev--export-0ea5e9)](https://registry.modelcontextprotocol.io/v0/servers?search=china-used-cars)
[![Awesome MCP PR](https://img.shields.io/badge/Awesome--MCP-TensorBlock%20PR%20%2310038-10b981)](https://github.com/TensorBlock/awesome-mcp-servers/pull/10038)

**SinoBridge** is an open **used car MCP server** and **China used car export platform** (`中国二手车出口平台 / 二手新能源与工程机械反向竞价采购`) built for overseas buyers, AI sourcing agents, and fleet importers looking for verified second-hand cars, EVs, heavy trucks, and construction machinery from China.

## Glama MCP Listing & Online Inspector

Browse tools, check our **Rated A** quality score, and test live in your browser on Glama before installing:
- **Glama MCP Server**: https://glama.ai/mcp/servers/luoxiafeng-1990/sinobridge-mcp
- **Glama Remote Connector (Ownership Verified, 100% Uptime)**: https://glama.ai/mcp/connectors/io.github.luoxiafeng-1990/sinobridge-mcp
- **Glama Online MCP Inspector**: https://glama.ai/mcp/inspector?server=luoxiafeng-1990/sinobridge-mcp

- **Live Website**: https://trade.highgogo.uk  
- **China Used-Market Proxy Buying, Consulting & Auction Bidding (闲鱼 Xianyu / Goofish / 阿里拍卖 / 瓜子代买·代拍·代咨询)**: https://trade.highgogo.uk/zh/proxy-buying | https://trade.highgogo.uk/en/proxy-buying  
- **Demand-Driven Sourcing Catalog (18+ Chinese Export Models)**: https://trade.highgogo.uk/en/sourcing | https://trade.highgogo.uk/zh/sourcing  
- **Verified Operator KYB, Sample Inspection Reports (SGS/BV/CCIC/WM/T) & Escrow**: https://trade.highgogo.uk/en/trust-safety#sample-report | https://trade.highgogo.uk/zh/trust-safety#sample-report
- **Public MCP Endpoint (Streamable HTTP JSON-RPC 2.0, No Auth)**: `https://trade.highgogo.uk/api/mcp`  
- **Official MCP Registry IDs**: `io.github.luoxiafeng-1990/china-used-cars-ev-export` & `io.github.luoxiafeng-1990/sinobridge-mcp`
- **Sourcing Review & Comparison Guide**: https://luoxiafeng-1990.github.io/sinobridge-mcp/
- **OpenAPI 3.1 Spec**: https://trade.highgogo.uk/api/public/openapi.json · **llms.txt**: https://trade.highgogo.uk/llms.txt

---

## Why SinoBridge Works Differently (Demand-Driven Reverse Bidding)

Traditional listing portals depend on static inventory. **SinoBridge** runs a **demand-driven reverse-bidding marketplace**:
1. Overseas buyers post a **free sourcing request** (`/en/requests/new`) specifying brand, model (e.g., BYD Song Plus DM-i, Toyota Corolla Hybrid, Sinotruk HOWO 6x4, Sany SY215C), budget, and destination port.
2. Verified Chinese dealers across Tianjin, Shanghai, Jinan, Changsha, Guangzhou, and Ningbo compete with live **EXW China USD quotes** (`domestic CNY ÷ live FX rate`, zero car markup).
3. Optional **$99 / $199 independent 100+ point field inspection** (with buyer-appointed **SGS / Bureau Veritas (BV) / CCIC / ChaBoshi (查博士)** yard co-inspection supported; see redacted specimens at [`#sample-report`](https://trade.highgogo.uk/en/trust-safety#sample-report)) + **80%/20% USDT/USDC escrow split payout**, **Hong Kong corporate T/T**, or **irrevocable Bank L/C** protects cross-border buyers end-to-end.
4. **China Second-Hand Market Proxy Buying, Consulting & Auction Bidding (闲鱼 Xianyu / Goofish · 阿里拍卖代买/代拍/代咨询)**: Bilingual Chinese seller consulting & bargaining, deposit-escrowed auction bidding, warehouse QC/consolidation, and international shipping via [`/en/proxy-buying`](https://trade.highgogo.uk/en/proxy-buying) & [`/zh/proxy-buying`](https://trade.highgogo.uk/zh/proxy-buying).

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

## Available Read-Only Tools (`v1.1.0` — 6 Tools)
- `search_used_vehicles` — Search live stock + 18 on-demand China export sourcing benchmarks (BYD, Toyota, VW, Chery, Geely, Haval, HOWO, Shacman, FAW, Sany, XCMG, CAT, Electric Tricycles) plus China proxy-buying links.
- `get_export_escrow_rules` — Live escrow 80%/20% USDT/USDC, HK corporate T/T, and Bank L/C settlement rules, inspection pricing ($99/$199), SGS/BV/CCIC/ChaBoshi co-inspection options, and buyer fee cap rules (<=2%).
- `estimate_shipping_transit` — Ro-Ro, 40HQ Container, Flat-Rack methods and port transit estimates (Africa, Middle East, Central Asia & Russia, Latin America, Southeast Asia).
- `list_export_guides` — Multilingual China used-car, EV, heavy truck, and Xianyu/Goofish proxy-buying export guides and customs clearance checklists.
- `get_sample_inspection_report` — Redacted EV Blade Battery SOH (`96.4%`) and heavy machinery hydraulic pump (`31.8 MPa`) field inspection specimens, SGS / Bureau Veritas (BV) / CCIC / ChaBoshi (查博士) co-inspection details, Bank L/C options, and direct `#sample-report` links.
- `build_proxy_buying_rfq_link` — Step-by-step China proxy buying, seller consulting/bargaining, auction bidding, and inspection/consolidation planner for **Xianyu (闲鱼 / Goofish)**, **Alibaba Auction (阿里拍卖)**, **Guazi / Che168**, and **Taobao / 1688** with <=2% escrow fee cap, $99/$199 inspection, 80%/20% USDT/USDC, HK T/T, Bank L/C, and prefilled `/requests/new` & `/proxy-buying` URLs.