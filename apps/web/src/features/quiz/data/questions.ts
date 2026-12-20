import type { Question } from "../types";
import { sourceId } from "../types";
import { ACE_COMPREHENSIVE_1 } from "./ace-comprehensive-1";
import { ACE_COMPREHENSIVE_2 } from "./ace-comprehensive-2";
import { ACE_COMPREHENSIVE_3 } from "./ace-comprehensive-3";
import { ACE_COMPREHENSIVE_4 } from "./ace-comprehensive-4";
import { ACE_COMPREHENSIVE_5 } from "./ace-comprehensive-5";
import { ACE_COMPREHENSIVE_6 } from "./ace-comprehensive-6";
import { ACE_COMPREHENSIVE_7 } from "./ace-comprehensive-7";
import { ACE_COMPREHENSIVE_8 } from "./ace-comprehensive-8";
import { ACE_COMPREHENSIVE_9 } from "./ace-comprehensive-9";
import { ACE_MOCK_1 } from "./ace-mock-1";
import { ACE_MOCK_2 } from "./ace-mock-2";
import { ACE_MOCK_3 } from "./ace-mock-3";
import { ACE_MOCK_4 } from "./ace-mock-4";
import { ACE_MOCK_5 } from "./ace-mock-5";
import { ACE_MOCK_6 } from "./ace-mock-6";
import { ACE_MOCK_7 } from "./ace-mock-7";
import { ACE_MOCK_8 } from "./ace-mock-8";
import { ACE_MOCK_9 } from "./ace-mock-9";
import { ACE_MOCK_10 } from "./ace-mock-10";
import { AP_PM_ARCH_1 } from "./ap-pm-arch-1";
import { AP_PM_ARCH_2 } from "./ap-pm-arch-2";
import { AP_PM_AUDIT_1 } from "./ap-pm-audit-1";
import { AP_PM_AUDIT_2 } from "./ap-pm-audit-2";
import { AP_PM_DB_1 } from "./ap-pm-db-1";
import { AP_PM_DB_2 } from "./ap-pm-db-2";
import { AP_PM_NW_1 } from "./ap-pm-nw-1";
import { AP_PM_NW_2 } from "./ap-pm-nw-2";
import { AP_PM_NW_3 } from "./ap-pm-nw-3";
import { AP_PM_SEC_1 } from "./ap-pm-sec-1";
import { AP_PM_SEC_2 } from "./ap-pm-sec-2";
import { AP_PM_SEC_3 } from "./ap-pm-sec-3";
import { AP_PM_SM_1 } from "./ap-pm-sm-1";
import { AP_PM_SM_2 } from "./ap-pm-sm-2";
import { AP_R01_AKI_AM } from "./ap-r01-aki-am";
import { AP_R02_OCT_AM } from "./ap-r02-oct-am";
import { AP_R03_AKI_AM } from "./ap-r03-aki-am";
import { AP_R03_HARU_AM } from "./ap-r03-haru-am";
import { AP_R04_AKI_AM } from "./ap-r04-aki-am";
import { AP_R04_HARU_AM } from "./ap-r04-haru-am";
import { AP_R05_AKI_AM } from "./ap-r05-aki-am";
import { AP_R05_HARU_AM } from "./ap-r05-haru-am";
import { AP_R06_AKI_AM } from "./ap-r06-aki-am";
import { AP_R06_HARU_AM } from "./ap-r06-haru-am";
import { AP_R07_AKI_AM } from "./ap-r07-aki-am";
import { AP_R07_HARU_AM } from "./ap-r07-haru-am";
import { CTFL_CH1 } from "./ctfl-ch1";
import { CTFL_CH2 } from "./ctfl-ch2";
import { CTFL_CH3 } from "./ctfl-ch3";
import { CTFL_CH4 } from "./ctfl-ch4";
import { CTFL_CH5 } from "./ctfl-ch5";
import { CTFL_CH6 } from "./ctfl-ch6";
import { CTFL_MOCK_1 } from "./ctfl-mock-1";
import { CTFL_MOCK_2 } from "./ctfl-mock-2";
import { CTFL_MOCK_3 } from "./ctfl-mock-3";
import { CTFL_MOCK_4 } from "./ctfl-mock-4";
import { CTFL_MOCK_5 } from "./ctfl-mock-5";
import { CTFL_MOCK_6 } from "./ctfl-mock-6";
import { CTFL_MOCK_7 } from "./ctfl-mock-7";
import { CTFL_MOCK_8 } from "./ctfl-mock-8";
import { CTFL_MOCK_9 } from "./ctfl-mock-9";
import { CTFL_MOCK_10 } from "./ctfl-mock-10";
import { CTFL_MOCK_11 } from "./ctfl-mock-11";
import { CTFL_MOCK_12 } from "./ctfl-mock-12";
import { CTFL_TERM_1 } from "./ctfl-term-1";
import { E_CH1 } from "./e-ch1";
import { E_CH2 } from "./e-ch2";
import { E_CH3 } from "./e-ch3";
import { E_CH4 } from "./e-ch4";
import { E_CH5 } from "./e-ch5";
import { E_MOCK_1 } from "./e-mock-1";
import { E_TERM_1 } from "./e-term-1";
import { GAIP_CH1 } from "./gaip-ch1";
import { GAIP_CH2 } from "./gaip-ch2";
import { GAIP_CH2_GPT } from "./gaip-ch2-gpt";
import { GAIP_CH3 } from "./gaip-ch3";
import { GAIP_CH4 } from "./gaip-ch4";
import { GAIP_CH5 } from "./gaip-ch5";
import { GAIP_CH6 } from "./gaip-ch6";
import { GAIP_MOCK_1 } from "./gaip-mock-1";
import { GAIP_MOCK_2 } from "./gaip-mock-2";
import { GAIP_MOCK_3 } from "./gaip-mock-3";
import { GAIP_MOCK_4 } from "./gaip-mock-4";
import { GAIP_MOCK_5 } from "./gaip-mock-5";
import { GAIP_MOCK_6 } from "./gaip-mock-6";
import { GAIP_MOCK_7 } from "./gaip-mock-7";
import { GAIP_TERM_1 } from "./gaip-term-1";
import { GCP_CDL_SCENARIO_1 } from "./gcp-cdl-scenario-1";
import { GCP_CDL_SCENARIO_2 } from "./gcp-cdl-scenario-2";
import { GCP_CDL_SCENARIO_3 } from "./gcp-cdl-scenario-3";
import { GCP_CDL_SCENARIO_4 } from "./gcp-cdl-scenario-4";
import { GCP_CDL_SERVICE_1 } from "./gcp-cdl-service-1";
import { GCP_CDL_SERVICE_2 } from "./gcp-cdl-service-2";
import { GCP_CDL_SERVICE_3 } from "./gcp-cdl-service-3";
import { GCP_CDL_SERVICE_4 } from "./gcp-cdl-service-4";
import { scMorningSets } from "./sc-am1";
import { SC_H31_HARU_AM1, SC_H31_HARU_AM2 } from "./sc-h31-haru";
import { SC_R01_AKI_AM2 } from "./sc-r01-aki-am2";
import { SC_R02_OCT_AM2 } from "./sc-r02-oct-am2";
import { SC_R03_AKI_AM2 } from "./sc-r03-aki-am2";
import { SC_R03_HARU_AM2 } from "./sc-r03-haru-am2";
import { SC_R04_AKI_AM2 } from "./sc-r04-aki-am2";
import { SC_R04_HARU_AM2 } from "./sc-r04-haru-am2";
import { SC_R05_AKI_AM2 } from "./sc-r05-aki-am2";
import { SC_R05_HARU_AM2 } from "./sc-r05-haru-am2";
import { SC_R06_AKI_AM2 } from "./sc-r06-aki-am2";
import { SC_R06_HARU_AM2 } from "./sc-r06-haru-am2";
import { SC_R07_AKI_AM2 } from "./sc-r07-aki-am2";
import { SC_R07_HARU_AM2 } from "./sc-r07-haru-am2";

