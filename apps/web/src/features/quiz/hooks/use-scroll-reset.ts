"use client";

import { type RefObject, useEffect } from "react";

/**
 * key が変わるたびに、読む位置を先頭へ戻す。
 *
 * 幅が広いときは ref の枠だけがスクロールするので枠を、
 * 枠が縦に積まれる狭い幅ではページごと動くのでページを戻す。
 * 次の問題が、前の問題を読んでいた高さの途中から始まらないようにするためのもの。
 */
export const useScrollReset = (
  ref: RefObject<HTMLElement | null> | null,
  key: unknown,
  skipSidebar = false,
) => {
  // biome-ignore lint/correctness/useExhaustiveDependencies: key は戻す合図なので、本体で読まなくても依存に要る
  useEffect(() => {
    // 午後の一覧と問題の切り替えは PmPastApp が担当する。
    if (!ref) return;
    const content = ref.current;
    if (content) content.scrollTop = 0;
    const page = document.scrollingElement ?? document.documentElement;
    // 狭い画面では試験一覧の高さだけ送る。横並びなら両方の上端が同じなので 0。
    if (!skipSidebar || !content) {
      page.scrollTop = 0;
      return;
    }
    const sidebar = content.previousElementSibling;
    page.scrollTop = sidebar instanceof HTMLElement ? content.offsetTop - sidebar.offsetTop : 0;
  }, [key, ref, skipSidebar]);
};
