"use client";

import { useCallback, useMemo, useState } from "react";

import type { PmDrillScreen } from "@/features/pm-drill/types";

import { isMultipleChoice, matchesAnswer, selectionsOf, toggleSelection } from "../answers";
import { choiceOrder } from "../choice-order";
import { drawQuestions } from "../draw";
import type { Stroke } from "../notes/note";
import { EMPTY_NOTE, noteOf } from "../notes/note";
import { noteStore } from "../notes/store";
import type { AnswerUndo } from "../progress/record";
import { attemptOf, FRESH_ATTEMPT } from "../progress/record";
import { progressStore } from "../progress/store";
import type { Attempt, QuizItem } from "../stats";
import { formatElapsed, isCorrect, summarize } from "../stats";
import type { Question } from "../types";
import { sourceId } from "../types";
import { useNotes } from "./use-notes";
import { useProgress } from "./use-progress";
import type { AttemptWriter } from "./use-scratch-attempts";
import { PROGRESS_WRITER, useScratchAttempts } from "./use-scratch-attempts";

export type Screen =
  | "home"
  | "draw"
  | "weak-pick"
  | "quiz"
  | "explain"
  | "result"
  | "review"
  | "vocab"
  | "pm-past"
  | "sc-pm-past"
  | "db-drill"
  | "nw-drill"
  | PmDrillScreen;

/** 解説を問題と同じ画面に出すか、解答後に解説画面へ移るか。 */
export type FeedbackMode = "inline" | "page";

export const REVIEW_FILTERS = ["すべて", "不正解のみ", "フラグ", "苦手登録"] as const;
export type ReviewFilter = (typeof REVIEW_FILTERS)[number];

/** 解き直しで絞り込む問題。間違えた問題か、苦手登録した問題。 */
export const RETRY_KINDS = ["wrong", "weak"] as const;
export type RetryKind = (typeof RETRY_KINDS)[number];

export const RETRY_LABELS: Record<RetryKind, string> = {
  wrong: "間違えた問題",
  weak: "苦手登録した問題",
};

/** 全回をまたいだ解き直し。選んでいる試験のすべての回から、間違えた・苦手登録した問題を集める。 */
export type AllRetryKind = `${RetryKind}-all`;

const allRetryKind = (kind: RetryKind): AllRetryKind => `${kind}-all`;

/**
 * 回の全問ではなく一部だけを出す理由。解き直し（今の回か全回か）か、
 * 全回の苦手登録から選んだ問題か、ランダム出題か。
 */
export type FocusKind = RetryKind | AllRetryKind | "weak-picked" | "draw";

/** 一部だけを出しているときに、帯へ出す名前。 */
export const FOCUS_LABELS: Record<FocusKind, string> = {
  wrong: "間違えた問題の解き直し",
  weak: "苦手登録した問題の解き直し",
  "wrong-all": "全回の間違えた問題の解き直し",
  "weak-all": "全回の苦手登録した問題の解き直し",
  "weak-picked": "選んだ苦手問題の解き直し",
  draw: "ランダム出題",
};

/**
 * 一部だけを出しているときの対象。始めた時点の問題で固定する（解くたびに対象が増減しないように）。
 * ランダム出題は回をまたぐので、ID ではなく問題そのものを並べた順に持つ。
 *
 * detached なら、解答を学習記録と切り離して持つ（ランダム出題と、その中での解き直し）。
 * marksInRecord なら、解答は切り離したまま、フラグと苦手登録だけは学習記録のものを見て書く
 * （「解いた結果を記録しない」で始めた解き直し。間違えた問題は正解しても間違えたまま残す）。
 */
type Focus = {
  kind: FocusKind;
  questions: Question[];
  detached: boolean;
  marksInRecord: boolean;
};

/** フラグと苦手登録。解答とは別に付ける印。 */
const MARK_KEYS = ["flagged", "weak"] as const;

const isWrong = (item: QuizItem): boolean => item.attempt.revealed && !isCorrect(item);

/** 解き直しの対象になる問題を、並びを保ったまま選ぶ。 */
const retryTargets = (items: QuizItem[], kind: RetryKind): QuizItem[] =>
  items.filter((item) => (kind === "wrong" ? isWrong(item) : item.attempt.weak));

/** 解き直しの対象を、ランダム順なら混ぜて出す。混ぜないときは回・問番号の順のまま。 */
const ordered = (questions: Question[], random: boolean): Question[] =>
  random ? drawQuestions(questions, "すべて") : questions;

