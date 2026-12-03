// The Router's Alibi
// Entry program: one line, in the WiFi router's own voice, excusing why it
// dropped the connection at the worst possible moment. Checks the gate
// (1..140 chars, UTF-8, not blank, one line) and writes /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;
const SAFE_CHARS = 128; // margin under the gate's cap

// Pass 1 candidates, ranked against the brief: router's excuse for the drop,
// a real swerve, a person with a flimsy excuse, fresh, no setup needed.
const candidates: { text: string; note: string }[] = [
  {
    text: "Look, the interview was going great, and if you got that job you'd move, and I'm not ready to be someone else's router.",
    note: "jealous-router personality, worst moment, swerve at the end",
  },
  {
    text: "I didn't drop you, I saw you typing 'I love you too' and gave you a second to really think about it.",
    note: "good swerve, protective personality",
  },
  {
    text: "I held perfectly until you said 'can everyone see my screen?' and, frankly, I panicked.",
    note: "relatable, smaller turn",
  },
  {
    text: "Sorry, the microwave said something about you and I had to step outside.",
    note: "fresh, but the drop moment is not the worst one",
  },
  {
    text: "You were one kill from winning, and I've seen what you're like when you win.",
    note: "punchy, personality, slightly generic gamer joke",
  },
];

// Pass 2, after re-reading the brief: criterion 1 needs the drop to be explicit,
// so the line now opens by owning it ("Yes, I dropped your video interview"),
// which also removes the setup a reader had to infer (criterion 5).
const revised =
  "Yes, I dropped your video interview, but if you got that job you'd move out, and I'm just not ready to be someone else's router.";

const chosen = revised;

function checkEntry(text: string): void {
  const len = [...text].length;
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (len > SAFE_CHARS || len > MAX_CHARS) throw new Error(`entry is ${len} chars, over ${SAFE_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("entry is more than one line");
  if (/https?:|www\./i.test(text)) throw new Error("entry must hold no links");
}

checkEntry(chosen);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), chosen, "utf8");
console.log(`wrote ${[...chosen].length} chars: ${chosen}`);
