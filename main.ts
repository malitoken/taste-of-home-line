// Taste of home, one line one trick, entry writer.
// Why this line works: the dish is named plainly (Dad's pork-and-
// chive dumplings) and the trick is one concrete, doable move —
// beating hot ginger-scallion water into the filling, the real
// technique behind a juicy dumpling. The mouth-watering proof is
// physical, juice running down your chin, and the humour grows out
// of the cooking: Dad denies the trick while the evidence is still
// dripping, which is exactly how family recipes stay "secret".
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const homeLine =
  "Dad's pork-and-chive dumplings taste like home because he beats hot ginger-scallion water into the filling — then denies it as the juice runs down your chin.";
const homeLimit = 200;

// The gate counts characters, so spread into code points before measuring.
const homeCount = [...homeLine].length;
if (homeCount < 1 || homeCount > homeLimit) {
  throw new Error(
    `home line has ${homeCount} code points, outside 1..${homeLimit}`,
  );
}
if (homeLine.includes("\n") || homeLine.includes("\r")) {
  throw new Error("home line must stay on one line, like a recipe card margin");
}
if (homeLine.trim() === "") {
  throw new Error("home line is whitespace-only; Dad has a trick to deny");
}
// Revised after the first local run (157/200): the dish, the trick,
// and the denial are all in place, so leave the wording untouched
// and harden the writer. Guard the two load-bearing details — the
// ginger-scallion water going into the filling, and the juice on
// the chin as proof — and reject leading/trailing whitespace, tabs,
// or double spaces so the recipe-card line stays clean to read.
if (homeLine !== homeLine.trim()) {
  throw new Error("home line must not start or end with whitespace");
}
if (homeLine.includes("\t") || homeLine.includes("  ")) {
  throw new Error("home line must use single spaces, no tabs");
}
if (!homeLine.includes("ginger-scallion water") || !homeLine.endsWith("chin.")) {
  throw new Error("home line must keep the trick and the chin-juice proof");
}

const homeOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(homeOutDir, { recursive: true });
const homeEntryPath = join(homeOutDir, "entry.txt");
writeFileSync(homeEntryPath, homeLine, "utf8");
chmodSync(homeEntryPath, 0o644);
console.log(`${homeLine} (${homeCount}/${homeLimit} characters)`);
