/**
 * Known answers for Explore's labs (src/lib/explore/labs), and for the worked
 * numbers the topics quote. Runs before every build.
 * Run on its own: node scripts/check-explore-labs.mjs
 */
import { build } from "esbuild";
import assert from "node:assert/strict";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = await build({
  stdin: {
    contents: ["attention", "tokenizer", "kv-cache", "decoding", "preference"].map((id) => `export * from "./${id}";`).join("\n"),
    resolveDir: join(root, "src/lib/explore/labs"),
  },
  bundle: true,
  format: "esm",
  platform: "node",
  write: false,
  logLevel: "silent",
});
const lab = await import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));
const near = (actual, expected, within = 0.005) => assert.ok(Math.abs(actual - expected) <= within, `${actual} is not ${expected}`);
const sum = (list) => list.reduce((a, b) => a + b, 0);

// Attention: shares add up to 1, later tokens get exactly nothing, and the story holds.
for (const sentence of lab.SENTENCES)
  for (const head of lab.HEADS) {
    const { weights } = lab.attend(sentence.states, head, { masked: true, scaled: true });
    weights.forEach((row, i) => {
      near(sum(row), 1, 1e-9);
      row.forEach((weight, j) => j > i && assert.equal(weight, 0));
    });
  }
const [cup, book] = lab.SENTENCES;
const it = lab.attend(cup.states, lab.HEADS[0], { masked: true, scaled: true }).weights[4];
assert.ok(it[1] > 0.9, "'it' attends to 'cup'");
assert.ok(lab.attend(cup.states, lab.HEADS[0], { masked: true, scaled: false }).weights[4][1] > 0.99, "unscaled saturates");
const her = lab.attend(book.states, lab.HEADS[0], { masked: true, scaled: true }).weights[3];
near(her[0], her[2], 1e-9); // "her": Maria or Sam? This toy can't tell.

// Tokenizer: the textbook example, and nothing is ever lost.
const merges = lab.learnMerges("low low lower", 3);
assert.deepEqual(merges.map((m) => m.join("")), ["\u2581l", "\u2581lo", "\u2581low"]);
assert.deepEqual(lab.encode("lower", merges), ["\u2581low", "e", "r"]);
const all = lab.learnMerges(lab.TRAINING_TEXT, 60);
for (const text of ["the newest table", "quixotic zebra é 日本", ""]) assert.equal(lab.decode(lab.encode(text, all)), text);

// KV cache: the numbers in kv-cache.md.
const shape = { layers: 32, kvHeads: 8, headSize: 128, tokens: 131072, requests: 1, bits: 16 };
assert.equal(lab.cacheBytes(shape), 17179869184);
assert.equal(lab.formatBytes(lab.cacheBytes(shape)), "16 GiB");
assert.equal(lab.formatBytes(lab.cacheBytes({ ...shape, kvHeads: 32 })), "64 GiB");

// Decoding: the table in decoding.md, then each cut.
const three = [2, 1, 0].map((logit, i) => ({ token: "abc"[i], logit }));
const open = { temperature: 1, topK: 99, topP: 1, minP: 0 };
for (const [temperature, expected] of [[0.5, [0.87, 0.12, 0.02]], [1, [0.67, 0.24, 0.09]], [2, [0.51, 0.31, 0.19]]])
  lab.choices(three, { ...open, temperature }).forEach((c, i) => near(c.probability, expected[i]));
const kept = (settings) => lab.choices(three, { ...open, ...settings }).filter((c) => c.share > 0).length;
near(lab.choices(three, { ...open, temperature: 0 })[0].share, 1, 1e-9);
assert.equal(kept({ topK: 2 }), 2);
assert.equal(kept({ topP: 0.6 }), 1);
assert.equal(kept({ topP: 0.7 }), 2);
assert.equal(kept({ minP: 0.2 }), 2);
assert.equal(lab.pick(lab.choices(three, open), 0), "a");
assert.equal(lab.pick(lab.choices(three, open), 0.9999), "c");

// DPO: starts at ln 2, and a step lowers the loss.
near(lab.dpo(0, 0, 0.1).loss, Math.LN2, 1e-12);
const [w, l] = lab.step(0, 0, 0.5);
assert.ok(lab.dpo(w, l, 0.5).loss < Math.LN2 && w > 0 && l < 0);
assert.ok(Number.isFinite(lab.dpo(-5000, 5000, 1).loss));

// Worked numbers in the topics.
near((12 * 96 * 12288 ** 2) / 1e9, 173.9, 0.06);
near(Math.log(50257), 10.82);
near(6 * 7e10 * 1.4e12 / 1e23, 5.88, 0.001);
near(0.95 ** 20, 0.36);
near((0.95 + 0.05 * 0.9 * 0.95) ** 20, 0.86);
near(0.8 ** 5, 0.33);

console.log("Explore labs: known answers hold");
