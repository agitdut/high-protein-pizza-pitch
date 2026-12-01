// high-protein-pizza-pitch — writes one short pitch for the 1 kg
// high-protein pizza to /output/entry.txt (make.fun bounty
// u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0).
// Node 22, stdlib only, no clock / random / network / env: fully
// deterministic, two runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

// Protein math (per 100 g, rounded): Greek yogurt 10 g, flour 10 g,
// mozzarella 20 g, parmesan 37 g, grilled chicken 31 g.
// 350 g yogurt (35) + 250 g flour (25) + 120 g mozzarella (24)
// + 30 g parmesan (11) + 120 g chicken (37) = ~132 g protein, so the
// pitch says "130 grams" — a rounded, believable total, not an
// inflated one. Weight check: dough 600 g + sauce 80 g + cheese
// 150 g + chicken 120 g + peppers 50 g = 1,000 g total.
const PITCH =
  "One kilo of pizza, 130 grams of protein, zero compromise. " +
  "Start with a two-ingredient dough \u2014 350g Greek yogurt kneaded " +
  "into 250g flour \u2014 rolled thin and baked at 220\u00b0C until the " +
  "edges blister. Spread 80g of tomato passata, scatter 120g of " +
  "mozzarella and 30g of parmesan, then top with 120g of sliced " +
  "grilled chicken and sweet peppers. It comes out of a home oven " +
  "in 15 minutes: a crisp, chewy crust, bubbling cheese pulling " +
  "in strings, smoky chicken in every bite. One pizza, one tray, " +
  "dinner for two \u2014 or a very happy one.";

function main(): void {
  const outDir = "/output";
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(`${outDir}/entry.txt`, PITCH, "utf8");
  } catch {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", PITCH, "utf8");
  }
}

main();
