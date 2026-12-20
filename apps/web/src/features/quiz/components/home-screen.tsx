import type { ReactNode } from "react";

import { Segmented } from "@/features/vocab/components/segmented";

import type { RetryKind } from "../hooks/use-quiz-session";
import { RETRY_KINDS, RETRY_LABELS } from "../hooks/use-quiz-session";
import type { ProgressSummary } from "../progress/summary";
import { statCards } from "../progress/summary";
import type { Summary } from "../stats";
import { masteryTone } from "../tone";
import { ConfirmClearButton } from "./confirm-clear-button";
import { MeterRow } from "./meter-row";

/** 演習を始めるボタン。押してほしいものを塗り、それ以外は枠だけにする。 */
const PRIMARY_BUTTON =
  "cursor-pointer rounded-[10px] bg-accent px-8 py-[15px] font-bold text-[14.5px] text-surface tracking-[0.02em] hover:bg-accent-hover";
const SECONDARY_BUTTON =
  "cursor-pointer rounded-[10px] border border-edge-strong bg-surface px-6 py-[15px] font-medium text-[14px] text-ink hover:bg-canvas";

type HomeScreenProps = {
  /** 選んでいる回のラベル。どの回を解くのかを、案内文にも出す。 */
  setLabel: string;
  /** 出題数。案内文の「全◯問」に使う。 */
  questionCount: number;
  choiceCounts: readonly number[];
  multipleCount: number;
  secondsPerQuestion: number;
  /** この回の解答済み数。0 なら「開始」、途中なら「再開」を出す。 */
  answered: number;
  summary: ProgressSummary;
  /** 選んでいる回の解答から出した正答率と分野別。 */
  setSummary: Summary;
  /** メモが 1 つでもあるか。解答が無くてもメモだけは消せるようにする。 */
  hasNotes: boolean;
  /** 記録の書き出し・読み込みの枠。保存先に触るので、組み立ては呼ぶ側に置く。 */
  backup: ReactNode;
  /** 今の回で間違えたままの問題と、苦手登録した問題の数。0 なら解き直しのボタンを出さない。 */
  retryCounts: Record<RetryKind, number>;
  /** 選んでいる試験の回の数。2 回以上あるときだけ、全回をまたいだ解き直しを出す。 */
  setCount: number;
  /** 選んでいる試験の全回で、間違えたままの問題と苦手登録した問題の数。 */
  allRetryCounts: Record<RetryKind, number>;
  /** 解き直しをランダム順で出すか。 */
  retryRandom: boolean;
  onRetryRandomChange: (random: boolean) => void;
  /** 解き直しの結果を学習記録に入れるか。入れなければ、正解しても間違えたまま残る。 */
  retryRecord: boolean;
  onRetryRecordChange: (record: boolean) => void;
  onStart: () => void;
  onRestart: () => void;
  onRetry: (kind: RetryKind) => void;
  /** 全回をまたいで解き直す。 */
  onRetryAll: (kind: RetryKind) => void;
  /** 全回の苦手登録した問題から、解くものを選ぶ画面へ。 */
  onGoWeakPick: () => void;
  /** ランダム出題の条件を決める画面へ。 */
  onGoDraw: () => void;
  onGoReview: () => void;
  onClearRecord: () => void;
  /** メモだけを消す。学習記録は残す。 */
  onClearNotes: () => void;
};

