import "server-only";

import assistantsJson from "../../../content/explore/data/assistants.json";
import glossaryJson from "../../../content/explore/data/glossary.json";
import milestonesJson from "../../../content/explore/data/milestones.json";
import modelsJson from "../../../content/explore/data/models.json";
import papersJson from "../../../content/explore/data/papers.json";
import toolsJson from "../../../content/explore/data/tools.json";
import topicsJson from "../../../content/explore/data/topics.json";
import updatesJson from "../../../content/explore/data/updates.json";
import type {
  Assistant, Capability, Category, Domain, Era, Layer, Milestone, Model, Paper, Term, Tool, Topic, TopicBody, Update,
} from "./types";

/**
 * Everything Explore knows. Server only: the files are large, so pages pass
 * the browser just what they show. Checked by scripts/build-explore.mjs.
 */
export const domains = topicsJson.domains as Domain[];
export const topics = topicsJson.topics as unknown as Topic[];
export const layers = toolsJson.layers as Layer[];
export const categories = toolsJson.categories as Category[];
export const tools = toolsJson.tools as unknown as Tool[];
export const toolsCheckedAt = toolsJson.checkedAt;
export const assistants = assistantsJson.assistants as unknown as Assistant[];
export const capabilities = assistantsJson.capabilities as Capability[];
export const assistantsCheckedAt = assistantsJson.checkedAt;
/** Newest first. */
export const models = modelsJson as unknown as Model[];
export const glossary = glossaryJson as Term[];
export const eras = milestonesJson.eras as Era[];
/** Oldest first. */
export const milestones = milestonesJson.milestones as unknown as Milestone[];
/** Newest first. */
export const updates = updatesJson as unknown as Update[];

const byId = <T extends { id: string }>(list: T[]) => new Map(list.map((item) => [item.id, item]));
export const topicById = byId(topics);
export const toolById = byId(tools);
export const assistantById = byId(assistants);
export const modelById = byId(models);
export const paperById = byId(papersJson as unknown as Paper[]);
export const categoryById = byId(categories);
export const domainById = byId(domains);

export const writtenTopics = topics.filter((topic) => topic.written);

/** A topic's text at all three depths, or null when it isn't written yet. */
export async function loadTopic(id: string): Promise<TopicBody | null> {
  if (!topicById.get(id)?.written) return null;
  const body = await import(`@/generated/explore/topics/${id}.json`);
  return body.default as TopicBody;
}

/** Tools that put a topic into practice: the ones still alive, at most `limit`. */
export function toolsForTopic(id: string, limit: number): Tool[] {
  return tools
    .filter((tool) => tool.status === "active" && tool.topics.includes(id))
    .sort((a, b) => a.topics.indexOf(id) - b.topics.indexOf(id))
    .slice(0, limit);
}
