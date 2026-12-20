import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { QUESTION_SETS } from "../data/questions";
import { NOTES_KEY } from "../notes/storage";
import { DEFAULT_NOTE_WIDTH, dayKey, NOTE_WIDTH_MAX, RECORD_VERSION } from "../progress/record";
import { STORAGE_KEY } from "../progress/storage";
import { TEXT_SCALE_RATIO } from "../text-scale";
import { choiceKey, formatSource, shortSource, sourceId } from "../types";
import { QuizApp } from "./quiz-app";

const FIRST_SET = QUESTION_SETS[0];
const QUESTIONS = FIRST_SET.questions;
const FIRST = QUESTIONS[0];
const singleAnswer = (question: (typeof QUESTIONS)[number]): number => {
  if (Array.isArray(question.answer)) {
    throw new Error("単一選択のテスト用問題が必要");
  }
  return question.answer;
};
const ANSWER_TEXT = FIRST.choices[singleAnswer(FIRST)]?.text ?? "";

/** 選択肢ボタンは読み上げ名がキー（ア〜エ）で始まる。除外ボタンは「選択肢〜を除外」。 */
const choiceButton = (index: number) =>
  screen.getByRole("button", { name: new RegExp(`^${choiceKey(index)}`) });

/** 今出ている選択肢ボタンを、画面に並んでいる順で返す。 */
const choiceButtons = () => screen.getAllByRole("button", { name: /^[アイウエ]/ });

/** 選択肢の中身だけを並び順に取り出す（先頭のラベルは落とす）。 */
const choiceTexts = () =>
  choiceButtons().map((button) => (button.textContent ?? "").replace(/^[アイウエ]/, ""));

/** 中身で選択肢ボタンを引く。並べ替えるとラベルが変わるので、こちらで引く。 */
const choiceButtonOf = (text: string) => {
  const button = choiceButtons().find((candidate) => candidate.textContent?.includes(text));
  if (!button) throw new Error(`「${text}」の選択肢が無い`);
  return button;
};

const startQuiz = async (user: ReturnType<typeof userEvent.setup>) => {
  const view = render(<QuizApp />);
  await user.click(screen.getByRole("button", { name: "演習を開始" }));
  return view;
};

/** 出題する回を選び直す。 */
const selectSet = async (user: ReturnType<typeof userEvent.setup>, label: string) => {
  await user.click(screen.getByRole("button", { name: /^出題する回/ }));
  await user.click(screen.getByRole("option", { name: label }));
};

/** メモを開く（開いていれば閉じる）。 */
const toggleNotes = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(screen.getByRole("button", { name: "メモ" }));
};

/**
 * 手書きの枠。jsdom は要素の大きさを持たないので、表示されているつもりの大きさを教える
 * （枠の幅が 0 のままだと、どこを触っても座標に直せない）。
 */
const sketchPad = () => {
  const pad = screen.getByLabelText("メモ（手書き）");
  vi.spyOn(pad, "getBoundingClientRect").mockReturnValue({
    left: 0,
    top: 0,
    width: 400,
    height: 300,
    right: 400,
    bottom: 300,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  } as DOMRect);
  return pad;
};

/** 保存してある学習記録を読む。 */
const readRecord = () => JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}");

/** 学習ホームの記録カード（この回の正答率・連続学習・苦手登録）。値と単位は別の要素で出る。 */
const statCard = (label: string) => {
  const card = screen.getByText(label).parentElement;
  if (!card) throw new Error(`${label} のカードが無い`);
  return within(card);
};

