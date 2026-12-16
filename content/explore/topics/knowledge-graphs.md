# plain
You know this wall from crime films: photos, notes, and between them red string. "Works for." "Was seen with." "Paid." Follow the string, and suddenly two people are connected who never appeared in the same report.

A **knowledge graph** is such a wall for computers. It doesn't store texts but *things* and the *relationships* between them: Marie Curie → discovered → polonium.

Its strength is joining up. "Which suppliers of our suppliers are in the earthquake region?" isn't written in any document. You have to follow three strings.

In the past people tied these knots by hand, for years. Today a language model reads the documents and ties them. That's far quicker and makes mistakes: is "J. Smith" in this letter the same person as "John Smith" in that one?
# how
### The ingredients
| Term | Meaning | Example |
|---|---|---|
| **Entity** | A thing | Marie Curie, Paris |
| **Relation** | A named, directed link | worked in → |
| **Property** | A detail | born 1867 |
| **Ontology** | What kinds of things and relations exist | Person, place, "born in" |
| **Triple** | One fact | (Curie, discovered, polonium) |

There are two traditions: **property graphs**, queried with Cypher or the newer ISO standard [GQL](https://www.gqlstandards.org/), and **RDF** from the semantic web, queried with SPARQL. [Wikidata](tool:wikidata) is the largest open graph of general knowledge.

### From text to graph
```steps
Extract: A model finds entities and relations in each piece of text.
Merge: Recognise that different names mean the same thing.
Link: Keep a reference to the source with every fact.
Group: Find communities of closely connected things.
Summarise: Write a short report for each community.
Ask: Follow the strings, or read the reports.
```

### Using graphs with language models
| Technique | Idea |
|---|---|
| **GraphRAG** | Communities and reports, for questions about the whole[^2404.16130] |
| **LightRAG** | Cheaper, searches entities and topics[^2410.05779] |
| **HippoRAG** | Starts at the entities in the question and lets importance flow along the links[^2405.14831] |
| **Temporal graphs** | Facts with "valid from" and "valid to", as [memory](topic:agent-memory)[^2501.13956] |
| **Question to query** | The model writes Cypher, like [text to SQL](topic:text-to-sql) |
| **Graph as a check** | Does the answer contradict known facts? |

An overview arranges the ways graphs and language models help each other[^2306.08302].

### When is a graph worth it?
| Yes | No |
|---|---|
| Questions across several steps | "Find the paragraph about…" |
| Same things in many documents | A few independent documents |
| Overviews of a collection | Quick start |
| Reasons must be traceable | Frequently changing raw text |

### Tools
Databases: [Neo4j](tool:neo4j), [Memgraph](tool:memgraph), [FalkorDB](tool:falkordb), [Neptune](tool:neptune-db), [ArangoDB](tool:arangodb), [NebulaGraph](tool:nebulagraph), [TigerGraph](tool:tigergraph). Building them from text: [LightRAG](tool:lightrag), [KAG](tool:kag), [GraphRAG](tool:graphrag) (since 2026 only [maintained](https://github.com/microsoft/graphrag), not developed further), [Cognee](tool:cognee), and [Graphiti](tool:graphiti) with time. Calculating in Python: [NetworkX](tool:networkx). Designing an ontology: [Protégé](tool:protege).

### Limits
Extraction costs one or more model calls per piece, so quite a lot for large collections. In a study from 2026 some graph methods had to give up for that reason, and those that coped stayed behind plain keyword search on large collections[^2607.26497]. Errors in it become "facts". And names that were wrongly merged are hard to separate again.
# maths
**A graph** consists of nodes $V$ and directed, labelled edges, so a set of triples

$$
G\subseteq V\times R\times V
$$

**Several steps** are matrix multiplications. With $A_{ij}=1$ if there's a link from $i$ to $j$, $(A^2)_{ij}$ counts the ways in exactly two steps. "Suppliers of suppliers" is a row of $A^2$.

**Why it explodes.** With on average 20 links per node, after one step you reach 20, after two 400, after three 8,000. So people restrict by type of relation, or let importance decide.

**Importance from the question (personalised PageRank).** A walker starts at the entities in the question, $e$, follows random links and jumps back with probability $1-d$:

$$
p=(1-d)\,e+d\,M\,p
$$

Nodes that can be reached in many short ways from the question get high values.

Example: a chain A–B–C with $d=0.5$, starting at A, where from B it's half to each side. Solving gives $p_A=0.583$, $p_B=0.333$, $p_C=0.083$. Nearness becomes a number.

**Communities** are found by maximising modularity, the share of links *within* groups minus what would be expected by chance:

$$
Q=\frac1{2m}\sum_{ij}\Big(A_{ij}-\frac{k_ik_j}{2m}\Big)\,\mathbb 1[c_i=c_j]
$$

$k_i$ is the number of links of node $i$ and $m$ the number of all links.

**Missing facts as geometry.** TransE places entities and relations so that $h+r\approx t$. The smaller $\lVert h+r-t\rVert$, the more plausible the fact.
# wrong
> Graphs are always cleverer than vector search.

They can win with connections and with questions about an entire collection. But on many everyday tasks they come off worse than simple search[^2506.05690]. For "find the passage about notice periods" ordinary search is better, faster and much cheaper.
