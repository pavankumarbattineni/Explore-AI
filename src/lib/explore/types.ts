export type Maturity = "historical" | "established" | "active" | "emerging";
export type Depth = "plain" | "how" | "maths";

export interface Domain {
  id: string;
  title: string;
  summary: string;
}
export interface Topic {
  id: string;
  title: string;
  summary: string;
  domain: string;
  maturity: Maturity;
  prerequisites: string[];
  papers: string[];
  models: string[];
  /** Has a page. Other topics are listed as coming later. */
  written?: boolean;
}
/** A compiled topic (scripts/build-explore.mjs). */
export interface TopicBody {
  id: string;
  plain: string;
  how: string;
  /** Empty when there is nothing to derive. */
  maths: string;
  wrong: { claim: string; answer: string };
  minutes: Record<Depth, number>;
  /** Paper ids, in the order the text cites them. */
  cites: string[];
}

export interface Layer {
  id: string;
  title: string;
}
export interface Category {
  id: string;
  title: string;
  layer: string;
  summary: string;
}
export type ToolStatus = "active" | "maintenance" | "superseded" | "archived" | "retired" | "historical";
export type Openness =
  | "open-source"
  | "open-core"
  | "source-available"
  | "proprietary"
  | "open-standard"
  | "open-data"
  | "unclear";
export interface Tool {
  id: string;
  name: string;
  maker: string;
  category: string;
  openness: Openness;
  license?: string;
  what: string;
  topics: string[];
  website?: string;
  repo?: string;
  status: ToolStatus;
  statusNote?: string;
  statusSource?: string;
  successor?: string;
  /** A file in public/explore/logos. */
  logo?: string | null;
}

export interface Model {
  id: string;
  name: string;
  developer: string;
  country?: string;
  /** YYYY, YYYY-MM or YYYY-MM-DD. */
  date: string;
  family: string;
  category: string;
  architecture: string;
  significance: string;
  limitations: string;
  params?: number;
  activeParams?: number;
  access: string;
  influencedBy: string[];
  papers: string[];
  link?: string;
  logo?: string;
}

export interface Paper {
  id: string;
  title: string;
  published: string;
  authors: string[];
  url: string;
  /** A Subject's id. */
  subject: string;
}
export interface Subject {
  id: string;
  title: string;
}
export interface Lab {
  id: string;
  title: string;
  question: string;
  /** What you do in it. */
  what: string;
  topic: string;
}
export interface LabGroup {
  id: string;
  title: string;
  labs: Lab[];
}
/** Topics in the order to read them, for one kind of reader. */
export interface LearningPath {
  id: string;
  title: string;
  audience: string;
  /** What you can do afterwards. */
  outcome: string;
  topics: string[];
}
/** One thing to learn on a roadmap: a product with a mark, or an idea without one. */
export interface Skill {
  id: string;
  name: string;
  logo?: string | null;
  /** A page here, or the product's own site. Some skills have neither. */
  link?: string;
}
export interface Roadmap {
  id: string;
  title: string;
  /** Other names for the job, in lower case, for the search. */
  aliases: string;
  /** What to have made by the end. */
  goal: string;
  /** Always six. Each step is one skill, or several to choose one from. */
  stages: { title: string; steps: Skill[][] }[];
}
export interface RoadmapGroup {
  id: string;
  title: string;
  roadmaps: Roadmap[];
}
export interface Term {
  term: string;
  definition: string;
  topic: string | null;
}

export interface Era {
  id: string;
  title: string;
  /** null: no start, or no end yet. */
  from: number | null;
  to: number | null;
  /** Models the catalogue records for these years. */
  models: number;
}
export type Thread = "attention" | "experts" | "reinforcement" | "scaling";
export interface Milestone {
  id: string;
  date: string;
  era: string;
  kind: "idea" | "model" | "system" | "society";
  title: string;
  what: string;
  why: string;
  enabled: string;
  threads: Thread[];
  links: { topic?: string; model?: string; paper?: string; url?: string };
  /** Whose work it was, when no model in `links` says so. */
  logo?: { file: string; name: string };
}
export interface Update {
  date: string;
  kind: string;
  title: string;
  summary: string;
  why: string;
  status: "announced" | "independent";
  sources: string[];
  topics: string[];
  tools: string[];
  logo: string | null;
}
export type FeatureStatus = "available" | "rolling" | "beta" | "preview" | "ending" | "ended";
/** Something people compare assistants on, such as "Works your computer". */
export interface Capability {
  id: string;
  title: string;
  topic: string | null;
}
export interface Feature {
  name: string;
  /** Capability ids; empty when it fits none of the compared ones. */
  does: string[];
  what: string;
  who: string;
  status: FeatureStatus;
  /** First public version: YYYY-MM or YYYY-MM-DD, or empty when we found no date. */
  launched: string;
  source: string;
  /** For a feature without a capability. */
  topic?: string;
}
export interface Assistant {
  id: string;
  /** Its entry in the tools, which has the maker and the logo. */
  tool: string;
  name: string;
  about: string;
  plans: string;
  /** The maker's own list of changes. */
  notes: string;
  features: Feature[];
}

/** One record of the full list of models: facts only, from Epoch AI's dataset. */
export interface CatalogueModel {
  /** The profile's id when the model has one. */
  id: string;
  name: string;
  /** Empty when the source names nobody. */
  developer: string;
  country: string;
  /** YYYY, YYYY-MM, YYYY-MM-DD or empty. */
  date: string;
  domains: string[];
  tasks: string[];
  params: number | null;
  activeParams: number | null;
  /** Training compute in floating-point operations. */
  compute: number | null;
  access: string;
  /** The model it was made from, as the source writes it. */
  base: string;
  citations: number | null;
  confidence: string;
  link: string;
  logo: string | null;
}