/**
 * 収録している問題集。
 *
 * IPA の回（exam: "AP"・"SC1"・"SC"）は、問題文・選択肢・図・正解が IPA の著作物で、MIT License の
 * 対象外。条件は docs/ipa-kakomon-usage-notes.md と public/questions/LICENSE.md を参照。
 * Google Cloud 向けの問題集（exam: "CDL"）は本サイトで書き下ろしたもので、こちらは
 * リポジトリの LICENSE（MIT）に含まれる（Associate Cloud Engineer 向けの exam: "ACE" も同じ）。JSTQB Foundation Level 向け（exam: "CTFL"）と応用情報の午後向け（exam: "APPM"）も同じく
 * 書き下ろしで MIT。典拠のシラバス（原著 ISTQB、日本語版 JSTQB の著作物）はリポジトリに含めない。
 */
export type QuestionSet = {
  /** 出典の ID と同じ形。URL や React のキーに使う。 */
  id: string;
  /** どの試験のものか。EXAMS の code と対応する。左の一覧の選択と連動させる。 */
  exam: string;
  /** 切り替え用の短い表記。 */
  label: string;
  questions: [Question, ...Question[]];
};

const AP_AM_SETS: [QuestionSet, ...QuestionSet[]] = [
  { id: "ap-r07-aki-am", exam: "AP", label: "令和7年 秋期", questions: AP_R07_AKI_AM },
  { id: "ap-r07-haru-am", exam: "AP", label: "令和7年 春期", questions: AP_R07_HARU_AM },
  { id: "ap-r06-aki-am", exam: "AP", label: "令和6年 秋期", questions: AP_R06_AKI_AM },
  { id: "ap-r06-haru-am", exam: "AP", label: "令和6年 春期", questions: AP_R06_HARU_AM },
  { id: "ap-r05-aki-am", exam: "AP", label: "令和5年 秋期", questions: AP_R05_AKI_AM },
  { id: "ap-r05-haru-am", exam: "AP", label: "令和5年 春期", questions: AP_R05_HARU_AM },
  { id: "ap-r04-aki-am", exam: "AP", label: "令和4年 秋期", questions: AP_R04_AKI_AM },
  { id: "ap-r04-haru-am", exam: "AP", label: "令和4年 春期", questions: AP_R04_HARU_AM },
  { id: "ap-r03-aki-am", exam: "AP", label: "令和3年 秋期", questions: AP_R03_AKI_AM },
  { id: "ap-r03-haru-am", exam: "AP", label: "令和3年 春期", questions: AP_R03_HARU_AM },
  { id: "ap-r02-oct-am", exam: "AP", label: "令和2年 10月", questions: AP_R02_OCT_AM },
  { id: "ap-r01-aki-am", exam: "AP", label: "令和元年 秋期", questions: AP_R01_AKI_AM },
];

