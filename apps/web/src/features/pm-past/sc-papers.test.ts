import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { pmProblemId, pmSourceLabel } from "./data";
import { gradeTranscript } from "./grading";
import { SC_PM_EXAMS } from "./sc-papers";

it("支援士の13回は新形式5冊、旧形式各8冊。全60問の出典・問題ページ・解答例が揃う", () => {
  const ids = new Set<string>();
  const paths = new Set<string>();
  const counts = { pm: 0, pm1: 0, pm2: 0 };
  let slots = 0;
  for (const exam of SC_PM_EXAMS) {
    counts[exam.section] += 1;
    expect(exam.problems).toHaveLength({ pm: 4, pm1: 3, pm2: 2 }[exam.section]);
    for (const url of [exam.questionPdf, exam.answerPdf, exam.commentPdf]) {
      expect(url).toContain(`${exam.pdfPrefix}_sc_${exam.section}_`);
    }
    for (const problem of exam.problems) {
      const scan = problem.scan;
      if (!scan) throw new Error(exam.label);
      const section = { pm: "午後", pm1: "午後Ⅰ", pm2: "午後Ⅱ" }[exam.section];
      expect(pmSourceLabel(exam, problem.no)).toContain(
        `情報処理安全確保支援士試験 ${section} 問${problem.no}`,
      );
      ids.add(pmProblemId(exam, problem.no));
      expect(scan.pages.length).toBeGreaterThan(0);
      const keys = scan.parts.flatMap((part) => part.keys);
      expect(new Set(keys).size).toEqual(keys.length);
      slots += keys.length;
      for (const src of [
        ...scan.pages.map((page) => page.src),
        ...scan.parts.map((part) => part.answerSrc),
      ]) {
        expect(existsSync(join(process.cwd(), "public", src)), src).toBe(true);
        paths.add(src);
      }
    }
  }
  expect(counts).toEqual({ pm: 5, pm1: 8, pm2: 8 });
  expect(ids.size).toBe(60);
  expect(paths.size).toBe(507 + 236);
  expect(slots).toBe(578);
});

it("小問の自己採点が終わったら100点換算し、応用情報の20点換算は出さない", () => {
  const paper = SC_PM_EXAMS[0]?.problems[0]?.scan;
  if (!paper) throw new Error("令和7年度秋期の問1が必要");
  expect(gradeTranscript(paper, {}, {}).score).toBeUndefined();
  const marks = Object.fromEntries(
    paper.parts.flatMap((part) => part.keys.map((key) => [key, "ok" as const])),
  );
  const result = gradeTranscript(paper, {}, { ...marks, 設問1: "partial", 設問4: "ng" });
  expect(result).toMatchObject({ score: 85, ok: 8, partial: 1, ng: 1, ungraded: 0 });
  expect(result.points).toBeUndefined();
});

it("改ページ直後に数行だけ残る設問も、対応する大問の最終ページに含める", () => {
  const endings = [
    ["sc-r07-aki-pm", 3, 25],
    ["sc-r07-haru-pm", 1, 9],
    ["sc-r06-aki-pm", 2, 21],
    ["sc-r05-aki-pm", 2, 15],
  ] as const;
  for (const [id, no, last] of endings) {
    const exam = SC_PM_EXAMS.find((book) => book.id === id);
    expect(exam?.problems[no - 1]?.scan?.pages.at(-1)?.number, `${id} 問${no}`).toBe(last);
  }
});