export const HomeScreen = ({
  setLabel,
  questionCount,
  choiceCounts,
  multipleCount,
  secondsPerQuestion,
  answered,
  summary,
  setSummary,
  hasNotes,
  backup,
  retryCounts,
  setCount,
  allRetryCounts,
  retryRandom,
  onRetryRandomChange,
  retryRecord,
  onRetryRecordChange,
  onStart,
  onRestart,
  onRetry,
  onRetryAll,
  onGoWeakPick,
  onGoDraw,
  onGoReview,
  onClearRecord,
  onClearNotes,
}: HomeScreenProps) => {
  const done = answered >= questionCount;
  const inProgress = answered > 0 && !done;
  const hasRetry = RETRY_KINDS.some((kind) => retryCounts[kind] > 0);
  const hasAllRetry = setCount > 1 && RETRY_KINDS.some((kind) => allRetryCounts[kind] > 0);
  // 苦手登録から選ぶのは、回が 1 つでも使える。
  const hasWeakPick = allRetryCounts.weak > 0;

  return (
    <div className="flex animate-rise-in flex-col gap-5">
      <section className="flex flex-col gap-7 rounded-2xl border border-line bg-surface px-8 py-[34px]">
        <div className="flex flex-col gap-2">
          <span className="font-bold text-[11px] text-muted-soft tracking-[0.16em]">TODAY</span>
          <h2 className="font-bold text-[26px] leading-[1.4] tracking-[0.01em]">
            {done
              ? "この回は解き終わりました"
              : inProgress
                ? "続きから再開する"
                : "本日の演習を始める"}
          </h2>
          <p className="max-w-[100ch] text-pretty text-[13.5px] text-muted-soft leading-[1.9]">
            {setLabel}・全{questionCount}
            問・{choiceCounts.map((count) => `${count}択`).join("・")}
            {multipleCount > 0 ? `（複数選択${multipleCount}問を含む）` : "単一選択"}。
            1問あたりの目安は{secondsPerQuestion}秒です。
            単一選択は選ぶと採点され、複数選択は「解答を確定」で採点されます。
            {answered > 0 && `（${questionCount}問中 ${answered}問 解答済み）`}
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-3.5">
          {statCards(summary, setSummary).map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-[5px] rounded-xl border border-line p-[18px]"
            >
              <span className="font-bold text-[10.5px] text-muted-soft tracking-[0.12em]">
                {stat.label}
              </span>
              <span className="font-bold text-[28px] tracking-[-0.01em] tabular-nums">
                {stat.value}
                <span className="text-[15px]">{stat.unit}</span>
              </span>
              <span className="text-[11px] text-muted-soft">{stat.note}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {!done && (
            <button type="button" onClick={onStart} className={PRIMARY_BUTTON}>
              {inProgress ? "演習を再開" : "演習を開始"}
            </button>
          )}
          {answered > 0 && (
            <button
              type="button"
              onClick={onRestart}
              className={done ? PRIMARY_BUTTON : SECONDARY_BUTTON}
            >
              {done ? "もう一度解く" : "最初からやり直す"}
            </button>
          )}
          <button type="button" onClick={onGoDraw} className={SECONDARY_BUTTON}>
            ランダム出題
          </button>
          <button type="button" onClick={onGoReview} className={SECONDARY_BUTTON}>
            問題一覧を見る
          </button>
        </div>

        {(hasRetry || hasAllRetry || hasWeakPick) && (
          <div className="flex flex-col gap-3.5 border-line-soft border-t pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-bold text-[11px] text-muted-soft tracking-[0.12em]">
                解き直す
              </span>
              <Segmented
                label="出す順"
                options={[
                  { label: "回・問番号の順", value: false },
                  { label: "ランダム", value: true },
                ]}
                value={retryRandom}
                onChange={onRetryRandomChange}
              />
            </div>
            {(hasRetry || hasAllRetry) && (
              <div className="flex flex-col gap-2">
                <Segmented
                  label="解いた結果"
                  options={[
                    { label: "学習記録に入れる", value: true },
                    { label: "記録しない", value: false },
                  ]}
                  value={retryRecord}
                  onChange={onRetryRecordChange}
                />
                {!retryRecord && (
                  <span className="text-[12px] text-muted-soft">
                    正解しても「間違えた問題」から外れず、正答率・連続学習日数も変わりません。
                    フラグと苦手登録の付け外しだけは学習記録に残ります。
                  </span>
                )}
              </div>
            )}
            {hasRetry && (
              <div className="flex flex-wrap gap-3">
                {RETRY_KINDS.filter((kind) => retryCounts[kind] > 0).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => onRetry(kind)}
                    className={SECONDARY_BUTTON}
                  >
                    {RETRY_LABELS[kind]}だけ（{retryCounts[kind]}問）
                  </button>
                ))}
              </div>
            )}
            {hasAllRetry && (
              <div className="flex flex-col gap-2">
                <span className="text-[12px] text-muted-soft">
                  全{setCount}回をまとめて
                  {retryRecord && "（解いた結果は各回の学習記録に入ります）"}
                </span>
                <div className="flex flex-wrap gap-3">
                  {RETRY_KINDS.filter((kind) => allRetryCounts[kind] > 0).map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => onRetryAll(kind)}
                      className={SECONDARY_BUTTON}
                    >
                      全回の{RETRY_LABELS[kind]}（{allRetryCounts[kind]}問）
                    </button>
                  ))}
                </div>
              </div>
            )}
            {hasWeakPick && (
              <div className="flex flex-col gap-2">
                <span className="text-[12px] text-muted-soft">
                  苦手登録した問題から、解きたいものだけを選ぶ
                </span>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={onGoWeakPick} className={SECONDARY_BUTTON}>
                    苦手問題を選んで解く（{allRetryCounts.weak}問から）
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      <section className="overflow-hidden rounded-2xl border border-line bg-surface">
        <h3 className="border-line-soft border-b px-6 py-[18px] font-bold text-[12.5px] tracking-[0.04em]">
          分野別の到達度（{setLabel}）
        </h3>
        {setSummary.fieldStats.length === 0 ? (
          <p className="px-6 py-5 text-[12.5px] text-muted-soft leading-[1.9]">
            解答すると、分野ごとの到達度がここに出ます。集計は選んでいる回だけで、
            このブラウザに保存した解答から作ります。
          </p>
        ) : (
          <div className="flex flex-col gap-4 px-6 py-5">
            {setSummary.fieldStats.map((field) => (
              <MeterRow
                key={field.name}
                name={field.name}
                percent={field.percent}
                value={field.label}
                tone={masteryTone(field.percent)}
              />
            ))}
          </div>
        )}
      </section>

      {backup}

      {(summary.hasRecord || hasNotes) && (
        <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
          {hasNotes && (
            <ConfirmClearButton
              label="メモだけ消す"
              warning="このブラウザに保存したメモをすべて消します。学習記録は残ります。"
              onClear={onClearNotes}
            />
          )}
          <ConfirmClearButton
            label="学習記録を消す"
            warning="このブラウザに保存した記録とメモをすべて消します。"
            onClear={onClearRecord}
          />
        </div>
      )}
    </div>
  );
};
