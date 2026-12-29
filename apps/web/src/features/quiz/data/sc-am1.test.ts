import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { CHOICE_KEYS, formatSource, sourceId } from "../types";
import { questionSetsOf } from "./questions";
import { scMorningSets } from "./sc-am1";

// IPA の解答例の原本順。応用情報側の変更で対応が崩れても気付けるよう、問番号表とは別に検証する。
const official: Record<string, string> = {
  "sc-r07-haru-am1": "アイウウイウウウイアイウイイウアイイエイウウイエイウイエウイ",
  "sc-r07-aki-am1": "イイイエイエアイアウアイウアアイエエウアエイアエウイイイイア",
  "sc-r06-haru-am1": "エエエウウイウエアイエイイイアイウアアエアウエエエエアアウウ",
  "sc-r06-aki-am1": "エウイイエエウウエウウアアウイアイウエエアウイイアウウイウア",
  "sc-r05-haru-am1": "アアアイイエイウエウイアイエエウエエイイイアアエアイイウアエ",
  "sc-r05-aki-am1": "アアウウエアアイアイエウウアアエアエアイイウイエエイウイイア",
  "sc-r04-haru-am1": "アアエイウイウウアイエアエウウイアエウエイアイウアウエウイエ",
  "sc-r04-aki-am1": "エイイエウイウアウイウウイイアアウイウイエウエイエイエウウウ",
  "sc-r03-haru-am1": "アウウイエエエウエウエアアウイアアアアエアウウアウウイウイイ",
  "sc-r03-aki-am1": "エアウエイアアエイアエイアアアアアイイエウイウイイアエアアア",
  "sc-r02-oct-am1": "ウウウエイアウウウエウアイイイアウアウウウアエエアウエウイイ",
  "sc-r01-aki-am1": "アイウエイウイウエアウエエウウアエウウエウアエイエアウアアエ",
  "sc-h31-haru-am1": "アアアエアイウウアイウウイエアイアエウイウイアアエイアエイエ",
  "sc-r07-haru-am2": "ウアウエアイエウウエウウウアアイイアエイウエイウエ",
  "sc-r07-aki-am2": "ウイエエアイアアエイアアイエイエアアイウエイウウエ",
  "sc-r06-haru-am2": "エアエアアエウエエアイエエエエアウアエイエアエウウ",
  "sc-r06-aki-am2": "アイイエウアアエエイアアエエエアイアイアエイエエウ",
  "sc-r05-haru-am2": "ウイアエウイアエイアアエアエアイエイイアアエウイエ",
  "sc-r05-aki-am2": "イアウアアエウイウイエイエイエイイエエアウウウウア",
  "sc-r04-haru-am2": "イエイアイエエイイアイウアエウイイアウエウアイウウ",
  "sc-r04-aki-am2": "アエアイアウエアアエエエアウアアイエエエウアイエイ",
  "sc-r03-haru-am2": "イウエアアエアウエエエアエイアイアウエウエアエエア",
  "sc-r03-aki-am2": "イイイアウウアエアウアエウアエウエエアアウウアウウ",
  "sc-r02-oct-am2": "イエアアエイイアエイウウエイアウウエエエエエイウエ",
  "sc-r01-aki-am2": "イイウアウエイウアアウアイエアウエエアウウエエウエ",
  "sc-h31-haru-am2": "エウアエアアアウウエイイエイアイエイウエウウエアウ",
};
it("支援士の午前Ⅰ・Ⅱは同じ13回を持ち、どちらも支援士の問番号と公式解答順になる", () => {
  const common = questionSetsOf("SC1");
  const specialist = questionSetsOf("SC");
  expect(common).toHaveLength(13);
  expect(common.map((s) => s.label)).toEqual(specialist.map((s) => s.label));
  for (const set of [...common, ...specialist]) {
    const key = official[set.id];
    expect(set.questions.map((q) => CHOICE_KEYS[Number(q.answer)]).join(""), set.id).toBe(key);
    const section = set.exam === "SC1" ? "午前Ⅰ" : "午前Ⅱ";
    for (const [i, q] of set.questions.entries()) {
      expect(sourceId(q.source)).toBe(`${set.id}-${String(i + 1).padStart(2, "0")}`);
      expect(formatSource(q.source)).toContain(`情報処理安全確保支援士試験 ${section} 問${i + 1}`);
    }
  }
});

it("支援士の午前Ⅰ・Ⅱは本文、4択それぞれの解説、要点を持つ", () => {
  const sets = [...questionSetsOf("SC1"), ...questionSetsOf("SC")];
  for (const set of sets) {
    for (const question of set.questions) {
      const id = sourceId(question.source);
      expect(question.text.trim(), id).not.toBe("");
      expect(
        question.points?.some((point) => point.trim()),
        id,
      ).toBe(true);
      expect(question.choices, id).toHaveLength(4);
      expect(new Set(question.choices.map((choice) => choice.text.trim())).size, id).toBe(4);
      for (const choice of question.choices) {
        expect(choice.text.trim(), id).toBeTruthy();
        expect(choice.note?.trim(), id).toBeTruthy();
        // シャッフルしても、直前の選択肢を読まずに理由が分かるようにする。
        expect(choice.note, id).not.toContain("同上");
      }
    }
  }
});

it("平成31年春は選択肢を並べ替えられ、図は個別の切り出しを使う", () => {
  const sets = [...questionSetsOf("SC1"), ...questionSetsOf("SC")];
  const questions = sets
    .filter((set) => set.id.startsWith("sc-h31-"))
    .flatMap((set) => set.questions);
  expect(questions).toHaveLength(55);
  // 図の指定が抜けた場合や、原本の並びと違うグラフを割り当てた場合も検出する。
  const dir = "/questions/sc-h31-haru-am1";
  const stems: Record<string, string> = {
    "sc-h31-haru-am1-07": `${dir}/q07.webp`,
    "sc-h31-haru-am1-11": `${dir}/q11.webp`,
    "sc-h31-haru-am1-19": `${dir}/q19.webp`,
  };
  const graphs = ["a", "i", "u", "e"].map((key) => `${dir}/q17-choice-${key}.webp`);
  for (const question of questions) {
    const id = sourceId(question.source);
    expect(question.keepChoiceOrder, id).toBeFalsy();
    expect(question.stem?.image?.src, id).toBe(stems[id]);
    const choices = question.choices.map((choice) => choice.image?.src);
    if (id === "sc-h31-haru-am1-17") {
      expect(choices, id).toEqual(graphs);
    } else {
      expect(choices.some(Boolean), id).toBe(false);
    }
  }
  for (const src of [...Object.values(stems), ...graphs]) {
    expect(existsSync(join(process.cwd(), "public", src)), src).toBe(true);
  }
});

it("午前Ⅰの対応がない応用情報の回を除き、問番号が前後する回も支援士の原本順で出す", () => {
  const ap = questionSetsOf("AP").find((set) => set.id === "ap-r01-aki-am");
  if (!ap) {
    throw new Error("令和元年度秋期の応用情報が必要");
  }
  const sets = scMorningSets([{ ...ap, id: "ap-unknown-am" }, ap]);
  expect(sets.map((set) => set.id)).toEqual(["sc-r01-aki-am1"]);
  expect(sets[0]?.questions[5]?.text).toBe(ap.questions[16]?.text);
  expect(sets[0]?.questions[6]?.text).toBe(ap.questions[13]?.text);
  expect(sourceId(ap.questions[0].source)).toBe("ap-r01-aki-am-01");
});