/** 試験ごとにまとめ、その中では新しい回・若い番号を上に置く。 */
export const QUESTION_SETS: [QuestionSet, ...QuestionSet[]] = [
  ...AP_AM_SETS,
  // 応用情報の午後（書き下ろし）。事例文を設問ごとに持たせてあり、事例ごとに 6 問続く。
  // 並びは本試験の問番号の順（情報セキュリティ → システムアーキテクチャ → … → システム監査）。
  { id: "ap-pm-sec-1", exam: "APPM", label: "情報セキュリティ1", questions: AP_PM_SEC_1 },
  { id: "ap-pm-sec-2", exam: "APPM", label: "情報セキュリティ2", questions: AP_PM_SEC_2 },
  { id: "ap-pm-sec-3", exam: "APPM", label: "情報セキュリティ3", questions: AP_PM_SEC_3 },
  {
    id: "ap-pm-arch-1",
    exam: "APPM",
    label: "システムアーキテクチャ1",
    questions: AP_PM_ARCH_1,
  },
  {
    id: "ap-pm-arch-2",
    exam: "APPM",
    label: "システムアーキテクチャ2",
    questions: AP_PM_ARCH_2,
  },
  { id: "ap-pm-nw-1", exam: "APPM", label: "ネットワーク1", questions: AP_PM_NW_1 },
  { id: "ap-pm-nw-2", exam: "APPM", label: "ネットワーク2", questions: AP_PM_NW_2 },
  { id: "ap-pm-nw-3", exam: "APPM", label: "ネットワーク3", questions: AP_PM_NW_3 },
  { id: "ap-pm-db-1", exam: "APPM", label: "データベース1", questions: AP_PM_DB_1 },
  { id: "ap-pm-db-2", exam: "APPM", label: "データベース2", questions: AP_PM_DB_2 },
  { id: "ap-pm-sm-1", exam: "APPM", label: "ITサービスマネジメント1", questions: AP_PM_SM_1 },
  { id: "ap-pm-sm-2", exam: "APPM", label: "ITサービスマネジメント2", questions: AP_PM_SM_2 },
  { id: "ap-pm-audit-1", exam: "APPM", label: "システム監査1", questions: AP_PM_AUDIT_1 },
  { id: "ap-pm-audit-2", exam: "APPM", label: "システム監査2", questions: AP_PM_AUDIT_2 },
  ...scMorningSets(AP_AM_SETS),
  { id: "sc-h31-haru-am1", exam: "SC1", label: "平成31年 春期", questions: SC_H31_HARU_AM1 },
  { id: "sc-r07-aki-am2", exam: "SC", label: "令和7年 秋期", questions: SC_R07_AKI_AM2 },
  { id: "sc-r07-haru-am2", exam: "SC", label: "令和7年 春期", questions: SC_R07_HARU_AM2 },
  { id: "sc-r06-aki-am2", exam: "SC", label: "令和6年 秋期", questions: SC_R06_AKI_AM2 },
  { id: "sc-r06-haru-am2", exam: "SC", label: "令和6年 春期", questions: SC_R06_HARU_AM2 },
  { id: "sc-r05-aki-am2", exam: "SC", label: "令和5年 秋期", questions: SC_R05_AKI_AM2 },
  { id: "sc-r05-haru-am2", exam: "SC", label: "令和5年 春期", questions: SC_R05_HARU_AM2 },
  { id: "sc-r04-aki-am2", exam: "SC", label: "令和4年 秋期", questions: SC_R04_AKI_AM2 },
  { id: "sc-r04-haru-am2", exam: "SC", label: "令和4年 春期", questions: SC_R04_HARU_AM2 },
  { id: "sc-r03-aki-am2", exam: "SC", label: "令和3年 秋期", questions: SC_R03_AKI_AM2 },
  { id: "sc-r03-haru-am2", exam: "SC", label: "令和3年 春期", questions: SC_R03_HARU_AM2 },
  { id: "sc-r02-oct-am2", exam: "SC", label: "令和2年 10月", questions: SC_R02_OCT_AM2 },
  { id: "sc-r01-aki-am2", exam: "SC", label: "令和元年 秋期", questions: SC_R01_AKI_AM2 },
  { id: "sc-h31-haru-am2", exam: "SC", label: "平成31年 春期", questions: SC_H31_HARU_AM2 },
  { id: "gcp-cdl-scenario-1", exam: "CDL", label: "シナリオ問題1", questions: GCP_CDL_SCENARIO_1 },
  { id: "gcp-cdl-scenario-2", exam: "CDL", label: "シナリオ問題2", questions: GCP_CDL_SCENARIO_2 },
  {
    id: "gcp-cdl-scenario-3",
    exam: "CDL",
    label: "シナリオ問題3",
    questions: GCP_CDL_SCENARIO_3,
  },
  {
    id: "gcp-cdl-scenario-4",
    exam: "CDL",
    label: "シナリオ問題4",
    questions: GCP_CDL_SCENARIO_4,
  },
  {
    id: "gcp-cdl-service-1",
    exam: "CDL",
    label: "サービス確認問題1",
    questions: GCP_CDL_SERVICE_1,
  },
  {
    id: "gcp-cdl-service-2",
    exam: "CDL",
    label: "サービス確認問題2",
    questions: GCP_CDL_SERVICE_2,
  },
  {
    id: "gcp-cdl-service-3",
    exam: "CDL",
    label: "サービス確認問題3",
    questions: GCP_CDL_SERVICE_3,
  },
  {
    id: "gcp-cdl-service-4",
    exam: "CDL",
    label: "サービス確認問題4",
    questions: GCP_CDL_SERVICE_4,
  },
  { id: "ace-mock-1", exam: "ACE", label: "模擬試験1（基本操作）", questions: ACE_MOCK_1 },
  { id: "ace-mock-2", exam: "ACE", label: "模擬試験2（構成の選択）", questions: ACE_MOCK_2 },
  { id: "ace-mock-3", exam: "ACE", label: "模擬試験3（運用と切り分け）", questions: ACE_MOCK_3 },
  { id: "ace-mock-4", exam: "ACE", label: "模擬試験4（権限・費用・統制）", questions: ACE_MOCK_4 },
  {
    id: "ace-mock-5",
    exam: "ACE",
    label: "模擬試験5（可用性とデータ保護）",
    questions: ACE_MOCK_5,
  },
  { id: "ace-mock-6", exam: "ACE", label: "模擬試験6（移行と自動化）", questions: ACE_MOCK_6 },
  { id: "ace-mock-7", exam: "ACE", label: "模擬試験7（コマンドと設定）", questions: ACE_MOCK_7 },
  {
    id: "ace-mock-8",
    exam: "ACE",
    label: "模擬試験8（サービスの選び分け）",
    questions: ACE_MOCK_8,
  },
  {
    id: "ace-mock-9",
    exam: "ACE",
    label: "模擬試験9（エラーと症状の読み解き）",
    questions: ACE_MOCK_9,
  },
  {
    id: "ace-mock-10",
    exam: "ACE",
    label: "模擬試験10（見落としやすい機能）",
    questions: ACE_MOCK_10,
  },
  {
    id: "ace-comprehensive-1",
    exam: "ACE",
    label: "総合問題1",
    questions: ACE_COMPREHENSIVE_1,
  },
  {
    id: "ace-comprehensive-2",
    exam: "ACE",
    label: "総合問題2",
    questions: ACE_COMPREHENSIVE_2,
  },
  {
    id: "ace-comprehensive-3",
    exam: "ACE",
    label: "総合問題3",
    questions: ACE_COMPREHENSIVE_3,
  },
  {
    id: "ace-comprehensive-4",
    exam: "ACE",
    label: "総合問題4",
    questions: ACE_COMPREHENSIVE_4,
  },
  {
    id: "ace-comprehensive-5",
    exam: "ACE",
    label: "総合問題5",
    questions: ACE_COMPREHENSIVE_5,
  },
  {
    id: "ace-comprehensive-6",
    exam: "ACE",
    label: "総合問題6",
    questions: ACE_COMPREHENSIVE_6,
  },
  {
    id: "ace-comprehensive-7",
    exam: "ACE",
    label: "総合問題7",
    questions: ACE_COMPREHENSIVE_7,
  },
  {
    id: "ace-comprehensive-8",
    exam: "ACE",
    label: "総合問題8",
    questions: ACE_COMPREHENSIVE_8,
  },
  {
    id: "ace-comprehensive-9",
    exam: "ACE",
    label: "総合問題9",
    questions: ACE_COMPREHENSIVE_9,
  },
  { id: "gaip-term-1", exam: "GAIP", label: "用語問題1", questions: GAIP_TERM_1 },
  { id: "gaip-mock-1", exam: "GAIP", label: "模擬試験1", questions: GAIP_MOCK_1 },
  { id: "gaip-mock-2", exam: "GAIP", label: "模擬試験2", questions: GAIP_MOCK_2 },
  { id: "gaip-mock-3", exam: "GAIP", label: "模擬試験3", questions: GAIP_MOCK_3 },
  { id: "gaip-mock-4", exam: "GAIP", label: "模擬試験4", questions: GAIP_MOCK_4 },
  { id: "gaip-mock-5", exam: "GAIP", label: "模擬試験5（複数選択対応）", questions: GAIP_MOCK_5 },
  { id: "gaip-mock-6", exam: "GAIP", label: "模擬試験6（複数選択対応）", questions: GAIP_MOCK_6 },
  { id: "gaip-mock-7", exam: "GAIP", label: "模擬試験7（複数選択対応）", questions: GAIP_MOCK_7 },
  { id: "gaip-ch1", exam: "GAIP", label: "第1章 AI（人工知能）", questions: GAIP_CH1 },
  { id: "gaip-ch2", exam: "GAIP", label: "第2章 生成AI", questions: GAIP_CH2 },
  { id: "gaip-ch2-gpt", exam: "GAIP", label: "第2章 GPT特化", questions: GAIP_CH2_GPT },
  { id: "gaip-ch3", exam: "GAIP", label: "第3章 生成AIの動向", questions: GAIP_CH3 },
  { id: "gaip-ch4", exam: "GAIP", label: "第4章 リテラシーと権利", questions: GAIP_CH4 },
  { id: "gaip-ch5", exam: "GAIP", label: "第5章 理念・指針・法律", questions: GAIP_CH5 },
  { id: "gaip-ch6", exam: "GAIP", label: "第6章 プロンプト制作", questions: GAIP_CH6 },
  // 用語問題、章別、模擬試験の順に置く。用語問題でキーワードを引けるようにしてから、
  // 第1章から順に解いてシラバスを一周し、模擬試験はその仕上げに使う想定。
  { id: "ctfl-term-1", exam: "CTFL", label: "用語問題1（キーワード）", questions: CTFL_TERM_1 },
  { id: "ctfl-ch1", exam: "CTFL", label: "第1章 テストの基礎", questions: CTFL_CH1 },
  { id: "ctfl-ch2", exam: "CTFL", label: "第2章 SDLCとテスト", questions: CTFL_CH2 },
  { id: "ctfl-ch3", exam: "CTFL", label: "第3章 静的テスト", questions: CTFL_CH3 },
  { id: "ctfl-ch4", exam: "CTFL", label: "第4章 テスト分析と設計", questions: CTFL_CH4 },
  { id: "ctfl-ch5", exam: "CTFL", label: "第5章 テストのマネジメント", questions: CTFL_CH5 },
  { id: "ctfl-ch6", exam: "CTFL", label: "第6章 テストツール", questions: CTFL_CH6 },
  { id: "ctfl-mock-1", exam: "CTFL", label: "模擬試験1", questions: CTFL_MOCK_1 },
  { id: "ctfl-mock-2", exam: "CTFL", label: "模擬試験2", questions: CTFL_MOCK_2 },
  { id: "ctfl-mock-3", exam: "CTFL", label: "模擬試験3", questions: CTFL_MOCK_3 },
  { id: "ctfl-mock-4", exam: "CTFL", label: "模擬試験4（サンプル形式）", questions: CTFL_MOCK_4 },
  { id: "ctfl-mock-5", exam: "CTFL", label: "模擬試験5（サンプル形式）", questions: CTFL_MOCK_5 },
  { id: "ctfl-mock-6", exam: "CTFL", label: "模擬試験6（サンプル形式）", questions: CTFL_MOCK_6 },
  { id: "ctfl-mock-7", exam: "CTFL", label: "模擬試験7（サンプル形式）", questions: CTFL_MOCK_7 },
  { id: "ctfl-mock-8", exam: "CTFL", label: "模擬試験8（サンプル形式）", questions: CTFL_MOCK_8 },
  { id: "ctfl-mock-9", exam: "CTFL", label: "模擬試験9（サンプル形式）", questions: CTFL_MOCK_9 },
  {
    id: "ctfl-mock-10",
    exam: "CTFL",
    label: "模擬試験10（サンプル形式）",
    questions: CTFL_MOCK_10,
  },
  {
    id: "ctfl-mock-11",
    exam: "CTFL",
    label: "模擬試験11（サンプル形式）",
    questions: CTFL_MOCK_11,
  },
  {
    id: "ctfl-mock-12",
    exam: "CTFL",
    label: "模擬試験12（サンプル形式）",
    questions: CTFL_MOCK_12,
  },
  // CTFL と同じく、用語問題、章別（シラバスの大項目ごと）、模擬試験の順に置く。
  { id: "e-term-1", exam: "E", label: "用語問題1（キーワード）", questions: E_TERM_1 },
  { id: "e-ch1", exam: "E", label: "第1章 数学的基礎", questions: E_CH1 },
  { id: "e-ch2", exam: "E", label: "第2章 機械学習", questions: E_CH2 },
  { id: "e-ch3", exam: "E", label: "第3章 深層学習の基礎", questions: E_CH3 },
  { id: "e-ch4", exam: "E", label: "第4章 深層学習の応用", questions: E_CH4 },
  { id: "e-ch5", exam: "E", label: "第5章 開発・運用環境", questions: E_CH5 },
  { id: "e-mock-1", exam: "E", label: "模擬試験1", questions: E_MOCK_1 },
];

