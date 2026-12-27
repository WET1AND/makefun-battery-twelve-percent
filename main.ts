// Battery2 — CAP 140, aim 50-120, one-line excuse for dying at 12 percent.
// Candidate pool of 10: flat-pack livestream, "basically full" strike,
// charger in the other bag, oven-light check, "wait till you see this",
// ninth photo of the same pigeon, "12% isn't a boundary", a complaint you
// can't afford to read, unread "haha" texts, and a silent sink re-grout video.
// Pairwise ranking on freshness, structure, absurdity, and punch density.
// Runner-up #2 ("wait till you see this") was painfully relatable but too
// conventional, and its build-up spent half the line on sentiment.
// Runner-up #3 ("check if the oven light was on") had a lovely petty detail
// yet echoed the v1 "reserved for an emergency, spent on X" structure.
// Runner-up #4 (flat-pack livestream) was specific but had no battery voice.
// Winner #1 wins by flipping agency: the phone isn't drained, it refuses.
// Beats: twelve percent isn't empty -> refusal -> ninth photo of one pigeon.
// No emergency call, no noodles, no charger hunt; absurd and title-sharp.
// Revision pass: front-load "Twelve percent isn't empty" as a hook and cut
// "got tired of" and "quietly resigned" for a blunt, punchier refusal.
// Plain JS with node:fs; code-point guard throws above CAP before any write.
// Output contract: /output/entry.txt gets text + newline; log "n/CAP" and text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 140;
const text = "Twelve percent isn't empty—I just refused to power the ninth photo of the same pigeon.";

const length = [...text].length;
if (length > CAP) {
  throw new Error(`Entry length ${length}/${CAP} exceeds CAP`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${length}/${CAP}`, text);
