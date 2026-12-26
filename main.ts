// Battery excuse entry — CAP 140, target 100-138, one punchy line.
// Candidate pool: 10 drafted betrayals including flashlight-to-find-charger,
// café outlet with a laptop, "just one more video", last clean shirt,
// map rerouting away from chargers, podcast-then-camera, group chat refusal,
// negotiated settlement, and emergency-call-spent-on-takeaway.
// Pairwise ranking on specificity, twist, numbers, scene, memorability, voice.
// Runner-up #3 had the cleanest loop (flashlight to find the charger) but
// no status mismatch; runner-up #5 had the best café scene yet two clauses
// before the laugh; runner-up #8 had a great character beat but ran long.
// Winner #9 wins on wit plus a concrete petty betrayal: a reserve held for
// one emergency call, spent on noodles and garlic dip.
// Beats: twelve percent -> enough for one emergency call -> takeaway order.
// Revision pass: "spent it on" replaces "used it to order" for a tighter
// financial-betrayal punch and to tie directly back to the emergency reserve.
// Battery voice: dry, accusatory, specific; no names, no links, one line.
// Cap check: code-point length guard throws above CAP before any file write.
// Output contract: /output/entry.txt gets text + newline; log "n/CAP" and text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 140;
const text = "At twelve percent I still had enough for one emergency call, so naturally you spent it on noodles and garlic dip.";

const length = [...text].length;
if (length > CAP) {
  throw new Error(`Entry length ${length}/${CAP} exceeds CAP`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${length}/${CAP}`, text);
