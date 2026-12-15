/** Weight, gradient, exact copy and Adam's two averages, in mixed precision. */
export const BYTES_PER_PARAMETER = 16;

export interface Plan {
  /** Billions of parameters. */
  billions: number;
  gpus: number;
  /** GB per GPU. */
  memory: number;
  /** Every layer is cut into this many slices. */
  slices: number;
  /** The stack of layers is cut into this many sections. */
  sections: number;
  /** Copies share the training state among them instead of each holding all of it (ZeRO). */
  shared: boolean;
}

export function place({ billions, gpus, memory, slices, sections, shared }: Plan) {
  const perCopy = slices * sections;
  const copies = Math.floor(gpus / perCopy);
  const state = billions * BYTES_PER_PARAMETER;
  const perGpu = copies === 0 ? Infinity : state / perCopy / (shared ? copies : 1);
  return { perCopy, copies, idle: gpus - copies * perCopy, state, perGpu, fits: perGpu <= memory, fewest: Math.ceil(state / memory) };
}
