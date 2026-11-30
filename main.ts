// Donut Duel: The 1 kg High-Protein Recipe — make.fun,
// u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.
// Plain JavaScript in a .ts file (Node 22 runs it as-is). Stdlib only, no
// network, no clock, deterministic: the same text, byte for byte, every run.
//
// The recipe: 1 kg of high-protein flour, baker's percentages a pastry
// chef would trust (55% hydration from milk + eggs, 1% yeast, 1.2% salt,
// 10% sugar, 8% butter), timed steps, two toppings, three fail-proof tips.
// Final text is 987 characters, inside the gate's 1–1000 range.
// Optimisation round 1: cut the first draft from 1442 to 1333, then to
// 993 characters by tightening every line while keeping all six steps,
// both toppings and all three tips. Round 2: clearer poke test
// ("slow spring-back means ready") and a shorter drain line.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  '1 KG HIGH-PROTEIN DONUTS — pillowy inside, never greasy. 28 donuts, ~6 g protein each.\n' +
  '\n' +
  '1000 g high-protein flour · 450 ml warm milk (35–38°C) · 10 g instant yeast · 100 g sugar · 2 eggs · 80 g soft butter · 12 g salt\n' +
  '\n' +
  '1. Bloom yeast + a spoon of sugar in warm milk, 10 min, until foamy.\n' +
  '2. Mix flour, sugar, salt; add eggs and yeast milk. Knead 10–12 min until smooth (55% hydration).\n' +
  '3. Knead in butter; knead 8 min more to windowpane. Rest 10 min — strong flour needs the pause.\n' +
  '4. Proof 60–90 min at 24–27°C until doubled.\n' +
  '5. Roll 1.5 cm, cut 9 cm rings, proof 30–40 min; poke — slow spring-back means ready.\n' +
  '6. Fry 175–180°C, 60–90 sec a side, until golden. Drain on a rack.\n' +
  '\n' +
  'TOPPINGS: Glaze — 150 g icing sugar + 3 tbsp milk; dip warm. Cinnamon sugar — 100 g sugar + 2 tsp cinnamon; toss warm.\n' +
  '\n' +
  'TIPS: 1) Oil below 170°C soaks in — hold 175–180°C with a thermometer. 2) Under-proofed stays dense — wait for doubled + slow poke-back. 3) Glaze warm, store airtight, never refrigerate.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
