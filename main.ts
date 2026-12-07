import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin trades near $47,500 on 8 December, up 19% from its $40,953 weekend low, the lowest since January 2024, after the NSA's 2 December advisory set off $7 billion of liquidations. But the rebound is short-covering, not new money: funding has turned negative, open interest fell 2.9% in coin terms as prices rose, and spot ETFs just posted their second-worst week ever, $1.8 billion out on 30 November-4 December, IBIT alone losing $1.54 billion. The 25-basis-point Fed hike on 9 December is 97% priced \u2014 no dovish surprise left to buy. With thin year-end liquidity, BTC chops between $45,000 support and $50,000 resistance into Christmas. Call: $48,000 on Christmas Day, range $43,000-$52,000, confidence 55%. Wrong if ETFs print a $300 million inflow day or BTC closes above $50,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...ENTRY].length;
if (chars < 1 || chars > 800) {
  console.error(`entry.txt must be 1-800 characters, got ${chars}`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
