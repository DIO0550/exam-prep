import { type Question, sourceId } from "../types";
import type { QuestionSet } from "./questions";

/**
 * 高度試験・支援士の共通問題。午前Ⅰの冊子順に、同じ期の応用情報の問番号を並べる。
 * 問題・図・解説は共用し、保存用の出典だけを支援士の問番号に付け替える。
 * 典拠は IPA の各年度の koudo_am1_qs.pdf と koudo_am1_ans.pdf（public/questions/LICENSE.md）。
 */
const AP_NUMBERS: Record<string, [number, ...number[]]> = {
  "ap-r07-haru-am": [
    2, 3, 5, 8, 12, 15, 21, 23, 26, 27, 29, 35, 40, 42, 43, 45, 50, 52, 53, 55, 58, 59, 61, 63, 66,
    67, 71, 72, 77, 78,
  ],
  "ap-r07-aki-am": [
    2, 3, 6, 8, 14, 19, 21, 26, 28, 30, 31, 36, 37, 41, 45, 47, 50, 52, 53, 56, 58, 60, 61, 62, 64,
    68, 70, 71, 77, 79,
  ],
  "ap-r06-haru-am": [
    2, 4, 6, 9, 12, 17, 21, 24, 25, 30, 33, 35, 38, 39, 42, 45, 47, 51, 54, 56, 59, 60, 63, 65, 66,
    68, 69, 72, 77, 79,
  ],
  "ap-r06-aki-am": [
    2, 3, 6, 10, 12, 18, 20, 23, 26, 28, 33, 36, 39, 41, 42, 46, 48, 51, 54, 55, 58, 60, 61, 64, 66,
    69, 70, 73, 74, 79,
  ],
  "ap-r05-haru-am": [
    1, 2, 7, 8, 13, 19, 21, 25, 29, 33, 35, 36, 42, 44, 45, 46, 50, 51, 53, 56, 58, 59, 61, 64, 65,
    68, 71, 72, 76, 79,
  ],
  "ap-r05-aki-am": [
    3, 4, 6, 9, 14, 17, 23, 25, 30, 34, 35, 36, 38, 39, 44, 47, 50, 51, 53, 56, 57, 59, 61, 63, 66,
    69, 70, 73, 76, 79,
  ],
  "ap-r04-haru-am": [
    4, 5, 7, 9, 12, 17, 22, 28, 30, 33, 35, 39, 41, 44, 45, 47, 48, 51, 53, 56, 57, 60, 63, 64, 66,
    67, 70, 71, 75, 77,
  ],
  "ap-r04-aki-am": [
    2, 4, 5, 10, 12, 16, 23, 24, 29, 30, 31, 38, 41, 42, 43, 46, 50, 52, 54, 55, 58, 59, 61, 64, 65,
    69, 70, 73, 76, 78,
  ],
  "ap-r03-haru-am": [
    1, 5, 7, 12, 14, 19, 21, 27, 31, 34, 35, 40, 41, 42, 44, 48, 49, 51, 53, 55, 59, 60, 61, 64, 66,
    67, 72, 74, 70, 80,
  ],
  "ap-r03-aki-am": [
    1, 4, 5, 8, 12, 16, 22, 26, 27, 32, 35, 37, 39, 42, 43, 47, 49, 52, 53, 54, 55, 59, 62, 64, 65,
    67, 69, 73, 75, 80,
  ],
  "ap-r02-oct-am": [
    3, 4, 7, 9, 13, 18, 20, 24, 27, 32, 34, 37, 40, 42, 45, 46, 49, 52, 54, 55, 56, 60, 61, 63, 64,
    67, 71, 72, 77, 78,
  ],
  "ap-r01-aki-am": [
    2, 3, 4, 6, 10, 17, 14, 22, 29, 32, 35, 37, 38, 44, 45, 48, 50, 51, 52, 57, 58, 59, 61, 64, 66,
    67, 69, 71, 77, 78,
  ],
};

const scMorningOne = (ap: QuestionSet): QuestionSet => {
  const numbers = AP_NUMBERS[ap.id];
  if (!numbers) {
    throw new Error(`午前Ⅰの対応表がありません: ${ap.id}`);
  }
  const questionAt = (apNo: number, no: number): Question => {
    const item = ap.questions[apNo - 1];
    if (!item || item.source.kind === "original") {
      throw new Error(`${ap.id} 問${apNo} が見つかりません`);
    }
    return { ...item, source: { ...item.source, exam: "SC", section: "am1", no } };
  };
  const [first, ...rest] = numbers;
  const firstQuestion = questionAt(first, 1);
  return {
    id: sourceId(firstQuestion.source).replace(/-01$/, ""),
    exam: "SC1",
    label: ap.label,
    questions: [firstQuestion, ...rest.map((apNo, index) => questionAt(apNo, index + 2))],
  };
};

/** 応用情報だけに新しい回が増えても、午前Ⅰの対応表がある回だけを出題する。 */
export const scMorningSets = (apSets: QuestionSet[]): QuestionSet[] =>
  apSets.filter((set) => Object.hasOwn(AP_NUMBERS, set.id)).map(scMorningOne);
