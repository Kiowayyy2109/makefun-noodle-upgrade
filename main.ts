// One Instant Noodle Pack, One Genius Upgrade
// u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993
//
// Writes one sentence (max 180 characters) to /output/entry.txt: the single
// best upgrade for a packet of instant noodles — one spoonful of chili crisp
// stirred into the broth. One jar, one stir, and the flat soup blooms smoky,
// garlicky and crackling-hot under a red oil slick: a noodle-bar bowl.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Stir one spoonful of chili crisp into the broth and the flat soup blooms smoky, garlicky and crackling-hot, its red oil slick turning cheap noodles into a noodle-bar bowl.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 180
// characters, not only whitespace, and the brief requires exactly one
// sentence naming a single upgrade.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-180 range`);
}
if (!/\S/.test(LINE)) {
  throw new Error("line is only whitespace");
}
const terminators = LINE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !/[.!?]$/.test(LINE.trim())) {
  throw new Error("line is not exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
