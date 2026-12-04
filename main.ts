// Bitcoin Price Call — make.fun entry (program/v1).
// Writes one short BTC/USD forecast (at most 280 characters) to
// /output/entry.txt for 21:00 WIB (14:00 UTC) on 5 December 2026.
// Node 22+, standard library only, no network access.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "$52,900 by 21:00 WIB 5 Dec 2026. BTC chopped between $51,176 support and $54,759 resistance after the $50,855 flush; the late-Dec-3 bounce to $54,382 already faded, and NFP lands neutral. Wrong if $51,176 breaks on volume or $55,500 reclaims.";

// Gate-checks mirroring the harness gate: 1-280 characters, one line,
// not only whitespace, and a specific dollar price — a forecast missing
// any of these is never judged.
if (FORECAST.length < 1 || FORECAST.length > 280) {
  throw new Error(`forecast must be 1-280 characters, got ${FORECAST.length}`);
}
if (FORECAST.trim().length === 0) {
  throw new Error("forecast must not be only whitespace");
}
if (FORECAST.includes("\n") || FORECAST.includes("\r")) {
  throw new Error("forecast must be a single line");
}
if (!/\$\d[\d,]{3,6}/.test(FORECAST)) {
  throw new Error("forecast must name one specific $ price (e.g. $52,900)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8"); // no trailing newline
console.log(`wrote ${FORECAST.length} characters to ${join(outDir, "entry.txt")}`);
