import { assetUrl } from "@/base-path";

import type { PmMark } from "../marks";
import type { PmScan } from "../types";
import { MarkButtons } from "./mark-buttons";

/** 問題と解答例を同じ倍率で拡大できる。狭い欄でも原寸を別タブで開ける。 */
const PaperImage = ({
  src,
  alt,
  question = false,
}: {
  src: string;
  alt: string;
  question?: boolean;
}) => (
  <a
    href={assetUrl(src)}
    aria-label={`${alt}を拡大`}
    target="_blank"
    rel="noopener noreferrer"
    className="block cursor-zoom-in overflow-x-auto rounded-md bg-surface"
  >
    {/* biome-ignore lint/performance/noImgElement: 静的配信の原本。開いた問の表示範囲だけを読み込む */}
    <img
      src={assetUrl(src)}
      alt={alt}
      loading="lazy"
      style={{ width: "calc(100% * var(--text-scale, 1))" }}
      className={`h-auto max-w-none ${question ? "aspect-[auto_470/677]" : ""}`}
    />
  </a>
);

export const ScPages = ({
  scan,
  questionPdf,
  source,
}: {
  scan: PmScan;
  questionPdf: string;
  source: string;
}) => {
  const first = scan.pages[0]?.number;
  return (
    <>
      <div className="flex flex-wrap items-center gap-2 text-[12px]">
        <a
          href={`${questionPdf}#page=${first}`}
          className="font-bold text-accent hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          問題冊子（PDF）
        </a>
        <span className="text-muted">画像を押すと別タブで拡大できます。</span>
      </div>
      {scan.correction && (
        <p className="rounded-lg bg-flag-soft px-4 py-3 text-read-sm text-flag-ink">
          <strong>IPA 正誤表　</strong>
          {scan.correction}
        </p>
      )}
      {scan.pages.map(({ number, src }) => (
        <figure
          key={src}
          className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface"
        >
          <figcaption className="border-line-soft border-b px-4 py-2 text-[11.5px] text-muted">
            PDF {number}ページ
          </figcaption>
          <PaperImage src={src} alt={`${source} 問題冊子 PDF ${number}ページ`} question />
        </figure>
      ))}
    </>
  );
};

type ScFieldsProps = {
  scan: PmScan;
  answers: Record<string, string>;
  marks: Record<string, PmMark>;
  revealed: boolean;
  onAnswer: (key: string, value: string) => void;
  onMark: (key: string, mark: PmMark | undefined) => void;
};

export const ScFields = ({ scan, answers, marks, revealed, onAnswer, onMark }: ScFieldsProps) => (
  <>
    <p className="text-read-xs text-muted leading-relaxed">
      同じ小問に空欄が複数ある場合は、記号を添えて改行で区切れます。解答例の画像を押すと別タブで拡大できます。
    </p>
    {scan.parts.map((part) => (
      <section
        aria-label={part.label}
        key={part.label}
        className="flex min-w-0 flex-col gap-4 rounded-xl border border-line px-4 py-3.5"
      >
        {revealed && (
          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-[13px] text-accent-deep">{part.label} の解答例（IPA）</h3>
            <PaperImage src={part.answerSrc} alt={`${part.label} の解答例（IPA）`} />
          </div>
        )}
        {part.keys.map((key) => {
          const value = answers[key] ?? "";
          return (
            <div key={key} className="flex flex-col gap-2">
              <label className="flex flex-col gap-2">
                <span className="flex justify-between font-bold text-[13px]">
                  {key}
                  <span className="font-normal text-muted-soft tabular-nums">
                    {[...value].length}字
                  </span>
                </span>
                <textarea
                  aria-label={`${key} の答え`}
                  value={value}
                  rows={part.keys.length === 1 ? 4 : 2}
                  onChange={(event) => onAnswer(key, event.target.value)}
                  className="w-full resize-y rounded-lg border border-edge-strong px-3 py-2 text-read-sm leading-[1.7] focus:border-accent"
                />
              </label>
              {revealed && (
                <MarkButtons
                  slotKey={key}
                  mark={marks[key]}
                  partial
                  onMark={(mark) => onMark(key, mark)}
                />
              )}
            </div>
          );
        })}
      </section>
    ))}
  </>
);
