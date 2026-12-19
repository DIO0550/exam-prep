import type { PmMark } from "../marks";

export const MARK_LABEL: Record<PmMark, string> = {
  ok: "○ 正解",
  partial: "△ 部分点",
  ng: "× 不正解",
};

/** 印ごとの色。ボタンを押したとき（on）・押していないとき（off）・枠（tone）・解説の印（badge）。 */
export const MARK_STYLE: Record<PmMark, { on: string; off: string; tone: string; badge: string }> =
  {
    ok: {
      on: "border-ok bg-ok text-surface",
      off: "border-ok-line bg-surface text-ok hover:bg-ok-soft",
      tone: "border-ok-line bg-ok-bg",
      badge: "bg-ok-soft text-ok",
    },
    partial: {
      on: "border-flag bg-flag text-surface",
      off: "border-flag/40 bg-surface text-flag-ink hover:bg-flag-soft",
      tone: "border-flag/40 bg-flag-soft",
      badge: "bg-flag-soft text-flag-ink",
    },
    ng: {
      on: "border-ng bg-ng text-surface",
      off: "border-ng-line bg-surface text-ng hover:bg-ng-soft",
      tone: "border-ng-line bg-ng-bg",
      badge: "bg-ng-soft text-ng",
    },
  };

/** 欄の答え合わせの枠の色。印が付くまでは色を付けない。 */
export const gradeTone = (mark: PmMark | undefined): string =>
  mark ? MARK_STYLE[mark].tone : "border-line bg-panel";

/**
 * 記述の欄（と、記号を選ばずに紙で解いた欄）に、解答例と見比べて自分で ○△× を付けるボタン。
 * 押してある方をもう一度押すと、付けていない状態に戻る。
 * △（部分点）は記述の欄だけ。記号は合っているか違っているかのどちらかなので出さない。
 */
export const MarkButtons = ({
  slotKey,
  mark,
  partial,
  onMark,
}: {
  slotKey: string;
  mark: PmMark | undefined;
  partial: boolean;
  onMark: (mark: PmMark | undefined) => void;
}) => (
  <fieldset className="m-0 flex flex-wrap items-center gap-1.5 border-0 p-0">
    <legend className="sr-only">{slotKey} の自己採点</legend>
    <span aria-hidden="true" className="mr-0.5 text-[11px] text-muted">
      自己採点
    </span>
    {(partial ? (["ok", "partial", "ng"] as const) : (["ok", "ng"] as const)).map((value) => {
      const pressed = mark === value;
      const { on, off } = MARK_STYLE[value];
      return (
        <button
          key={value}
          type="button"
          aria-pressed={pressed}
          onClick={() => onMark(pressed ? undefined : value)}
          className={`cursor-pointer rounded-[7px] border px-2.5 py-1 font-bold text-[12px] ${pressed ? on : off}`}
        >
          {MARK_LABEL[value]}
        </button>
      );
    })}
  </fieldset>
);
