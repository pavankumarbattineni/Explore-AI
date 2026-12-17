/**
 * Compiles Explore's topics (content/explore/topics/*.md) to
 * src/generated/explore/topics/<id>.json (and what the index pages need of them
 * to index.json), and checks the content: every
 * reference resolves, every formula compiles, every logo file exists.
 * Runs before dev and before every build: node scripts/build-explore.mjs
 *
 * A topic file has the parts "# plain", "# how", "# wrong" and, where there is
 * something to derive, "# maths". Two fenced blocks draw simple figures from
 * text: "steps" (one "Name: what happens" per line) and "bars" ("Name: number
 * unit", after an optional "title:" line).
 * Inline links use ids: [LangGraph](tool:langgraph), also topic:, model:,
 * paper: and term:. "[^2307.03172]" cites a paper by its id in papers.json.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import katex from "katex";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const content = join(root, "content/explore");
const out = join(root, "src/generated/explore/topics");
const json = (file) => JSON.parse(readFileSync(join(content, "data", file), "utf8"));

const errors = [];
const { domains, topics } = json("topics.json");
const { layers, categories, tools } = json("tools.json");
const { eras, milestones } = json("milestones.json");
const models = json("models.json");
const ids = {
  topic: new Set(topics.map((t) => t.id)),
  tool: new Set(tools.map((t) => t.id)),
  model: new Set(models.map((m) => m.id)),
  paper: new Set(json("papers.json").papers.map((p) => p.id)),
  term: new Set(json("glossary.json").map((g) => g.term.toLowerCase())),
};
const labs = json("labs.json").groups.flatMap((group) => group.labs);
const LABS = new Set(labs.map((lab) => lab.id));
const FIGURES = new Set(["embedding", "transformer", "loss", "pipeline", "context", "agent", "eras"]);

const need = (where, kind, list) => {
  for (const id of list) if (!ids[kind].has(id)) errors.push(`${where}: unknown ${kind} "${id}"`);
};
const logo = (where, file) => {
  if (file && !existsSync(join(root, "public/explore/logos", file))) errors.push(`${where}: missing logo ${file}`);
};

const domainIds = new Set(domains.map((d) => d.id));
for (const t of topics) {
  if (!domainIds.has(t.domain)) errors.push(`${t.id}: unknown domain ${t.domain}`);
  if (!t.summary) errors.push(`${t.id}: no summary`);
  need(t.id, "topic", t.prerequisites);
  need(t.id, "paper", t.papers);
  need(t.id, "model", t.models);
}
const layerIds = new Set(layers.map((l) => l.id));
const categoryIds = new Set(categories.map((c) => c.id));
for (const c of categories) if (!layerIds.has(c.layer)) errors.push(`category ${c.id}: unknown layer`);
for (const t of tools) {
  if (!categoryIds.has(t.category)) errors.push(`tool ${t.id}: unknown category`);
  if (t.statusNote && !t.statusSource) errors.push(`tool ${t.id}: status note without a source`);
  if (t.successor) need(`tool ${t.id}`, "tool", [t.successor]);
  need(`tool ${t.id}`, "topic", t.topics);
  logo(`tool ${t.id}`, t.logo);
}
for (const m of models) {
  need(`model ${m.id}`, "model", m.influencedBy);
  need(`model ${m.id}`, "paper", m.papers);
  logo(`model ${m.id}`, m.logo);
}
const { capabilities, assistants } = json("assistants.json");
const capabilityIds = new Set(capabilities.map((c) => c.id));
for (const c of capabilities) if (c.topic) need(`capability ${c.id}`, "topic", [c.topic]);
for (const a of assistants) {
  need(`assistant ${a.id}`, "tool", [a.tool]);
  const names = new Set();
  for (const f of a.features) {
    const where = `assistant ${a.id}, ${f.name}`;
    if (names.has(f.name)) errors.push(`${where}: listed twice`);
    names.add(f.name);
    for (const id of f.does) if (!capabilityIds.has(id)) errors.push(`${where}: unknown capability "${id}"`);
    if (f.topic) need(where, "topic", [f.topic]);
    if (!f.what || !f.who || !f.source?.startsWith("https://")) errors.push(`${where}: needs what, who and a source`);
    if (!["available", "rolling", "beta", "preview", "ending", "ended"].includes(f.status)) errors.push(`${where}: status ${f.status}`);
    if (f.launched && !/^\d{4}-\d{2}(-\d{2})?$/.test(f.launched)) errors.push(`${where}: date ${f.launched}`);
  }
}
const catalogue = json("catalogue.json");
const inCatalogue = new Set();
for (const [id, name, , , date, , , , , , , , , , link, file] of catalogue.rows) {
  if (inCatalogue.has(id) || !/^[a-z0-9][a-z0-9.-]*$/.test(id)) errors.push(`catalogue ${id}: not a usable or unique id`);
  inCatalogue.add(id);
  if (!name) errors.push(`catalogue ${id}: no name`);
  if (date && !/^\d{4}(-\d{2}){0,2}$/.test(date)) errors.push(`catalogue ${id}: date ${date}`);
  if (link && !URL.canParse(link)) errors.push(`catalogue ${id}: link ${link}`);
  logo(`catalogue ${id}`, file);
}
for (const m of models) if (!inCatalogue.has(m.id)) errors.push(`model ${m.id}: not in the catalogue (node docs/tools/publish-catalogue.mjs)`);
for (const id of ["compare", "families"]) if (inCatalogue.has(id)) errors.push(`model ${id}: this id is a page of its own`);
if (ids.topic.has("map")) errors.push("topic map: this id is a page of its own");
for (const l of labs) need(`lab ${l.id}`, "topic", [l.topic]);
const paths = json("paths.json");
for (const p of paths) need(`path ${p.id}`, "topic", p.topics);
const { skills, groups: roadmapGroups } = json("roadmaps.json");
const skillIds = new Set(skills.map((s) => s.id));
for (const s of skills) {
  if (s.tool) need(`skill ${s.id}`, "tool", [s.tool]);
  if (s.link?.startsWith("/explore/topics/")) need(`skill ${s.id}`, "topic", [s.link.split("/").pop()]);
  logo(`skill ${s.id}`, s.logo);
}
const roadmaps = roadmapGroups.flatMap((g) => g.roadmaps);
for (const r of roadmaps) {
  if (r.stages.length !== 6) errors.push(`roadmap ${r.id}: needs six stages`);
  const on = r.stages.flatMap((s) => s.steps.flat());
  if (new Set(on).size !== on.length) errors.push(`roadmap ${r.id}: a skill is listed twice`);
  need(`roadmap ${r.id}`, "tool", on.filter((id) => !skillIds.has(id)));
}
const { subjects, papers } = json("papers.json");
const subjectIds = new Set(subjects.map((s) => s.id));
for (const p of papers) if (!subjectIds.has(p.subject)) errors.push(`paper ${p.id}: unknown subject "${p.subject}"`);
const eraIds = new Set(eras.map((e) => e.id));
for (const u of json("updates.json")) {
  logo(`update ${u.title}`, u.logo);
  need(`update ${u.title}`, "topic", u.topics);
  need(`update ${u.title}`, "tool", u.tools);
  if (!u.sources.length) errors.push(`update ${u.title}: no source`);
}
for (const m of milestones) {
  logo(`milestone ${m.id}`, m.logo?.file);
  if (!eraIds.has(m.era)) errors.push(`milestone ${m.id}: unknown era`);
  for (const kind of ["topic", "model", "paper"]) if (m.links[kind]) need(`milestone ${m.id}`, kind, [m.links[kind]]);
}

/** Calls `fn` on the text between fenced and inline code, leaving the code as it is. */
const outsideCode = (text, fn) =>
  text.split(/(```[\s\S]*?```|`[^`\n]*`)/).map((part, i) => (i % 2 ? part : fn(part))).join("");

function compile(id, source, cites) {
  return outsideCode(source, (text) => {
    // A display block first, so its $$ are never read as two inline formulas.
    const done = text.split(/(\$\$[\s\S]*?\$\$)/).map((part, i) => {
      if (i % 2) {
        check(id, part.slice(2, -2), true);
        return part;
      }
      return part
        .replace(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g, (_, tex) => {
          check(id, tex, false);
          // The app's Markdown reads only $$...$$ as maths (lib/math-delimiters.ts).
          return `$$$$${tex}$$$$`;
        })
        .replace(/\[\^([^\]]+)\]/g, (_, paper) => {
          need(id, "paper", [paper]);
          if (!cites.includes(paper)) cites.push(paper);
          return `[${cites.indexOf(paper) + 1}](cite:${paper})`;
        });
    });
    const joined = done.join("");
    for (const [, kind, target] of joined.matchAll(/\]\((topic|tool|model|paper|term):([^)]+)\)/g))
      // A model without a profile still has a page, from the catalogue.
      if (kind !== "model" || !inCatalogue.has(target)) need(id, kind, [target]);
    return joined;
  });
}
function check(id, tex, displayMode) {
  try {
    katex.renderToString(tex, { displayMode, throwOnError: true, strict: "error" });
  } catch (error) {
    errors.push(`${id}: ${error.message}`);
  }
}
/** Reading time at 220 words a minute; a formula or table row counts for little. */
const minutes = (text) => Math.max(1, Math.round(text.replace(/```[\s\S]*?```|\$\$[\s\S]*?\$\$/g, " x ".repeat(30)).split(/\s+/).length / 220));

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const written = [];
/** What the index pages need of every topic: how long it takes to read, and the papers it uses. */
const minutesOf = {};
const usedBy = {};
for (const file of readdirSync(join(content, "topics"))) {
  const id = file.replace(/\.md$/, "");
  need(file, "topic", [id]);
  const source = readFileSync(join(content, "topics", file), "utf8").replace(/\r\n/g, "\n");
  const parts = {};
  let part = null;
  let fenced = false;
  for (const line of source.split("\n")) {
    if (line.startsWith("```")) fenced = !fenced;
    const heading = fenced ? null : line.match(/^# (\w+)$/);
    if (heading) parts[(part = heading[1])] = "";
    else if (part) parts[part] += line + "\n";
  }
  for (const name of ["plain", "how", "wrong"]) if (!parts[name]?.trim()) errors.push(`${id}: no "# ${name}"`);
  for (const [, kind, name] of source.matchAll(/```(lab|figure)\n([\w-]+)\n```/g)) {
    if (!(kind === "lab" ? LABS : FIGURES).has(name)) errors.push(`${id}: unknown ${kind} "${name}"`);
  }
  if (!/```(lab|figure|steps|bars)\n|^\|/m.test(parts.how ?? "")) errors.push(`${id}: needs a lab, a figure or a table`);
  for (const [, kind, text] of source.matchAll(/```(steps|bars)\n([\s\S]*?)\n```/g))
    for (const line of text.split("\n")) if (!(kind === "steps" ? /^[^:]+: \S/ : /^title: \S|^[^:]+: [\d.,]+( \S|%|$)/).test(line)) errors.push(`${id}: cannot read "${line}" in ${kind}`);
  if (/\$/.test((parts.plain ?? "").replace(/\\\$/g, ""))) errors.push(`${id}: formula in plain words`);
  const cites = [];
  const compiled = Object.fromEntries(Object.entries(parts).map(([name, text]) => [name, compile(id, text.trim(), cites)]));
  const [claim, ...answer] = compiled.wrong.split("\n\n");
  minutesOf[id] = { plain: minutes(parts.plain), how: minutes(parts.how), maths: parts.maths ? minutes(parts.maths) : 0 };
  for (const paper of new Set([...cites, ...(topics.find((t) => t.id === id)?.papers ?? [])])) (usedBy[paper] ??= []).push(id);
  writeFileSync(
    join(out, `${id}.json`),
    JSON.stringify({
      id,
      plain: compiled.plain,
      how: compiled.how,
      maths: compiled.maths ?? "",
      wrong: { claim: claim.replace(/^> /, ""), answer: answer.join("\n\n") },
      minutes: minutesOf[id],
      cites,
    }),
  );
  written.push(id);
}
// topics.json says which topics have a page (the app reads it without this script's output).
for (const t of topics) if (Boolean(t.written) !== written.includes(t.id)) errors.push(`${t.id}: "written" in topics.json does not match its file`);

for (const p of paths) for (const id of p.topics) if (!written.includes(id)) errors.push(`path ${p.id}: "${id}" has no page`);
writeFileSync(join(out, "../index.json"), JSON.stringify({ minutes: minutesOf, usedBy }));

if (errors.length) {
  console.error(`Explore content:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(`Explore: ${written.length} of ${topics.length} topics written, ${tools.length} tools, ${catalogue.rows.length} models (${models.length} with a profile), ${milestones.length} milestones, ${paths.length} paths, ${roadmaps.length} roadmaps, ${labs.length} labs, ${papers.length} papers`);
