export interface TraceStep {
  kind: "thinks" | "calls" | "sees" | "checks" | "stops";
  text: string;
}

export interface Trace {
  steps: TraceStep[];
  stop: "checked" | "claimed" | "budget";
  /** Is the number in the answer right? */
  correct: boolean;
}

export interface TraceSettings {
  /** The first search brings back last year's figure. */
  misleading: boolean;
  /** The agent checks its result before it answers. */
  verify: boolean;
  /** Tool calls allowed. */
  budget: number;
}

/** A run written by hand: what one task looks like under these settings. */
export function traceFor({ misleading, verify, budget }: TraceSettings): Trace {
  const steps: TraceStep[] = [];
  let left = budget;
  const call = (text: string, result: string) => {
    if (left === 0) return false;
    left--;
    steps.push({ kind: "calls", text }, { kind: "sees", text: result });
    return true;
  };
  const outOfBudget = (): Trace => {
    steps.push({ kind: "stops", text: "Budget used up. It says what it has found so far, and what is missing." });
    return { steps, stop: "budget", correct: false };
  };

  steps.push({ kind: "thinks", text: "I need the price of the ticket and the number of people." });
  if (!call('search("museum ticket price")', misleading ? "A page from last year: 12 euros" : "The museum's page: 14 euros")) return outOfBudget();
  if (!call('read_file("group.txt")', "23 people")) return outOfBudget();
  let price = misleading ? 12 : 14;
  if (!call(`calculate("23 * ${price}")`, `${23 * price}`)) return outOfBudget();

  if (verify) {
    steps.push({ kind: "checks", text: "Is the price current? Look at the date on the museum's own page." });
    if (!call('open("museum.example/prices")', "Prices this year: 14 euros")) return outOfBudget();
    if (price !== 14) {
      steps.push({ kind: "thinks", text: "The first page was out of date. Calculate again with 14." });
      price = 14;
      if (!call('calculate("23 * 14")', "322")) return outOfBudget();
    }
  }
  steps.push({ kind: "stops", text: `The tickets cost ${23 * price} euros.${verify ? " Checked against the museum's current price list." : ""}` });
  return { steps, stop: verify ? "checked" : "claimed", correct: price === 14 };
}
