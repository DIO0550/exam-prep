import type { Era, IpaSource, Term } from "@/features/quiz/types";
import { formatSource, sourceId } from "@/features/quiz/types";

import type { PmScan } from "./types";

export type PmSection = "pm" | "pm1" | "pm2";

type Session = {
  era: Era;
  year: number;
  term: Term;
  label: string;
  page: string;
  pdfPrefix: string;
};

export type PmExam = Session & {
  id: string;
  exam: "AP" | "SC";
  section: PmSection;
  problems: PmProblem[];
  questionPdf: string;
  answerPdf: string;
  commentPdf: string;
};

const IPA = "https://www.ipa.go.jp/shiken/mondai-kaiotu";

const session = (
  era: Era,
  year: number,
  term: Term,
  page: string,
  dir: string,
  prefix: string,
): Session => ({
  era,
  year,
  term,
  label: `${era}${year === 1 ? "元" : year}年度 ${{ haru: "春期", aki: "秋期", oct: "10月" }[term]}`,
  page: `${IPA}/${page}`,
  pdfPrefix: `${IPA}/${dir}/${prefix}`,
});

/** IPA の年度別ページと、同じ期の AP・SC に共通する PDF の置き場所。 */
export const SESSIONS = {
  r07a: session("令和", 7, "aki", "2025r07.html", "nl10bi0000009lh8-att", "2025r07a"),
  r07h: session("令和", 7, "haru", "2025r07.html", "nl10bi0000009lh8-att", "2025r07h"),
  r06a: session("令和", 6, "aki", "2024r06.html", "m42obm000000afqx-att", "2024r06a"),
  r06h: session("令和", 6, "haru", "2024r06.html", "m42obm000000afqx-att", "2024r06h"),
  r05a: session("令和", 5, "aki", "2023r05.html", "ps6vr70000010d6y-att", "2023r05a"),
  r05h: session("令和", 5, "haru", "2023r05.html", "ps6vr70000010d6y-att", "2023r05h"),
  r04a: session("令和", 4, "aki", "2022r04.html", "gmcbt80000008smf-att", "2022r04a"),
  r04h: session("令和", 4, "haru", "2022r04.html", "gmcbt80000009sgk-att", "2022r04h"),
  r03a: session("令和", 3, "aki", "2021r03.html", "gmcbt8000000apad-att", "2021r03a"),
  r03h: session("令和", 3, "haru", "2021r03.html", "gmcbt8000000d5ru-att", "2021r03h"),
  r02o: session("令和", 2, "oct", "2020r02.html", "gmcbt8000000d05l-att", "2020r02o"),
  r01a: session("令和", 1, "aki", "2019h31.html", "gmcbt8000000dict-att", "2019r01a"),
  h31h: session("平成", 31, "haru", "2019h31.html", "gmcbt8000000ddiw-att", "2019h31h"),
};

export const pmBooklet = (
  date: Session,
  exam: "AP" | "SC",
  section: PmSection,
): Omit<PmExam, "problems"> => {
  const base = `${date.pdfPrefix}_${exam.toLowerCase()}_${section}`;
  const suffix = { pm: "", pm1: " 午後Ⅰ", pm2: " 午後Ⅱ" }[section];
  return {
    ...date,
    exam,
    section,
    label: date.label + suffix,
    id: sourceId({ ...date, exam, section, no: 1 }).replace(/-01$/, ""),
    questionPdf: `${base}_qs.pdf`,
    answerPdf: `${base}_ans.pdf`,
    commentPdf: `${base}_cmnt.pdf`,
  };
};

export type PmProblem = {
  no: number;
  field: string;
  /** 必ず解答する問題か（問1 の情報セキュリティだけ）。 */
  required: boolean;
  scan?: PmScan;
};

/**
 * 応用情報の問番号と分野。平成31年度春期以降のどの回も同じ並びで、問1 が必須、問2〜11 から 4 問を選ぶ。
 */
export const PM_PROBLEMS: PmProblem[] = [
  { no: 1, field: "情報セキュリティ", required: true },
  { no: 2, field: "経営戦略", required: false },
  { no: 3, field: "プログラミング", required: false },
  { no: 4, field: "システムアーキテクチャ", required: false },
  { no: 5, field: "ネットワーク", required: false },
  { no: 6, field: "データベース", required: false },
  { no: 7, field: "組込みシステム開発", required: false },
  { no: 8, field: "情報システム開発", required: false },
  { no: 9, field: "プロジェクトマネジメント", required: false },
  { no: 10, field: "ITサービスマネジメント", required: false },
  { no: 11, field: "システム監査", required: false },
];

/** 応用情報の各回。設問構成は共通。 */
export const PM_EXAMS: PmExam[] = Object.values(SESSIONS).map((date) => ({
  ...pmBooklet(date, "AP", "pm"),
  problems: PM_PROBLEMS,
}));

/** 1 回の 1 問を指す出典。問題 ID と出典表記はここから機械的に作る（docs 2.3）。 */
export const pmSource = (pmExam: PmExam, no: number): IpaSource => ({
  exam: pmExam.exam,
  era: pmExam.era,
  year: pmExam.year,
  term: pmExam.term,
  section: pmExam.section,
  no,
});

/** 記録のキーにする問題 ID。例: "ap-r06-aki-pm-05"。 */
export const pmProblemId = (pmExam: PmExam, no: number): string => sourceId(pmSource(pmExam, no));

/** 出典表記。例: "令和6年度 秋期 応用情報技術者試験 午後 問5"。 */
export const pmSourceLabel = (pmExam: PmExam, no: number): string =>
  formatSource(pmSource(pmExam, no));