/** ある試験に属する問題集だけを取り出す。左の一覧と「出題する回」を連動させるのに使う。 */
export const questionSetsOf = (examCode: string): QuestionSet[] =>
  QUESTION_SETS.filter((set) => set.exam === examCode);

/**
 * 問題 ID から問題を引く。
 *
 * 保存した解答状況は問題 ID しか持たない（回をまたいで 1 つの表に入れている）ので、
 * 分野別の集計をするときにここから分野と正解を引き直す。
 */
export const QUESTION_BY_ID: ReadonlyMap<string, Question> = new Map(
  QUESTION_SETS.flatMap((set) =>
    set.questions.map((question) => [sourceId(question.source), question] as const),
  ),
);

const countOf = (examCode: string) =>
  questionSetsOf(examCode).reduce((sum, set) => sum + set.questions.length, 0);

/**
 * 注意事項ページに出す収録範囲。網羅していると誤解させないため、範囲を明示する（docs 5）。
 * 試験が増えるたびに行が増えるので、1 行ずつの配列で持って箇条書きにする。
 */
export const COVERAGE: string[] = [
  `応用情報技術者試験 午前 ${questionSetsOf("AP").length}回分（令和元年度秋期〜令和7年度秋期、各80問）`,
  `応用情報技術者試験 午後 対策 ${countOf("APPM")}問（情報セキュリティ・システムアーキテクチャ・ネットワーク・データベース・ITサービスマネジメント・システム監査。本サイト作成。公式の問題ではありません）`,
  `情報処理安全確保支援士試験 午前Ⅰ ${questionSetsOf("SC1").length}回分（平成31年度春期〜令和7年度秋期、各30問）`,
  `情報処理安全確保支援士試験 午前Ⅱ ${questionSetsOf("SC").length}回分（平成31年度春期〜令和7年度秋期、各25問）`,
  "情報処理安全確保支援士試験 午後 13回分（平成31年度春期〜令和5年度春期は午後Ⅰ・Ⅱ、令和5年度秋期〜令和7年度秋期は午後、計60問）",
  `Google Cloud Digital Leader 対策 ${countOf("CDL")}問（本サイト作成。公式の問題ではありません）`,
  `Google Cloud Associate Cloud Engineer 対策 ${countOf("ACE")}問（本サイト作成。公式の問題ではありません）`,
  `生成AIパスポート 対策 ${countOf("GAIP")}問（本サイト作成。公式の問題ではありません）`,
  `JSTQB Foundation Level 対策 ${countOf("CTFL")}問（本サイト作成。公式の問題ではありません）`,
  `JDLA E資格 対策 ${countOf("E")}問（本サイト作成。公式の問題ではありません）`,
];
