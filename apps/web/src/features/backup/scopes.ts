import type { PmExam } from "../pm-past/data";
import { PM_EXAMS, pmProblemId } from "../pm-past/data";
import { SC_PM_EXAMS } from "../pm-past/sc-papers";
import { type QuestionSet, questionSetsOf } from "../quiz/data/questions";
import { sourceId } from "../quiz/types";
import type { BackupSetDef } from "./backup";

/**
 * 個別に書き出す範囲のうち、演習の 1 回分（画面で選んでいる回）ではないもの。
 *
 * どれも「問題 ID の並び」として渡すので、書き出し・取り込みの扱いは演習の 1 回分と同じになる
 * （backup.ts の buildSetBackup・applyBackup）。
 */

/** 同じ年度・期の支援士のファイルを読み込むときに、午前のどちらかを判別できるようにする。 */
export const quizBackupLabel = (set: QuestionSet): string => {
  if (set.exam === "SC1") return `支援士 午前Ⅰ ${set.label}`;
  if (set.exam === "SC") return `支援士 午前Ⅱ ${set.label}`;
  return set.label;
};

const pmBackupLabel = (exam: PmExam): string => {
  if (exam.exam === "AP") return `応用情報 午後 ${exam.label}`;
  if (exam.section === "pm") return `支援士 ${exam.label} 午後`;
  return `支援士 ${exam.label}`;
};

/** 午後の過去問題の 1 冊分。答え・○△×・点数・マーカー・メモが入る。 */
export const pmExamBackupSet = (pmExam: PmExam): BackupSetDef => ({
  id: pmExam.id,
  label: pmBackupLabel(pmExam),
  questionIds: pmExam.problems.map((problem) => pmProblemId(pmExam, problem.no)),
});

type PastBackup = BackupSetDef & { shortLabel: string };

/**
 * 応用情報の過去問題すべて。午前の各回（exam: "AP"）と、午後の過去問題の各回。
 *
 * 午後の書き下ろしの問題集（exam: "APPM"）と穴埋めドリルは過去問題ではないので入れない。
 */
export const AP_PAST_BACKUP_SET: PastBackup = {
  shortLabel: "応用情報の過去問",
  id: "ap-past",
  label: "応用情報の過去問 午前・午後",
  questionIds: [
    ...questionSetsOf("AP").flatMap((set) =>
      set.questions.map((question) => sourceId(question.source)),
    ),
    ...PM_EXAMS.flatMap((pmExam) => pmExamBackupSet(pmExam).questionIds),
  ],
};

export const SC_PAST_BACKUP_SET: PastBackup = {
  shortLabel: "支援士の過去問",
  id: "sc-past",
  label: "支援士の過去問 午前・午後",
  questionIds: [
    ...["SC1", "SC"].flatMap((code) =>
      questionSetsOf(code).flatMap((set) =>
        set.questions.map((question) => sourceId(question.source)),
      ),
    ),
    ...SC_PM_EXAMS.flatMap((exam) => pmExamBackupSet(exam).questionIds),
  ],
};

export const pastBackupFor = (code: string): PastBackup | undefined => {
  if (code === "AP") return AP_PAST_BACKUP_SET;
  if (code === "SC" || code === "SC1") return SC_PAST_BACKUP_SET;
};
