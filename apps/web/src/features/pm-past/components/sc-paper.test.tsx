import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { QuizApp } from "@/features/quiz/components/quiz-app";
import { pmAnswerStore } from "../answers";
import { pmMarkStore } from "../marks";
import { pmRecordStore } from "../store";
import { PmPastApp } from "./pm-past-app";

afterEach(() => {
  cleanup();
  pmAnswerStore.clear();
  pmMarkStore.clear();
  pmRecordStore.clear();
});

it("左から午前Ⅰ・Ⅱを選び、午後の旧形式へ移って冊子と正誤表を開ける", () => {
  render(<QuizApp />);
  const sidebar = within(screen.getByRole("complementary"));
  fireEvent.click(sidebar.getByRole("button", { name: /支援士試験.*午前Ⅰ/ }));
  expect(screen.getByText("午前Ⅰ ・ 共通30問", { selector: "header span" })).toBeInTheDocument();
  fireEvent.click(sidebar.getByRole("button", { name: /支援士試験.*午前Ⅱ/ }));
  expect(screen.getByText("午前Ⅱ ・ 全25問形式", { selector: "header span" })).toBeInTheDocument();
  fireEvent.click(sidebar.getByRole("button", { name: /支援士 午後 過去問/ }));
  expect(screen.getByText(/13回分 ・ 解いた 0\/60問/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /午後Ⅰ（3問/ }));
  expect(screen.queryByRole("region", { name: "令和5年度 春期 午後Ⅱ" })).toBeNull();
  const booklet = within(screen.getByRole("region", { name: "令和5年度 春期 午後Ⅰ" }));
  fireEvent.click(booklet.getByRole("button", { name: /問1 をこのサイトで解く/ }));
  expect(screen.getByText(/図4中から選び/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "問題冊子（PDF）" })).toHaveAttribute(
    "href",
    expect.stringMatching(/2023r05h_sc_pm1_qs.pdf#page=3$/),
  );
});

it("解答例を隠して入力を保存し、自己採点後に△と×の小問だけを解き直せる", () => {
  render(<PmPastApp exam="SC" />);
  const open = () =>
    fireEvent.click(
      within(screen.getByRole("region", { name: "令和7年度 秋期" })).getByRole("button", {
        name: /問1 をこのサイトで解く/,
      }),
    );
  const field = (key: string) => screen.getByRole("textbox", { name: `${key} の答え` });
  open();
  expect(screen.getAllByRole("img")).toHaveLength(6);
  expect(screen.queryByText(/解答例（IPA）/)).toBeNull();
  fireEvent.change(field("設問1"), { target: { value: "残す" } });
  fireEvent.change(field("設問2 (1)"), { target: { value: "再挑戦" } });
  fireEvent.click(screen.getByRole("button", { name: /午後過去問の一覧へ/ }));
  open();
  expect(field("設問1")).toHaveValue("残す");
  fireEvent.click(screen.getByRole("button", { name: "解答例を見る" }));
  expect(screen.getByAltText("設問1 の解答例（IPA）")).toHaveAttribute(
    "src",
    expect.stringContaining("/questions/sc-r07-aki-pm/q1-1.webp"),
  );
  const buttons = screen.getAllByRole("group", { name: /の自己採点/ });
  expect(buttons).toHaveLength(10);
  for (const [index, group] of buttons.entries()) {
    const name = ["○ 正解", "△ 部分点"][index] ?? "× 不正解";
    fireEvent.click(within(group).getByRole("button", { name }));
  }
  expect(pmRecordStore.snapshot().attempts["sc-r07-aki-pm-01"]?.score).toBe(15);
  expect(screen.queryByText(/本番の配点/)).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: /× と △ の欄を解き直す/ }));
  expect(field("設問1")).toHaveValue("残す");
  expect(field("設問2 (1)")).toHaveValue("");
  expect(screen.queryByText(/解答例（IPA）/)).toBeNull();
});
