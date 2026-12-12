import type { Exam } from "../types";

/**
 * サイドバーに並べる試験。group の値で見出しにまとめる。1 件目が初期選択。
 *
 * 問題を収録したものだけを載せる。選んでも中身が無い区分を並べると、
 * 押せるのに何も起きない項目になるため。収録したらここへ足す。
 */
export const EXAMS: [Exam, ...Exam[]] = [
  {
    code: "AP",
    name: "応用情報技術者試験",
    sub: "午前 ・ 全80問形式",
    group: "IPA 情報処理技術者試験",
    // IPA の午前は 60% で揃っている。
    passLine: 60,
  },
  {
    // 午前（AP）とは解き方が違う（長文の事例を読んで答える）ので、別の項目に分ける。
    code: "APPM",
    name: "応用情報技術者試験 午後",
    sub: "事例形式 ・ 6分野 ・ 計168問",
    group: "IPA 情報処理技術者試験",
    // 午後の基準点も 60 点（100 点満点）。
    passLine: 60,
  },
  {
    // 出題形式、ランダム出題と解き直しの範囲を午前Ⅱと分ける。出典の試験区分はどちらも SC。
    code: "SC1",
    name: "情報処理安全確保支援士試験",
    sub: "午前Ⅰ ・ 共通30問",
    group: "IPA 情報処理技術者試験",
    passLine: 60,
  },
  {
    code: "SC",
    name: "情報処理安全確保支援士試験",
    sub: "午前Ⅱ ・ 全25問形式",
    group: "IPA 情報処理技術者試験",
    // 午前Ⅱ の基準点も 60 点（100 点満点）。
    passLine: 60,
  },
  {
    code: "CDL",
    name: "Cloud Digital Leader",
    sub: "シナリオ ・ サービス確認 ・ 各30問",
    group: "Google Cloud 認定資格",
    // 合格ラインは非公開なので持たない。
  },
  {
    code: "ACE",
    name: "Associate Cloud Engineer",
    sub: "模擬10回 ・ 総合3回 ・ 各50問 ・ 複数選択あり",
    group: "Google Cloud 認定資格",
    // 合格ラインは非公開なので持たない。
  },
  {
    code: "GAIP",
    name: "生成AIパスポート",
    sub: "用語 ・ 模擬4回 ・ 章別 ・ 計440問",
    group: "生成AI活用普及協会（GUGA）",
    // 合格ラインは非公開なので持たない。
  },
  {
    code: "CTFL",
    name: "JSTQB Foundation Level",
    sub: "用語 ・ 章別 ・ 模擬12回 ・ 計689問",
    group: "JSTQB テスト技術者資格",
    // Foundation Level の合格基準（40 問中 26 問 = 正答率 65%）に合わせる。
    passLine: 65,
  },
  {
    code: "E",
    name: "E資格（エンジニア資格）",
    sub: "用語 ・ 章別 ・ 模擬1回 ・ 計264問",
    group: "日本ディープラーニング協会（JDLA）",
    // 合格ラインは非公開なので持たない。
  },
];

/** 見出しの並び順。EXAMS の group と対応する。 */
export const EXAM_GROUPS = [
  "IPA 情報処理技術者試験",
  "Google Cloud 認定資格",
  "生成AI活用普及協会（GUGA）",
  "JSTQB テスト技術者資格",
  "日本ディープラーニング協会（JDLA）",
];
