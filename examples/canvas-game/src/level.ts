// level.ts 关卡用字符画表示。改关卡不用懂代码，也方便让 AI 生成
export const TILE = 40;
export type Rect = { x: number; y: number; w: number; h: number };
 
export const LEVEL_1 = [
  '................',
  '................',
  '..........o.....',
  '.........###....',
  '...o............',
  '..###......o....',
  '..........###...',
  '.@....o.........',
  '################',
];
 
/** # 是地面，o 是金币，@ 是出生点，其他字符都是空。 */
export function parseLevel(rows: string[]) {
  const solids: Rect[] = [], coins: Rect[] = [];
  let spawn = { x: 0, y: 0 };
  rows.forEach((row, r) =>
    [...row].forEach((c, k) => {
      const x = k * TILE, y = r * TILE;
      if (c === '#') solids.push({ x, y, w: TILE, h: TILE });
      if (c === 'o') coins.push({ x: x + 12, y: y + 12, w: 16, h: 16 });
      if (c === '@') spawn = { x: x + 8, y: y + 8 };
    }),
  );
  return { solids, coins, spawn, width: (rows[0]?.length ?? 0) * TILE, height: rows.length * TILE };
}
export type Level = ReturnType<typeof parseLevel>;