describe("QuizApp", () => {
  it("演習中でも、解くたびにこの回の正答率が出る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);

    // 1 問目を解く前は母数が無いので、数字は出さない
    expect(screen.getByText("正答率 —")).toBeInTheDocument();

    await user.click(choiceButton(singleAnswer(FIRST)));
    expect(screen.getByText("100%")).toBeInTheDocument();
    expect(screen.getByText("（1/1問）")).toBeInTheDocument();

    // 2 問目を間違えると、その場で半分に落ちる
    await user.click(screen.getByRole("button", { name: "次の問題へ" }));
    const second = QUESTIONS[1];
    if (!second) throw new Error("2 問目が無い");
    await user.click(choiceButton((singleAnswer(second) + 1) % second.choices.length));
    expect(screen.getByText("50%")).toBeInTheDocument();
    expect(screen.getByText("（1/2問）")).toBeInTheDocument();
  });

  it("メモの幅はドラッグで変えられ、記録に残る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await toggleNotes(user);

    const handle = screen.getByRole("button", { name: /メモの幅を変える/ });

    // つまんで左へ引くと広がる（幅は画面の右端からポインタまで）
    fireEvent.pointerDown(handle);
    fireEvent.pointerMove(window, { clientX: window.innerWidth - 520 });
    fireEvent.pointerUp(window);

    expect(readRecord().noteWidth).toBe(520);

    // 端より外へは行かない
    fireEvent.pointerDown(handle);
    fireEvent.pointerMove(window, { clientX: window.innerWidth - 9999 });
    fireEvent.pointerUp(window);

    expect(readRecord().noteWidth).toBe(NOTE_WIDTH_MAX);
  });

  it("メモの幅はキーでも変えられる", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await toggleNotes(user);

    const handle = screen.getByRole("button", { name: /メモの幅を変える/ });
    handle.focus();
    await user.keyboard("{ArrowLeft}");

    expect(readRecord().noteWidth).toBeGreaterThan(DEFAULT_NOTE_WIDTH);
  });

  it("学習ホームから演習を開始すると 1 問目が出る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);

    expect(screen.getByRole("heading", { name: "問 01" })).toBeInTheDocument();
    expect(screen.getByText(FIRST.text)).toBeInTheDocument();
    expect(screen.getByText(`1 / ${QUESTIONS.length}問`)).toBeInTheDocument();
  });

  it("解答するまで「次の問題へ」は押せない", async () => {
    const user = userEvent.setup();
    await startQuiz(user);

    const next = screen.getByRole("button", { name: "次の問題へ" });
    expect(next).toBeDisabled();

    await user.click(choiceButton(singleAnswer(FIRST)));
    expect(next).toBeEnabled();
  });

  it("次の問題へ進むと、読む位置が先頭に戻る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);

    // 長い問題を下まで読んだ状態を作る（右側の枠と、枠が積まれる狭い幅でのページの両方）
    const content = screen.getByRole("main").parentElement;
    if (!content) throw new Error("右側の枠が無い");
    content.scrollTop = 400;
    document.documentElement.scrollTop = 400;

    await user.click(choiceButton(singleAnswer(FIRST)));
    await user.click(screen.getByRole("button", { name: "次の問題へ" }));

    expect(screen.getByRole("heading", { name: "問 02" })).toBeInTheDocument();
    expect(content.scrollTop).toBe(0);
    expect(document.documentElement.scrollTop).toBe(0);
  });

  it("正解すると同じ画面に解説と出典が出る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);

    await user.click(choiceButton(singleAnswer(FIRST)));

    expect(screen.getByText(`出典：${formatSource(FIRST.source)}`)).toBeInTheDocument();
    if (FIRST.explain) expect(screen.getByText(FIRST.explain)).toBeInTheDocument();
  });

  it("出典は年度・期・試験区分・時間区分・問番号まで出る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await user.click(choiceButton(singleAnswer(FIRST)));

    expect(
      screen.getByText(/^出典：令和\d年度 (春|秋)期 応用情報技術者試験 午前 問1/),
    ).toBeInTheDocument();
  });

  it("図のある問題では、原本から切り出した画像が basePath 付きで出る", async () => {
    // どの回が既定でも動くよう、図を持つ最初の問題を探して開く
    const target = QUESTIONS.findIndex((q) => q.stem?.image || q.choices.some((c) => c.image));
    expect(target).toBeGreaterThanOrEqual(0);
    const question = QUESTIONS[target];
    if (!question) throw new Error("図のある問題が無い");
    const image = question.stem?.image ?? question.choices.find((c) => c.image)?.image;
    if (!image) throw new Error("画像が取れない");

    const user = userEvent.setup();
    await startQuiz(user);
    await user.click(screen.getByRole("button", { name: new RegExp(`^${target + 1}$`) }));

    expect(screen.getByAltText(image.alt)).toHaveAttribute("src", `/exam-prep${image.src}`);
  });

  it("条件を並べた問題では、箇条書きが点の付く一覧として出る", async () => {
    // 問題文は 1 つの段落なので、条件を text に書くと 1 行に溶ける。
    // stem.list に入れたものが <li> として出ることを見ておく。
    const target = QUESTIONS.findIndex((q) => q.stem?.list);
    expect(target).toBeGreaterThanOrEqual(0);
    const items = QUESTIONS[target]?.stem?.list?.items;
    if (!items) throw new Error("箇条書きのある問題が無い");

    const user = userEvent.setup();
    await startQuiz(user);
    await user.click(screen.getByRole("button", { name: new RegExp(`^${target + 1}$`) }));

    for (const item of items) {
      expect(screen.getByText(item).tagName).toBe("LI");
    }
  });

  it("間違えた問題は苦手登録に入る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);

    expect(screen.getByRole("button", { name: "苦手に登録" })).toBeInTheDocument();

    await user.click(choiceButton(singleAnswer(FIRST) === 0 ? 1 : 0));

    expect(screen.getByRole("button", { name: "苦手登録済" })).toBeInTheDocument();
  });

  it("押し間違えた解答は取り消して選び直せる", async () => {
    const user = userEvent.setup();
    await startQuiz(user);

    await user.click(choiceButton(singleAnswer(FIRST) === 0 ? 1 : 0));
    expect(screen.getByText("不正解")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "解答を取り消す" }));

    expect(screen.queryByText("不正解")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "次の問題へ" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "苦手に登録" })).toBeInTheDocument();
    expect(readRecord().recent).toEqual([]);

    await user.click(choiceButton(singleAnswer(FIRST)));
    expect(screen.getByText(/^正解：/)).toBeInTheDocument();
    expect(screen.queryByText("不正解")).not.toBeInTheDocument();
    expect(readRecord().recent).toEqual([true]);
  });

  it("取り消せるのは解答した直後の問題だけ", async () => {
    const user = userEvent.setup();
    await startQuiz(user);

    await user.click(choiceButton(singleAnswer(FIRST)));
    await user.click(screen.getByRole("button", { name: "次の問題へ" }));
    await user.click(screen.getByRole("button", { name: "前の問題" }));

    expect(screen.getByRole("button", { name: "解答を取り消す" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "次の問題へ" }));
    const second = QUESTIONS[1];
    if (!second) throw new Error("2 問目が無い");
    await user.click(choiceButton(singleAnswer(second)));
    await user.click(screen.getByRole("button", { name: "前の問題" }));

    expect(screen.queryByRole("button", { name: "解答を取り消す" })).not.toBeInTheDocument();
  });

  it("解説を別画面にしていても、取り消すと問題に戻って選び直せる", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await user.click(screen.getByRole("button", { name: "別画面" }));

    await user.click(choiceButton(singleAnswer(FIRST) === 0 ? 1 : 0));
    await user.click(screen.getByRole("button", { name: "解答を取り消す" }));

    expect(screen.getByRole("heading", { name: "問 01" })).toBeInTheDocument();
    expect(choiceButton(singleAnswer(FIRST))).toBeEnabled();
  });

  it("解説表示を「別画面」にすると解答後に解説画面へ移る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await user.click(screen.getByRole("button", { name: "別画面" }));

    await user.click(choiceButton(singleAnswer(FIRST)));

    expect(screen.getByRole("heading", { name: "正解" })).toBeInTheDocument();
    expect(screen.getByText(/あなたの解答：/)).toBeInTheDocument();
  });

  it("選択肢を除外すると打ち消し線が付く", async () => {
    const user = userEvent.setup();
    await startQuiz(user);

    const exclude = screen.getByRole("button", { name: "選択肢アを除外" });
    expect(exclude).toHaveAttribute("aria-pressed", "false");

    await user.click(exclude);

    expect(exclude).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(FIRST.choices[0]?.text ?? "")).toHaveClass("line-through");
  });

  it("除外した選択肢は押せず、除外を外すと選べる", async () => {
    const user = userEvent.setup();
    await startQuiz(user);

    const exclude = screen.getByRole("button", { name: "選択肢アを除外" });
    await user.click(exclude);

    expect(choiceButton(0)).toBeDisabled();
    await user.click(choiceButton(0));
    expect(screen.getByRole("button", { name: "次の問題へ" })).toBeDisabled();

    await user.click(exclude);

    expect(choiceButton(0)).toBeEnabled();
    await user.click(choiceButton(0));
    expect(screen.getByRole("button", { name: "次の問題へ" })).toBeEnabled();
  });

  it("選択肢をシャッフルすると並びが変わり、正誤は選んだ中身で決まる", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    const original = choiceTexts();

    await user.click(screen.getByRole("button", { name: "シャッフル" }));

    const shuffled = choiceTexts();
    expect(shuffled).not.toEqual(original);
    expect([...shuffled].sort()).toEqual([...original].sort());

    const position = shuffled.findIndex((text) => text.includes(ANSWER_TEXT));
    await user.click(choiceButtonOf(ANSWER_TEXT));

    // 「正解：ウ」のラベルも、原本の記号ではなく並べ替えた後の位置で出る
    expect(screen.getByText(`正解：${choiceKey(position)}`)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "次の問題へ" })).toBeEnabled();
  });

  it("シャッフル中は、出典に並べ替えた旨が出て、解説に原本の記号も併記される", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await user.click(screen.getByRole("button", { name: "シャッフル" }));

    await user.click(choiceButtonOf(ANSWER_TEXT));

    expect(
      screen.getByText(`出典：${formatSource(FIRST.source, "選択肢の順序を入れ替えて表示")}`),
    ).toBeInTheDocument();
    expect(screen.getByText(`原本 ${choiceKey(singleAnswer(FIRST))}`)).toBeInTheDocument();
  });

  it("解答したあとに切り替えても、正解と自分の解答は同じ選択肢に付く", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await user.click(choiceButton(singleAnswer(FIRST)));

    await user.click(screen.getByRole("button", { name: "シャッフル" }));

    expect(choiceButtonOf(ANSWER_TEXT).textContent).toContain("正解");
    await user.click(screen.getByRole("button", { name: "原本順" }));
    expect(choiceButtonOf(ANSWER_TEXT).textContent).toContain("正解");
  });

  it("原本の図が選択肢の記号を指す問題は、シャッフル中でも原本の並びのまま出す", async () => {
    const set = QUESTION_SETS.find((candidate) =>
      candidate.questions.some((question) => question.keepChoiceOrder),
    );
    if (!set) throw new Error("並べ替えを止めている問題が無い");
    const target = set.questions.findIndex((question) => question.keepChoiceOrder);
    const question = set.questions[target];
    if (!question) throw new Error("問題が取れない");

    const user = userEvent.setup();
    render(<QuizApp />);
    await user.click(screen.getByRole("button", { name: "シャッフル" }));
    await selectSet(user, set.label);
    await user.click(screen.getByRole("button", { name: /^演習を(開始|再開)/ }));
    await user.click(screen.getByRole("button", { name: new RegExp(`^${target + 1}$`) }));

    expect(choiceTexts()).toEqual(question.choices.map((choice) => choice.text));
  });

  it("シャッフルの設定は保存され、開き直しても残る", async () => {
    const user = userEvent.setup();
    const view = render(<QuizApp />);
    await user.click(screen.getByRole("button", { name: "シャッフル" }));

    view.unmount();
    render(<QuizApp />);

    expect(screen.getByRole("button", { name: "シャッフル" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("文字サイズを変えると読む文字の倍率が変わり、開き直しても残る", async () => {
    const user = userEvent.setup();
    // 倍率は画面全体を包む枠の CSS 変数として配り、text-read-* がそれを掛けて出す。
    const frameOf = (view: ReturnType<typeof render>) => view.container.firstElementChild;

    const view = render(<QuizApp />);
    expect(frameOf(view)).toHaveStyle({ "--text-scale": String(TEXT_SCALE_RATIO.standard) });

    await user.click(screen.getByRole("button", { name: "特大" }));
    expect(frameOf(view)).toHaveStyle({ "--text-scale": String(TEXT_SCALE_RATIO.xlarge) });

    view.unmount();
    const reopened = render(<QuizApp />);

    expect(screen.getByRole("button", { name: "特大" })).toHaveAttribute("aria-pressed", "true");
    expect(frameOf(reopened)).toHaveStyle({ "--text-scale": String(TEXT_SCALE_RATIO.xlarge) });
  });

  it("メモを開くと、自由入力と手書きの枠が出る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);

    expect(screen.queryByLabelText("メモ（文章）")).not.toBeInTheDocument();

    await toggleNotes(user);

    expect(screen.getByRole("complementary", { name: "メモ" })).toBeInTheDocument();
    expect(screen.getByLabelText("メモ（文章）")).toBeInTheDocument();
    expect(screen.getByLabelText("メモ（手書き）")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "メモを閉じる" }));

    expect(screen.queryByLabelText("メモ（文章）")).not.toBeInTheDocument();
  });

  it("メモの書き出しに改行だけを打っても消えない", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await toggleNotes(user);

    const text = screen.getByLabelText("メモ（文章）");
    await user.type(text, "{Enter}{Enter}");
    expect(text).toHaveValue("\n\n");

    // 改行だけのうちは「メモあり」の印は出さない（読めるものが無いため）
    expect(screen.getByRole("button", { name: "メモ" })).toBeInTheDocument();

    await user.type(text, "あとで書く");
    expect(text).toHaveValue("\n\nあとで書く");
  });

  it("書いたメモは問題ごとに保存され、開き直しても残る", async () => {
    const user = userEvent.setup();
    const view = await startQuiz(user);
    await toggleNotes(user);
    await user.type(screen.getByLabelText("メモ（文章）"), "桁落ちに注意");

    // 次の問題へ移るとメモも切り替わる（前の問題の書き込みは出てこない）
    await user.click(choiceButton(singleAnswer(FIRST)));
    await user.click(screen.getByRole("button", { name: "次の問題へ" }));
    expect(screen.getByLabelText("メモ（文章）")).toHaveValue("");

    // 開き直しても、1 問目のメモは残っている
    view.unmount();
    render(<QuizApp />);
    await user.click(screen.getByRole("button", { name: "演習を再開" }));
    await user.click(screen.getByRole("button", { name: /^1$/ }));
    await toggleNotes(user);

    expect(screen.getByLabelText("メモ（文章）")).toHaveValue("桁落ちに注意");
  });

  it("手書きはドラッグで足され、一つ戻す・全部消すで減らせる", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await toggleNotes(user);
    expect(screen.getByRole("button", { name: "全部消す" })).toBeDisabled();

    const pad = sketchPad();
    fireEvent.pointerDown(pad, { clientX: 40, clientY: 30 });
    fireEvent.pointerMove(pad, { clientX: 200, clientY: 150 });
    fireEvent.pointerUp(pad, { clientX: 200, clientY: 150 });

    expect(screen.getByRole("button", { name: "全部消す" })).toBeEnabled();

    await user.click(screen.getByRole("button", { name: "一つ戻す" }));

    expect(screen.getByRole("button", { name: "全部消す" })).toBeDisabled();
  });

  it("学習記録を消すとメモも消える", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await toggleNotes(user);
    await user.type(screen.getByLabelText("メモ（文章）"), "あとで見る");
    expect(window.localStorage.getItem(NOTES_KEY)).not.toBeNull();

    await user.click(screen.getByRole("button", { name: "学習ホーム" }));
    await user.click(screen.getByRole("button", { name: "学習記録を消す" }));
    await user.click(screen.getByRole("button", { name: "消す" }));

    expect(window.localStorage.getItem(NOTES_KEY)).toBeNull();
  });

  it("メモだけ消すと、メモは消えて学習記録は残る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await user.click(choiceButton(singleAnswer(FIRST)));
    await toggleNotes(user);
    await user.type(screen.getByLabelText("メモ（文章）"), "あとで見る");
    const recordBefore = window.localStorage.getItem(STORAGE_KEY);

    await user.click(screen.getByRole("button", { name: "学習ホーム" }));
    await user.click(screen.getByRole("button", { name: "メモだけ消す" }));
    // 押し間違いで消えないよう、確かめてから消す
    expect(window.localStorage.getItem(NOTES_KEY)).not.toBeNull();
    await user.click(screen.getByRole("button", { name: "消す" }));

    expect(window.localStorage.getItem(NOTES_KEY)).toBeNull();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe(recordBefore);
    // 消すメモが無くなったので、ボタンも引っ込む
    expect(screen.queryByRole("button", { name: "メモだけ消す" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "学習記録を消す" })).toBeInTheDocument();
  });

  it("見直し画面の「不正解のみ」で間違えた問題だけが残る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await user.click(choiceButton(singleAnswer(FIRST) === 0 ? 1 : 0));

    await user.click(screen.getByRole("button", { name: "問題一覧・見直し" }));
    expect(screen.getAllByText("未解答")).toHaveLength(QUESTIONS.length - 1);

    await user.click(screen.getByRole("button", { name: "不正解のみ" }));

    expect(screen.queryByText("未解答")).not.toBeInTheDocument();
    expect(screen.getByText("不正解")).toBeInTheDocument();
  });

  describe("解き直し", () => {
    const [Q1, Q2, Q3, Q4] = QUESTIONS;
    if (!Q1 || !Q2 || !Q3 || !Q4) throw new Error("4 問以上必要");
    const wrongOf = (question: (typeof QUESTIONS)[number]) =>
      (singleAnswer(question) + 1) % question.choices.length;
    const attempt = (picked: number | null, weak: boolean) => ({
      picked,
      revealed: picked !== null,
      flagged: false,
      weak,
      excluded: [],
    });

    /** 1・3 問目を間違え、2 問目は正解、4 問目は解かずに苦手登録だけした記録。 */
    const seed = () =>
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          version: RECORD_VERSION,
          setId: FIRST_SET.id,
          attempts: {
            [sourceId(Q1.source)]: attempt(wrongOf(Q1), true),
            [sourceId(Q2.source)]: attempt(singleAnswer(Q2), false),
            [sourceId(Q3.source)]: attempt(wrongOf(Q3), true),
            [sourceId(Q4.source)]: attempt(null, true),
          },
          recent: [false, true, false],
          days: [],
        }),
      );
    const attemptIn = (question: (typeof QUESTIONS)[number]) =>
      readRecord().attempts[sourceId(question.source)];

    it("学習ホームから、間違えた問題だけを順に解き直せる", async () => {
      seed();
      const user = userEvent.setup();
      render(<QuizApp />);

      await user.click(screen.getByRole("button", { name: "間違えた問題だけ（2問）" }));

      expect(screen.getByText("間違えた問題の解き直し")).toBeInTheDocument();
      expect(screen.getByText(Q1.text)).toBeInTheDocument();
      // 開いた問題は未解答に戻る。まだ開いていない問題の前回の結果は残す
      expect(attemptIn(Q1).revealed).toBe(false);
      expect(attemptIn(Q3).picked).toBe(wrongOf(Q3));
      // 開いていない問題の前回の解答は、進み具合と正答率に数えない
      expect(screen.getByText("正答率 —")).toBeInTheDocument();

      await user.click(choiceButton(singleAnswer(Q1)));
      await user.click(screen.getByRole("button", { name: "次の問題へ" }));
      expect(screen.getByText(Q3.text)).toBeInTheDocument();
      expect(attemptIn(Q3).revealed).toBe(false);

      await user.click(choiceButton(wrongOf(Q3)));
      await user.click(screen.getByRole("button", { name: "結果を見る" }));
      expect(screen.getByText(/2問中 1問正解/)).toBeInTheDocument();

      // 結果から、まだ間違えている問題だけにさらに絞れる
      await user.click(screen.getByRole("button", { name: "間違えた問題だけ解き直す（1問）" }));
      expect(screen.getByText(Q3.text)).toBeInTheDocument();
      expect(screen.getByText(/・1問/)).toBeInTheDocument();
    });

    it("苦手登録した問題だけを解き直せる。正解しても苦手登録は外れない", async () => {
      seed();
      const user = userEvent.setup();
      render(<QuizApp />);

      await user.click(screen.getByRole("button", { name: "苦手登録した問題だけ（3問）" }));
      expect(screen.getByText(Q1.text)).toBeInTheDocument();
      await user.click(choiceButton(singleAnswer(Q1)));

      expect(attemptIn(Q1).weak).toBe(true);
      // 2 問目は正解済みで苦手でもないので飛ばし、苦手登録した 3 問目へ進む
      await user.click(screen.getByRole("button", { name: "次の問題へ" }));
      expect(screen.getByText(Q3.text)).toBeInTheDocument();
    });

    it("「記録しない」で解き直すと、正解しても間違えた問題のまま残る", async () => {
      seed();
      const before = window.localStorage.getItem(STORAGE_KEY);
      const user = userEvent.setup();
      render(<QuizApp />);

      await user.click(screen.getByRole("button", { name: "記録しない" }));
      await user.click(screen.getByRole("button", { name: "間違えた問題だけ（2問）" }));
      expect(screen.getByText(/・記録しない/)).toBeInTheDocument();

      // 開いた問題も、解いた問題も、学習記録はそのまま
      expect(screen.getByText(Q1.text)).toBeInTheDocument();
      await user.click(choiceButton(singleAnswer(Q1)));
      expect(screen.getByText(/正答率/)).toHaveTextContent("100%");
      await user.click(screen.getByRole("button", { name: "次の問題へ" }));
      await user.click(choiceButton(singleAnswer(Q3)));
      expect(window.localStorage.getItem(STORAGE_KEY)).toBe(before);

      // この解き直しの中では正解として数える
      await user.click(screen.getByRole("button", { name: "結果を見る" }));
      expect(screen.getByText(/2問中 2問正解/)).toBeInTheDocument();

      // 学習ホームへ戻っても、間違えた問題は 2 問のまま
      await user.click(screen.getByRole("button", { name: "回の全問に戻る" }));
      expect(screen.getByRole("button", { name: "間違えた問題だけ（2問）" })).toBeInTheDocument();
    });

    it("「記録しない」の解き直しでも、苦手登録の付け外しは学習記録に残る", async () => {
      seed();
      const user = userEvent.setup();
      render(<QuizApp />);

      await user.click(screen.getByRole("button", { name: "記録しない" }));
      await user.click(screen.getByRole("button", { name: "間違えた問題だけ（2問）" }));
      expect(attemptIn(Q1).weak).toBe(true);
      await user.click(screen.getByRole("button", { name: "苦手登録済" }));

      expect(attemptIn(Q1)).toMatchObject({ weak: false, picked: wrongOf(Q1), revealed: true });
    });

    it("途中でやめて学習ホームへ戻ると、回の全問に戻る", async () => {
      seed();
      const user = userEvent.setup();
      render(<QuizApp />);

      await user.click(screen.getByRole("button", { name: "間違えた問題だけ（2問）" }));
      await user.click(screen.getByRole("button", { name: "回の全問に戻る" }));

      expect(screen.queryByText("間違えた問題の解き直し")).not.toBeInTheDocument();
      // 開いただけの 1 問目は未解答に戻り、開いていない 3 問目は間違えたまま残る
      expect(screen.getByRole("button", { name: "間違えた問題だけ（1問）" })).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "問題一覧を見る" }));
      expect(screen.getAllByText("未解答")).toHaveLength(QUESTIONS.length - 2);
    });

    it("間違えた問題が無ければ、解き直しのボタンは出ない", () => {
      render(<QuizApp />);

      expect(screen.queryByRole("button", { name: /だけ（\d+問）/ })).not.toBeInTheDocument();
      expect(screen.queryByRole("button", { name: /^全回の/ })).not.toBeInTheDocument();
    });

    describe("全回をまとめて", () => {
      const SECOND_SET = QUESTION_SETS[1];
      if (!SECOND_SET || SECOND_SET.exam !== FIRST_SET.exam)
        throw new Error("同じ試験の回が 2 つ必要");
      const [S1, S2] = SECOND_SET.questions;
      if (!S1 || !S2) throw new Error("2 問以上必要");

      /** 1 回目の 1 問目と 2 回目の 1 問目を間違え、2 回目の 2 問目は苦手登録だけした記録。 */
      const seedAcross = () =>
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            version: RECORD_VERSION,
            setId: FIRST_SET.id,
            attempts: {
              [sourceId(Q1.source)]: attempt(wrongOf(Q1), false),
              [sourceId(S1.source)]: attempt(wrongOf(S1), false),
              [sourceId(S2.source)]: attempt(null, true),
            },
            recent: [false, false],
            days: [],
          }),
        );

      it("選んでいる回の外で間違えた問題も、回・問番号の順で解き直せて、学習記録に入る", async () => {
        seedAcross();
        const user = userEvent.setup();
        render(<QuizApp />);

        // 今の回だけなら 1 問、全回なら 2 問
        expect(screen.getByRole("button", { name: "間違えた問題だけ（1問）" })).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "全回の間違えた問題（2問）" }));

        expect(screen.getByText("全回の間違えた問題の解き直し")).toBeInTheDocument();
        expect(screen.getByText(Q1.text)).toBeInTheDocument();
        await user.click(choiceButton(singleAnswer(Q1)));
        await user.click(screen.getByRole("button", { name: "次の問題へ" }));
        expect(screen.getByText(S1.text)).toBeInTheDocument();

        // 別の回の問題でも、解いた結果はその問題の学習記録に入る
        await user.click(choiceButton(singleAnswer(S1)));
        expect(attemptIn(S1)).toMatchObject({ picked: singleAnswer(S1), revealed: true });
      });

      it("ランダムを選ぶと、混ぜた順で出す", async () => {
        // 1 問目の位置に、末尾の問題を引いてくる
        vi.spyOn(Math, "random").mockReturnValue(0.99);
        seedAcross();
        const user = userEvent.setup();
        render(<QuizApp />);

        await user.click(screen.getByRole("button", { name: "ランダム" }));
        await user.click(screen.getByRole("button", { name: "全回の間違えた問題（2問）" }));

        expect(screen.getByText(S1.text)).toBeInTheDocument();
      });

      it("苦手登録した問題も全回から集める", async () => {
        seedAcross();
        const user = userEvent.setup();
        render(<QuizApp />);

        await user.click(screen.getByRole("button", { name: "全回の苦手登録した問題（1問）" }));
        expect(screen.getByText("全回の苦手登録した問題の解き直し")).toBeInTheDocument();
        expect(screen.getByText(S2.text)).toBeInTheDocument();
      });

      describe("苦手問題を選んで解く", () => {
        /** 1 回目の 1 問目、2 回目の 1・2 問目を苦手登録した記録。 */
        const seedWeak = () =>
          window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
              version: RECORD_VERSION,
              setId: FIRST_SET.id,
              attempts: {
                [sourceId(Q1.source)]: attempt(null, true),
                [sourceId(S1.source)]: attempt(null, true),
                [sourceId(S2.source)]: attempt(null, true),
              },
              recent: [],
              days: [],
            }),
          );

        /** 学習ホームから選ぶ画面へ移り、全回の苦手登録が回・問番号の順に並ぶことを確かめる。 */
        const openPicker = async (user: ReturnType<typeof userEvent.setup>) => {
          await user.click(screen.getByRole("button", { name: "苦手問題を選んで解く（3問から）" }));
          const boxes = screen.getAllByRole("checkbox");
          expect(boxes).toHaveLength(3);
          return boxes;
        };

        it("選んだ問題だけを、回・問番号の順で出せる", async () => {
          seedWeak();
          const user = userEvent.setup();
          render(<QuizApp />);

          const [, boxS1, boxS2] = await openPicker(user);
          const startButton = screen.getByRole("button", { name: "選んだ問題を解く" });
          expect(startButton).toBeDisabled();

          await user.click(boxS1 as HTMLElement);
          await user.click(boxS2 as HTMLElement);
          await user.click(screen.getByRole("button", { name: "回・問番号の順" }));
          await user.click(startButton);

          expect(screen.getByText("選んだ苦手問題の解き直し")).toBeInTheDocument();
          expect(screen.getByText(S1.text)).toBeInTheDocument();
          await user.click(choiceButton(singleAnswer(S1)));
          await user.click(screen.getByRole("button", { name: "次の問題へ" }));
          expect(screen.getByText(S2.text)).toBeInTheDocument();

          // 選んだ問題でも、解いた結果は学習記録に入る
          expect(attemptIn(S1)).toMatchObject({ picked: singleAnswer(S1), revealed: true });
        });

        it("出す順はランダムから始まり、選んだ問題を混ぜて出す", async () => {
          // 1 問目の位置に、末尾の問題を引いてくる
          vi.spyOn(Math, "random").mockReturnValue(0.99);
          seedWeak();
          const user = userEvent.setup();
          render(<QuizApp />);

          const [boxQ1, , boxS2] = await openPicker(user);
          await user.click(boxQ1 as HTMLElement);
          await user.click(boxS2 as HTMLElement);
          expect(screen.getByText("2問をランダムな順で出します。")).toBeInTheDocument();
          await user.click(screen.getByRole("button", { name: "選んだ問題を解く" }));

          expect(screen.getByText(S2.text)).toBeInTheDocument();
        });
      });
    });
  });

  describe("ランダム出題", () => {
    const SECOND_SET = QUESTION_SETS[1];
    if (!SECOND_SET || SECOND_SET.exam !== FIRST_SET.exam)
      throw new Error("同じ試験の回が 2 つ必要");
    const FIELD = "セキュリティ";

    /** 乱数を 0 に固定すると、範囲の手前から順に引かれる。 */
    const fixRandom = () => vi.spyOn(Math, "random").mockReturnValue(0);

    /** ランダム出題の画面で、1・2 番目の回のセキュリティだけに絞る。 */
    const narrow = async (user: ReturnType<typeof userEvent.setup>) => {
      await user.click(screen.getByRole("button", { name: "ランダム出題" }));
      const [setSection, fieldSection] = screen
        .getAllByRole("button", { name: "すべて解除" })
        .map((button) => button.closest("section"));
      if (!setSection || !fieldSection) throw new Error("回と分野の枠が無い");
      await user.click(within(setSection).getByRole("button", { name: "すべて解除" }));
      await user.click(
        within(setSection).getByRole("button", { name: new RegExp(`^${FIRST_SET.label}`) }),
      );
      await user.click(
        within(setSection).getByRole("button", { name: new RegExp(`^${SECOND_SET.label}`) }),
      );
      await user.click(within(fieldSection).getByRole("button", { name: "すべて解除" }));
      await user.click(within(fieldSection).getByRole("button", { name: new RegExp(`^${FIELD}`) }));
    };

    const pool = [...FIRST_SET.questions, ...SECOND_SET.questions].filter(
      (question) => question.field === FIELD,
    );

    it("選んだ回・分野の中から、決めた数だけ出す", async () => {
      fixRandom();
      const user = userEvent.setup();
      render(<QuizApp />);

      await narrow(user);
      await user.click(screen.getByRole("button", { name: "10問" }));
      expect(screen.getByText(`${pool.length}問から 10問を出します。`)).toBeInTheDocument();

      await user.click(screen.getByRole("button", { name: "出題する" }));
      expect(screen.getByText("ランダム出題")).toBeInTheDocument();
      expect(screen.getByText(/・10問/)).toBeInTheDocument();
      const first = pool[0];
      if (!first) throw new Error("範囲が空");
      expect(screen.getByText(first.text)).toBeInTheDocument();
      // 回をまたいで出すので、どの回の問題かは出典で分かるようにしてある
      expect(screen.getByText(shortSource(first.source))).toBeInTheDocument();
    });

    it("回も分野も選んでいなければ、出題できない", async () => {
      const user = userEvent.setup();
      render(<QuizApp />);

      await user.click(screen.getByRole("button", { name: "ランダム出題" }));
      await user.click(screen.getAllByRole("button", { name: "すべて解除" })[0] as HTMLElement);

      expect(screen.getByRole("button", { name: "出題する" })).toBeDisabled();
      expect(screen.getByText(/出題できる問題がありません/)).toBeInTheDocument();
    });

    it("解答済みの問題も未解答として出し、解いた結果は学習記録に書かない", async () => {
      fixRandom();
      const first = pool[0];
      if (!first) throw new Error("範囲が空");
      // 先に元の回で、引かれる問題を間違えておく
      const wrong = (singleAnswer(first) + 1) % first.choices.length;
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          version: RECORD_VERSION,
          setId: FIRST_SET.id,
          attempts: {
            [sourceId(first.source)]: {
              picked: wrong,
              revealed: true,
              flagged: false,
              weak: true,
              excluded: [],
            },
          },
          recent: [false],
          days: [],
        }),
      );
      const user = userEvent.setup();
      render(<QuizApp />);

      await narrow(user);
      await user.click(screen.getByRole("button", { name: "出題する" }));
      expect(screen.getByText(first.text)).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "次の問題へ" })).toBeDisabled();

      const before = window.localStorage.getItem(STORAGE_KEY);
      await user.click(choiceButton(singleAnswer(first)));
      expect(screen.getByText(/正答率/)).toHaveTextContent("100%");
      // 2 問目は間違える
      const second = pool[1];
      if (!second) throw new Error("範囲が 2 問以上必要");
      await user.click(screen.getByRole("button", { name: "次の問題へ" }));
      await user.click(choiceButton((singleAnswer(second) + 1) % second.choices.length));

      // ここまで、学習記録には何も書いていない（元の回の間違いも、苦手登録も、学習日もそのまま）
      expect(window.localStorage.getItem(STORAGE_KEY)).toBe(before);
      expect(readRecord().attempts[sourceId(first.source)].picked).toBe(wrong);
      expect(readRecord().days).toEqual([]);

      // 学習ホームへ戻ると回の全問に戻り、元の回では間違えたままになっている
      await user.click(screen.getByRole("button", { name: "回の全問に戻る" }));
      expect(screen.queryByRole("button", { name: "回の全問に戻る" })).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: "間違えた問題だけ（1問）" })).toBeInTheDocument();
    });

    it("ランダム出題の中で間違えた問題だけを解き直しても、学習記録には書かない", async () => {
      fixRandom();
      const user = userEvent.setup();
      render(<QuizApp />);

      await narrow(user);
      await user.click(screen.getByRole("button", { name: "10問" }));
      await user.click(screen.getByRole("button", { name: "出題する" }));
      for (const question of pool.slice(0, 10)) {
        await user.click(choiceButton((singleAnswer(question) + 1) % question.choices.length));
        await user.click(screen.getByRole("button", { name: /次の問題へ|結果を見る/ }));
      }
      expect(screen.getByText(/10問中 0問正解/)).toBeInTheDocument();

      await user.click(screen.getByRole("button", { name: "間違えた問題だけ解き直す（10問）" }));
      expect(screen.getByText("間違えた問題の解き直し")).toBeInTheDocument();
      await user.click(choiceButton(singleAnswer(pool[0] as (typeof QUESTIONS)[number])));

      expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
    });
  });

  it("全問正解すると結果画面が 100% を出す", { timeout: 60_000 }, async () => {
    // 80 問ぶんクリックするので、イベント間の既定の遅延を切る
    const user = userEvent.setup({ delay: null });
    await startQuiz(user);

    for (const question of QUESTIONS) {
      await user.click(choiceButton(singleAnswer(question)));
      await user.click(screen.getByRole("button", { name: /次の問題へ|結果を見る/ }));
    }

    const score = screen.getByText("SCORE").parentElement;
    expect(score).not.toBeNull();
    expect(within(score as HTMLElement).getByText("100")).toBeInTheDocument();
    expect(
      screen.getByText(new RegExp(`${QUESTIONS.length}問中 ${QUESTIONS.length}問正解`)),
    ).toBeInTheDocument();
  });

  it("出題する回を切り替えると問題が入れ替わり、戻すと解答状況が残る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await user.click(choiceButton(singleAnswer(FIRST)));
    expect(screen.getByRole("button", { name: "次の問題へ" })).toBeEnabled();

    const other = QUESTION_SETS[1];
    if (!other) throw new Error("収録回が2つ以上必要");
    await selectSet(user, other.label);

    // 学習ホームへ戻る。切り替えた先はまだ手つかず
    expect(screen.getByRole("button", { name: "演習を開始" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "演習を開始" }));
    expect(screen.getByText(other.questions[0].text)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "次の問題へ" })).toBeDisabled();

    // 元の回へ戻すと、さっきの解答から続けられる
    await selectSet(user, FIRST_SET.label);
    await user.click(screen.getByRole("button", { name: "演習を再開" }));
    expect(screen.getByRole("heading", { name: "問 02" })).toBeInTheDocument();
  });

  it("解答は保存され、開き直しても続きから解ける", async () => {
    const user = userEvent.setup();
    const view = await startQuiz(user);
    await user.click(choiceButton(singleAnswer(FIRST)));

    view.unmount();
    render(<QuizApp />);

    expect(
      screen.getByText(new RegExp(`${QUESTIONS.length}問中 1問 解答済み`)),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "演習を再開" }));
    expect(screen.getByRole("heading", { name: "問 02" })).toBeInTheDocument();
  });

  it("学習記録は localStorage から読み直す", () => {
    const other = QUESTION_SETS[1];
    if (!other) throw new Error("収録回が2つ以上必要");
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: RECORD_VERSION,
        setId: other.id,
        attempts: {
          [sourceId(other.questions[0].source)]: {
            picked: other.questions[0].answer,
            revealed: true,
            flagged: false,
            weak: false,
            excluded: [],
          },
        },
        recent: [true],
        days: [dayKey(new Date())],
      }),
    );

    render(<QuizApp />);

    // 前に選んでいた回・その回の正答率・連続学習日数が、サンプル値ではなく記録から出る
    expect(screen.getByRole("button", { name: /^出題する回/ })).toHaveAccessibleName(
      `出題する回 ${other.label}`,
    );
    expect(statCard("この回の正答率").getByText("100")).toBeInTheDocument();
    expect(statCard("連続学習").getByText("1")).toBeInTheDocument();
    expect(screen.getByText("学習 1日連続")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "演習を再開" })).toBeInTheDocument();
  });

  it("学習記録を消すと、数字も解答状況も戻る", async () => {
    const user = userEvent.setup();
    await startQuiz(user);
    await user.click(choiceButton(singleAnswer(FIRST) === 0 ? 1 : 0));
    await user.click(screen.getByRole("button", { name: "学習ホーム" }));
    expect(statCard("苦手登録").getByText("1")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "学習記録を消す" }));
    await user.click(screen.getByRole("button", { name: "消す" }));

    expect(statCard("苦手登録").getByText("0")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "演習を開始" })).toBeInTheDocument();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("サイドバーと右側は、幅があるときそれぞれスクロールする", () => {
    render(<QuizApp />);

    const content = screen.getByRole("main").parentElement;
    expect(screen.getByRole("complementary")).toHaveClass("md:overflow-y-auto");
    expect(content).toHaveClass("md:overflow-y-auto");
  });

  it("サイドバーには収録済みの試験だけが並ぶ", () => {
    render(<QuizApp />);

    const sidebar = within(screen.getByRole("complementary"));
    // 応用情報は午前と午後を別の項目にしている
    expect(sidebar.getAllByRole("button", { name: /応用情報技術者試験/ })).toHaveLength(2);
    expect(sidebar.getByRole("button", { name: /応用情報技術者試験 午後/ })).toBeInTheDocument();
    // 問題を収録していない区分は載せない（押しても中身が無い項目にしないため）
    expect(sidebar.queryByRole("button", { name: /基本情報技術者試験/ })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("応用情報技術者試験");
  });

  it("応用情報の午後は、設問の上に事例文を出す", async () => {
    const user = userEvent.setup();
    render(<QuizApp />);

    const sidebar = within(screen.getByRole("complementary"));
    await user.click(sidebar.getByRole("button", { name: /応用情報技術者試験 午後/ }));
    await user.click(screen.getByRole("button", { name: "演習を開始" }));

    const first = QUESTION_SETS.find((set) => set.exam === "APPM")?.questions[0];
    const scenario = first?.scenario;
    expect(scenario).toBeDefined();
    if (!first || !scenario) return;
    expect(screen.getByText(`〔${scenario.title}〕`)).toBeInTheDocument();
    expect(screen.getByText(scenario.body[0] ?? "")).toBeInTheDocument();
    expect(screen.getByText(first.text)).toBeInTheDocument();
  });

  it("午後過去問のタブでは、回ごとに IPA の PDF へのリンクと、解いた記録・自己採点を付けられる", async () => {
    const user = userEvent.setup();
    render(<QuizApp />);
    await user.click(screen.getByRole("button", { name: /^過去\s*応用情報 午後 過去問/ }));

    const latest = within(screen.getByRole("region", { name: "令和7年度 秋期" }));
    expect(latest.getByRole("link", { name: "問題冊子（PDF）" })).toHaveAttribute(
      "href",
      expect.stringMatching(/2025r07a_ap_pm_qs\.pdf$/),
    );

    await user.click(
      latest.getByRole("button", { name: "令和7年度 秋期 応用情報技術者試験 午後 問1 を解いた" }),
    );
    expect(
      latest.getByRole("button", {
        name: "令和7年度 秋期 応用情報技術者試験 午後 問1 の記録を消す",
      }),
    ).toBeInTheDocument();

    const score = latest.getByRole("spinbutton", {
      name: "令和7年度 秋期 応用情報技術者試験 午後 問5 の自己採点",
    });
    await user.type(score, "72{Enter}");
    const saved = JSON.parse(window.localStorage.getItem("exam-prep:pm-past:v1") ?? "{}");
    expect(saved.attempts["ap-r07-aki-pm-01"]).toBeDefined();
    expect(saved.attempts["ap-r07-aki-pm-05"]?.score).toBe(72);

    // 左で問を選ぶと、その問だけが回をまたいで並ぶ
    await user.click(screen.getByRole("button", { name: /データベース/ }));
    expect(latest.queryByText("ネットワーク")).not.toBeInTheDocument();
    expect(latest.getByText("データベース")).toBeInTheDocument();

    // 上のメニューには置かず、左の試験の一覧から開く。試験を選び直すと学習ホームに戻る
    expect(screen.queryByRole("button", { name: "午後過去問" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^過去\s*応用情報 午後 過去問/ })).toHaveAttribute(
      "aria-current",
      "true",
    );
    await user.click(screen.getByRole("button", { name: /Cloud Digital Leader/ }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Cloud Digital Leader");
  });

  it("書き起こした午後の問題は、左に問題文・右に解答欄を出し、「解答例を見る」で解答例と解説を出す", async () => {
    const user = userEvent.setup();
    render(<QuizApp />);
    await user.click(screen.getByRole("button", { name: /^過去\s*応用情報 午後 過去問/ }));
    await user.click(
      screen.getByRole("button", {
        name: "令和7年度 秋期 応用情報技術者試験 午後 問1 をこのサイトで解く",
      }),
    );

    // 左は問題文。空欄は枠、図は原本から切り出したもの
    expect(screen.getByText(/企業グループのセキュリティ対策に関する次の記述/)).toBeInTheDocument();
    expect(screen.getAllByRole("img", { name: "空欄a" }).length).toBeGreaterThan(0);
    expect(
      screen.getByRole("img", { name: /^図1 Z社グループのネットワーク構成/ }),
    ).toBeInTheDocument();

    // 右は解答欄。書いた答えはこのブラウザに残る
    const answers = within(screen.getByRole("complementary", { name: "解答欄" }));
    // 解答群から選ぶ欄は、記号に中身を添えた選択肢から選ぶ
    const slotA = answers.getByRole("combobox", { name: "設問1 a の答え" });
    expect(within(slotA).getByRole("option", { name: "ク　境界防御" })).toBeInTheDocument();
    await user.selectOptions(slotA, "ク");
    await user.selectOptions(answers.getByRole("combobox", { name: "設問1 b の答え" }), "ア");
    // 長い選択肢は、選んだものの全文を欄の下に出す
    await user.selectOptions(answers.getByRole("combobox", { name: "設問3 (1) の答え" }), "イ");
    expect(
      answers.getByText(/^イ\s+Z 社グループ各社でセキュリティインシデントが発生した場合/, {
        selector: "p",
      }),
    ).toBeInTheDocument();
    // 字数制限を超えると、超えた字数と、はみ出した部分を出す
    const slotC = answers.getByRole("textbox", { name: "設問2 c の答え" });
    await user.type(slotC, "初期設定のまま");
    expect(answers.getByText(/7字（2字オーバー）/)).toBeInTheDocument();
    expect(slotC).toHaveAttribute("aria-invalid", "true");
    expect(slotC).toHaveAccessibleDescription(/はみ出し：\s*まま/);
    await user.clear(slotC);
    await user.type(slotC, "初期");
    expect(slotC).not.toHaveAttribute("aria-invalid");
    const saved = JSON.parse(window.localStorage.getItem("exam-prep:pm-past-answers:v1") ?? "{}");
    expect(saved["ap-r07-aki-pm-01"]).toMatchObject({ "設問1 a": "ク", "設問2 c": "初期" });
    expect(answers.queryByText("解答例")).not.toBeInTheDocument();

    await user.click(answers.getByRole("button", { name: "解答例を見る" }));
    // 選んだ記号の欄は自動で ○×。記述の欄と、選んでいない記号の欄には自分で ○× を付ける
    expect(answers.queryByRole("group", { name: "設問1 a の自己採点" })).not.toBeInTheDocument();
    expect(answers.getByRole("group", { name: "設問2 c の自己採点" })).toBeInTheDocument();
    expect(answers.getByRole("group", { name: "設問1 d の自己採点" })).toBeInTheDocument();
    expect(answers.getAllByText(/^オ\s+SBOM$/, { selector: "span" })).toHaveLength(2);
    expect(answers.getByRole("region", { name: "自己採点" })).toHaveTextContent(
      /○ 1 ・ × 2 ・ 未採点 5（全 8 欄）記号の欄 1\/5 正解/,
    );

    // 境目は ← → でも動かせる
    const handle = screen.getByRole("button", { name: /^解答欄の幅を変える（今 400px/ });
    handle.focus();
    await user.keyboard("{ArrowLeft}");
    expect(handle).toHaveAccessibleName(/今 440px/);
    expect(answers.getByText("出題趣旨（IPA）")).toBeInTheDocument();
    // 解説は解答欄の下の「解説」にまとめ、欄ごとに本文の手がかり・答えまでの考え方などを出す
    const explain = within(answers.getByRole("region", { name: "解説" }));
    expect(explain.getByRole("article", { name: "設問3 (2) の解説" })).toHaveTextContent(
      "答えまでの考え方",
    );
    expect(answers.getAllByRole("heading", { name: "答えまでの考え方" })).toHaveLength(8);
    expect(answers.getAllByRole("heading", { name: "本文の手がかり" })).toHaveLength(8);
    expect(answers.getByRole("heading", { name: "設問1 解答群の用語" })).toBeInTheDocument();
    expect(answers.getByRole("heading", { name: "この問の解き方" })).toBeInTheDocument();
    expect(answers.getByText(/ログを分析して不正を検知できるから」だけでは/)).toBeInTheDocument();
    // 解答例を見たら、解いた記録が付く
    const record = JSON.parse(window.localStorage.getItem("exam-prep:pm-past:v1") ?? "{}");
    expect(record.attempts["ap-r07-aki-pm-01"]).toBeDefined();

    await user.click(screen.getByRole("button", { name: "← 午後過去問の一覧へ" }));
    expect(screen.getByRole("region", { name: "令和7年度 秋期" })).toBeInTheDocument();
  });

  it("ACE の総合問題7〜9を選ぶと、4択と5択の両方があることを案内する", async () => {
    const user = userEvent.setup();
    render(<QuizApp />);
    const sidebar = within(screen.getByRole("complementary"));
    const ace = sidebar.getByRole("button", { name: /Associate Cloud Engineer/ });
    const count = QUESTION_SETS.filter((set) => set.id.startsWith("ace-comprehensive-")).length;
    expect(ace).toHaveTextContent(`総合${count}回`);
    await user.click(ace);
    for (const label of ["総合問題7", "総合問題8", "総合問題9"]) {
      await selectSet(user, label);
      expect(
        screen.getByText(new RegExp(`${label}・全50問・4択・5択（複数選択8問を含む）`)),
      ).toBeInTheDocument();
    }
  });

  it("試験を選び直すと、その試験の問題集に切り替わる", async () => {
    const user = userEvent.setup();
    render(<QuizApp />);

    const sidebar = within(screen.getByRole("complementary"));
    await user.click(sidebar.getByRole("button", { name: /Cloud Digital Leader/ }));

    // 見出しと出題する回が、選び直した試験のものになる
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Cloud Digital Leader");
    expect(screen.getByRole("button", { name: /^出題する回/ })).toHaveAccessibleName(
      "出題する回 シナリオ問題1",
    );

    // 「出題する回」には、選んでいる試験の問題集だけが並ぶ
    await user.click(screen.getByRole("button", { name: /^出題する回/ }));
    expect(screen.getByRole("option", { name: "サービス確認問題1" })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: FIRST_SET.label })).not.toBeInTheDocument();
  });
});
