import { expect, it } from "vitest";
import { figuresOf } from "../types";
import { questionSetsOf } from "./questions";

const sortingRows = (setId: string) => {
  const question = questionSetsOf("SC1").find((set) => set.id === setId)?.questions[2];
  if (!question) {
    throw new Error(`${setId} の問3が見つかりません`);
  }
  return figuresOf(question)
    .filter((figure) => figure.type === "array")
    .map((figure) => figure.rows);
};

it("平成31年春・午前Ⅰ問3は、挿入法と間隔3の書き戻しを同じ値で追える", () => {
  const [insertion, passes] = sortingRows("sc-h31-haru-am1");
  expect(insertion?.map((row) => row.cells.join(""))).toEqual(["734", "374", "347"]);
  const values = [7, 2, 8, 3, 1, 9, 4, 5, 6];
  expect(passes?.[0]?.cells).toEqual(values.map(String));
  for (let start = 0; start < 3; start++) {
    const indices = [start, start + 3, start + 6];
    const group = indices.map((i) => values[i]).sort();
    for (const [j, i] of indices.entries()) {
      values[i] = Number(group[j]);
    }
    expect(passes?.[start + 1]?.marked).toEqual(indices);
    expect(passes?.[start + 1]?.cells).toEqual(values.map(String));
  }
  expect(passes?.at(-1)?.cells).toEqual(values.map(String).sort());
});

it("令和5年秋・午前Ⅰ問3は隣接比較を順に示し、問題文の状態1と状態2を経て整列する", () => {
  const [first, rest] = sortingRows("sc-r05-aki-am1");
  const values = [3, 5, 9, 6, 1, 2];
  expect(first?.[0]?.cells).toEqual(values.map(String));
  for (let i = 0; i < values.length - 1; i++) {
    const pair = values.slice(i, i + 2).sort((a, b) => a - b);
    values.splice(i, 2, ...pair);
    expect(first?.[i + 1]?.marked).toEqual([i, i + 1]);
    expect(first?.[i + 1]?.cells).toEqual(values.map(String));
  }
  expect(first?.at(-1)?.cells).toEqual(rest?.[0]?.cells);
  expect(rest?.map((row) => row.cells.join(""))).toEqual([
    "356129",
    "351629",
    "351269",
    "312569",
    "123569",
  ]);
});
