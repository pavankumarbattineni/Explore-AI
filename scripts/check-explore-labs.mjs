/**
 * Known answers for Explore's labs (src/lib/explore/labs), and for the worked
 * numbers the topics quote. Runs before every build.
 * Run on its own: node scripts/check-explore-labs.mjs
 */
import { build } from "esbuild";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const labs = join(root, "src/lib/explore/labs");
const out = await build({
  stdin: {
    contents: readdirSync(labs).map((file) => `export * from "./${file}";`).join("\n"),
    resolveDir: labs,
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

// Playground: no straight line separates four corners; one hidden layer does.
const taught = (shape, layers, width, steps = 600) => {
  const data = lab.points(shape);
  let net = lab.createNet(layers, width);
  for (let i = 0; i < steps; i++) net = lab.trainNet(net, data);
  return lab.accuracy(net, data);
};
assert.ok(taught("line", 0, 1) > 0.97);
assert.ok(taught("xor", 0, 1) < 0.75);
assert.ok(taught("xor", 1, 4) > 0.97);
assert.ok(taught("circle", 1, 4) > 0.97);

// Backpropagation: the example in backpropagation.md.
assert.deepEqual(lab.passes(-2, 5, -4), { q: 3, f: -12, dq: -4, dx: -4, dy: -4, dz: 3 });

// Convolution: an even area has no edges, a border has one, and sizes shrink as they should.
const edges = lab.convolve(lab.PICTURES.half, lab.FILTERS.vertical, 1);
assert.equal(edges.length, 8);
assert.deepEqual(edges[0], [0, 0, 0, 3, 3, 0, 0, 0]);
assert.ok(lab.convolve(lab.PICTURES.half, lab.FILTERS.horizontal, 1).flat().every((v) => v === 0));
assert.equal(lab.convolve(lab.PICTURES.seven, lab.FILTERS.blur, 2).length, 4);

// Position: equal places match fully; ALiBi takes off the slope per place.
near(lab.ropeScore(0, 1000), 1, 1e-12);
near(lab.ropeScore(7, 1000), lab.ropeScore(-7, 1000), 1e-12);
near(lab.alibiPenalty(8, 1 / 8), -1, 1e-12);

// Quantizer: the example in quantization.md, and an outlier hurts only its own group.
near(lab.roundGroup([-1, 0.73, 2], 4)[1], 0.8, 1e-9);
const spiky = lab.weights(20);
assert.ok(lab.relativeError(spiky.slice(128), lab.quantize(spiky, 4, 512).slice(128)) > 3 * lab.relativeError(spiky.slice(128), lab.quantize(spiky, 4, 32).slice(128)));
assert.equal(lab.bitsPerWeight(4, 32), 4.5);

// LoRA: the count in lora.md; more rank never hurts, and full rank misses nothing.
assert.equal(lab.loraWeights(4096, 8), 65536);
const change = lab.idealChange();
const left = [1, 2, 3, 8, 16].map((rank) => lab.missing(change, lab.lowRank(change, rank)));
left.forEach((value, i) => i && assert.ok(value < left[i - 1]));
assert.ok(left[2] < 0.15 && left[4] < 1e-6);

// Scaling laws: Chinchilla's own budget gives Chinchilla.
near(lab.chinchilla(5.88e23).parameters / 1e9, 70, 0.1);
near(lab.chinchilla(5.88e23).tokens / 1e12, 1.4, 0.01);
assert.ok(lab.scalingLoss(70e9, 1.4e12) < lab.scalingLoss(175e9, 300e9));

// PPO: good actions stop at 1 + epsilon, mistakes are never clipped.
assert.deepEqual(lab.clipped(1.5, 2, 0.2), { value: 2.4, free: 3, slope: 0 });
assert.deepEqual(lab.clipped(1.5, -1, 0.2), { value: -1.5, free: -1.5, slope: -1 });
assert.equal(lab.clipped(0.5, -1, 0.2).slope, 0);

// GRPO: the groups in grpo.md, and equal answers teach nothing.
const two = lab.groupAdvantages([1, 1, 0, 0, 0, 0, 0, 0]);
near(two.advantages[0], 1.73);
near(two.advantages[7], -0.58);
assert.ok(lab.groupAdvantages(Array(8).fill(1)).advantages.every((a) => a === 0));
near(lab.mixedChance(0.5, 8), 0.99);

// Speculative decoding: the example in speculative-decoding.md.
near(lab.tokensPerRound(0.8, 4), 3.36);
near(lab.speedUp(0.8, 4, 0.1), 2.4);
assert.equal(lab.tokensPerRound(1, 4), 5);

// Word map: the sums on offer come out right.
for (const [a, b, c, expected] of [["king", "man", "woman", "queen"], ["Paris", "France", "Italy", "Rome"], ["sushi", "Japan", "Italy", "pasta"]])
  assert.equal(lab.nearest(lab.analogy(a, b, c), [a, b, c])[0].word, expected);
const map = lab.layout(lab.flatten().place);
for (const a of map) for (const b of map) if (a !== b) assert.ok(Math.abs(a.left - b.left) > lab.LABEL[0] - 1 || Math.abs(a.top - b.top) > lab.LABEL[1] - 1, `${a.word} covers ${b.word}`);

// Transformer X-ray: the published sizes of GPT-2 small and XL, to the last weight, and GPT-3.
const sizes = lab.GPT_MODELS.map(({ shape: s }) => lab.parameterCount(s));
assert.equal(sizes[0], 124439808);
assert.equal(sizes[1], 1557611200);
near(sizes[2] / 1e9, 175, 0.5);

// Training curve: starts at pure guessing, learns, and overfits when there is little text.
const school = (words, rate) => {
  const { train, held } = lab.lessons(words);
  const [model, random] = [lab.createModel(), lab.seeded(9)];
  const first = lab.averageLoss(model, train);
  for (let i = 0; i < 3000; i++) lab.learn(model, train, rate, 32, random);
  return { first, seen: lab.averageLoss(model, train), fresh: lab.averageLoss(model, held) };
};
const plenty = school(140, 0.1);
near(plenty.first, Math.log(27), 0.05);
assert.ok(plenty.seen < 2.1 && plenty.fresh < 2.5, JSON.stringify(plenty));
const little = school(20, 0.1);
assert.ok(little.seen < 1 && little.fresh > 3.5, JSON.stringify(little));

// Experts: every token gets exactly k, shares add to 1, and balancing evens out the load.
for (const k of [1, 2, 4]) {
  const { tokens, load } = lab.route(k, 0.5);
  tokens.forEach((row) => { near(sum(row), 1, 1e-9); assert.equal(row.filter(Boolean).length, k); });
  assert.equal(sum(load), lab.MOE_TOKENS.length * k);
}
assert.ok(lab.route(2, 0).wait > 1.8 && lab.route(2, 1).wait < 1.8, `${lab.route(2, 0).wait} ${lab.route(2, 1).wait}`);

// Diffusion: enough steps land on the shape, few don't; guidance obeys the prompt.
const final = (steps, guidance, subject) => lab.landed(lab.denoise(steps, guidance, subject, 1).at(-1), subject);
assert.ok(final(50, 1, "any") > 0.9, `${final(50, 1, "any")}`);
assert.ok(final(2, 1, "any") < 0.6, `${final(2, 1, "any")}`);
assert.ok(final(30, 1, "top") > 0.9 && final(30, 0, "top") < 0.65, `${final(30, 1, "top")} ${final(30, 0, "top")}`);
near(lab.kept(0), 1, 1e-12);
assert.ok(lab.kept(1) < 0.002);

// Parallelism: the 70B example in distributed-training.md.
const plan = { billions: 70, gpus: 16, memory: 80, slices: 1, sections: 1, shared: false };
assert.deepEqual([lab.place(plan).state, lab.place(plan).fewest, lab.place(plan).fits], [1120, 14, false]);
assert.deepEqual([lab.place({ ...plan, shared: true }).perGpu, lab.place({ ...plan, shared: true }).fits], [70, true]);
assert.equal(lab.place({ ...plan, slices: 8, sections: 4 }).copies, 0);

// Context budget: a change at the top loses the whole cache.
const prompt = [4, 12, 80, 1].map((size, i) => ({ id: `${i}`, name: "", size }));
assert.deepEqual([lab.requestCost(prompt, 0, 200).cached, lab.requestCost(prompt, 0, 200).cost], [0, 97]);
near(lab.requestCost(prompt, 3, 200).cost, 10.6, 1e-9);

// Retrieval: BM25 by hand for two one-word texts, and each search wins and fails where the lab says so.
near(lab.keywordScores("cat", [{ id: "a", text: "cat" }, { id: "b", text: "dog" }])[0], Math.log(2), 1e-9);
const first = (score, { label }) => { const s = score(label, lab.PASSAGES); const r = lab.ranking(s); return r.length && s[r[0]] > (s[r[1]] ?? 0) + 1e-9 ? lab.PASSAGES[r[0]].id : "none"; };
assert.deepEqual(lab.QUESTIONS.map((q) => [first(lab.keywordScores, q) === q.right, first(lab.meaningScores, q) === q.right]), [[false, true], [true, false], [false, true], [true, true]]);
for (const { label, right } of lab.QUESTIONS) {
  const lists = [lab.keywordScores, lab.meaningScores].map((score) => lab.ranking(score(label, lab.PASSAGES)));
  assert.ok(lab.ranking(lab.merge(lists, lab.PASSAGES.length)).slice(0, 2).some((i) => lab.PASSAGES[i].id === right), label);
}

// Agent: every run ends with a reason, and only the check catches the old price.
for (const misleading of [true, false])
  for (const verify of [true, false])
    for (let budget = 1; budget <= 8; budget++) {
      const trace = lab.traceFor({ misleading, verify, budget });
      assert.equal(trace.steps.at(-1).kind, "stops");
      assert.ok(trace.steps.filter((s) => s.kind === "calls").length <= budget);
      if (budget === 8) assert.equal(trace.correct, verify || !misleading);
    }

// Worked numbers in the topics.
near((12 * 96 * 12288 ** 2) / 1e9, 173.9, 0.06);
near(Math.log(50257), 10.82);
near(6 * 7e10 * 1.4e12 / 1e23, 5.88, 0.001);
near(0.95 ** 20, 0.36);
near((0.95 + 0.05 * 0.9 * 0.95) ** 20, 0.86);
near(0.8 ** 5, 0.33);

console.log("Explore labs: known answers hold");
