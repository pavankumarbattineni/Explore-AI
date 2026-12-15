const picture = (rows: string[]) => rows.map((row) => [...row].map((cell) => (cell === "#" ? 1 : 0)));

export const PICTURES = {
  seven: picture(["..........", ".########.", ".########.", "......##..", ".....##...", ".....##...", "....##....", "....##....", "...##.....", ".........."]),
  window: picture(["..........", ".########.", ".#..##..#.", ".#..##..#.", ".########.", ".########.", ".#..##..#.", ".#..##..#.", ".########.", ".........."]),
  half: picture(Array<string>(10).fill(".....#####")),
};

export const FILTERS = {
  vertical: [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]],
  horizontal: [[-1, -1, -1], [0, 0, 0], [1, 1, 1]],
  blur: [[1, 1, 1], [1, 1, 1], [1, 1, 1]].map((row) => row.map((value) => value / 9)),
  sharpen: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]],
};

/** One output number: the patch at (row, column) times the filter, added up. */
export const look = (image: number[][], filter: number[][], row: number, column: number) =>
  filter.reduce((sum, line, r) => sum + line.reduce((part, weight, c) => part + weight * image[row + r][column + c], 0), 0);

/** Slides the filter over the picture, without padding. */
export function convolve(image: number[][], filter: number[][], stride: number): number[][] {
  const size = Math.floor((image.length - filter.length) / stride) + 1;
  return Array.from({ length: size }, (_, r) => Array.from({ length: size }, (_, c) => look(image, filter, r * stride, c * stride)));
}