/**
 * 演習画面の状態。
 *
 * 解答状況（選んだ選択肢・フラグ・苦手登録）は progressStore が持ち、リロードしても残る。
 * ここが持つのは、その回を今どう見ているか（画面・何問目・計測）だけ。
 *
 * examQuestions は選んでいる試験のすべての回の問題。全回をまたいだ解き直しに使う。
 */
export const useQuizSession = (questions: Question[], examQuestions: Question[] = questions) => {
  const record = useProgress();
  const notes = useNotes();
  const [screen, setScreen] = useState<Screen>("home");
  const [feedback, setFeedbackMode] = useState<FeedbackMode>("inline");
  const [notesOpen, setNotesOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [filter, setFilter] = useState<ReviewFilter>("すべて");
  const [closedGroups, setClosedGroups] = useState<string[]>([]);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState("—");
  // 最後にした解答を取り消すための値。取り消せるのはこの 1 件だけ。
  const [lastAnswer, setLastAnswer] = useState<AnswerUndo | null>(null);
  // 解き直し・ランダム出題の最中なら、その対象。null なら回の全問を出す。
  const [focus, setFocus] = useState<Focus | null>(null);
  // 解き直し・ランダム出題で開いた問題。前回の解答は、開いたときに初めて消す（途中でやめても、
  // まだ開いていない問題の前回の結果は残しておくため）。
  const [visited, setVisited] = useState<string[]>([]);
  // 学習ホームから解き直すとき、対象をランダム順で出すか。
  const [retryRandom, setRetryRandom] = useState(false);
  // 学習ホームから解き直すとき、解いた結果を学習記録に入れるか。入れなければ、正解しても
  // 「間違えた問題」から外れず、正答率・連続学習日数も変わらない。
  const [retryRecord, setRetryRecord] = useState(true);
  // ランダム出題の解答。学習記録には書かず、ランダム出題をやめたら捨てる。
  const scratch = useScratchAttempts();
  const detached = focus?.detached ?? false;
  const marksInRecord = focus?.marksInRecord ?? false;
  // 解答状況の書き込み先。ランダム出題と記録しない解き直しの最中は、学習記録ではなく
  // 使い捨ての入れ物へ書く。記録しない解き直しでも、フラグと苦手登録だけは学習記録へ書く。
  const writer = useMemo<AttemptWriter>(() => {
    if (!detached) return PROGRESS_WRITER;
    if (!marksInRecord) return scratch.writer;
    return {
      ...scratch.writer,
      patch: (questionId, patch) => {
        const marks: Partial<Attempt> = {};
        const rest: Partial<Attempt> = { ...patch };
        for (const key of MARK_KEYS) {
          if (key in patch) {
            marks[key] = patch[key];
            delete rest[key];
          }
        }
        if (Object.keys(marks).length > 0) PROGRESS_WRITER.patch(questionId, marks);
        if (Object.keys(rest).length > 0) scratch.writer.patch(questionId, rest);
      },
    };
  }, [detached, marksInRecord, scratch.writer]);

  const allItems = useMemo<QuizItem[]>(
    () =>
      questions.map((question) => ({
        question,
        attempt: attemptOf(record, sourceId(question.source)),
      })),
    [questions, record],
  );

  // 画面に出す問題。解き直し・ランダム出題の最中は対象だけを、その並びで出す。
  // 添字（index）はこの並びでの位置。
  // まだ開いていない問題は、保存してある前回の解答を残したまま、画面上は未解答として出す
  // （前回の解答で進み具合や正答率が埋まって見えないように）。書き込むのは開いた問題だけ。
  const items = useMemo<QuizItem[]>(() => {
    if (!focus) return allItems;
    return focus.questions.map((question) => {
      const id = sourceId(question.source);
      const saved = attemptOf(record, id);
      const scratched = scratch.attempts[id] ?? FRESH_ATTEMPT;
      const attempt = !detached
        ? saved
        : marksInRecord
          ? { ...scratched, flagged: saved.flagged, weak: saved.weak }
          : scratched;
      return {
        question,
        attempt: visited.includes(id)
          ? attempt
          : { ...attempt, picked: null, revealed: false, excluded: [] },
      };
    });
  }, [allItems, focus, detached, marksInRecord, scratch.attempts, record, visited]);

  // 収録回を切り替えたら、見ている位置と計測をその回のものに戻して学習ホームへ出す。
  // 解答状況は問題ごとに保存してあるので捨てない（戻ってくればその続きから解ける）。
  // 描画中に state を直すのは、回が変わった最初の描画で前の回の位置を見せないため。
  const [loadedFor, setLoadedFor] = useState(questions);
  if (loadedFor !== questions) {
    setLoadedFor(questions);
    setIndex(0);
    setScreen("home");
    setStartedAt(null);
    setElapsed("—");
    setLastAnswer(null);
    setFocus(null);
    setVisited([]);
    scratch.reset();
  }

  const current = items[index];
  const summary = useMemo(() => summarize(items), [items]);

  // 今の問題の選択肢をどの順で出すか。値は原本での添字で、記録した解答はこの並びに影響されない。
  // keepChoiceOrder が付いた問題だけは、設定にかかわらず原本の並びのまま出す。
  const order = useMemo(
    () =>
      current
        ? choiceOrder(
            current.question.choices.length,
            sourceId(current.question.source),
            record.shuffleSeed,
            record.shuffle && !current.question.keepChoiceOrder,
          )
        : [],
    [current, record.shuffle, record.shuffleSeed],
  );

  // 今の問題のメモ。書き込み先も問題ごとなので、ここで問題 ID を閉じ込めておく。
  const questionId = current ? sourceId(current.question.source) : null;
  const note = questionId ? noteOf(notes, questionId) : EMPTY_NOTE;

  const toggleNotes = useCallback(() => setNotesOpen((open) => !open), []);
  /** メモが 1 つでもあるか。学習ホームの「学習記録を消す」を出すかの判断に使う。 */
  const hasNotes = Object.keys(notes.notes).length > 0;

  const setNoteText = useCallback(
    (text: string) => {
      if (questionId) noteStore.setText(questionId, text);
    },
    [questionId],
  );

  const addStroke = useCallback(
    (stroke: Stroke) => {
      if (questionId) noteStore.addStroke(questionId, stroke);
    },
    [questionId],
  );

  const undoStroke = useCallback(() => {
    if (questionId) noteStore.undoStroke(questionId);
  }, [questionId]);

  const clearSketch = useCallback(() => {
    if (questionId) noteStore.clearSketch(questionId);
  }, [questionId]);

  /** 今の問題の解答状況だけを差し替える。 */
  const patchCurrent = useCallback(
    (patch: Partial<Attempt>) => {
      if (!current) return;
      writer.patch(sourceId(current.question.source), patch);
    },
    [current, writer],
  );

  /**
   * 問題を開く。解き直し・ランダム出題の最中なら、その問題の前回の解答をここで消す。
   * 一度開いた問題は消さない（戻って見直したときに、今回の解答が消えないように）。
   */
  const enter = useCallback(
    (next: number) => {
      setIndex(next);
      setScreen("quiz");
      if (!focus) return;
      const item = items[next];
      if (!item) return;
      const id = sourceId(item.question.source);
      if (visited.includes(id)) return;
      setVisited((prev) => [...prev, id]);
      writer.clear([id]);
    },
    [items, focus, visited, writer],
  );

  /** 画面を移る。学習ホームへ戻ったら、解き直し・ランダム出題をやめて回の全問に戻す。 */
  const navigate = useCallback(
    (next: Screen) => {
      if (next === "home") {
        setFocus(null);
        setVisited([]);
        setIndex(0);
        scratch.reset();
      }
      setScreen(next);
    },
    [scratch.reset],
  );

  /** 今の範囲で、解き直しの対象になる問題の数。 */
  const retryCounts = useMemo<Record<RetryKind, number>>(
    () => ({
      wrong: retryTargets(items, "wrong").length,
      weak: retryTargets(items, "weak").length,
    }),
    [items],
  );

  /** 選んでいる試験の全回で、解き直しの対象になる問題。学習記録の解答から選ぶ。 */
  const allRetryTargets = useCallback(
    (kind: RetryKind): Question[] =>
      retryTargets(
        examQuestions.map((question) => ({
          question,
          attempt: attemptOf(record, sourceId(question.source)),
        })),
        kind,
      ).map((item) => item.question),
    [examQuestions, record],
  );

  /** 全回をまたいだとき、解き直しの対象になる問題の数。 */
  const allRetryCounts = useMemo<Record<RetryKind, number>>(
    () => ({
      wrong: allRetryTargets("wrong").length,
      weak: allRetryTargets("weak").length,
    }),
    [allRetryTargets],
  );

  /**
   * 渡した問題だけを、渡した順で出し始める。detached なら解答を学習記録と切り離す。
   * marksInRecordNext なら、切り離しても、フラグと苦手登録だけは学習記録のものを使う。
   */
  const focusOn = useCallback(
    (kind: FocusKind, questions: Question[], detachedNext: boolean, marksInRecordNext = false) => {
      const first = questions[0];
      if (!first) return;
      const firstId = sourceId(first.source);
      // 1 問目はここで消す。学習記録へ書くときは種もここで 1 度だけ進めて、
      // シャッフル中なら前回と違う並びで出す。
      (detachedNext ? scratch.writer : PROGRESS_WRITER).restart([firstId]);
      setFocus({ kind, questions, detached: detachedNext, marksInRecord: marksInRecordNext });
      setVisited([firstId]);
      setLastAnswer(null);
      setIndex(0);
      setScreen("quiz");
      setStartedAt(Date.now());
    },
    [scratch.writer],
  );

  /**
   * 間違えた問題・苦手登録した問題だけを解き直す。今出している範囲から絞るので、
   * 解き直しの結果からもう一度「間違えた問題だけ」を選べば、さらに絞り込める。
   * ランダム出題・記録しない解き直しの中での解き直しは、そのまま学習記録と切り離して続ける。
   * 回の全問から始めるときは、学習ホームの「解いた結果」の選択に従う。
   * random なら対象を混ぜた順で出す。
   */
  const startRetry = useCallback(
    (kind: RetryKind, random = false) => {
      const keep = focus ? marksInRecord : !retryRecord;
      focusOn(
        kind,
        ordered(
          retryTargets(items, kind).map((item) => item.question),
          random,
        ),
        focus ? detached : keep,
        keep,
      );
    },
    [detached, focus, focusOn, items, marksInRecord, retryRecord],
  );

  /**
   * 選んでいる試験の全回から、間違えた問題・苦手登録した問題を集めて解き直す。
   * 回ごとの解き直しと同じく学習記録へ書くので、正解すれば各回の「間違えた問題」から外れる。
   * 学習ホームで「記録しない」を選んでいれば、解答は切り離して持ち、記録は変えない。
   */
  const startRetryAll = useCallback(
    (kind: RetryKind, random = false) =>
      focusOn(
        allRetryKind(kind),
        ordered(allRetryTargets(kind), random),
        !retryRecord,
        !retryRecord,
      ),
    [allRetryTargets, focusOn, retryRecord],
  );

  /** 選んでいる試験の全回で、苦手登録した問題。苦手問題を選んで解く画面に並べる。 */
  const weakQuestions = useMemo(() => allRetryTargets("weak"), [allRetryTargets]);

  /**
   * 苦手登録した問題から選んだものだけを解き直す。回をまたいでよい。
   * 全回の解き直しと同じく学習記録へ書く。random なら選んだ問題を混ぜた順で出す。
   */
  const startPicked = useCallback(
    (picked: Question[], random: boolean) => focusOn("weak-picked", ordered(picked, random), false),
    [focusOn],
  );

  /**
   * ランダムに引いた問題を出す。回をまたいでよい。
   * 解答は学習記録と切り離して持つので、回ごとの正答率・苦手登録・連続学習日数には入らない。
   */
  const startDraw = useCallback(
    (questions: Question[]) => {
      scratch.reset();
      focusOn("draw", questions, true);
    },
    [focusOn, scratch.reset],
  );

  /** 未解答の最初の問題から始める。全問解き終わっていれば 1 問目から見直す。 */
  const start = useCallback(() => {
    const next = items.findIndex((item) => !item.attempt.revealed);
    setIndex(next < 0 ? 0 : next);
    setScreen("quiz");
    setStartedAt(Date.now());
  }, [items]);

  /**
   * 解答をすべて捨てて 1 問目から始める。フラグと苦手登録は学習記録なので残す。
   * 解き直し・ランダム出題の最中なら、その対象だけをやり直す。
   */
  const restart = useCallback(() => {
    const ids = items.map((item) => sourceId(item.question.source));
    writer.restart(ids);
    if (focus) setVisited(ids);
    setLastAnswer(null);
    setIndex(0);
    setScreen("quiz");
    setStartedAt(Date.now());
  }, [items, focus, writer]);

  /** 単一選択は即採点。複数選択は確定前の選択として保存する。 */
  const pick = useCallback(
    (choice: number) => {
      if (!current || current.attempt.revealed) {
        return;
      }
      if (current.attempt.excluded.includes(choice)) {
        return;
      }
      if (isMultipleChoice(current.question)) {
        patchCurrent({ picked: toggleSelection(current.attempt.picked, choice) });
        return;
      }
      setLastAnswer(
        writer.answer(
          sourceId(current.question.source),
          choice,
          matchesAnswer(current.question.answer, choice),
        ),
      );
      if (feedback === "page") {
        setScreen("explain");
      }
    },
    [current, feedback, patchCurrent, writer],
  );

  const submit = useCallback(() => {
    if (!current || current.attempt.revealed || !isMultipleChoice(current.question)) {
      return;
    }
    if (selectionsOf(current.attempt.picked).length === 0) {
      return;
    }
    setLastAnswer(
      writer.answer(
        sourceId(current.question.source),
        current.attempt.picked,
        matchesAnswer(current.question.answer, current.attempt.picked),
      ),
    );
    if (feedback === "page") {
      setScreen("explain");
    }
  }, [current, feedback, writer]);

  /** 今の問題が、最後に解答した問題で、まだ取り消せるか。 */
  const canUndoPick =
    lastAnswer !== null &&
    questionId === lastAnswer.questionId &&
    current?.attempt.revealed === true;

  /** 押し間違えた解答を取り消して、選び直せる状態に戻す。 */
  const undoPick = useCallback(() => {
    if (!canUndoPick || !lastAnswer) return;
    writer.undo(lastAnswer);
    setLastAnswer(null);
    setScreen("quiz");
  }, [canUndoPick, lastAnswer, writer]);

  /** 明らかに違う選択肢を消し込む。 */
  const toggleExclude = useCallback(
    (choice: number) => {
      const excluded = current?.attempt.excluded ?? [];
      const removing = !excluded.includes(choice);
      if (removing && current && !current.attempt.revealed && isMultipleChoice(current.question)) {
        patchCurrent({
          picked: selectionsOf(current.attempt.picked).filter((index) => index !== choice),
          excluded: [...excluded, choice],
        });
        return;
      }
      patchCurrent({
        excluded: excluded.includes(choice)
          ? excluded.filter((c) => c !== choice)
          : [...excluded, choice],
      });
    },
    [current, patchCurrent],
  );

  const toggleFlag = useCallback(() => {
    patchCurrent({ flagged: !current?.attempt.flagged });
  }, [current, patchCurrent]);

  const toggleWeak = useCallback(() => {
    patchCurrent({ weak: !current?.attempt.weak });
  }, [current, patchCurrent]);

  const goTo = enter;

  const goPrev = useCallback(() => {
    enter(Math.max(0, index - 1));
  }, [enter, index]);

  /** 次の問題へ。最後の問題なら結果画面に移り、所要時間を確定する。 */
  const goNext = useCallback(() => {
    if (index + 1 >= items.length) {
      setElapsed(formatElapsed(startedAt ? Date.now() - startedAt : 0));
      setScreen("result");
      return;
    }
    enter(index + 1);
  }, [enter, index, items.length, startedAt]);

  /** 解説の出し方を切り替える。今見ている画面も、切り替え先に合わせて寄せる。 */
  const setFeedback = useCallback(
    (mode: FeedbackMode) => {
      setFeedbackMode(mode);
      if (mode === "inline" && screen === "explain") setScreen("quiz");
      if (mode === "page" && screen === "quiz" && current?.attempt.revealed) setScreen("explain");
    },
    [current, screen],
  );

  const toggleGroup = useCallback((group: string) => {
    setClosedGroups((prev) =>
      prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group],
    );
  }, []);

  return {
    screen,
    setScreen: navigate,
    feedback,
    setFeedback,
    shuffle: record.shuffle,
    setShuffle: progressStore.setShuffle,
    textScale: record.textScale,
    setTextScale: progressStore.setTextScale,
    order,
    note,
    hasNotes,
    notesOpen,
    toggleNotes,
    setNoteText,
    addStroke,
    undoStroke,
    clearSketch,
    index,
    items,
    current,
    summary,
    elapsed,
    filter,
    setFilter,
    closedGroups,
    toggleGroup,
    isLast: index + 1 >= items.length,
    /** 解き直し・ランダム出題の最中なら、どちらで何を出しているか。 */
    focusKind: focus?.kind ?? null,
    /** 記録しない解き直しの最中か。解いた結果が学習記録に入らないことを帯で知らせる。 */
    focusUnrecorded: marksInRecord,
    retryCounts,
    allRetryCounts,
    retryRandom,
    setRetryRandom,
    retryRecord,
    setRetryRecord,
    startRetry,
    startRetryAll,
    weakQuestions,
    startPicked,
    startDraw,
    start,
    restart,
    pick,
    submit,
    canUndoPick,
    undoPick,
    toggleExclude,
    toggleFlag,
    toggleWeak,
    goTo,
    goPrev,
    goNext,
  };
};

export type QuizSession = ReturnType<typeof useQuizSession>;
