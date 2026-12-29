import type { Question, Source } from "../types";

/**
 * 応用情報技術者試験 令和5年度 秋期 午前（問1〜問80）。
 *
 * 問題文・選択肢・図・正解は独立行政法人情報処理推進機構（IPA）の著作物で、
 * リポジトリの LICENSE（MIT）の対象外。条件は docs/ipa-kakomon-usage-notes.md と
 * public/questions/LICENSE.md を参照。
 *
 * 取り込み方法（docs 3.1）:
 * - 問題文と選択肢は公開 PDF のページを目視で書き起こした
 * - 図はページ画像から切り出した（public/questions/ap-r05-aki-am/）
 * - 正解は同年度の解答例 PDF から取った
 * - 分野（field）と解説（explain / points / note）は本サイトで付けたもので、
 *   IPA の解答例ではない（docs 3.4）
 *
 * 出典 PDF:
 * - 問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_ap_am_qs.pdf
 * - 解答 https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_ap_am_ans.pdf
 */

const at = (no: number, modified?: string): Source => ({
  exam: "AP",
  era: "令和",
  year: 5,
  term: "aki",
  section: "am",
  no,
  modified,
});

const fig = (file: string, width: number, height: number, alt: string) => ({
  src: `/questions/ap-r05-aki-am/${file}.webp`,
  width,
  height,
  alt,
});

export const AP_R05_AKI_AM: [Question, ...Question[]] = [
  {
    source: at(1),
    field: "基礎理論",
    answer: 2,
    text: "2桁の2進数 x₁x₂が表す整数を x とする。2進数 x₂x₁が表す整数を、x の式で表したものはどれか。ここで、int(r)は非負の実数 r の小数点以下を切り捨てた整数を表す。",
    choices: [
      { text: "2x＋4 int(x/2)", note: "上位桁の扱いが逆。x₁を足す向きになっている。" },
      { text: "2x＋5 int(x/2)", note: "係数が合わない。" },
      {
        text: "2x－3 int(x/2)",
        note: "int(x/2)＝x₁なので、2x－3x₁＝2x₂＋x₁となり求める値に一致する。これが正解。",
      },
      { text: "2x－4 int(x/2)", note: "2x－4x₁＝2x₂－x₁。x₁を引いてしまっている。" },
    ],
    explain:
      "x＝2x₁＋x₂なので、int(x/2)＝x₁、x₂＝x－2x₁。求めたいのは 2x₂＋x₁＝2(x－2x₁)＋x₁＝2x－3x₁＝2x－3 int(x/2)。",
    points: [
      "int(x/2)は2進数を1桁右シフトした値、つまり上位ビット x₁そのもの。",
      "具体値で検算すると速い。x₁x₂＝10（x＝2）なら x₂x₁＝01＝1で、2×2－3×1＝1と合う。",
    ],
    figure: [
      {
        type: "array",
        caption:
          "桁の位置で見る。2x は左へ 1 桁、int(x/2) は右へ 1 桁ずらした値で、int(x/2) は上位ビット x₁ そのもの",
        cellWidth: 3.6,
        headers: ["2² の位", "2¹ の位", "2⁰ の位"],
        rows: [
          { label: "x（x₁x₂）", cells: ["0", "x₁", "x₂"], note: "x ＝ 2x₁ ＋ x₂" },
          { label: "2x", cells: ["x₁", "x₂", "0"], note: "左へ 1 桁 ＝ 4x₁ ＋ 2x₂" },
          { label: "int(x/2)", cells: ["0", "0", "x₁"], marked: [2], note: "右へ 1 桁 ＝ x₁" },
          {
            label: "求める x₂x₁",
            cells: ["0", "x₂", "x₁"],
            marked: [1, 2],
            note: "2x₂ ＋ x₁ ＝ (4x₁ ＋ 2x₂) － 3x₁ ＝ 2x － 3 int(x/2)",
          },
        ],
      },
      {
        type: "calc",
        caption: "式の組立て",
        lines: [
          { expr: "x ＝ 2x₁ ＋ x₂", note: "2進数 x₁x₂ の値" },
          { expr: "int(x/2) ＝ x₁", note: "1桁右シフト＝上位ビット" },
          { expr: "x₂ ＝ x － 2x₁", note: "下位ビットを x で表す" },
          { expr: "2x₂ ＋ x₁ ＝ 2x － 3x₁", note: "選択肢 ウ" },
        ],
      },
    ],
  },
  {
    source: at(2),
    field: "基礎理論",
    answer: 3,
    text: "複数の変数をもつデータに対する分析手法の記述のうち、主成分分析はどれか。",
    choices: [
      {
        text: "変数に共通して影響を与える新たな変数を計算して、データの背後にある構造を取得する方法",
        note: "因子分析の説明。観測される変数の背後にある共通因子を推定する。",
      },
      {
        text: "変数の値からほかの変数の値を予測して、データがもつ変数間の関連性を確認する方法",
        note: "回帰分析の説明。",
      },
      {
        text: "変数の値が互いに類似するものを集めることによって、データを分類する方法",
        note: "クラスター分析の説明。",
      },
      {
        text: "変数を統合した新たな変数を使用して、データがもつ変数の数を減らす方法",
        note: "主成分分析の説明。情報の損失を抑えながら次元を下げる。これが正解。",
      },
    ],
    explain:
      "主成分分析は、互いに相関のある多数の変数を、情報の損失をできるだけ抑えながら少数の合成変数（主成分）にまとめる次元削減の手法。因子分析は逆に、観測値の背後にある共通因子を探る手法で、目的が異なる。",
    points: [
      "主成分分析＝次元を減らす、因子分析＝背後の構造を探る。方向が逆だと押さえると混同しない。",
      "クラスター分析は個体の分類、回帰分析は変数間の予測。4つの用語をまとめて整理しておく。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "矢印の向きが逆。主成分分析は変数から合成し、因子分析は因子から変数を説明する",
        cell: { w: 140, h: 70 },
        nodes: [
          { id: "v1", label: "変数 1", col: 0, row: 0 },
          { id: "v2", label: "変数 2", col: 0, row: 1 },
          { id: "v3", label: "変数 3", col: 0, row: 2 },
          {
            id: "pc",
            label: "主成分\n（合成変数）",
            col: 1.25,
            row: 1,
            tone: "ok",
            note: "少数にまとめる",
          },
          {
            id: "f",
            label: "共通因子\n（背後の構造）",
            col: 2.95,
            row: 1,
            tone: "accent",
            note: "観測値の原因",
          },
          { id: "w1", label: "変数 1", col: 4.2, row: 0 },
          { id: "w2", label: "変数 2", col: 4.2, row: 1 },
          { id: "w3", label: "変数 3", col: 4.2, row: 2 },
        ],
        groups: [
          { label: "主成分分析：変数を減らす", col: -0.05, row: -0.6, w: 2.45, h: 3.55 },
          { label: "因子分析：背後の構造を探る", col: 2.4, row: -0.6, w: 2.7, h: 3.55 },
        ],
        edges: [
          { from: "v1", to: "pc" },
          { from: "v2", to: "pc" },
          { from: "v3", to: "pc" },
          { from: "f", to: "w1" },
          { from: "f", to: "w2" },
          { from: "f", to: "w3" },
        ],
      },
      {
        type: "table",
        caption: "多変量データの主な分析手法",
        headers: ["手法", "目的", "向き"],
        rows: [
          ["主成分分析", "多数の変数を少数の合成変数へまとめる", "変数を減らす（次元削減）"],
          ["因子分析", "観測値の背後にある共通因子を探る", "背後の構造を見つける"],
          ["クラスター分析", "似たもの同士をグループに分ける", "個体の分類"],
          ["回帰分析", "変数どうしの関係を式で表す", "予測・要因の説明"],
        ],
      },
    ],
  },
  {
    source: at(3),
    field: "基礎理論",
    answer: 0,
    text: "逆ポーランド表記法（後置記法）で表現されている式 ABCD－×＋において、A＝16、B＝8、C＝4、D＝2のときの演算結果はどれか。逆ポーランド表記法による式 AB＋は、中置記法による式 A＋Bと同一である。",
    choices: [
      { text: "32", note: "16＋8×(4－2)＝16＋16＝32。これが正解。" },
      { text: "46", note: "演算子の対応づけを誤った場合の値。" },
      { text: "48", note: "(16＋8)×(4－2)＝48。＋と×の適用順を逆にした値。" },
      { text: "94", note: "16＋8×(4×2)などと読み違えた場合の値。" },
    ],
    explain:
      "後置記法は左から読み、演算子が現れたら直前の2つの値に適用する。A B C D － × ＋ の順に処理すると、まず C－D＝4－2＝2、次に B×2＝8×2＝16、最後に A＋16＝16＋16＝32。",
    points: [
      "スタックで追うのが確実。値は積み、演算子は上2つを取り出して結果を積み直す。",
      "中置記法に直すと A＋(B×(C－D))。かっこの付き方を復元できれば計算順を間違えない。",
    ],
    figure: [
      {
        type: "array",
        caption: "スタックの中身（値は積み、演算子は上の 2 つを取り出して結果を積む）",
        headers: ["1 段目", "2 段目", "3 段目", "4 段目"],
        rows: [
          { label: "A を積む", cells: ["16", "", "", ""] },
          { label: "B を積む", cells: ["16", "8", "", ""] },
          { label: "C を積む", cells: ["16", "8", "4", ""] },
          { label: "D を積む", cells: ["16", "8", "4", "2"] },
          { label: "－ で計算", cells: ["16", "8", "2", ""], marked: [2], note: "4 － 2 ＝ 2" },
          { label: "× で計算", cells: ["16", "16", "", ""], marked: [1], note: "8 × 2 ＝ 16" },
          {
            label: "＋ で計算",
            cells: ["32", "", "", ""],
            marked: [0],
            note: "16 ＋ 16 ＝ 32（ア）",
          },
        ],
      },
      {
        type: "tree",
        caption: "式の木。左→右→根の順にたどると ABCD－×＋、中置に直すと A＋(B×(C－D))",
        nodes: [
          { at: 1, label: "＋", tone: "ok", note: "32" },
          { at: 2, label: "A", note: "16" },
          { at: 3, label: "×", note: "16" },
          { at: 6, label: "B", note: "8" },
          { at: 7, label: "－", note: "2" },
          { at: 14, label: "C", note: "4" },
          { at: 15, label: "D", note: "2" },
        ],
      },
    ],
  },
  {
    source: at(4),
    field: "基礎理論",
    answer: 0,
    text: "図のように16ビットのデータを4×4の正方形状に並べ、行と列にパリティビットを付加することによって何ビットまでの誤りを訂正できるか。ここで、図の網掛け部分はパリティビットを表す。",
    stem: {
      image: fig("q04-stem", 315, 317, "4×4のデータに行と列のパリティビットを付けた5×5の格子の図"),
    },
    choices: [
      {
        text: "1",
        note: "誤った行と誤った列が1つずつ特定でき、その交点のビットを反転すれば直る。これが正解。",
      },
      {
        text: "2",
        note: "2ビット誤ると誤りの検出はできるが、候補が複数になり位置を1つに絞れない。",
      },
      { text: "3", note: "同上。訂正はできない。" },
      { text: "4", note: "同上。4ビットが長方形の4隅に誤ると検出すらできない場合がある。" },
    ],
    explain:
      "水平垂直パリティでは、1ビットだけ誤っていればパリティが合わない行が1本、列が1本だけ現れる。その交点が誤ったビットなので反転すれば訂正できる。2ビット以上の誤りでは交点の候補が複数になり、位置を一意に決められないので訂正はできない。",
    points: [
      "水平垂直パリティは「1ビット訂正・2ビット検出」。単純パリティは「1ビット検出のみ」。",
      "ハミング符号も1ビット訂正だが、必要な冗長ビットが少なくて済む点が違う。",
    ],
    figure: {
      type: "array",
      caption: "合わない行と列の交点が誤ったビット（偶数パリティの例）",
      headers: ["列1", "列2", "列3", "列4", "行パリティ"],
      rows: [
        { label: "1行目", cells: ["1", "0", "1", "0", "0"] },
        { label: "2行目", cells: ["1", "1", "0", "0", "0"] },
        {
          label: "3行目",
          cells: ["0", "0", "1", "1", "1"],
          marked: [1],
          note: "行のパリティが合わない",
        },
        { label: "4行目", cells: ["1", "0", "0", "1", "0"] },
        {
          label: "列パリティ",
          cells: ["1", "0", "0", "0", ""],
          marked: [1],
          note: "列2も合わない → 交点の1ビットが誤り",
        },
      ],
    },
  },
  {
    source: at(5, "選択肢の表を1行ずつの記述に変更"),
    field: "アルゴリズム",
    answer: 2,
    text: "双方向リストを三つの一次元配列 elem[i]、next[i]、prev[i]の組で実現する。双方向リストが図の状態のとき、要素Dの次に要素Cを挿入した後の next[6]、prev[6]の値の組合せはどれか。ここで、双方向リストは次のように表現する。",
    stem: {
      list: {
        items: [
          "双方向リストの要素は、elem[i]に値、next[i]に次の要素の要素番号、prev[i]に前の要素の要素番号を設定",
          "双方向リストの先頭、末尾の要素番号は、それぞれ変数 Head、Tail に設定",
          "next[i]、prev[i]の値が0である要素は、それぞれ双方向リストの末尾、先頭を表す。",
          "双方向リストへの要素の追加は、一次元配列の末尾に追加",
        ],
      },
      image: fig("q05-stem", 630, 509, "elem、next、prev の3つの配列と Head、Tail の値を示した図"),
    },
    choices: [
      { text: "next[6]＝2、prev[6]＝3", note: "next を要素Dの前の要素と取り違えた値。" },
      { text: "next[6]＝3、prev[6]＝4", note: "next と prev の両方を取り違えた値。" },
      {
        text: "next[6]＝5、prev[6]＝3",
        note: "Dは要素番号3で next[3]＝5。Cを間に入れるので next[6]＝5、prev[6]＝3。これが正解。",
      },
      { text: "next[6]＝5、prev[6]＝4", note: "prev を要素Bの番号4にしてしまった値。" },
    ],
    explain:
      "Head＝1から順にたどると elem[1]＝A、next[1]＝4で elem[4]＝B、next[4]＝3で elem[3]＝D、next[3]＝5で elem[5]＝E、next[5]＝2で elem[2]＝Fとなり、リストは A、B、D、E、Fの順。Dは要素番号3、その次のEは要素番号5なので、間に入れるCの next[6]は5、prev[6]は3になる。",
    points: [
      "挿入位置の前後の要素番号をそのまま写すだけ。新要素の next＝後ろの番号、prev＝前の番号。",
      "この問題は next[6]、prev[6]だけを問うているが、実際には next[3]＝6、prev[5]＝6の更新も必要。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "挿入後のつながり。箱は prev｜elem｜next、上の矢印が next、下が prev（緑が書き換わる 4 本）",
        nodes: [
          {
            id: "n1",
            label: "要素 1",
            col: 0,
            row: 0,
            fields: ["0", "A", "4"],
            note: "先頭（Head）",
          },
          { id: "n4", label: "要素 4", col: 1, row: 0, fields: ["1", "B", "3"] },
          {
            id: "n3",
            label: "要素 3",
            col: 2,
            row: 0,
            fields: ["4", "D", "6"],
            note: "next[3]：5→6",
          },
          {
            id: "n6",
            label: "要素 6",
            col: 3,
            row: 0,
            fields: ["3", "C", "5"],
            tone: "ok",
            note: "追加した C",
          },
          {
            id: "n5",
            label: "要素 5",
            col: 4,
            row: 0,
            fields: ["6", "E", "2"],
            note: "prev[5]：3→6",
          },
          {
            id: "n2",
            label: "要素 2",
            col: 5,
            row: 0,
            fields: ["5", "F", "0"],
            note: "末尾（Tail）",
          },
        ],
        edges: [
          { from: "n1", to: "n4", bend: 0.2 },
          { from: "n4", to: "n3", bend: 0.2 },
          { from: "n3", to: "n6", bend: 0.2, tone: "ok" },
          { from: "n6", to: "n5", bend: 0.2, tone: "ok" },
          { from: "n5", to: "n2", bend: 0.2 },
          { from: "n4", to: "n1", bend: 0.2, dashed: true },
          { from: "n3", to: "n4", bend: 0.2, dashed: true },
          { from: "n6", to: "n3", bend: 0.2, dashed: true, tone: "ok" },
          { from: "n5", to: "n6", bend: 0.2, dashed: true, tone: "ok" },
          { from: "n2", to: "n5", bend: 0.2, dashed: true },
        ],
      },
      {
        type: "array",
        caption: "C を要素番号 6 に足したあとの 3 つの配列（塗ったマスが書き換わるところ）",
        headers: ["1", "2", "3", "4", "5", "6"],
        rows: [
          {
            label: "elem",
            cells: ["A", "F", "D", "B", "E", "C"],
            marked: [5],
            note: "追加は配列の末尾（6）へ",
          },
          {
            label: "next",
            cells: ["4", "0", "6", "3", "2", "5"],
            marked: [2, 5],
            note: "next[3]：5 → 6、next[6]＝5",
          },
          {
            label: "prev",
            cells: ["0", "5", "4", "1", "6", "3"],
            marked: [4, 5],
            note: "prev[5]：3 → 6、prev[6]＝3",
          },
        ],
      },
      {
        type: "table",
        caption: "入れる前に Head からたどった順序",
        headers: ["順番", "要素番号", "elem", "next", "prev"],
        rows: [
          ["1", "1", "A", "4", "0"],
          ["2", "4", "B", "3", "1"],
          ["3", "3", "D", "5", "4"],
          ["4", "5", "E", "2", "3"],
          ["5", "2", "F", "0", "5"],
        ],
      },
    ],
  },
  {
    source: at(6),
    field: "アルゴリズム",
    answer: 2,
    text: "あるデータ列を整列したら状態0から順に状態1、2、・・・、Nへと推移した。整列に使ったアルゴリズムはどれか。",
    stem: {
      list: {
        items: [
          "状態0　3, 5, 9, 6, 1, 2",
          "状態1　3, 5, 6, 1, 2, 9",
          "状態2　3, 5, 1, 2, 6, 9",
          "・・・",
          "状態N　1, 2, 3, 5, 6, 9",
        ],
      },
    },
    choices: [
      {
        text: "クイックソート",
        note: "基準値を決めて大小に振り分ける。1回の分割で列全体が基準値の前後に入れ替わるので、この推移にはならない。",
      },
      {
        text: "挿入ソート",
        note: "先頭から整列済み範囲を広げる。状態が進むにつれ前方が整うが、ここでは後方から確定している。",
      },
      {
        text: "バブルソート",
        note: "隣接交換を繰り返し、1回の走査ごとに最大値が末尾へ確定する。9、次に6と後ろから決まっており、これが正解。",
      },
      {
        text: "ヒープソート",
        note: "ヒープを作ってから根を取り出す。途中の状態はヒープ構造を反映した並びになり、この推移とは異なる。",
      },
    ],
    explain:
      "状態1では最大値の9が末尾へ移り、状態2では次に大きい6がその手前へ移っている。後方から1つずつ確定していくのは、隣接する要素を比較交換しながら走査するバブルソートの特徴。",
    points: [
      "整列の途中経過を見るときは「どこから確定していくか」に注目する。バブルソートは末尾から。",
      "挿入ソートは先頭から整列済み範囲が伸び、選択ソートも先頭（または末尾）から確定する。",
    ],
    figure: {
      type: "array",
      caption: "状態の推移。後ろから1つずつ確定していく",
      rows: [
        { label: "状態0", cells: ["3", "5", "9", "6", "1", "2"] },
        {
          label: "状態1",
          cells: ["3", "5", "6", "1", "2", "9"],
          marked: [5],
          note: "最大値 9 が末尾へ",
        },
        {
          label: "状態2",
          cells: ["3", "5", "1", "2", "6", "9"],
          marked: [4, 5],
          note: "次に大きい 6 が確定",
        },
        { label: "…", cells: ["", "", "", "", "", ""], note: "同じことを繰り返す" },
        {
          label: "状態N",
          cells: ["1", "2", "3", "5", "6", "9"],
          marked: [0, 1, 2, 3, 4, 5],
          note: "末尾から確定するのはバブルソートの特徴",
        },
      ],
    },
  },
  {
    source: at(7),
    field: "ソフトウェア",
    answer: 1,
    text: "JavaScript のオブジェクトの表記法などを基にして規定したものであって、“名前と値との組みの集まり”と“値の順序付きリスト”の二つの構造に基づいてオブジェクトを表現する、データ記述の仕様はどれか。",
    choices: [
      {
        text: "DOM",
        note: "XML や HTML の文書をプログラムから操作するための API。データ記述の仕様ではない。",
      },
      {
        text: "JSON",
        note: "オブジェクト（名前と値の組みの集まり）と配列（値の順序付きリスト）で表す軽量なデータ記述形式。これが正解。",
      },
      { text: "SOAP", note: "XML を使ってメッセージを交換する通信プロトコル。" },
      {
        text: "XML",
        note: "タグで文書構造を表すマークアップ言語。JavaScript とは無関係に規定された。",
      },
    ],
    explain:
      "JSON（JavaScript Object Notation）は JavaScript のオブジェクトリテラル表記を基にしたデータ記述形式。{ } で表すオブジェクトが“名前と値との組みの集まり”、[ ] で表す配列が“値の順序付きリスト”にあたる。",
    points: [
      "設問の“二つの構造”という言い回しがそのまま JSON の仕様の説明になっている。",
      "XML より記述量が少なく、Web API のデータ交換形式として広く使われる。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "JSON の例を二つの構造に分けたところ。{ } は名前と値との組みの集まり、[ ] は値の順序付きリストで、値として入れ子にできる",
        nodes: [
          {
            id: "src",
            label: '{ "name": "鈴木", "age": 25,\n  "skills": ["Java", "SQL", "Python"] }',
            col: 2.2,
            row: 0.45,
            shape: "text",
            align: "left",
          },
          {
            id: "obj",
            label: "オブジェクト { }：名前と値との組みの集まり",
            fields: ['"name": "鈴木"', '"age": 25', '"skills": [ … ]'],
            col: 1.4,
            row: 1.3,
            tone: "accent",
          },
          {
            id: "arr",
            label: "配列 [ ]：値の順序付きリスト",
            fields: ['"Java"', '"SQL"', '"Python"'],
            col: 3.7,
            row: 1.3,
            tone: "ok",
            note: "先頭から順番に並ぶ",
          },
        ],
        edges: [{ from: "obj", to: "arr", fromField: 2, label: "値に配列" }],
      },
      {
        type: "table",
        caption: "JSON が持つ二つの構造",
        headers: ["構造", "表記", "対応する言い回し"],
        rows: [
          ["オブジェクト", '{ "name": "値", … }', "名前と値との組みの集まり"],
          ["配列", "[ 値, 値, … ]", "値の順序付きリスト"],
          [
            "値として置けるもの",
            "文字列・数値・真偽値・null・オブジェクト・配列",
            "入れ子にできる",
          ],
        ],
      },
    ],
  },
  {
    source: at(8),
    field: "コンピュータ構成",
    answer: 2,
    text: "スマートフォンなどで高い処理性能と低消費電力の両立のために、異なる目的に適した複数の種類のコアを搭載したプロセッサはどれか。",
    choices: [
      {
        text: "スーパースカラプロセッサ",
        note: "複数の命令を同時に発行して並列実行する方式。コアの種類の話ではない。",
      },
      {
        text: "ソフトコアプロセッサ",
        note: "FPGA などの上に論理回路として実装するプロセッサ。",
      },
      {
        text: "ヘテロジニアスマルチコアプロセッサ",
        note: "高性能コアと低消費電力コアなど、性質の異なるコアを組み合わせる。これが正解。",
      },
      {
        text: "ホモジニアスマルチコアプロセッサ",
        note: "同じ種類のコアを複数搭載する構成。“異なる種類”という条件に合わない。",
      },
    ],
    explain:
      "ヘテロ（heterogeneous）は「異種の」という意味。負荷が高いときは高性能コア、軽い処理のときは低消費電力コアに割り当てることで、性能と電力消費を両立する。ホモジニアス（homogeneous）は「同種の」で、同じコアを並べる構成。",
    points: [
      "hetero＝異種、homo＝同種。対になる用語なので語源で覚えると取り違えない。",
      "スマートフォンの big.LITTLE 構成が代表例。用途に応じてコアを使い分ける。",
    ],
    figure: {
      type: "diagram",
      caption:
        "ヘテロは性質の違うコアを混ぜて処理を振り分け、ホモは同じコアを並べて分担する（語源は hetero＝異種、homo＝同種）",
      nodes: [
        { id: "heavy", label: "重い処理", col: -0.3, row: 0, shape: "round" },
        { id: "light", label: "軽い処理", col: -0.3, row: 1, shape: "round" },
        { id: "b1", label: "高性能コア", col: 1.3, row: 0, tone: "accent", w: 0.85 },
        { id: "b2", label: "高性能コア", col: 2.2, row: 0, tone: "accent", w: 0.85 },
        { id: "s1", label: "省電力コア", col: 1.3, row: 1 },
        { id: "s2", label: "省電力コア", col: 2.2, row: 1 },
        { id: "task", label: "処理", col: -0.3, row: 3, shape: "round" },
        { id: "c1", label: "コア", col: 1.3, row: 2.5 },
        { id: "c2", label: "コア", col: 2.2, row: 2.5 },
        { id: "c3", label: "コア", col: 1.3, row: 3.5 },
        { id: "c4", label: "コア", col: 2.2, row: 3.5 },
      ],
      groups: [
        {
          label: "ヘテロジニアス（big.LITTLE など）",
          col: 0.75,
          row: -0.4,
          w: 2.4,
          h: 2.25,
          tone: "accent",
        },
        { label: "ホモジニアス", col: 0.75, row: 2.1, w: 2.4, h: 2.25 },
      ],
      edges: [
        { from: "heavy", to: "b1" },
        { from: "light", to: "s1" },
        { from: "task", to: "c1" },
        { from: "task", to: "c3" },
      ],
    },
  },
  {
    source: at(9),
    field: "コンピュータ構成",
    answer: 2,
    text: "パイプラインの性能を向上させるための技法の一つで、分岐条件の結果が決定する前に、分岐先を予測して命令を実行するものはどれか。",
    choices: [
      {
        text: "アウトオブオーダー実行",
        note: "依存関係のない命令をプログラム順とは違う順序で実行する技法。分岐予測とは別。",
      },
      {
        text: "遅延分岐",
        note: "分岐命令の直後に、分岐の成否によらず実行してよい命令を置く技法。予測はしない。",
      },
      {
        text: "投機実行",
        note: "分岐結果が確定する前に予測した側の命令を先に実行する。外れたら結果を破棄する。これが正解。",
      },
      {
        text: "レジスタリネーミング",
        note: "同じレジスタの再利用による偽の依存関係を、内部で別レジスタに割り当てて解消する技法。",
      },
    ],
    explain:
      "パイプラインでは分岐命令で次の命令が決まるまで待ちが生じる。投機実行（speculative execution）は分岐先を予測して先に実行し、予測が当たればそのまま進み、外れたら結果を捨ててやり直す。",
    points: [
      "分岐ハザードへの対策は、投機実行・分岐予測・遅延分岐の3つを並べて整理しておく。",
      "予測が外れると積み上げたパイプラインを捨てることになるので、予測精度が性能を左右する。",
    ],
    figure: [
      {
        type: "timeline",
        caption:
          "3 段のパイプライン（IF 取出し → ID 解読 → EX 実行）で、分岐の結果が 3 サイクル目の終わりに決まる場合",
        span: 7,
        unit: "サイクル",
        marks: [{ at: 3, label: "分岐が確定" }],
        groups: [
          {
            label: "予測しない",
            note: "分岐が決まるまで次の命令を取り出せず、2 サイクル空く",
            tracks: [
              {
                label: "分岐命令",
                bars: [
                  { start: 0, length: 1, label: "IF", tone: 1 },
                  { start: 1, length: 1, label: "ID", tone: 1 },
                  { start: 2, length: 1, label: "EX", tone: 1 },
                ],
              },
              {
                label: "次の命令",
                bars: [
                  { start: 3, length: 1, label: "IF", tone: 2 },
                  { start: 4, length: 1, label: "ID", tone: 2 },
                  { start: 5, length: 1, label: "EX", tone: 2 },
                ],
              },
            ],
          },
          {
            label: "投機実行（予測が当たる）",
            verdict: "ok",
            note: "決まる前から予測した側を進めるので、空きが出ない",
            tracks: [
              {
                label: "分岐命令",
                bars: [
                  { start: 0, length: 1, label: "IF", tone: 1 },
                  { start: 1, length: 1, label: "ID", tone: 1 },
                  { start: 2, length: 1, label: "EX", tone: 1 },
                ],
              },
              {
                label: "次の命令",
                bars: [
                  { start: 1, length: 1, label: "IF", tone: 2 },
                  { start: 2, length: 1, label: "ID", tone: 2 },
                  { start: 3, length: 1, label: "EX", tone: 2 },
                ],
              },
            ],
          },
          {
            label: "投機実行（予測が外れる）",
            verdict: "ng",
            note: "進めた分を捨て、正しい側を取り出し直す",
            tracks: [
              {
                label: "分岐命令",
                bars: [
                  { start: 0, length: 1, label: "IF", tone: 1 },
                  { start: 1, length: 1, label: "ID", tone: 1 },
                  { start: 2, length: 1, label: "EX", tone: 1 },
                ],
              },
              {
                label: "次の命令",
                bars: [
                  { start: 1, length: 2, label: "捨てる", tone: 4 },
                  { start: 3, length: 1, label: "IF", tone: 2 },
                  { start: 4, length: 1, label: "ID", tone: 2 },
                  { start: 5, length: 1, label: "EX", tone: 2 },
                ],
              },
            ],
          },
        ],
      },
      {
        type: "table",
        caption: "分岐でパイプラインが乱れるのを防ぐ3つの技法",
        headers: ["技法", "していること", "外れたとき"],
        rows: [
          [
            "投機実行",
            "分岐先を予測して、結果が決まる前に実行してしまう",
            "積み上げた結果を捨ててやり直す",
          ],
          ["分岐予測", "過去の分岐の傾向から、次の分岐先を当てる", "予測精度がそのまま性能に効く"],
          ["遅延分岐", "分岐の直後に、必ず実行してよい命令を置く", "待ち時間を無駄にしない"],
        ],
      },
    ],
  },
  {
    source: at(10),
    field: "コンピュータ構成",
    answer: 0,
    text: "ファイルシステムをフラッシュメモリで構成するとき、ブロックごとの書換え回数を管理することによって、フラッシュメモリの寿命を延ばす技術はどれか。",
    choices: [
      {
        text: "ウェアレベリング",
        note: "書換え回数が特定のブロックに偏らないよう平準化する。これが正解。",
      },
      {
        text: "ジャーナリング",
        note: "更新内容をログに残して障害時の整合性を保つ技術。寿命とは関係しない。",
      },
      {
        text: "デフラグ",
        note: "断片化したファイルを連続領域に並べ直す。磁気ディスク向けの技術。",
      },
      {
        text: "ライトアンプリフィケーション",
        note: "実際の書込み量が要求量より増えてしまう現象そのもの。寿命を縮める側の用語。",
      },
    ],
    explain:
      "フラッシュメモリはブロックごとに書換え回数の上限がある。ウェアレベリング（wear leveling）は各ブロックの書換え回数を管理し、使用頻度の低いブロックへ書込みを振り分けることで、特定のブロックだけが先に寿命を迎えることを防ぐ。",
    points: [
      "wear は「摩耗」、leveling は「平準化」。語のとおり摩耗をならす技術。",
      "ライトアンプリフィケーションは対策ではなく問題の側。選択肢に並ぶと紛らわしい。",
    ],
    figure: {
      type: "chart",
      caption:
        "同じ量を書き込んでも、偏るとブロック 1 だけが先に上限に達する。ならせばどれも上限に遠い（例）",
      x: {
        label: "ブロック",
        min: 0.4,
        max: 5.6,
        ticks: [1, 2, 3, 4, 5],
        tickLabels: ["1", "2", "3", "4", "5"],
      },
      y: { label: "書換え回数", min: 0, max: 115 },
      series: [
        {
          label: "ウェアレベリングなし",
          kind: "bar",
          points: [
            [0.82, 100],
            [1.82, 30],
            [2.82, 10],
            [3.82, 5],
            [4.82, 5],
          ],
        },
        {
          label: "ウェアレベリングあり",
          kind: "bar",
          points: [
            [1.18, 30],
            [2.18, 30],
            [3.18, 30],
            [4.18, 30],
            [5.18, 30],
          ],
        },
      ],
      guides: [{ y: 100, label: "書換え上限" }],
    },
  },
  {
    source: at(11),
    field: "コンピュータ構成",
    answer: 1,
    text: "画面表示用フレームバッファがユニファイドメモリ方式であるシステムの特徴はどれか。",
    choices: [
      {
        text: "主記憶とは別に専用のフレームバッファをもつ。",
        note: "専用メモリを分けて持つ方式。ユニファイド（統合）とは逆。",
      },
      {
        text: "主記憶の一部を表示領域として使用する。",
        note: "CPU と表示回路が主記憶を共有し、その一部をフレームバッファに割り当てる。これが正解。",
      },
      {
        text: "シリアル接続した表示デバイスに、描画コマンドを用いて表示する。",
        note: "描画コマンドを送る方式の説明で、フレームバッファの配置とは別の話。",
      },
      {
        text: "表示リフレッシュが不要である。",
        note: "フレームバッファの内容を繰り返し読み出す点は、どちらの方式でも変わらない。",
      },
    ],
    explain:
      "ユニファイドメモリ方式は、専用のビデオメモリを持たず主記憶の一部を表示領域として使う構成。部品を減らせてコストを抑えられる反面、CPU と表示回路で主記憶の帯域を奪い合うため性能面では不利になる。",
    points: [
      "unified＝統合。主記憶とビデオメモリを1つにまとめる、と読めば意味がつかめる。",
      "組込み機器やノートPCの内蔵GPUで広く使われている構成。",
    ],
    figure: {
      type: "diagram",
      caption: "ユニファイドメモリ方式は、専用のフレームバッファを持たず主記憶の一部を表示に使う",
      cell: { w: 140, h: 80 },
      nodes: [
        { id: "cpuA", label: "CPU", col: 0, row: 0 },
        { id: "gpuA", label: "表示回路", col: 1.3, row: 0 },
        { id: "memA", label: "主記憶", col: 0, row: 1.4, shape: "db" },
        {
          id: "fbA",
          label: "フレーム\nバッファ",
          col: 1.3,
          row: 1.4,
          shape: "db",
          note: "専用のメモリ",
        },
        { id: "cpuB", label: "CPU", col: 2.8, row: 0 },
        { id: "gpuB", label: "表示回路", col: 4.1, row: 0 },
        {
          id: "memB",
          label: "",
          col: 3.45,
          row: 1.4,
          fields: ["プログラム・データ", "表示領域"],
          tone: "ok",
          note: "主記憶（CPU と表示回路で共有）\n帯域を奪い合うので性能は不利",
        },
      ],
      groups: [
        { label: "専用のメモリを持つ方式", col: -0.3, row: -0.55, w: 2.5, h: 3.2 },
        {
          label: "ユニファイドメモリ方式",
          col: 2.3,
          row: -0.55,
          w: 2.7,
          h: 3.2,
          tone: "ok",
        },
      ],
      edges: [
        { from: "cpuA", to: "memA", arrow: "both" },
        { from: "gpuA", to: "fbA", arrow: "both" },
        { from: "cpuB", to: "memB", arrow: "both" },
        { from: "gpuB", to: "memB", arrow: "both" },
      ],
    },
  },
  {
    source: at(12),
    field: "システム構成",
    answer: 1,
    text: "SAN（Storage Area Network）におけるサーバとストレージの接続形態の説明として、適切なものはどれか。",
    choices: [
      {
        text: "シリアルATAなどの接続方式によって内蔵ストレージとして1対1に接続する。",
        note: "DAS（直接接続ストレージ）の説明。",
      },
      {
        text: "ファイバチャネルなどによる専用ネットワークで接続する。",
        note: "SAN はストレージ専用のネットワークを構成する。これが正解。",
      },
      {
        text: "プロトコルは CIFS（Common Internet File System）を使用し、LAN で接続する。",
        note: "NAS の説明。ファイル単位でアクセスする。",
      },
      {
        text: "プロトコルは NFS（Network File System）を使用し、LAN で接続する。",
        note: "同じく NAS の説明。",
      },
    ],
    explain:
      "SAN はサーバとストレージを結ぶ専用のネットワークで、ファイバチャネルや iSCSI を使いブロック単位でアクセスする。LAN 上でファイル単位の共有を行う NAS とは、接続するネットワークもアクセス単位も異なる。",
    points: [
      "SAN＝ブロック単位・専用ネットワーク、NAS＝ファイル単位・LAN。この2軸で区別する。",
      "CIFS と NFS はどちらもファイル共有プロトコルなので、出てきたら NAS 側と判断できる。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "SAN はサーバとストレージを専用のネットワークで結ぶ。NAS は LAN につなぐ",
        nodes: [
          { id: "cl", label: "クライアント", col: -0.35, row: 0.8, shape: "actor" },
          { id: "lan", label: "LAN スイッチ", col: 1.2, row: 0.8 },
          {
            id: "nas",
            label: "NAS",
            col: 1.2,
            row: 2.2,
            shape: "db",
            note: "ファイル単位で共有",
          },
          { id: "srv", label: "サーバ", col: 2.3, row: 0.8 },
          { id: "fc", label: "FC スイッチ", col: 3.5, row: 0.8, tone: "accent" },
          {
            id: "st",
            label: "ストレージ",
            col: 4.6,
            row: 0.8,
            shape: "db",
            tone: "accent",
            note: "ブロック単位で読み書き",
          },
        ],
        groups: [
          { label: "LAN", col: 0.45, row: 0.15, w: 1.7, h: 3.2 },
          {
            label: "SAN（専用：FC・iSCSI）",
            col: 3.05,
            row: 0.15,
            w: 2.65,
            h: 1.75,
            tone: "accent",
          },
        ],
        edges: [
          { from: "cl", to: "lan", arrow: "both" },
          { from: "lan", to: "srv", arrow: "both" },
          { from: "lan", to: "nas", arrow: "both" },
          { from: "srv", to: "fc", arrow: "both" },
          { from: "fc", to: "st", arrow: "both" },
        ],
      },
      {
        type: "table",
        caption: "SAN と NAS の違い",
        headers: ["観点", "SAN", "NAS"],
        rows: [
          ["つなぐネットワーク", "ストレージ専用（FC、iSCSI）", "既存の LAN"],
          ["アクセスの単位", "ブロック", "ファイル"],
          ["使うプロトコル", "ファイバチャネル、iSCSI", "CIFS、NFS"],
          ["サーバからの見え方", "自分のディスクのように見える", "共有フォルダとして見える"],
        ],
      },
    ],
  },
  {
    source: at(13),
    field: "システム構成",
    answer: 1,
    text: "システムの性能を向上させるための方法として、スケールアウトが適しているシステムはどれか。",
    choices: [
      {
        text: "一連の大きな処理を一括して実行しなければならないので、並列処理が困難な処理が中心のシステム",
        note: "台数を増やしても分担できないので、スケールアップ（1台の能力向上）が向く。",
      },
      {
        text: "参照系のトランザクションが多いので、複数のサーバで分散処理を行っているシステム",
        note: "更新の整合性を気にせず台数を増やせるので、スケールアウトの効果が出やすい。これが正解。",
      },
      {
        text: "データを追加するトランザクションが多いので、データの整合性を取るためのオーバーヘッドを小さくしなければならないシステム",
        note: "台数を増やすほど整合性確保の通信が増え、かえって不利になる。",
      },
      {
        text: "同一のマスターデータベースがシステム内に複数配置されているので、マスターを更新する際にはデータベース間で整合性を保持しなければならないシステム",
        note: "同上。更新の同期コストが台数とともに増える。",
      },
    ],
    explain:
      "スケールアウトはサーバの台数を増やして処理能力を上げる方法。処理どうしが独立していて分担しやすいほど効果が高い。参照系が中心なら各サーバが同じデータを読むだけで済むため向いている。更新が多い処理は同期のオーバーヘッドが増えるので不向き。",
    points: [
      "スケールアウト＝台数を増やす、スケールアップ＝1台を高性能にする。",
      "判断の決め手は「分担できるか」。更新の整合性が絡む処理は分担しにくい。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "スケールアップは 1 台を強くし、スケールアウトは台数を増やして分担する",
        nodes: [
          { id: "s0", label: "サーバ", col: 0, row: 0 },
          { id: "big", label: "高性能なサーバ", col: 2.1, row: 0, tone: "accent", w: 0.9 },
          { id: "lb", label: "振り分け", col: 0, row: 2.3, shape: "round" },
          { id: "a", label: "サーバ", col: 1.6, row: 1.6, tone: "ok" },
          { id: "b", label: "サーバ", col: 1.6, row: 2.3, tone: "ok" },
          { id: "c", label: "サーバ", col: 1.6, row: 3, tone: "ok" },
          { id: "db", label: "DB", col: 3.1, row: 2.3, shape: "db" },
        ],
        groups: [
          { label: "スケールアップ：1 台を高性能にする", col: -0.5, row: -0.55, w: 4.45, h: 1.4 },
          {
            label: "スケールアウト：台数を増やす（参照中心なら分担しやすい）",
            col: -0.5,
            row: 1.05,
            w: 4.45,
            h: 2.8,
            tone: "ok",
          },
        ],
        edges: [
          { from: "s0", to: "big", label: "CPU・メモリを増強" },
          { from: "lb", to: "a" },
          { from: "lb", to: "b" },
          { from: "lb", to: "c" },
          { from: "a", to: "db", dashed: true },
          { from: "b", to: "db", dashed: true, label: "参照" },
          { from: "c", to: "db", dashed: true },
        ],
      },
      {
        type: "table",
        caption: "分担できるかどうかで向き・不向きが決まる",
        headers: ["処理の性質", "スケールアウト", "理由"],
        rows: [
          ["参照が中心", "向く", "各サーバが同じデータを読むだけで済む"],
          ["更新が多い", "向かない", "サーバ間で整合性を取る手間が増える"],
          ["1件が重い単一処理", "向かない", "分担できないのでスケールアップが要る"],
        ],
      },
    ],
  },
  {
    source: at(14),
    field: "システム構成",
    answer: 3,
    text: "IaC（Infrastructure as Code）に関する記述として、最も適切なものはどれか。",
    choices: [
      {
        text: "インフラストラクチャの自律的なシステム運用を実現するために、インシデントへの対応手順をコードに定義すること",
        note: "インシデント対応の自動化の話で、構成管理そのものではない。",
      },
      {
        text: "各種開発支援ツールを利用するために、ツールの連携手順をコードに定義すること",
        note: "ツールチェーンの連携であって、インフラの構成ではない。",
      },
      {
        text: "継続的インテグレーションを実現するために、アプリケーションの生成手順や試験の手順をコードに定義すること",
        note: "CI パイプラインの定義の説明。",
      },
      {
        text: "ソフトウェアによる自動実行を可能にするために、システムの構成や状態をコードに定義すること",
        note: "IaC の説明。構成をコードで宣言し、ツールがその状態を作る。これが正解。",
      },
    ],
    explain:
      "IaC はサーバやネットワークの構成・状態をコードとして記述し、ツールに自動で適用させる考え方。手作業の構築をなくすことで、再現性が高まり、構成の変更履歴をバージョン管理できる。",
    points: [
      "名前のとおり「インフラをコードとして扱う」。何をコードにするのかで選択肢を絞れる。",
      "同じ定義から何度でも同じ環境を作れる（再現性）ことが最大の利点。",
    ],
    figure: {
      type: "diagram",
      caption: "IaC は構成や状態をコードで定義し、ツールが自動で適用する。同じ環境を何度でも作れる",
      nodes: [
        {
          id: "code",
          label: "構成を書いた\nコード（定義ファイル）",
          col: 0,
          row: 0.7,
          tone: "accent",
        },
        {
          id: "git",
          label: "バージョン管理",
          col: 0,
          row: 2,
          shape: "db",
          note: "変更の履歴が残る",
        },
        { id: "tool", label: "ツールが\n自動で適用", col: 1.6, row: 0.7, shape: "round" },
        { id: "env1", label: "本番環境", col: 3.2, row: 0, tone: "ok" },
        { id: "env2", label: "検証環境", col: 3.2, row: 0.7, tone: "ok" },
        { id: "env3", label: "開発環境", col: 3.2, row: 1.4, tone: "ok" },
      ],
      edges: [
        { from: "code", to: "tool" },
        { from: "tool", to: "env1" },
        { from: "tool", to: "env2", label: "同じ構成を作る" },
        { from: "tool", to: "env3" },
        { from: "code", to: "git", arrow: "both", dashed: true },
      ],
    },
  },
  {
    source: at(15),
    field: "システム構成",
    answer: 3,
    text: "アクティブースタンバイ構成の2台のサーバから成るシステムがある。各サーバの MTBF は99時間、MTTR は10時間、フェールオーバーに要する時間は2時間であるとき、このシステムの稼働率はおよそ幾らか。ここで、二重に障害は発生しないものとする。",
    choices: [
      { text: "0.82", note: "" },
      { text: "0.89", note: "" },
      {
        text: "0.91",
        note: "1台だけのときの稼働率 99÷(99＋10)＝0.908。スタンバイ機への切替えを考えていない。",
      },
      {
        text: "0.98",
        note: "停止するのはフェールオーバーの2時間だけなので 99÷(99＋2)≒0.980。これが正解。",
      },
    ],
    explain:
      "アクティブ機が故障してもスタンバイ機に切り替われば運転を再開できるので、システムが止まっているのはフェールオーバーに要する2時間だけ。故障した機器の修理（MTTR＝10時間）はサービスを続けたまま並行して行える。したがって稼働率は 99÷(99＋2)≒0.98。",
    points: [
      "稼働率＝MTBF÷(MTBF＋停止時間)。冗長構成では「停止時間＝切替え時間」になる点が要点。",
      "MTTR の10時間をそのまま使うと0.91になり、冗長化の効果を落としてしまう。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "サービスが止まるのは切替えの 2 時間だけ。修理の 10 時間はサービスを続けたまま行う",
        nodes: [
          {
            id: "run",
            label: "サービス提供中",
            col: 0,
            row: 0,
            shape: "round",
            tone: "ok",
            note: "平均 99 時間（MTBF）",
          },
          {
            id: "fo",
            label: "切替え中（停止）",
            col: 2.4,
            row: 0,
            shape: "round",
            tone: "ng",
            note: "2 時間",
          },
          {
            id: "rep",
            label: "故障した機器を修理",
            col: 1.2,
            row: 1.6,
            shape: "round",
            tone: "muted",
            note: "10 時間（その間も待機系が動く）",
          },
        ],
        edges: [
          { from: "run", to: "fo", bend: 0.25, label: "稼働系が故障" },
          { from: "fo", to: "run", bend: 0.25, label: "待機系で再開" },
          { from: "fo", to: "rep", dashed: true },
        ],
      },
      {
        type: "calc",
        caption: "稼働率の求め方",
        lines: [
          { expr: "動作している時間 ＝ MTBF ＝ 99 時間", note: "故障までの平均時間" },
          {
            expr: "停止している時間 ＝ フェールオーバー ＝ 2 時間",
            note: "修理は運転を続けたまま行う",
          },
          { expr: "99 ÷ (99 ＋ 2) ≒ 0.980", note: "選択肢 エ" },
        ],
      },
    ],
  },
  {
    source: at(16),
    field: "ソフトウェア",
    answer: 3,
    text: "ページング方式の仮想記憶において、あるプログラムを実行したとき、1回のページフォールトの平均処理時間は30ミリ秒であった。ページフォールト発生時の処理時間が次の条件であったとすると、ページアウトを伴わないページインだけの処理の割合は幾らか。",
    stem: {
      list: {
        title: "〔ページフォールト発生時の処理時間〕",
        items: [
          "（1）ページアウトを伴わない場合、ページインの処理時間は20ミリ秒である。",
          "（2）ページアウトを伴う場合、置換えページの選択、ページアウト、ページインの合計処理時間は60ミリ秒である。",
        ],
      },
    },
    choices: [
      { text: "0.25", note: "ページアウトを伴う側の割合。求める値の余事象。" },
      { text: "0.33", note: "" },
      { text: "0.67", note: "" },
      {
        text: "0.75",
        note: "20x＋60(1－x)＝30 を解くと x＝0.75。これが正解。",
      },
    ],
    explain:
      "ページアウトを伴わない処理の割合を x とすると、平均処理時間は 20x＋60(1－x)＝30。整理すると 60－40x＝30 なので x＝0.75。20ミリ秒側が平均30ミリ秒に近いほうへ寄っているので、割合が大きいのは20ミリ秒側だと見当もつく。",
    points: [
      "2種類の値の加重平均の問題。割合を x と置いて1次方程式にすれば確実に解ける。",
      "平均30は20と60の間で20寄り。距離の比は10：30＝1：3なので、割合は3：1で0.75と暗算もできる。",
    ],
    figure: [
      {
        type: "chart",
        caption:
          "平均処理時間は、ページインだけの割合 x が増えるほど 60 ミリ秒から 20 ミリ秒へ直線で下がる。30 ミリ秒になるのは x＝0.75",
        x: {
          label: "ページアウトを伴わない（ページインだけの）割合 x",
          min: 0,
          max: 1,
          ticks: [0, 0.25, 0.5, 0.75, 1],
        },
        y: { label: "平均処理時間（ミリ秒）", min: 0, max: 70, ticks: [0, 20, 30, 60] },
        series: [
          {
            label: "20x＋60(1－x)",
            points: [
              [0, 60],
              [1, 20],
            ],
          },
        ],
        guides: [{ y: 30, label: "実測の平均 30" }],
        marks: [{ x: 0.75, y: 30, label: "x＝0.75", place: "below" }],
      },
      {
        type: "calc",
        caption: "平均処理時間から割合を出す",
        lines: [
          { expr: "20x ＋ 60(1 － x) ＝ 30", note: "x はページインだけの割合" },
          { expr: "60 － 40x ＝ 30", note: "式を整理" },
          { expr: "x ＝ 30 ÷ 40 ＝ 0.75", note: "選択肢 エ" },
        ],
      },
    ],
  },
  {
    source: at(17, "選択肢の表を1行ずつの記述に変更"),
    field: "ソフトウェア",
    answer: 0,
    text: "プリエンプティブな優先度ベースのスケジューリングで実行する二つの周期タスクA及びBがある。タスクBが周期内に処理を完了できるタスクA及びBの最大実行時間及び周期の組合せはどれか。ここで、タスクAの方がタスクBより優先度が高く、かつ、タスクAとBの共有資源はなく、タスク切替え時間は考慮しないものとする。また、時間及び周期の単位はミリ秒とする。",
    choices: [
      {
        text: "タスクA：最大実行時間2、周期4／タスクB：最大実行時間3、周期8",
        note: "Bの周期8の中でAは2回動いて4、Bは3必要で合計7≦8。Bは周期内に完了する。これが正解。",
      },
      {
        text: "タスクA：最大実行時間3、周期6／タスクB：最大実行時間4、周期9",
        note: "Bの周期9の間にAは2回動いて6、Bの4を足すと10で9を超える。",
      },
      {
        text: "タスクA：最大実行時間3、周期5／タスクB：最大実行時間5、周期13",
        note: "Bの周期13の間にAは3回動いて9、Bの5を足すと14で13を超える。",
      },
      {
        text: "タスクA：最大実行時間4、周期6／タスクB：最大実行時間5、周期15",
        note: "Bの周期15の間にAは3回動いて12、Bの5を足すと17で15を超える。",
      },
    ],
    explain:
      "優先度の高いタスクAが先に CPU を使うので、Bに残る時間は「Bの周期 － その間にAが使う時間」。Aが周期内に動く回数は Bの周期÷Aの周期の切上げで数える。アでは 8÷4＝2回でAが4、残り4に対してBは3なので間に合う。ほかの3つはいずれも合計がBの周期を超える。",
    points: [
      "CPU 使用率の合計（A＋B）が1を超える組合せは、その時点で完了できないと判断できる。",
      "回数は切上げで数えるのが安全。周期の境目でAが起動する分を落とすと判定を誤る。",
    ],
    figure: [
      {
        type: "timeline",
        caption: "優先度の高いAを先に置き、空いたところでBを動かしたときの進み方",
        span: 17,
        unit: "ms",
        groups: [
          {
            label: "ア",
            note: "A（2, 周期4）・B（3, 周期8）→ 7ms で完了",
            verdict: "ok",
            deadline: { at: 8 },
            tracks: [
              {
                label: "タスクA",
                bars: [
                  { start: 0, length: 2, label: "A", tone: 5 },
                  { start: 4, length: 2, label: "A", tone: 5 },
                ],
              },
              {
                label: "タスクB",
                bars: [
                  { start: 2, length: 2, label: "B", tone: 3 },
                  { start: 6, length: 1, label: "B", tone: 3 },
                ],
              },
            ],
          },
          {
            label: "イ",
            note: "A（3, 周期6）・B（4, 周期9）→ 1ms 足りない",
            verdict: "ng",
            deadline: { at: 9 },
            missed: { track: "タスクB", start: 9, length: 1 },
            tracks: [
              {
                label: "タスクA",
                bars: [
                  { start: 0, length: 3, label: "A", tone: 5 },
                  { start: 6, length: 3, label: "A", tone: 5 },
                ],
              },
              { label: "タスクB", bars: [{ start: 3, length: 3, label: "B", tone: 3 }] },
            ],
          },
          {
            label: "ウ",
            note: "A（3, 周期5）・B（5, 周期13）→ 1ms 足りない",
            verdict: "ng",
            deadline: { at: 13 },
            missed: { track: "タスクB", start: 13, length: 1 },
            tracks: [
              {
                label: "タスクA",
                bars: [
                  { start: 0, length: 3, label: "A", tone: 5 },
                  { start: 5, length: 3, label: "A", tone: 5 },
                  { start: 10, length: 3, label: "A", tone: 5 },
                ],
              },
              {
                label: "タスクB",
                bars: [
                  { start: 3, length: 2, label: "B", tone: 3 },
                  { start: 8, length: 2, label: "B", tone: 3 },
                ],
              },
            ],
          },
          {
            label: "エ",
            note: "A（4, 周期6）・B（5, 周期15）→ 1ms 足りない",
            verdict: "ng",
            deadline: { at: 15 },
            missed: { track: "タスクB", start: 16, length: 1 },
            tracks: [
              {
                label: "タスクA",
                bars: [
                  { start: 0, length: 4, label: "A", tone: 5 },
                  { start: 6, length: 4, label: "A", tone: 5 },
                  { start: 12, length: 4, label: "A", tone: 5 },
                ],
              },
              {
                label: "タスクB",
                bars: [
                  { start: 4, length: 2, label: "B", tone: 3 },
                  { start: 10, length: 2, label: "B", tone: 3 },
                ],
              },
            ],
          },
        ],
      },
      {
        type: "table",
        caption: "同じことを数で確かめる（Aの回数は Bの周期 ÷ Aの周期 の切上げ）",
        headers: ["選択肢", "Bの周期", "Aが使う時間", "Bが必要な時間", "合計"],
        rows: [
          ["ア", "8", "2 × 2 ＝ 4", "3", "7 ≦ 8"],
          ["イ", "9", "3 × 2 ＝ 6", "4", "10 ＞ 9"],
          ["ウ", "13", "3 × 3 ＝ 9", "5", "14 ＞ 13"],
          ["エ", "15", "4 × 3 ＝ 12", "5", "17 ＞ 15"],
        ],
      },
    ],
  },
  {
    source: at(18),
    field: "ソフトウェア",
    answer: 1,
    text: "あるコンピュータ上で、当該コンピュータとは異なる命令形式のコンピュータで実行できる目的プログラムを生成する言語処理プログラムはどれか。",
    choices: [
      {
        text: "エミュレーター",
        note: "別のコンピュータの動作を模倣して実行する仕組み。目的プログラムを生成するわけではない。",
      },
      {
        text: "クロスコンパイラ",
        note: "動作中の機械とは別の命令形式向けの目的プログラムを生成する。これが正解。",
      },
      { text: "最適化コンパイラ", note: "生成する目的プログラムの効率を高めるコンパイラ。" },
      {
        text: "プログラムジェネレーター",
        note: "仕様の記述からソースプログラムを自動生成するツール。",
      },
    ],
    explain:
      "クロスコンパイラは、コンパイルを実行する環境とは異なるアーキテクチャ向けのコードを出力するコンパイラ。開発用PC上で組込み機器向けのプログラムを作る場合など、目的の機械上では開発環境を用意できないときに使う。",
    points: [
      "cross＝またぐ。実行環境と目的環境が別であることを表す接頭辞。",
      "エミュレーターは「動かす側」の仕組み。生成するのか実行するのかで切り分ける。",
    ],
    figure: {
      type: "diagram",
      caption:
        "クロスコンパイラは、動いている機械（X）とは別の命令形式（Y）向けの目的プログラムを作る",
      nodes: [
        { id: "src", label: "ソース\nプログラム", col: 0, row: 0 },
        { id: "cc", label: "クロス\nコンパイラ", col: 1.3, row: 0, tone: "ok" },
        { id: "yprog", label: "Y 用の\nプログラム", col: 0, row: 1.4 },
        {
          id: "emu",
          label: "エミュレーター",
          col: 1.3,
          row: 1.4,
          note: "X の上で Y の動作をまねる",
        },
        { id: "obj", label: "Y 用の\n目的プログラム", col: 3.4, row: 0, tone: "ok" },
        { id: "dev", label: "Y の CPU で\n実行", col: 3.4, row: 1.5, shape: "round" },
      ],
      groups: [
        { label: "開発用 PC（命令形式 X）", col: -0.5, row: -0.55, w: 2.9, h: 3 },
        { label: "組込み機器（命令形式 Y）", col: 2.85, row: 1.15, w: 1.6, h: 1.35 },
      ],
      edges: [
        { from: "src", to: "cc" },
        { from: "cc", to: "obj", label: "生成" },
        { from: "obj", to: "dev", label: "書き込む", labelAt: 0.2 },
        { from: "yprog", to: "emu", label: "実行" },
      ],
    },
  },
  {
    source: at(19),
    field: "ソフトウェア",
    answer: 3,
    text: "Linux カーネルの説明として、適切なものはどれか。",
    choices: [
      {
        text: "CUI によるコマンド入力のためのシェルと呼ばれるソフトウェアが組み込まれていて、文字での操作が可能である。",
        note: "シェルはカーネルの外側で動くプログラムで、カーネルには含まれない。",
      },
      {
        text: "GUI を利用できるデスクトップ環境が組み込まれていて、マウスを使った直感的な操作が可能である。",
        note: "デスクトップ環境もカーネルの外側のソフトウェア。",
      },
      {
        text: "Web ブラウザ、ワープロソフト、表計算ソフトなどが含まれており、Linux カーネルだけで多くの業務が行える。",
        note: "これらはディストリビューションが同梱するアプリケーションソフトウェア。",
      },
      {
        text: "プロセス管理やメモリ管理などの、アプリケーションソフトウェアが動作するための基本機能を提供する。",
        note: "カーネルの役割そのもの。これが正解。",
      },
    ],
    explain:
      "カーネルは OS の中核で、プロセス管理・メモリ管理・デバイス制御・ファイルシステムなど、ハードウェアを抽象化してアプリケーションに基本機能を提供する部分。シェルやデスクトップ環境、アプリケーションはその上で動く別のソフトウェアである。",
    points: [
      "カーネル＝中核だけ。ユーザーが触る部分はほとんどカーネルの外にある。",
      "Linux ディストリビューションは「カーネル＋シェル＋各種ソフトウェア」をまとめた配布形態。",
    ],
    figure: {
      type: "diagram",
      caption: "カーネルはハードウェアの上で基本機能を提供する中核。シェルや GUI、アプリはその外側",
      cell: { w: 150, h: 70 },
      nodes: [
        {
          id: "apps",
          label: "アプリケーション（Web ブラウザ・表計算など）",
          col: 1.25,
          row: 0,
          w: 3.2,
        },
        { id: "shell", label: "シェル（CUI）", col: 0.45, row: 1, w: 1.5 },
        { id: "desk", label: "デスクトップ環境（GUI）", col: 2.05, row: 1, w: 1.5 },
        {
          id: "kernel",
          label: "カーネル\nプロセス管理・メモリ管理・デバイス制御・ファイルシステム",
          col: 1.25,
          row: 2.1,
          w: 3.2,
          tone: "ok",
        },
        { id: "hw", label: "ハードウェア", col: 1.25, row: 3.1, w: 3.2, tone: "muted" },
      ],
      groups: [
        {
          label: "カーネルの外（ディストリビューションが同梱するもの）",
          col: -0.3,
          row: -0.55,
          w: 3.7,
          h: 2.5,
        },
      ],
    },
  },
  {
    source: at(20),
    field: "ハードウェア",
    answer: 3,
    text: "FPGA の説明として、適切なものはどれか。",
    choices: [
      {
        text: "電気的に記憶内容の書換えを行うことができる不揮発性メモリ",
        note: "フラッシュメモリや EEPROM の説明。",
      },
      {
        text: "特定の分野及びアプリケーション用に限定した特定用途向け汎用集積回路",
        note: "ASSP の説明。用途は限定されるが回路は固定されている。",
      },
      {
        text: "浮動小数点数の演算を高速に実行する演算ユニット",
        note: "FPU（浮動小数点演算装置）の説明。",
      },
      {
        text: "論理回路を基板上に実装した後で再プログラムできる集積回路",
        note: "FPGA（Field Programmable Gate Array）の説明。これが正解。",
      },
    ],
    explain:
      "FPGA は内部の論理ブロックと配線を利用者が書き換えられる集積回路。製造後、しかも基板に実装した後でも回路構成を変更できるため、試作や少量生産、仕様変更が見込まれる用途に向く。",
    points: [
      "名前の Field Programmable が「現場で書き換えられる」を表している。",
      "回路を固定して量産する ASIC と対で覚える。FPGA は柔軟、ASIC は量産時に有利。",
    ],
    figure: {
      type: "diagram",
      caption:
        "FPGA は基板に実装した後でも論理回路を書き換えられる（Field Programmable）。ASIC は製造した時点で回路が固まる",
      nodes: [
        { id: "d", label: "回路を設計", col: 0, row: 0, shape: "round" },
        { id: "m", label: "チップを製造", col: 1.25, row: 0, shape: "round" },
        { id: "b", label: "基板に実装", col: 2.5, row: 0, shape: "round" },
        { id: "u", label: "現場で使う", col: 3.75, row: 0, shape: "round" },
        {
          id: "asic",
          label: "ASIC はここで\n回路が固定される",
          col: 1.25,
          row: 1,
          shape: "text",
          tone: "muted",
        },
      ],
      edges: [
        { from: "d", to: "m" },
        { from: "m", to: "b" },
        { from: "b", to: "u" },
        {
          from: "u",
          to: "b",
          bend: 0.8,
          label: "FPGA：実装後も\n回路を書き換え",
          tone: "ok",
        },
        { from: "asic", to: "m", dashed: true, arrow: "none" },
      ],
    },
  },
  {
    source: at(21),
    field: "ハードウェア",
    answer: 2,
    text: "MOS トランジスタの説明として、適切なものはどれか。",
    choices: [
      {
        text: "pn 接合における電子と正孔の再結合によって光を放出するという性質を利用した半導体素子",
        note: "発光ダイオード（LED）の説明。",
      },
      {
        text: "pn 接合部に光が当たると電流が発生するという性質を利用した半導体素子",
        note: "フォトダイオードの説明。",
      },
      {
        text: "金属と半導体との間に酸化物絶縁体を挟んだ構造をもつことが特徴の半導体素子",
        note: "Metal-Oxide-Semiconductor という名前そのものの構造。これが正解。",
      },
      {
        text: "逆方向電圧をある電圧以上印加すると、電流だけが増加し電圧がほぼ一定に保たれるという特性をもつ半導体素子",
        note: "ツェナーダイオード（定電圧ダイオード）の説明。",
      },
    ],
    explain:
      "MOS は Metal（金属）－Oxide（酸化物）－Semiconductor（半導体）の頭字語で、ゲート電極と半導体基板の間に酸化膜の絶縁層を挟んだ構造を指す。ゲートに加える電圧で電流の通り道を制御する。",
    points: [
      "名前を展開すれば構造がそのまま出てくる。用語の頭字語は展開して確認する癖をつける。",
      "CMOS は p 型と n 型の MOS を相補的に組み合わせた構成で、消費電力が小さい。",
    ],
    figure: {
      type: "diagram",
      caption: "MOS は名前のとおり、金属（M）・酸化物（O）・半導体（S）を重ねた構造",
      nodes: [
        { id: "g", label: "ゲート電極（Metal：金属）", col: 1, row: 0, w: 1.7 },
        {
          id: "o",
          label: "酸化膜（Oxide：絶縁体）",
          col: 1,
          row: 0.5,
          w: 2.1,
          tone: "accent",
        },
        {
          id: "s",
          label: "半導体基板（Semiconductor）",
          col: 1,
          row: 1,
          w: 2.6,
          note: "ゲートの電圧で、基板の表面にできる電流の通り道を制御する",
        },
      ],
    },
  },
  {
    source: at(22),
    field: "ハードウェア",
    answer: 2,
    text: "図の論理回路において、S＝1、R＝1、X＝0、Y＝1のとき、Sを一旦0にした後、再び1に戻した。この操作を行った後のX、Yの値はどれか。",
    stem: {
      image: fig(
        "q22-stem",
        373,
        200,
        "S、R を入力とする2つの AND ゲートと否定を組み合わせ、出力 X、Y を互いの入力へ戻したフリップフロップの回路図",
      ),
    },
    choices: [
      { text: "X＝0、Y＝0", note: "どちらの出力も0になる状態はこの回路では現れない。" },
      { text: "X＝0、Y＝1", note: "操作前の状態。Sを0にした時点でXが1に変わる。" },
      {
        text: "X＝1、Y＝0",
        note: "Sを0にするとX＝1、続いてY＝0となり、Sを1に戻しても保持される。これが正解。",
      },
      { text: "X＝1、Y＝1", note: "XとYが同時に1になることはない。" },
    ],
    explain:
      "AND と否定の組合せは NAND なので、X＝NAND(S, Y)、Y＝NAND(R, X)の RS フリップフロップ。Sを0にすると X＝NAND(0, 1)＝1、これを受けて Y＝NAND(1, 1)＝0 になる。Sを1に戻すと X＝NAND(1, 0)＝1のままで、Y＝NAND(1, 1)＝0も変わらない。つまり X＝1、Y＝0が保持される。",
    points: [
      "NAND は入力のどれかが0なら出力1。0を入れた側の出力が1に確定する、と考えると追いやすい。",
      "入力を元に戻しても出力が保たれるのがフリップフロップ。1ビットの記憶素子として働く。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "X＝NAND(S, Y)、Y＝NAND(R, X)。0 を入れた側の出力が 1 に決まり、入力を戻しても状態が残る",
        nodes: [
          { id: "s01", label: "X＝0\nY＝1", col: 0, row: 0, shape: "circle" },
          { id: "s10", label: "X＝1\nY＝0", col: 2.4, row: 0, shape: "circle", tone: "ok" },
        ],
        edges: [
          { from: "s01", to: "s10", bend: 0.32, label: "S を 0 にする\n（X が 1 → Y が 0）" },
          { from: "s10", to: "s01", bend: 0.32, dashed: true, label: "R を 0 にすると戻る" },
          { from: "s01", to: "s01", label: "S＝R＝1 なら保持" },
          { from: "s10", to: "s10", label: "S を 1 に戻しても保持", tone: "ok" },
        ],
      },
      {
        type: "table",
        caption: "入力を変えたときの出力",
        headers: ["操作", "S", "R", "X", "Y"],
        rows: [
          ["初期状態", "1", "1", "0", "1"],
          ["S を 0 にする", "0", "1", "1", "0"],
          ["S を 1 に戻す", "1", "1", "1", "0"],
        ],
      },
    ],
  },
  {
    source: at(23, "選択肢の図表に説明を併記"),
    field: "ハードウェア",
    answer: 0,
    text: "真理値表に示す3入力多数決回路はどれか。",
    stem: {
      image: fig("q23-stem", 347, 448, "入力A、B、Cと出力Yの8行の真理値表"),
    },
    choices: [
      {
        text: "入力側はAND、最終段はOR",
        image: fig(
          "q23-choice-a",
          392,
          224,
          "AとB、BとC、AとCをそれぞれ AND に入れ、3つの出力を OR でまとめる回路図",
        ),
        note: "AB＋BC＋CA の形。3入力のうち2つ以上が1のときだけ出力が1になる。これが正解。",
      },
      {
        text: "入力側はXOR、最終段はOR",
        image: fig(
          "q23-choice-i",
          385,
          228,
          "AとB、BとC、AとCをそれぞれ XOR に入れ、3つの出力を OR でまとめる回路図",
        ),
        note: "XOR は2つの入力が違うときに1。3つとも1のときに出力が0になり真理値表と合わない。",
      },
      {
        text: "入力側はOR、最終段はNAND",
        image: fig(
          "q23-choice-u",
          392,
          226,
          "AとB、BとC、AとCをそれぞれ OR に入れ、3つの出力を NAND でまとめる回路図",
        ),
        note: "OR と NAND の組合せなので、多数が1のときに出力が0になり逆の動きになる。",
      },
      {
        text: "入力側はXOR、最終段はNAND",
        image: fig(
          "q23-choice-e",
          388,
          230,
          "AとB、BとC、AとCをそれぞれ XOR に入れ、3つの出力を NAND でまとめる回路図",
        ),
        note: "3つの XOR が同時に1になることはない（A≠B かつ B≠C なら A＝C）。そのため最後の NAND の2つの入力（AND の出力と A、C の XOR）がそろって1にならず、Y は常に1になり真理値表と合わない。",
      },
    ],
    explain:
      "真理値表を見ると、A、B、Cのうち1が2つ以上のときだけY＝1になっている。これは Y＝A·B＋B·C＋C·A と表せるので、2入力の AND を3つ作ってその出力を OR でまとめる回路が答え。",
    points: [
      "多数決回路の論理式は「2つずつの AND の OR」。3入力なら AB＋BC＋CA。",
      "選択肢の判別は全部を追わなくてよい。A＝B＝C＝1のときY＝1になるかどうかだけで半分は落ちる。",
    ],
    figure: [
      {
        type: "karnaugh",
        caption: "真理値表をカルノー図にすると、1 は 2 マスずつ 3 つにまとまる",
        rows: ["A"],
        cols: ["B", "C"],
        values: ["0010", "0111"],
        groups: ["-11", "1-1", "11-"],
      },
      {
        type: "venn",
        caption: "各回路で Y＝1 になる入力を塗る（円の中＝その入力が 1）",
        sets: ["A", "B", "C"],
        universe: "8 通りの入力",
        panels: [
          {
            label: "ア AND 3つを OR",
            shaded: ["AB", "AC", "BC", "ABC"],
            verdict: "ok",
            note: "2つ以上が 1 のときだけ 1",
          },
          {
            label: "イ XOR 3つを OR",
            shaded: ["A", "B", "C", "AB", "AC", "BC"],
            verdict: "ng",
            note: "3つとも 1 で 0、1つだけでも 1",
          },
          {
            label: "ウ OR 3つを NAND",
            shaded: ["0", "A", "B", "C"],
            verdict: "ng",
            note: "アとちょうど逆",
          },
          {
            label: "エ XOR 3つを NAND",
            shaded: ["0", "A", "B", "C", "AB", "AC", "BC", "ABC"],
            verdict: "ng",
            note: "いつでも 1",
          },
        ],
      },
    ],
  },
  {
    source: at(24),
    field: "ヒューマンインタフェース",
    answer: 0,
    text: "JIS X 9303-1:2006（ユーザシステムインタフェース及びシンボルーアイコン及び機能ーアイコン一般）で規定されているアイコンの習得性の説明はどれか。",
    choices: [
      {
        text: "アイコンによって表現されたシステム機能が、それが理解された後に、どれだけ容易に思い出すことができるかを示す。",
        note: "一度覚えた意味をどれだけ思い出しやすいかという性質。これが正解。",
      },
      {
        text: "アイコンの図柄の詳細を、どれだけ容易に区別できるかを示す。",
        note: "図柄の細部を見分けやすいかという性質の説明。",
      },
      {
        text: "同じ又は類似したアイコンによる以前の経験に基づいて、どれだけ容易にアイコンを識別できるかを示す。",
        note: "過去の経験に頼れるかという親密性の説明。",
      },
      {
        text: "空間的、時間的又は文脈的に近くに表示された別のアイコンから、与えられたアイコンをどれだけ容易に区別できるかを示す。",
        note: "周囲のアイコンとの区別のしやすさの説明。",
      },
    ],
    explain:
      "習得性は「覚えたことをどれだけ保持し、思い出せるか」を指す性質。意味を一度理解したアイコンを、次に見たときに思い出しやすいかどうかで評価する。ほかの選択肢は、図柄の細部の見分けやすさや、周囲のアイコンとの区別のしやすさなど、別の観点を述べている。",
    points: [
      "設問の“理解された後に”という条件が習得性の目印。理解の前後どちらの話かで切り分ける。",
      "アイコンの評価軸は複数ある。何を測る指標かを言葉の意味から推測する。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "選択肢の観点を時間の流れに置く。意味を理解した“後に”思い出せるかを問うのが習得性",
        nodes: [
          {
            id: "exp",
            label: "以前の経験",
            col: 0,
            row: 0,
            shape: "round",
            tone: "muted",
            note: "似たアイコンの経験から\n識別できるか",
          },
          {
            id: "see",
            label: "アイコンを見る",
            col: 1.4,
            row: 0,
            shape: "round",
            note: "図柄の細部を見分けられるか\n近くのアイコンと区別できるか",
          },
          { id: "und", label: "意味を理解する", col: 2.8, row: 0, shape: "round" },
          {
            id: "again",
            label: "後で再び見る",
            col: 4.2,
            row: 0,
            shape: "round",
            tone: "ok",
            note: "理解した意味を\n思い出せるか＝習得性",
          },
        ],
        edges: [
          { from: "exp", to: "see" },
          { from: "see", to: "und" },
          { from: "und", to: "again", tone: "ok" },
        ],
      },
      {
        type: "table",
        caption: "アイコンの評価軸は「いつの話か」で切り分ける",
        headers: ["観点", "問うこと", "目印になる言い回し"],
        rows: [
          ["習得性", "一度理解した意味を、次に見たとき思い出せるか", "理解された後に"],
          ["識別性", "周囲のアイコンと見分けられるか", "ほかと区別できるか"],
          ["明瞭性", "図柄の細部まで見て取れるか", "形がはっきりしているか"],
        ],
      },
    ],
  },
  {
    source: at(25),
    field: "マルチメディア",
    answer: 1,
    text: "バーチャルリアリティに関する記述のうち、レンダリングの説明はどれか。",
    choices: [
      {
        text: "ウェアラブルカメラ、慣性センサーなどを用いて非言語情報を認識する処理",
        note: "利用者の動作や状態を取り込むセンシングの説明。",
      },
      {
        text: "仮想世界の情報をディスプレイに描画可能な形式の画像に変換する処理",
        note: "レンダリングの説明。モデルのデータから表示用の画像を生成する。これが正解。",
      },
      {
        text: "視覚的に現実世界と仮想世界を融合させるために、それぞれの世界の中に定義された3次元座標を一致させる処理",
        note: "レジストレーション（位置合わせ）の説明。",
      },
      {
        text: "時間経過とともに生じる物の移動などの変化について、モデル化したものを物理法則などに当てはめて変化させる処理",
        note: "シミュレーションの説明。",
      },
    ],
    explain:
      "レンダリングは、3次元のモデルデータに視点・光源・材質などを与えて、ディスプレイに表示できる2次元の画像を計算する処理。日本語では「描画」にあたる。",
    points: [
      "render は「表現する・描き出す」。データから絵を作る工程だと押さえる。",
      "VR の処理は「センシング→シミュレーション→レンダリング」の流れで整理すると混ざらない。",
    ],
    figure: {
      type: "diagram",
      caption: "VR は 測る → 計算する → 描く → 見せる を繰り返す。表示用の画像を作るのが③",
      nodes: [
        { id: "s", label: "① センシング\n利用者の動きを測る", col: 0, row: 0, shape: "round" },
        {
          id: "m",
          label: "② シミュレーション\n仮想世界の状態を計算",
          col: 2.2,
          row: 0,
          shape: "round",
        },
        {
          id: "r",
          label: "③ レンダリング\n3D モデルから画像を描く",
          col: 2.2,
          row: 1.5,
          shape: "round",
          tone: "ok",
        },
        { id: "p", label: "④ 提示\nディスプレイへ出す", col: 0, row: 1.5, shape: "round" },
      ],
      edges: [
        { from: "s", to: "m" },
        { from: "m", to: "r" },
        { from: "r", to: "p" },
        { from: "p", to: "s" },
      ],
    },
  },
  {
    source: at(26),
    field: "データベース",
    answer: 3,
    text: "“売上”表への次の検索処理のうち、B⁺木インデックスよりもハッシュインデックスを設定した方が適切なものはどれか。ここで、インデックスを設定する列を＜＞内に示す。",
    stem: {
      list: {
        items: ["売上（伝票番号、売上年月日、商品名、利用者ID、店舗番号、売上金額）"],
      },
    },
    choices: [
      {
        text: "売上金額が1万円以上の売上を検索する。＜売上金額＞",
        note: "範囲検索。順序を保つ B⁺木が向く。",
      },
      { text: "売上年月日が今月の売上を検索する。＜売上年月日＞", note: "同じく範囲検索。" },
      {
        text: "商品名が‘DB’で始まる売上を検索する。＜商品名＞",
        note: "前方一致も順序を使った範囲検索にあたるので B⁺木が向く。",
      },
      {
        text: "利用者IDが‘1001’の売上を検索する。＜利用者ID＞",
        note: "値が完全に一致する行を探す等価検索。ハッシュインデックスが向く。これが正解。",
      },
    ],
    explain:
      "ハッシュインデックスは値をハッシュ関数で変換して格納位置を求めるので、等価検索は速いが、値の大小関係は保たれないため範囲検索や前方一致には使えない。B⁺木は葉をキー順に並べるので範囲検索に向く。",
    points: [
      "ハッシュ＝等価検索のみ、B⁺木＝等価検索＋範囲検索。範囲が絡めば B⁺木と判断できる。",
      "前方一致は「‘DB’以上‘DC’未満」という範囲に置き換えられる。だから B⁺木の側。",
    ],
    figure: [
      {
        type: "sketch",
        caption: "値の順に並ぶか、計算した位置に直接置くか",
        items: [
          {
            name: "B⁺木インデックス",
            note: "キーを順に並べて持ち、葉どうしが横につながる。等価検索も、範囲・前方一致・ORDER BY もたどれる。",
          },
          {
            name: "ハッシュインデックス",
            note: "キーをハッシュ関数で位置に変換する。等価検索は 1 回の計算で済むが、順序を持たないので範囲は追えない。",
          },
        ],
      },
      {
        type: "table",
        caption: "ハッシュインデックスと B⁺木インデックス",
        headers: ["インデックス", "等価検索（＝）", "範囲・前方一致", "仕組み"],
        rows: [
          ["ハッシュ", "速い", "使えない", "値をハッシュ関数で格納位置に変える"],
          ["B⁺木", "速い", "使える", "葉をキー順に並べてたどる"],
        ],
      },
    ],
  },
  {
    source: at(27),
    field: "データベース",
    answer: 0,
    text: "関係モデルにおける外部キーの説明として、適切なものはどれか。",
    choices: [
      {
        text: "ある関係の候補キーを参照する属性、又は属性の組",
        note: "外部キーの定義。参照先の候補キー（多くは主キー）を指す。これが正解。",
      },
      {
        text: "主キー以外で、タプルを一意に識別できる属性、又は属性の組",
        note: "代理キー（代替キー）の説明。",
      },
      {
        text: "タプルを一意に識別できる属性、又は属性の組の集合のうち極小のもの",
        note: "候補キーの説明。余分な属性を含まない点が“極小”。",
      },
      {
        text: "タプルを一意に識別できる属性、又は属性の組を含む集合",
        note: "スーパキーの説明。余分な属性を含んでいてもよい。",
      },
    ],
    explain:
      "外部キーは、別の関係（または同じ関係）の候補キーの値を参照する属性。参照先に存在しない値を持てないという参照制約によって、表どうしの整合性を保つ。",
    points: [
      "キーの用語はスーパキー ⊇ 候補キー ⊇ 主キーの包含関係で整理する。外部キーだけが「参照する側」。",
      "参照制約により、参照されている行を消そうとすると拒否されるか、連鎖削除などの動作が働く。",
    ],
    figure: {
      type: "diagram",
      caption:
        "外部キーは、ほかの表の候補キー（多くは主キー）を参照する列。参照先に無い値は入れられない",
      nodes: [
        {
          id: "order",
          label: "受注（参照する側）",
          col: 0,
          row: 0,
          fields: ["受注番号", "受注日", "顧客番号"],
          note: "顧客番号＝外部キー",
        },
        {
          id: "cust",
          label: "顧客（参照される側）",
          col: 2.6,
          row: 0,
          fields: ["顧客番号", "氏名"],
          tone: "accent",
          note: "顧客番号＝主キー（候補キー）",
        },
      ],
      edges: [{ from: "order", to: "cust", label: "参照", tone: "accent" }],
    },
  },
  {
    source: at(28),
    field: "データベース",
    answer: 0,
    text: "更新可能なビューを作成する SQL 文はどれか。ここで、SQL 文中に現れる基底表は全て更新可能とする。",
    choices: [
      {
        text: "CREATE VIEW 高額商品(商品番号, 商品名, 商品単価) AS SELECT 商品番号, 商品名, 商品単価 FROM 商品 WHERE 商品単価 ＞ 1000",
        note: "1つの表から行と列を絞っただけで、ビューの各行が基底表の1行に対応する。これが正解。",
      },
      {
        text: "CREATE VIEW 受注商品(商品番号) AS SELECT DISTINCT 商品番号 FROM 受注",
        note: "DISTINCT で重複を除いているため、ビューの1行が基底表の複数行に対応し更新できない。",
      },
      {
        text: "CREATE VIEW 商品受注(商品番号, 受注数量) AS SELECT 商品番号, SUM(受注数量) FROM 受注 GROUP BY 商品番号",
        note: "グループ化と集計を含むので、行の対応が取れず更新できない。",
      },
      {
        text: "CREATE VIEW 商品平均受注数量(平均受注数量) AS SELECT AVG(受注数量) FROM 受注",
        note: "集計関数だけのビューで、更新のしようがない。",
      },
    ],
    explain:
      "ビューが更新可能なのは、ビューの行と基底表の行が1対1に対応し、更新内容を基底表へ一意に戻せる場合。DISTINCT、GROUP BY、集計関数、UNION などが入るとこの対応が崩れるため更新できない。",
    points: [
      "更新可能になる条件は「1つの表から、行選択と列選択だけで作ったビュー」と覚えるとよい。",
      "WHERE による行の絞込みは対応関係を崩さないので、更新可能性を妨げない。",
    ],
    figure: {
      type: "diagram",
      caption: "ビューの 1 行を基底表の 1 行に戻せるかどうかで、更新できるかが決まる",
      cell: { w: 150, h: 60 },
      nodes: [
        { id: "b1", label: "商品（基底表）", col: 0, row: 0, fields: ["001", "2,000"] },
        { id: "b2", label: "", col: 0, row: 1, fields: ["002", "800"] },
        { id: "b3", label: "", col: 0, row: 2, fields: ["003", "1,200"] },
        {
          id: "v1",
          label: "高額商品（ビュー）",
          col: 2.2,
          row: 0,
          fields: ["001", "2,000"],
          tone: "ok",
        },
        { id: "v3", label: "", col: 2.2, row: 2, fields: ["003", "1,200"], tone: "ok" },
        { id: "c1", label: "受注（基底表）", col: 0, row: 3.8, fields: ["A", "5"] },
        { id: "c2", label: "", col: 0, row: 4.8, fields: ["A", "3"] },
        { id: "c3", label: "", col: 0, row: 5.8, fields: ["B", "2"] },
        {
          id: "w1",
          label: "商品受注（ビュー）",
          col: 2.2,
          row: 4.3,
          fields: ["A", "8"],
          tone: "ng",
        },
        { id: "w2", label: "", col: 2.2, row: 5.8, fields: ["B", "2"] },
      ],
      groups: [
        {
          label: "ア：行と列を選んだだけ → 1 行ずつ戻せるので更新できる",
          col: -0.2,
          row: -0.9,
          w: 3.4,
          h: 3.9,
          tone: "ok",
        },
        {
          label: "ウ：GROUP BY で集計 → どの行へ戻すか決まらない",
          col: -0.2,
          row: 3.3,
          w: 3.4,
          h: 3.5,
          tone: "ng",
        },
      ],
      edges: [
        { from: "b1", to: "v1", arrow: "both", tone: "ok", label: "1 行ずつ対応" },
        { from: "b3", to: "v3", arrow: "both", tone: "ok" },
        { from: "c1", to: "w1", tone: "ng", label: "SUM で 1 行に" },
        { from: "c2", to: "w1", tone: "ng" },
        { from: "c3", to: "w2" },
      ],
    },
  },
  {
    source: at(29),
    field: "データベース",
    answer: 1,
    text: "“製品”表と“在庫”表に対し、次の SQL 文を実行した結果として得られる表の行数は幾つか。",
    stem: {
      list: {
        items: [
          "SELECT DISTINCT 製品番号 FROM 製品 WHERE NOT EXISTS (SELECT 製品番号 FROM 在庫 WHERE 在庫数 ＞ 30 AND 製品.製品番号 ＝ 在庫.製品番号)",
        ],
      },
      image: fig("q29-stem", 1069, 510, "製品表5行と在庫表8行を並べた図"),
    },
    choices: [
      { text: "1", note: "" },
      {
        text: "2",
        note: "在庫数が30を超える行が1つも無いのは MZ1000 と XZ3000 の2製品。これが正解。",
      },
      {
        text: "3",
        note: "在庫数が30を超える行をもつ製品の数（AB1805、CC5001、ZZ9900）。条件が逆。",
      },
      { text: "4", note: "" },
    ],
    explain:
      "相関副問合せが「その製品番号で在庫数が30を超える行」を探し、NOT EXISTS はそれが1件も無い製品だけを残す。在庫数が30を超える行は AB1805（150）、CC5001（200、40）、ZZ9900（130）なので、残るのは MZ1000 と XZ3000 の2行。",
    points: [
      "NOT EXISTS は「条件を満たす行が存在しないもの」を選ぶ。条件の向きを取り違えやすい。",
      "境界に注意。XZ3000 の在庫数30は“＞ 30”を満たさないので、XZ3000 は残る側になる。",
    ],
    figure: [
      {
        type: "venn",
        caption:
          "左の円は製品表の全製品、右の円は在庫数が 30 を超える行がある製品。NOT EXISTS は差、EXISTS なら共通部分",
        sets: ["製品", "在庫数＞30"],
        panels: [
          {
            label: "NOT EXISTS（問いの SQL）",
            shaded: ["A"],
            verdict: "ok",
            note: "MZ1000・XZ3000 の 2 行",
          },
          {
            label: "EXISTS にした場合",
            shaded: ["AB"],
            verdict: "ng",
            note: "AB1805・CC5001・ZZ9900 の 3 行",
          },
        ],
      },
      {
        type: "table",
        caption: "製品ごとの在庫数",
        headers: ["製品番号", "在庫数", "30 を超える行", "結果に残るか"],
        rows: [
          ["AB1805", "20, 150", "あり", "残らない"],
          ["CC5001", "200, 40", "あり", "残らない"],
          ["MZ1000", "（在庫なし）", "なし", "残る"],
          ["XZ3000", "30, 20", "なし", "残る"],
          ["ZZ9900", "130, 10", "あり", "残らない"],
        ],
      },
    ],
  },
  {
    source: at(30, "選択肢の表を1行ずつの記述に変更"),
    field: "データベース",
    answer: 0,
    text: "DBMS をシステム障害発生後に再立上げするとき、ロールフォワードすべきトランザクションとロールバックすべきトランザクションの組合せとして、適切なものはどれか。ここで、トランザクションの中で実行される処理内容は次のとおりとする。",
    stem: {
      table: {
        headers: ["トランザクション", "データベースに対するRead回数 と Write回数"],
        rows: [
          ["T1, T2", "Read 10, Write 20"],
          ["T3, T4", "Read 100"],
          ["T5, T6", "Read 20, Write 10"],
        ],
      },
      image: fig(
        "q30-stem",
        801,
        475,
        "チェックポイントと障害発生の時点に対する T1〜T6 の実行区間とコミットの有無を示した図",
      ),
    },
    choices: [
      {
        text: "ロールフォワード：T2、T5／ロールバック：T6",
        note: "更新を伴い、チェックポイント後にコミットしたのは T2 と T5、未コミットは T6。これが正解。",
      },
      {
        text: "ロールフォワード：T2、T5／ロールバック：T3、T6",
        note: "T3 は Read だけなので更新の取消しは不要。",
      },
      {
        text: "ロールフォワード：T1、T2、T5／ロールバック：T6",
        note: "T1 はチェックポイント前にコミット済みで、更新はすでに反映されている。",
      },
      {
        text: "ロールフォワード：T1、T2、T5／ロールバック：T3、T6",
        note: "T1 と T3 の両方を余計に含めている。",
      },
    ],
    explain:
      "チェックポイント時点の内容はデータベースに書き出されているので、その前にコミットした T1 は何もしなくてよい。チェックポイント後にコミットした T2、T5 は更新が書き出されていない可能性があるのでロールフォワード。未コミットのまま障害を迎えた T6 はロールバック。T3、T4 は Read だけで更新していないので、どちらの対象にもならない。",
    points: [
      "判断は「更新があるか」「チェックポイントの前後どちらでコミットしたか」の2点で決まる。",
      "参照だけのトランザクションは復旧処理の対象外。表の Write 回数を必ず確認する。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "復旧のときの判断は 3 つの問いで決まる（CP＝チェックポイント）",
        nodes: [
          { id: "q1", label: "更新した？", col: 0, row: 0, shape: "diamond" },
          { id: "q2", label: "コミット\n済み？", col: 1.6, row: 0, shape: "diamond" },
          { id: "q3", label: "CP より後で\nコミット？", col: 3.2, row: 0, shape: "diamond" },
          {
            id: "leafA",
            label: "対象外\nT3・T4（参照だけ）",
            col: 0,
            row: 1.6,
            shape: "round",
            tone: "muted",
          },
          {
            id: "leafB",
            label: "ロールバック\nT6",
            col: 1.6,
            row: 1.6,
            shape: "round",
            tone: "ok",
          },
          {
            id: "leafC",
            label: "何もしない\nT1（反映済み）",
            col: 3.2,
            row: 1.6,
            shape: "round",
            tone: "muted",
          },
          {
            id: "leafD",
            label: "ロールフォワード\nT2・T5",
            col: 4.75,
            row: 0,
            shape: "round",
            tone: "ok",
          },
        ],
        edges: [
          { from: "q1", to: "q2", label: "はい" },
          { from: "q1", to: "leafA", label: "いいえ" },
          { from: "q2", to: "q3", label: "はい" },
          { from: "q2", to: "leafB", label: "いいえ" },
          { from: "q3", to: "leafD", label: "はい" },
          { from: "q3", to: "leafC", label: "いいえ" },
        ],
      },
      {
        type: "table",
        caption: "トランザクションごとの扱い",
        headers: ["トランザクション", "更新", "コミット", "復旧時の処理"],
        rows: [
          ["T1", "あり", "チェックポイント前", "なし（反映済み）"],
          ["T2", "あり", "チェックポイント後", "ロールフォワード"],
          ["T3", "なし", "未コミット", "なし（参照のみ）"],
          ["T4", "なし", "未コミット", "なし（参照のみ）"],
          ["T5", "あり", "チェックポイント後", "ロールフォワード"],
          ["T6", "あり", "未コミット", "ロールバック"],
        ],
      },
    ],
  },
  {
    source: at(31),
    field: "ネットワーク",
    answer: 2,
    text: "100Mビット／秒の LAN を使用し、1件のレコード長が1,000バイトの電文を1,000件連続して伝送するとき、伝送時間は何秒か。ここで、LAN の伝送効率は50％とする。",
    choices: [
      {
        text: "0.02",
        note: "バイトをビットに直す（×8）のを忘れた値。1,000,000÷50,000,000＝0.02。",
      },
      { text: "0.08", note: "伝送効率50％を掛け忘れた値。" },
      {
        text: "0.16",
        note: "8,000,000ビット÷(100Mビット／秒×0.5)＝0.16秒。これが正解。",
      },
      { text: "1.6", note: "桁を1つ取り違えた値。" },
    ],
    explain:
      "伝送するデータ量は 1,000バイト×1,000件＝1,000,000バイト＝8,000,000ビット。実効速度は 100Mビット／秒×50％＝50Mビット／秒。8,000,000÷50,000,000＝0.16秒。",
    points: [
      "回線速度はビット毎秒、データ量はバイトで与えられることが多い。必ず8倍して揃える。",
      "伝送効率は実効速度を下げる係数。速度側に掛けても時間側に割っても結果は同じ。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "1,000 バイトの電文 1,000 件（8,000,000 ビット）を、実際には半分の 50M ビット／秒しか出ない LAN で送る",
        nodes: [
          {
            id: "msgs",
            label: "電文 1,000 件（1 件 1,000 バイト）",
            fields: ["1,000 バイト", "1,000 バイト", "…", "1,000 バイト"],
            col: 1.8,
            row: 0,
            tone: "accent",
            note: "合計 1,000,000 バイト ＝ 8,000,000 ビット",
          },
          { id: "snd", label: "送信側", col: -0.2, row: 1.15 },
          { id: "rcv", label: "受信側", col: 3.8, row: 1.15 },
          {
            id: "res",
            label: "8,000,000 ÷ 50,000,000 ＝ 0.16 秒",
            col: 1.8,
            row: 1.8,
            shape: "text",
            tone: "ok",
          },
        ],
        edges: [
          {
            from: "snd",
            to: "rcv",
            label: "100M ビット／秒 × 伝送効率 50％ ＝ 実効 50M ビット／秒",
          },
        ],
      },
      {
        type: "calc",
        caption: "伝送時間の求め方",
        lines: [
          { expr: "1,000 × 1,000 ＝ 1,000,000 バイト", note: "伝送するデータ量" },
          { expr: "× 8 ＝ 8,000,000 ビット", note: "ビットに換算" },
          { expr: "100M × 0.5 ＝ 50M ビット／秒", note: "伝送効率を反映した実効速度" },
          { expr: "8,000,000 ÷ 50,000,000 ＝ 0.16 秒", note: "選択肢 ウ" },
        ],
      },
    ],
  },
  {
    source: at(32, "選択肢の表を1行ずつの記述に変更"),
    field: "ネットワーク",
    answer: 1,
    text: "プライベート IP アドレスを割り当てられた PC が NAPT（IP マスカレード）機能をもつルータを経由して、インターネット上の Web サーバにアクセスしている。Web サーバから PC への応答パケットに含まれるヘッダー情報のうち、このルータで書き換えられるフィールドの組合せとして、適切なものはどれか。",
    choices: [
      {
        text: "宛先IPアドレスと送信元IPアドレス",
        note: "送信元は Web サーバのままでよい。書き換えるのは宛先側だけ。",
      },
      {
        text: "宛先IPアドレスと宛先ポート番号",
        note: "応答パケットの宛先をルータのグローバルアドレスから PC のプライベートアドレスへ、ポート番号も元に戻す。これが正解。",
      },
      {
        text: "送信元IPアドレスと送信元ポート番号",
        note: "PC から Web サーバへ向かう往路で書き換えられるフィールド。",
      },
      { text: "宛先ポート番号と送信元ポート番号", note: "IP アドレスの書換えが抜けている。" },
    ],
    explain:
      "NAPT は、内部から外部へ出るパケットの送信元 IP アドレスとポート番号をルータのものに置き換え、その対応表を保持する。戻ってくる応答パケットでは宛先がルータのグローバル IP アドレスと変換後のポート番号になっているので、対応表を引いて宛先 IP アドレスと宛先ポート番号を元の PC のものへ書き戻す。",
    points: [
      "往路は送信元側、復路は宛先側を書き換える。方向を意識すれば迷わない。",
      "NAT は IP アドレスだけ、NAPT はポート番号も変換するので、1つのグローバルアドレスを多数の端末で共有できる。",
    ],
    figure: {
      type: "sequence",
      caption: "往路は送信元、復路（応答）は宛先の IP アドレスとポート番号を書き換える",
      actors: ["PC", "ルータ（NAPT）", "Web サーバ"],
      steps: [
        { from: "PC", to: "ルータ（NAPT）", label: "送信元＝PC のプライベート IP・ポート" },
        { from: "ルータ（NAPT）", to: "Web サーバ", label: "送信元をグローバル IP・ポートへ" },
        { over: ["ルータ（NAPT）"], note: "変換の対応表に残す" },
        {
          from: "Web サーバ",
          to: "ルータ（NAPT）",
          label: "応答：宛先＝ルータの IP・ポート",
          dashed: true,
        },
        { over: ["ルータ（NAPT）"], note: "対応表を引く" },
        {
          from: "ルータ（NAPT）",
          to: "PC",
          label: "宛先を PC のプライベート IP・ポートへ",
          dashed: true,
          tone: "ok",
        },
      ],
    },
  },
  {
    source: at(33),
    field: "ネットワーク",
    answer: 1,
    text: "TCP/IP 環境において、ping によってホストの接続確認をするときに使用されるプロトコルはどれか。",
    choices: [
      { text: "CHAP", note: "チャレンジレスポンス方式の認証プロトコル。" },
      {
        text: "ICMP",
        note: "IP の制御・エラー通知を担うプロトコル。ping はそのエコー要求と応答を使う。これが正解。",
      },
      { text: "SMTP", note: "電子メールの転送プロトコル。" },
      { text: "SNMP", note: "ネットワーク機器を監視・管理するプロトコル。" },
    ],
    explain:
      "ping は ICMP のエコー要求（Echo Request）を相手に送り、エコー応答（Echo Reply）が返るかどうかで到達性を確認するコマンド。往復に要した時間も測れる。",
    points: [
      "ICMP は IP と同じネットワーク層で動き、到達不能などのエラー通知にも使われる。",
      "traceroute も ICMP（や UDP）を使う。経路上の各ルータからの応答で経路をたどる。",
    ],
    figure: {
      type: "sequence",
      caption: "ping は ICMP のエコー要求と応答で、相手に届くかを確かめる",
      actors: ["送信元（ping）", "途中のルータ", "相手のホスト"],
      steps: [
        { from: "送信元（ping）", to: "相手のホスト", label: "ICMP エコー要求（Echo Request）" },
        {
          from: "相手のホスト",
          to: "送信元（ping）",
          label: "ICMP エコー応答（Echo Reply）",
          dashed: true,
          tone: "ok",
        },
        { over: ["送信元（ping）"], note: "届いたと判断し、\n往復の時間を表示" },
        { divider: "相手まで届けられないとき" },
        { from: "送信元（ping）", to: "途中のルータ", label: "ICMP エコー要求" },
        {
          from: "途中のルータ",
          to: "送信元（ping）",
          label: "ICMP 到達不能",
          dashed: true,
          tone: "ng",
        },
      ],
    },
  },
  {
    source: at(34),
    field: "ネットワーク",
    answer: 1,
    text: "サブネットマスクが255.255.252.0のとき、IP アドレス172.30.123.45のホストが属するサブネットワークのアドレスはどれか。",
    choices: [
      { text: "172.30.3.0", note: "第3オクテットのホスト部だけを残した値。" },
      {
        text: "172.30.120.0",
        note: "123 と 252 の論理積は 120。第4オクテットは0になる。これが正解。",
      },
      { text: "172.30.123.0", note: "マスクが255.255.255.0のときの値。" },
      { text: "172.30.252.0", note: "マスクの値をそのまま書いた値。" },
    ],
    explain:
      "サブネットワークのアドレスは IP アドレスとサブネットマスクの論理積。第3オクテットは 123（01111011）と 252（11111100）の論理積で 120（01111000）、第4オクテットは 45 と 0 の論理積で 0。よって172.30.120.0。",
    points: [
      "252 は下位2ビットが0なので、第3オクテットを4の倍数に切り下げると考えると暗算できる。123→120。",
      "このマスクは /22。1つのサブネットに 2¹⁰－2＝1,022 台のホストを収容できる。",
    ],
    figure: {
      type: "array",
      caption: "第 3 オクテットの論理積。マスクの 0 の位置（下位 2 ビット）が 0 になる",
      headers: ["128", "64", "32", "16", "8", "4", "2", "1"],
      rows: [
        { label: "123", cells: ["0", "1", "1", "1", "1", "0", "1", "1"] },
        {
          label: "252（マスク）",
          cells: ["1", "1", "1", "1", "1", "1", "0", "0"],
          marked: [6, 7],
          note: "下位 2 ビットが 0",
        },
        {
          label: "論理積",
          cells: ["0", "1", "1", "1", "1", "0", "0", "0"],
          marked: [6, 7],
          note: "64＋32＋16＋8＝120 → 172.30.120.0",
        },
      ],
    },
  },
  {
    source: at(35),
    field: "ネットワーク",
    answer: 3,
    text: "IPv4 ネットワークにおけるマルチキャストの使用例に関する記述として、適切なものはどれか。",
    choices: [
      {
        text: "LAN に初めて接続する PC が、DHCP プロトコルを使用して、自分自身に割り当てられる IP アドレスを取得する際に使用する。",
        note: "DHCP の最初の要求はブロードキャストで送られる。",
      },
      {
        text: "ネットワーク機器が、ARP プロトコルを使用して、宛先 IP アドレスから MAC アドレスを得るためのリクエストを送信する際に使用する。",
        note: "ARP 要求もブロードキャスト。",
      },
      {
        text: "メーリングリストの利用者が、SMTP プロトコルを使用して、メンバー全員に対し、同一内容の電子メールを一斉送信する際に使用する。",
        note: "メールは宛先ごとに個別のユニキャスト通信で配送される。",
      },
      {
        text: "ルータが RIP-2 プロトコルを使用して、隣接するルータのグループに、経路の更新情報を送信する際に使用する。",
        note: "RIP-2 はマルチキャストアドレス224.0.0.9宛てに経路情報を送る。これが正解。",
      },
    ],
    explain:
      "マルチキャストは特定のグループに属する複数の相手だけへ同時に送る通信。RIP-2 は RIP（バージョン1）のブロードキャストを改め、マルチキャストアドレス224.0.0.9を使うことで、無関係な機器に無駄なパケットが届かないようにしている。",
    points: [
      "ブロードキャスト＝同一ネットワークの全員、マルチキャスト＝参加しているグループのみ。",
      "224.0.0.0〜239.255.255.255 がマルチキャスト用のクラスD アドレス。",
    ],
    figure: {
      type: "diagram",
      caption: "届く範囲の違い。RIP-2 はマルチキャストで、経路情報をグループのルータだけに送る",
      nodes: [
        { id: "u", label: "送信元", col: 0, row: 0 },
        { id: "u1", label: "宛先の 1 台", col: 1.8, row: -0.55, tone: "ok" },
        { id: "u2", label: "ほかの機器", col: 1.8, row: 0, tone: "muted" },
        { id: "u3", label: "ほかの機器", col: 1.8, row: 0.55, tone: "muted" },
        { id: "m", label: "送信元", col: 0, row: 2.2 },
        { id: "m1", label: "グループのルータ", col: 1.8, row: 1.65, tone: "ok" },
        { id: "m2", label: "グループのルータ", col: 1.8, row: 2.2, tone: "ok" },
        { id: "m3", label: "参加していない", col: 1.8, row: 2.75, tone: "muted" },
        { id: "b", label: "送信元", col: 0, row: 4.4 },
        { id: "b1", label: "同じ LAN の機器", col: 1.8, row: 3.85, tone: "ok" },
        { id: "b2", label: "同じ LAN の機器", col: 1.8, row: 4.4, tone: "ok" },
        { id: "b3", label: "同じ LAN の機器", col: 1.8, row: 4.95, tone: "ok" },
      ],
      groups: [
        {
          label: "ユニキャスト：指定した 1 台だけ（メールの配送など）",
          col: -0.35,
          row: -0.55,
          w: 3.2,
          h: 1.95,
        },
        {
          label: "マルチキャスト：参加したグループだけ（RIP-2 は 224.0.0.9 宛て）",
          col: -0.35,
          row: 1.65,
          w: 3.2,
          h: 1.95,
          tone: "ok",
        },
        {
          label: "ブロードキャスト：同じネットワークの全員（ARP 要求・DHCP）",
          col: -0.35,
          row: 3.85,
          w: 3.2,
          h: 1.95,
        },
      ],
      edges: [
        { from: "u", to: "u1" },
        { from: "m", to: "m1", tone: "ok" },
        { from: "m", to: "m2", tone: "ok" },
        { from: "b", to: "b1" },
        { from: "b", to: "b2" },
        { from: "b", to: "b3" },
      ],
    },
  },
  {
    source: at(36),
    field: "セキュリティ",
    answer: 2,
    text: "パスワードクラック手法の一種である、レインボーテーブル攻撃に該当するものはどれか。",
    choices: [
      {
        text: "何らかの方法で事前に利用者IDと平文のパスワードのリストを入手しておき、複数のシステム間で使い回されている利用者IDとパスワードの組みを狙って、ログインを試行する。",
        note: "パスワードリスト攻撃の説明。",
      },
      {
        text: "パスワードに成り得る文字列の全てを用いて、総当たりでログインを試行する。",
        note: "ブルートフォース攻撃の説明。",
      },
      {
        text: "平文のパスワードとハッシュ値をチェーンによって管理するテーブルを準備しておき、それを用いて、不正に入手したハッシュ値からパスワードを解読する。",
        note: "レインボーテーブル攻撃の説明。これが正解。",
      },
      {
        text: "利用者の誕生日、電話番号などの個人情報を言葉巧みに聞き出して、パスワードを類推する。",
        note: "ソーシャルエンジニアリングを使った類推。",
      },
    ],
    explain:
      "レインボーテーブルは、ハッシュ値から平文を逆引きするために、ハッシュと還元関数を交互に適用したチェーンの先頭と末尾だけを記録した表。全パターンを保存するより容量を抑えつつ、盗んだハッシュ値から元のパスワードを高速に割り出せる。",
    points: [
      "対策はソルト。利用者ごとに異なる値を付けてからハッシュ化すれば、既製の表が使えなくなる。",
      "“チェーンによって管理するテーブル”という言い回しがレインボーテーブルの目印。",
    ],
    figure: {
      type: "diagram",
      caption: "ハッシュ（H）と還元関数（R）を交互に当てたチェーンを作り、先頭と末尾だけを表に残す",
      nodes: [
        { id: "p1", label: "平文 1\n（先頭）", col: 0, row: 0, tone: "accent" },
        { id: "h1", label: "ハッシュ値 1", col: 1, row: 0 },
        { id: "p2", label: "平文 2", col: 2, row: 0 },
        { id: "h2", label: "ハッシュ値 2", col: 3, row: 0 },
        { id: "p3", label: "平文 3\n（末尾）", col: 4, row: 0, tone: "accent" },
        {
          id: "tbl",
          label: "レインボーテーブルの 1 行",
          col: 2,
          row: 1.5,
          fields: ["平文 1", "平文 3"],
          tone: "ok",
          note: "盗んだハッシュ値に R・H を当てて末尾と一致したら、\n先頭から計算し直して元の平文を割り出す",
        },
      ],
      edges: [
        { from: "p1", to: "h1", label: "H" },
        { from: "h1", to: "p2", label: "R" },
        { from: "p2", to: "h2", label: "H" },
        { from: "h2", to: "p3", label: "R" },
        { from: "p1", to: "tbl", dashed: true, via: [[0, 1.5]] },
        { from: "p3", to: "tbl", dashed: true, via: [[4, 1.5]] },
      ],
    },
  },
  {
    source: at(37),
    field: "セキュリティ",
    answer: 0,
    text: "楕円曲線暗号の特徴はどれか。",
    choices: [
      {
        text: "RSA 暗号と比べて、短い鍵長で同レベルの安全性が実現できる。",
        note: "楕円曲線上の離散対数問題の難しさを利用しており、鍵長を短くできる。これが正解。",
      },
      {
        text: "共通鍵暗号方式であり、暗号化や復号の処理を高速に行うことができる。",
        note: "楕円曲線暗号は公開鍵暗号方式。",
      },
      {
        text: "総当たりによる解読が不可能なことが、数学的に証明されている。",
        note: "計算量が現実的でないというだけで、不可能と証明されているわけではない。",
      },
      {
        text: "データを秘匿する目的で用いる場合、復号鍵を秘密にしておく必要がない。",
        note: "公開鍵暗号でも復号に使う秘密鍵は秘密にしなければならない。",
      },
    ],
    explain:
      "楕円曲線暗号（ECC）は楕円曲線上の離散対数問題を安全性の根拠とする公開鍵暗号方式。RSA が2,048ビットの鍵で得る強度を、224ビット程度の鍵で実現できるため、鍵長・計算量・消費電力の面で有利で、IoT 機器や TLS で広く使われる。",
    points: [
      "公開鍵暗号は RSA（素因数分解）、ECC（楕円曲線上の離散対数）と根拠となる問題で整理する。",
      "鍵長が短いと通信量や処理負荷が小さくなる。リソースの限られた機器で採用される理由。",
    ],
    figure: [
      {
        type: "chart",
        caption:
          "同じくらいの安全性を得るのに必要な鍵長の目安。楕円曲線暗号は RSA よりずっと短い鍵で済む",
        x: {
          label: "公開鍵暗号の方式",
          min: 0.4,
          max: 2.6,
          ticks: [1, 2],
          tickLabels: ["RSA", "楕円曲線暗号"],
        },
        y: { label: "鍵長（ビット）", min: 0, max: 2400, ticks: [0, 224, 1024, 2048] },
        series: [
          {
            label: "鍵長の目安",
            kind: "bar",
            points: [
              [1, 2048],
              [2, 224],
            ],
          },
        ],
        marks: [
          { x: 1, y: 2048, label: "2,048 ビット", place: "above" },
          { x: 2, y: 224, label: "224 ビット程度", place: "above" },
        ],
      },
      {
        type: "table",
        caption: "公開鍵暗号は「根拠にする問題」で整理する",
        headers: ["方式", "安全性の根拠", "同等の強度に必要な鍵長"],
        rows: [
          ["RSA", "素因数分解の難しさ", "2,048 ビット"],
          [
            "楕円曲線暗号（ECC）",
            "楕円曲線上の離散対数問題",
            "224 ビット程度（RSA 3,072 ビット相当なら 256 ビット）",
          ],
          ["短いことの利点", "—", "通信量・計算量・消費電力が小さく、IoT 機器に向く"],
        ],
      },
    ],
  },
  {
    source: at(38, "選択肢の表を1行ずつの記述に変更"),
    field: "セキュリティ",
    answer: 2,
    text: "自社の中継用メールサーバで、接続元 IP アドレス、電子メールの送信者のメールアドレスのドメイン名、及び電子メールの受信者のメールアドレスのドメイン名から成るログを取得するとき、外部ネットワークからの第三者中継と判断できるログはどれか。ここで、AAA.168.1.5と AAA.168.1.10は自社のグローバル IP アドレスとし、BBB.45.67.89と BBB.45.67.90は社外のグローバル IP アドレスとする。a.b.c は自社のドメイン名とし、a.b.d と a.b.e は他社のドメイン名とする。また、IP アドレスとドメイン名は詐称されていないものとする。",
    choices: [
      {
        text: "接続元 AAA.168.1.5、送信者のドメイン名 a.b.c、受信者のドメイン名 a.b.d",
        note: "自社から他社への送信。正規の利用。",
      },
      {
        text: "接続元 AAA.168.1.10、送信者のドメイン名 a.b.c、受信者のドメイン名 a.b.c",
        note: "自社内での送受信。正規の利用。",
      },
      {
        text: "接続元 BBB.45.67.89、送信者のドメイン名 a.b.d、受信者のドメイン名 a.b.e",
        note: "社外から接続し、他社から他社へ送っている。第三者中継にあたる。これが正解。",
      },
      {
        text: "接続元 BBB.45.67.90、送信者のドメイン名 a.b.d、受信者のドメイン名 a.b.c",
        note: "他社から自社宛ての受信。中継ではなく自社への配送。",
      },
    ],
    explain:
      "第三者中継は、自社と無関係な送信者から自社と無関係な宛先へメールを中継してしまう状態。接続元・送信者・受信者のいずれにも自社が含まれないものが該当する。ウは社外の IP アドレスから接続し、送信者 a.b.d も受信者 a.b.e も他社なので第三者中継。",
    points: [
      "判定は「送信者か受信者のどちらかが自社か」。両方とも社外なら中継してはいけない。",
      "放置するとスパムの踏み台にされる。SMTP-AUTH や POP before SMTP で送信者を認証して防ぐ。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "送信者か受信者のどちらかが自社なら中継してよい。どちらも他社（ウ）なら第三者中継",
        nodes: [
          {
            id: "ext",
            label: "社外から接続\n（BBB.45.67.x）",
            col: 0,
            row: 1.2,
            shape: "actor",
          },
          {
            id: "inPC",
            label: "社内の送信者\n（AAA.168.1.x）",
            col: 1.6,
            row: 0,
            shape: "actor",
          },
          { id: "srv", label: "中継用\nメールサーバ", col: 1.6, row: 1.2, tone: "accent" },
          {
            id: "inbox",
            label: "自社の受信者\n（a.b.c）",
            col: 1.6,
            row: 2.5,
            shape: "actor",
          },
          {
            id: "other",
            label: "他社の受信者\n（a.b.d・a.b.e）",
            col: 4.3,
            row: 1.2,
            shape: "cloud",
          },
        ],
        groups: [{ label: "自社（a.b.c）", col: 1, row: -0.35, w: 1.55, h: 3.95 }],
        edges: [
          { from: "inPC", to: "srv", label: "ア・イ" },
          { from: "ext", to: "srv", label: "ウ・エ" },
          { from: "srv", to: "inbox", label: "イ・エ", tone: "ok" },
          {
            from: "srv",
            to: "other",
            bend: 0.2,
            label: "ア：自社→他社",
            tone: "ok",
            labelAt: 0.42,
          },
          {
            from: "srv",
            to: "other",
            bend: -0.2,
            labelAt: 0.42,
            label: "ウ：他社→他社",
            tone: "ng",
            blocked: true,
          },
        ],
      },
      {
        type: "table",
        caption: "ログの組合せと中継してよいかの判断",
        headers: ["接続元", "送信者", "受信者", "判断"],
        rows: [
          ["社内", "自社", "他社", "自社からの送信。中継してよい"],
          ["社外", "他社", "自社", "自社宛の受信。中継してよい"],
          ["社外", "他社", "他社", "どこにも自社が無い。第三者中継"],
        ],
      },
    ],
  },
  {
    source: at(39, "選択肢の表を1行ずつの記述に変更"),
    field: "セキュリティ",
    answer: 0,
    text: "JPCERT コーディネーションセンター“CSIRT ガイド（2021年11月30日）”では、CSIRT を機能とサービス対象によって六つに分類しており、その一つにコーディネーションセンターがある。コーディネーションセンターの機能とサービス対象の組合せとして、適切なものはどれか。",
    choices: [
      {
        text: "機能：インシデント対応の中で、CSIRT 間の情報連携、調整を行う。／サービス対象：他の CSIRT",
        note: "CSIRT どうしの調整役を担うのがコーディネーションセンター。これが正解。",
      },
      {
        text: "機能：インシデントの傾向分析やマルウェアの解析、攻撃の痕跡の分析を行い、必要に応じて注意を喚起する。／サービス対象：関係組織、国又は地域",
        note: "分析センターの説明。",
      },
      {
        text: "機能：自社製品の脆弱性に対応し、パッチ作成や注意喚起を行う。／サービス対象：自社製品の利用者",
        note: "ベンダーチームの説明。",
      },
      {
        text: "機能：組織内 CSIRT の機能の一部又は全部をサービスプロバイダとして、有償で請け負う。／サービス対象：顧客",
        note: "インシデントレスポンスプロバイダの説明。",
      },
    ],
    explain:
      "コーディネーションセンターは、複数の CSIRT の間に立って情報を橋渡しし、対応を調整する役割を担う。名前のとおり調整（coordination）が機能で、サービス対象は個々の組織ではなく他の CSIRT である。",
    points: [
      "サービス対象が「他の CSIRT」になっているのはこの分類だけ。ここで見分けられる。",
      "分類は組織内 CSIRT、国際連携 CSIRT、コーディネーションセンター、分析センター、ベンダーチーム、インシデントレスポンスプロバイダの六つ。",
    ],
    figure: {
      type: "diagram",
      caption: "コーディネーションセンターは CSIRT どうしの間に立ち、情報連携と調整を担う",
      nodes: [
        {
          id: "cc",
          label: "コーディネーション\nセンター",
          col: 1.5,
          row: 1,
          shape: "round",
          tone: "ok",
          note: "対象は他の CSIRT",
        },
        { id: "c1", label: "組織内 CSIRT\n（A 社）", col: 0, row: 0 },
        { id: "c2", label: "組織内 CSIRT\n（B 社）", col: 3, row: 0 },
        { id: "c3", label: "ベンダーチーム", col: 0, row: 2.1 },
        { id: "c4", label: "国際連携 CSIRT", col: 3, row: 2.1 },
      ],
      edges: [
        { from: "cc", to: "c1", arrow: "both", label: "情報連携" },
        { from: "cc", to: "c2", arrow: "both", label: "調整" },
        { from: "cc", to: "c3", arrow: "both" },
        { from: "cc", to: "c4", arrow: "both" },
      ],
    },
  },
  {
    source: at(40),
    field: "セキュリティ",
    answer: 0,
    text: "JIS Q 27000:2019（情報セキュリティマネジメントシステムー用語）において、認可されていない個人、エンティティ又はプロセスに対して、情報を使用させず、また、開示しない特性として定義されているものはどれか。",
    choices: [
      { text: "機密性", note: "認可された者だけが情報にアクセスできる性質。これが正解。" },
      { text: "真正性", note: "主張どおりの本人・本物であることを確実にする性質。" },
      { text: "認証", note: "特性ではなく、主張された identity を確かめる行為。" },
      { text: "否認防止", note: "行った事実を後から否定できないようにする性質。" },
    ],
    explain:
      "情報セキュリティの基本3要素は機密性・完全性・可用性。このうち機密性（confidentiality）は、認可されていない者に情報を使わせず開示もしないという特性を指す。設問の定義文がそのまま機密性の定義になっている。",
    points: [
      "完全性は「正確さと完全さを保つ」、可用性は「必要なときに使える」。定義文で区別する。",
      "真正性・責任追跡性・否認防止・信頼性は、3要素に加えて挙げられることのある特性。",
    ],
    figure: {
      type: "diagram",
      caption:
        "機密性は、認可された者だけが情報を使え、認可されていない者には使わせず開示もしない特性",
      nodes: [
        {
          id: "okUser",
          label: "認可された\n利用者",
          col: 0,
          row: 0,
          shape: "actor",
          tone: "ok",
        },
        {
          id: "ngUser",
          label: "認可されていない\n個人・プロセス",
          col: 0,
          row: 1.8,
          shape: "actor",
          tone: "ng",
        },
        { id: "info", label: "情報", col: 2.4, row: 0.9, shape: "db", tone: "accent" },
      ],
      edges: [
        { from: "okUser", to: "info", label: "使える", tone: "ok" },
        {
          from: "ngUser",
          to: "info",
          label: "使わせない・開示しない",
          tone: "ng",
          blocked: true,
        },
      ],
    },
  },
  {
    source: at(41),
    field: "セキュリティ",
    answer: 1,
    text: "暗号機能を実装した IoT 機器における脅威のうち、サイドチャネル攻撃に該当するものはどれか。",
    choices: [
      {
        text: "暗号化関数を線形近似する式を導き、その線形近似式から秘密情報の取得を試みる。",
        note: "線形解読法。暗号アルゴリズムそのものを解析する手法。",
      },
      {
        text: "機器が発する電磁波を測定することによって秘密情報の取得を試みる。",
        note: "処理中に漏れ出る物理的な情報を観測する。サイドチャネル攻撃の典型例で、これが正解。",
      },
      {
        text: "二つの平文の差とそれぞれの暗号文の差の関係から、秘密情報の取得を試みる。",
        note: "差分解読法。こちらもアルゴリズムへの攻撃。",
      },
      {
        text: "理論的にあり得る復号鍵の全てを機器に入力して秘密情報の取得を試みる。",
        note: "総当たり攻撃。",
      },
    ],
    explain:
      "サイドチャネル攻撃は、暗号アルゴリズムの数学的な弱点ではなく、処理中に機器から漏れる副次的な情報を利用する攻撃。消費電力の変化、処理時間、電磁波、動作音などが手掛かりになる。",
    points: [
      "side channel＝本来の入出力ではない“横の経路”。物理的な観測を伴うかどうかが見分け方。",
      "対策は処理時間や消費電力を入力によらず一定にすること、遮蔽やノイズの付加など。",
    ],
    figure: {
      type: "diagram",
      caption:
        "サイドチャネル攻撃は、本来の入出力ではない“横の経路”（電磁波・消費電力・処理時間）から秘密を探る",
      nodes: [
        { id: "pin", label: "平文", col: 0, row: 0 },
        {
          id: "dev",
          label: "IoT 機器\n（暗号処理・秘密鍵）",
          col: 1.6,
          row: 0,
          tone: "accent",
        },
        { id: "pout", label: "暗号文", col: 3.2, row: 0 },
        { id: "em", label: "電磁波", col: 0.9, row: 1.35, shape: "round", tone: "ng" },
        { id: "pw", label: "消費電力", col: 1.6, row: 1.35, shape: "round", tone: "ng" },
        { id: "tm", label: "処理時間", col: 2.3, row: 1.35, shape: "round", tone: "ng" },
        { id: "atk", label: "攻撃者（測定器）", col: 1.6, row: 2.6, shape: "actor", tone: "ng" },
      ],
      edges: [
        { from: "pin", to: "dev", label: "本来の入力" },
        { from: "dev", to: "pout", label: "本来の出力" },
        { from: "dev", to: "em", dashed: true, tone: "ng" },
        { from: "dev", to: "pw", dashed: true, tone: "ng" },
        { from: "dev", to: "tm", dashed: true, tone: "ng" },
        { from: "em", to: "atk", tone: "ng" },
        { from: "pw", to: "atk", tone: "ng" },
        { from: "tm", to: "atk", tone: "ng" },
      ],
    },
  },
  {
    source: at(42),
    field: "セキュリティ",
    answer: 2,
    text: "セキュアブートの説明はどれか。",
    choices: [
      {
        text: "BIOS にパスワードを設定し、PC 起動時に BIOS のパスワード入力を要求することによって、OS の不正な起動を防ぐ技術",
        note: "BIOS パスワードの説明。署名の検証は行わない。",
      },
      {
        text: "HDD 又は SSD にパスワードを設定し、PC 起動時に HDD 又は SSD のパスワード入力を要求することによって、OS の不正な起動を防ぐ技術",
        note: "ストレージのパスワードロックの説明。",
      },
      {
        text: "PC の起動時に OS のプログラムやドライバのデジタル署名を検証し、デジタル署名が有効なものだけを実行することによって、OS 起動完了前のマルウェアの実行を防ぐ技術",
        note: "セキュアブートの説明。これが正解。",
      },
      {
        text: "マルウェア対策ソフトを OS のスタートアッププログラムに登録し、OS 起動時に自動的にマルウェアスキャンを行うことによって、マルウェアの被害を防ぐ技術",
        note: "OS 起動後のスキャンであり、起動完了前は守れない。",
      },
    ],
    explain:
      "セキュアブートは、起動時に読み込むブートローダーやドライバのデジタル署名を検証し、信頼できる署名が付いたものだけを実行する仕組み。OS が立ち上がる前に動作するルートキットやブートキットの実行を防げる。",
    points: [
      "鍵はデジタル署名の検証。パスワード入力による認証とは守る対象も方式も違う。",
      "OS 起動“完了前”を守る点が要点。起動後に動くマルウェア対策ソフトでは間に合わない。",
    ],
    figure: {
      type: "diagram",
      caption:
        "起動の各段が、次に読み込むプログラムの署名を検証し、有効なものだけを実行する（OS の起動前に止める）",
      nodes: [
        {
          id: "fw",
          label: "UEFI\nファームウェア",
          col: 0,
          row: 0,
          tone: "accent",
          note: "信頼の起点",
        },
        { id: "bl", label: "ブート\nローダー", col: 1.5, row: 0, tone: "ok" },
        { id: "os", label: "OS カーネル・\nドライバ", col: 3, row: 0, tone: "ok" },
        {
          id: "done",
          label: "OS 起動完了",
          col: 4.5,
          row: 0,
          shape: "round",
          tone: "muted",
          note: "マルウェア対策ソフトは\nここから動く",
        },
        { id: "mal", label: "署名の無い\nブートキット", col: 1.5, row: 1.5, tone: "ng" },
      ],
      edges: [
        { from: "fw", to: "bl", label: "署名を検証" },
        { from: "bl", to: "os", label: "署名を検証" },
        { from: "os", to: "done" },
        {
          from: "fw",
          to: "mal",
          label: "検証に失敗 → 実行しない",
          tone: "ng",
          blocked: true,
        },
      ],
    },
  },
  {
    source: at(43),
    field: "セキュリティ",
    answer: 0,
    text: "PC のストレージ上の重要なデータを保護する方法のうち、ランサムウェア感染による被害の低減に効果があるものはどれか。",
    choices: [
      {
        text: "WORM（Write Once Read Many）機能を有するストレージを導入して、そこに重要なデータをバックアップする。",
        note: "一度書いたら書き換えられないので、ランサムウェアに暗号化されない。これが正解。",
      },
      {
        text: "ストレージを RAID5構成にして、1台のディスク故障時にも重要なデータを利用可能にする。",
        note: "ディスク故障には強いが、暗号化はすべてのディスクに反映されてしまう。",
      },
      {
        text: "内蔵ストレージを増設して、重要なデータを常時レプリケーションする。",
        note: "暗号化された内容もそのまま複製される。",
      },
      {
        text: "ネットワーク上のストレージの共有フォルダをネットワークドライブに割り当てて、そこに重要なデータをバックアップする。",
        note: "PC から書き込める場所なので、ランサムウェアの暗号化対象になる。",
      },
    ],
    explain:
      "ランサムウェアはPCから書き込める範囲のファイルを片端から暗号化する。したがって、書き換えできない媒体に取ったバックアップだけが確実に残る。WORM は一度書き込んだデータの上書き・削除ができないため、暗号化を受け付けない。",
    points: [
      "「PC から上書きできるか」が判断基準。常時つながっている保存先は守りにならない。",
      "RAID もレプリケーションも可用性の対策であって、論理的な破壊への対策ではない。",
    ],
    figure: {
      type: "diagram",
      caption:
        "PC から書き換えられる場所はまとめて暗号化される。上書きできない WORM のバックアップだけが残る",
      nodes: [
        { id: "pc", label: "感染した PC", col: 0, row: 1.1, tone: "ng" },
        {
          id: "disk",
          label: "内蔵ストレージ\n（RAID5）",
          col: 1.7,
          row: 0,
          shape: "db",
          tone: "ng",
        },
        {
          id: "rep",
          label: "レプリカ",
          col: 3.3,
          row: 0,
          shape: "db",
          tone: "ng",
          note: "暗号化された内容も複製",
        },
        {
          id: "nas",
          label: "ネットワーク\nドライブ",
          col: 1.7,
          row: 1.1,
          shape: "db",
          tone: "ng",
        },
        {
          id: "worm",
          label: "WORM ストレージ",
          col: 1.7,
          row: 2.3,
          shape: "db",
          tone: "ok",
          note: "一度書いたら上書き・削除できない",
        },
      ],
      edges: [
        { from: "pc", to: "disk", label: "暗号化", tone: "ng" },
        { from: "disk", to: "rep", label: "複製", tone: "ng", dashed: true },
        { from: "pc", to: "nas", label: "暗号化", tone: "ng" },
        { from: "pc", to: "worm", label: "上書きできない", tone: "ng", blocked: true },
      ],
    },
  },
  {
    source: at(44),
    field: "セキュリティ",
    answer: 0,
    text: "DKIM（DomainKeys Identified Mail）に関する記述のうち、適切なものはどれか。",
    choices: [
      {
        text: "送信側のメールサーバで電子メールにデジタル署名を付与し、受信側のメールサーバでそのデジタル署名を検証して送信元ドメインの認証を行う。",
        note: "DKIM の説明。公開鍵は DNS に公開される。これが正解。",
      },
      {
        text: "送信者が電子メールを送信するとき、送信側のメールサーバは、送信者が正規の利用者かどうかの認証を利用者IDとパスワードによって行う。",
        note: "SMTP-AUTH の説明。",
      },
      {
        text: "送信元ドメイン認証に失敗した際の電子メールの処理方法を記載したポリシーを DNS サーバに登録し、電子メールの認証結果を監視する。",
        note: "DMARC の説明。",
      },
      {
        text: "電子メールの送信元ドメインでメール送信に使うメールサーバの IP アドレスを DNS サーバに登録しておき、受信側で送信元ドメインの DNS サーバに登録されている IP アドレスと電子メールの送信元メールサーバの IP アドレスとを照合する。",
        note: "SPF の説明。",
      },
    ],
    explain:
      "DKIM は送信側メールサーバが電子メールに秘密鍵でデジタル署名を付け、受信側が送信元ドメインの DNS から公開鍵を取得して検証する送信ドメイン認証方式。署名が検証できれば、そのドメインから送られ、途中で改ざんされていないことが確認できる。",
    points: [
      "送信ドメイン認証は SPF（IP アドレスで照合）、DKIM（デジタル署名で照合）、DMARC（両者の結果に基づく処理方針）の3つを並べて整理する。",
      "DKIM は本文の改ざん検知も兼ねる点が SPF との違い。",
    ],
    figure: {
      type: "sequence",
      caption: "DKIM は送信側が秘密鍵で署名し、受信側が DNS の公開鍵で検証する",
      actors: ["送信側\nメールサーバ", "受信側\nメールサーバ", "送信元ドメインの\nDNS サーバ"],
      steps: [
        { over: ["送信元ドメインの\nDNS サーバ"], note: "公開鍵を TXT\nレコードで公開" },
        {
          from: "送信側\nメールサーバ",
          to: "送信側\nメールサーバ",
          label: "ハッシュ値に秘密鍵で署名",
        },
        {
          from: "送信側\nメールサーバ",
          to: "受信側\nメールサーバ",
          label: "メール＋DKIM-Signature",
        },
        {
          from: "受信側\nメールサーバ",
          to: "送信元ドメインの\nDNS サーバ",
          label: "公開鍵を問い合わせる",
        },
        {
          from: "送信元ドメインの\nDNS サーバ",
          to: "受信側\nメールサーバ",
          label: "公開鍵",
          dashed: true,
        },
        {
          from: "受信側\nメールサーバ",
          to: "受信側\nメールサーバ",
          label: "署名を検証",
          tone: "ok",
        },
        { over: ["受信側\nメールサーバ"], note: "通れば送信元ドメインが\n正当で、改ざんも無い" },
      ],
    },
  },
  {
    source: at(45),
    field: "セキュリティ",
    answer: 3,
    text: "DNSSEC についての記述のうち、適切なものはどれか。",
    choices: [
      {
        text: "DNS サーバへの問合せ時の送信元ポート番号をランダムに選択することによって、DNS 問合せへの不正な応答を防止する。",
        note: "ソースポートランダマイゼーション。カミンスキー攻撃への緩和策で DNSSEC ではない。",
      },
      {
        text: "DNS の再帰的な問合せの送信元として許可するクライアントを制限することによって、DNS を悪用した DoS 攻撃を防止する。",
        note: "オープンリゾルバ対策の説明。",
      },
      {
        text: "共通鍵暗号方式によるメッセージ認証を用いることによって、正当な DNS サーバからの応答であることをクライアントが検証できる。",
        note: "DNSSEC が使うのは公開鍵暗号方式によるデジタル署名。",
      },
      {
        text: "公開鍵暗号方式によるデジタル署名を用いることによって、正当な DNS サーバからの応答であることをクライアントが検証できる。",
        note: "DNSSEC の説明。これが正解。",
      },
    ],
    explain:
      "DNSSEC は DNS のレコードにデジタル署名を付け、上位ゾーンから信頼の連鎖をたどって検証できるようにした拡張。応答が正当な権威サーバから出たもので改ざんされていないことを確認でき、DNS キャッシュポイズニングを防げる。",
    points: [
      "DNSSEC が保証するのは応答の正当性と完全性。通信内容の秘匿（暗号化）はしない。",
      "共通鍵ではなく公開鍵。不特定多数のクライアントが検証できる必要があるため。",
    ],
    figure: {
      type: "sequence",
      caption: "DNSSEC は応答の署名を公開鍵で検証し、偽の応答をはじく（中身の暗号化はしない）",
      actors: ["攻撃者", "キャッシュ DNS\n（検証する側）", "権威 DNS\nサーバ"],
      steps: [
        {
          from: "キャッシュ DNS\n（検証する側）",
          to: "権威 DNS\nサーバ",
          label: "名前解決の問合せ",
        },
        {
          from: "権威 DNS\nサーバ",
          to: "キャッシュ DNS\n（検証する側）",
          label: "応答＋署名（秘密鍵で作成）",
          dashed: true,
        },
        {
          over: ["キャッシュ DNS\n（検証する側）"],
          note: "公開鍵の正しさは、上位ゾーンの\n署名をルートまでたどって確かめる",
        },
        {
          from: "キャッシュ DNS\n（検証する側）",
          to: "キャッシュ DNS\n（検証する側）",
          label: "公開鍵で署名を検証",
          tone: "ok",
        },
        { divider: "偽の応答が届いたとき" },
        {
          from: "攻撃者",
          to: "キャッシュ DNS\n（検証する側）",
          label: "偽の応答（正しい署名が無い）",
          tone: "ng",
          blocked: true,
        },
        { over: ["キャッシュ DNS\n（検証する側）"], note: "検証に失敗 → 使わない" },
      ],
    },
  },
  {
    source: at(46),
    field: "開発技術",
    answer: 2,
    text: "問題を引き起こす可能性があるデータを大量に入力し、そのときの応答や挙動を監視することによって、ソフトウェアの脆弱性を検出するテスト手法はどれか。",
    choices: [
      { text: "限界値分析", note: "境界付近の代表値でテストケースを作る、機能テストの技法。" },
      { text: "実験計画法", note: "要因を効率よく組み合わせて実験する統計的手法。" },
      {
        text: "ファジング",
        note: "予期しないデータを大量に送り込み、異常終了などの挙動から脆弱性を見つける。これが正解。",
      },
      { text: "ロードテスト", note: "想定される負荷をかけて性能を確認するテスト。" },
    ],
    explain:
      "ファジング（fuzzing）は、極端に長い文字列や不正な形式のデータなど、開発者が想定していない入力（ファズ）を大量に与え、クラッシュやハングアップといった異常な挙動から脆弱性を洗い出す手法。ソースコードがなくても実施できる。",
    points: [
      "「大量の異常入力を投げて挙動を見る」がファジングの特徴。網羅性より量で攻める。",
      "限界値分析は仕様に基づく少数の代表値を選ぶ技法で、狙いも作り方も対照的。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "ファジングは、想定外のデータ（ファズ）を大量に送り込み、異常な挙動から脆弱性を見つける",
        nodes: [
          {
            id: "tool",
            label: "ファジングツール",
            col: 0,
            row: 0,
            note: "極端に長い文字列や\n不正な形式のデータを作る",
          },
          {
            id: "target",
            label: "テスト対象の\nソフトウェア",
            col: 2.2,
            row: 0,
            tone: "accent",
          },
          {
            id: "bug",
            label: "クラッシュ・ハングアップ\n＝脆弱性の手掛かり",
            col: 4.4,
            row: 0,
            tone: "ng",
          },
        ],
        edges: [
          { from: "tool", to: "target", label: "大量に入力" },
          { from: "target", to: "bug", label: "挙動を監視", tone: "ng" },
        ],
      },
      {
        type: "table",
        caption: "入力の選び方が対照的な2つ",
        headers: ["手法", "入力の選び方", "見るもの"],
        rows: [
          [
            "ファジング",
            "想定外のデータを大量に投げる（量で攻める）",
            "クラッシュやハングアップなどの異常な挙動",
          ],
          ["限界値分析", "仕様の境界から少数の代表値を選ぶ", "期待した結果と一致するか"],
        ],
      },
    ],
  },
  {
    source: at(47),
    field: "開発技術",
    answer: 3,
    text: "アプリケーションソフトウェアの開発環境上で、用意された部品やテンプレートを GUI による操作で組み合わせたり、必要に応じて一部の処理のソースコードを記述したりして、ソフトウェアを開発する手法はどれか。",
    choices: [
      {
        text: "継続的インテグレーション",
        note: "変更のたびにビルドとテストを自動実行する開発の進め方。開発手法の分類が違う。",
      },
      {
        text: "ノーコード開発",
        note: "ソースコードを一切書かずに開発する手法。“一部のソースコードを記述”と合わない。",
      },
      { text: "プロトタイピング", note: "試作品を作って要求を確認しながら進める開発モデル。" },
      {
        text: "ローコード開発",
        note: "GUI 操作を基本にしつつ、必要な部分だけコードを書く。これが正解。",
      },
    ],
    explain:
      "ローコード開発は、画面や処理の大部分を部品の組合せで作り、足りない部分だけをコードで補う手法。まったくコードを書かないノーコード開発に比べ、柔軟性が高く適用範囲が広い。",
    points: [
      "設問の“必要に応じて一部の処理のソースコードを記述”が、ノーコードとの決定的な違い。",
      "どちらも開発者不足への対応として広まった。利用部門自身が作れる点が利点。",
    ],
    figure: {
      type: "diagram",
      caption:
        "作り方の中身を並べる。ローコードは GUI で部品を組み合わせ、足りない処理だけコードで補う。ノーコードはコードを書かない",
      nodes: [
        {
          id: "no",
          label: "ノーコード開発",
          fields: ["GUI で部品・テンプレートを組み合わせる"],
          col: 1,
          row: 0,
          note: "コードは書かない",
          notePlace: "right",
        },
        {
          id: "low",
          label: "ローコード開発",
          fields: ["GUI で部品・テンプレートを組み合わせる", "一部の処理をコードで書く"],
          col: 1.59,
          row: 1,
          tone: "ok",
          note: "設問の手法",
          notePlace: "right",
        },
      ],
    },
  },
  {
    source: at(48),
    field: "開発技術",
    answer: 0,
    text: "問題は発生していないが、プログラムの仕様書と現状のソースコードとの不整合を解消するために、リバースエンジニアリングの手法を使って仕様書を作成し直す。これはソフトウェア保守のどの分類に該当するか。",
    choices: [
      {
        text: "完全化保守",
        note: "障害ではなく、保守性や性能を改善するための保守。仕様書の整備がこれにあたる。これが正解。",
      },
      { text: "是正保守", note: "発見された問題を取り除くための保守。問題は発生していない。" },
      {
        text: "適応保守",
        note: "OS の更新や法改正など、環境の変化に合わせるための保守。",
      },
      {
        text: "予防保守",
        note: "潜在的な障害が顕在化する前に発見して是正する保守。障害に結び付く不具合が前提。",
      },
    ],
    explain:
      "JIS X 0161 では保守を是正保守・予防保守・適応保守・完全化保守に分類する。完全化保守は、引渡し後のソフトウェアの性能や保守性といった属性を改善するための修正で、障害とは無関係に行う。仕様書とコードの不整合の解消は保守性の改善なので完全化保守にあたる。",
    points: [
      "分岐は2段階。まず「潜在的なものも含めて障害が関係するか」、次に「環境変化への対応か」。",
      "是正保守と予防保守は障害が絡む側、適応保守は環境変化、完全化保守はそれ以外の改善。",
    ],
    figure: {
      type: "quadrant",
      caption: "保守の 4 分類は「障害を直すのか、よくするのか」と「事後か、先回りか」の組合せ",
      x: { label: "対応のしかた", low: "起きてから（事後）", high: "先回り（事前）" },
      y: { label: "目的", low: "障害を直す（訂正）", high: "よくする（改良）" },
      cells: [
        { title: "適応保守", note: "OS の更新や法改正など、環境の変化に合わせて使えるようにする" },
        {
          title: "完全化保守",
          note: "障害とは別に、性能や保守性を高める。仕様書とコードの不整合の解消もここ",
          tone: "ok",
        },
        { title: "是正保守", note: "発見された障害（問題）を取り除く" },
        { title: "予防保守", note: "潜在的な障害を、顕在化する前に見つけて直す" },
      ],
    },
  },
  {
    source: at(49),
    field: "開発技術",
    answer: 0,
    text: "アジャイルソフトウェア開発宣言では、“あることがらに価値があることを認めながらも別のことがらにより価値をおく”としている。“別のことがら”に該当するものの組みはどれか。",
    choices: [
      {
        text: "個人と対話、動くソフトウェア、顧客との協調、変化への対応",
        note: "4つの価値の“より価値をおく”側。これが正解。",
      },
      {
        text: "個人と対話、包括的なドキュメント、顧客との協調、計画に従うこと",
        note: "2つ目と4つ目が“価値を認める”側になっている。",
      },
      {
        text: "プロセスやツール、動くソフトウェア、契約交渉、変化への対応",
        note: "1つ目と3つ目が“価値を認める”側。",
      },
      {
        text: "プロセスやツール、包括的なドキュメント、契約交渉、計画に従うこと",
        note: "4つとも“価値を認める”側で、より価値をおく側ではない。",
      },
    ],
    explain:
      "アジャイルソフトウェア開発宣言は、「プロセスやツールよりも個人と対話を」「包括的なドキュメントよりも動くソフトウェアを」「契約交渉よりも顧客との協調を」「計画に従うことよりも変化への対応を」の4つを掲げる。“より価値をおく”のは後半の4語。",
    points: [
      "左側（プロセスやツールなど）も価値があると認めている点が宣言の趣旨。否定はしていない。",
      "4組を対で覚える。どちらが右側かを1組でも取り違えると選択肢を誤る。",
    ],
    figure: {
      type: "diagram",
      caption:
        "宣言の 4 つの対。左のことがらにも価値を認めながら、右のことがらにより価値をおく（右の 4 つが“別のことがら”）",
      cell: { w: 150, h: 64 },
      nodes: [
        { id: "l1", label: "プロセスやツール", col: 0, row: 0, tone: "muted" },
        { id: "l2", label: "包括的なドキュメント", col: 0, row: 1, tone: "muted" },
        { id: "l3", label: "契約交渉", col: 0, row: 2, tone: "muted" },
        { id: "l4", label: "計画に従うこと", col: 0, row: 3, tone: "muted" },
        { id: "r1", label: "個人と対話", col: 2.1, row: 0, tone: "ok" },
        { id: "r2", label: "動くソフトウェア", col: 2.1, row: 1, tone: "ok" },
        { id: "r3", label: "顧客との協調", col: 2.1, row: 2, tone: "ok" },
        { id: "r4", label: "変化への対応", col: 2.1, row: 3, tone: "ok" },
      ],
      groups: [
        { label: "価値があると認める", col: -0.2, row: -0.5, w: 1.4, h: 4.5 },
        { label: "より価値をおく", col: 1.75, row: -0.5, w: 1.4, h: 4.5, tone: "ok" },
      ],
      edges: [
        { from: "l1", to: "r1" },
        { from: "l2", to: "r2" },
        { from: "l3", to: "r3" },
        { from: "l4", to: "r4" },
      ],
    },
  },
  {
    source: at(50),
    field: "開発技術",
    answer: 0,
    text: "組込みシステムのソフトウェア開発に使われる IDE の説明として、適切なものはどれか。",
    choices: [
      {
        text: "エディター、コンパイラ、リンカ、デバッガなどが一体となったツール",
        note: "統合開発環境（Integrated Development Environment）の説明。これが正解。",
      },
      {
        text: "専用のハードウェアインタフェースで CPU の情報を取得する装置",
        note: "ICE（インサーキットエミュレーター）などのデバッグ装置の説明。",
      },
      {
        text: "ターゲット CPU を搭載した評価ボードなどの実行環境",
        note: "ターゲットボードの説明。",
      },
      {
        text: "タスクスケジューリングの仕組みなどを提供するソフトウェア",
        note: "リアルタイム OS の説明。",
      },
    ],
    explain:
      "IDE は Integrated Development Environment の略で、エディター、コンパイラ、リンカ、デバッガといった開発に必要なツールを1つの環境にまとめたソフトウェア。組込み開発ではクロスコンパイラやターゲットへの書込み機能も統合されることが多い。",
    points: [
      "頭字語を展開すれば「統合された開発環境」。ツール群をまとめたものだと分かる。",
      "ICE は装置（ハードウェア）、IDE はソフトウェア。似た並びの略語なので注意する。",
    ],
    figure: {
      type: "diagram",
      caption:
        "IDE は開発に使うツールを 1 つにまとめたソフトウェア。ICE（装置）やターゲットボードとは別物",
      nodes: [
        { id: "edit", label: "エディター", col: 0, row: 0 },
        { id: "comp", label: "コンパイラ", col: 1.2, row: 0 },
        { id: "link", label: "リンカ", col: 2.4, row: 0 },
        { id: "dbg", label: "デバッガ", col: 3.6, row: 0 },
        {
          id: "board",
          label: "ターゲットボード",
          col: 1.4,
          row: 1.7,
          note: "評価ボード。リアルタイム OS が動く",
        },
        { id: "ice", label: "ICE（デバッグ装置）", col: 3.6, row: 1.7 },
      ],
      groups: [
        {
          label: "IDE（統合開発環境）：開発用 PC 上のソフトウェア",
          col: -0.25,
          row: -0.45,
          w: 4.7,
          h: 1.3,
          tone: "ok",
        },
      ],
      edges: [
        { from: "edit", to: "comp" },
        { from: "comp", to: "link" },
        { from: "link", to: "dbg" },
        { from: "dbg", to: "ice", arrow: "both", label: "つなぐ" },
        { from: "ice", to: "board", arrow: "both", label: "CPU の情報を取る" },
      ],
    },
  },
  {
    source: at(51),
    field: "プロジェクトマネジメント",
    answer: 3,
    text: "PMBOK ガイド 第7版によれば、プロジェクト・スコープ記述書に記述する項目はどれか。",
    choices: [
      { text: "WBS", note: "スコープ記述書を基に作成する別の成果物。" },
      { text: "コスト見積額", note: "コストマネジメントで扱う項目。" },
      { text: "ステークホルダー分類", note: "ステークホルダー登録簿などで扱う項目。" },
      {
        text: "プロジェクトの除外事項",
        note: "スコープに含めない範囲を明示する項目で、スコープ記述書に記述する。これが正解。",
      },
    ],
    explain:
      "プロジェクト・スコープ記述書は、成果物とその作業範囲を文書として定義するもの。成果物の記述、受入基準、プロジェクトからの除外事項などを記載し、何を作り何を作らないかの認識を関係者間で合わせる。",
    points: [
      "除外事項をあえて書くのは、後からの認識のずれ（スコープクリープ）を防ぐため。",
      "WBS はスコープ記述書を入力として作る。前後関係を押さえると選択肢を切れる。",
    ],
    figure: {
      type: "diagram",
      caption: "スコープ記述書には何を作り何を作らないか（除外事項）を書く。WBS はそれを基に作る",
      nodes: [
        {
          id: "scope",
          label: "プロジェクト・\nスコープ記述書",
          col: 0,
          row: 1,
          tone: "accent",
        },
        { id: "i1", label: "成果物の記述", col: 1.65, row: 0.2 },
        { id: "i2", label: "受入基準", col: 1.65, row: 1 },
        { id: "i3", label: "除外事項（作らないもの）", col: 1.65, row: 1.8, tone: "ok" },
        { id: "wbs", label: "WBS", col: 0, row: 2.5 },
      ],
      groups: [{ label: "記述する項目", col: 1.1, row: 0, w: 2.05, h: 2.7 }],
      edges: [
        { from: "scope", to: "i1", dashed: true, arrow: "none" },
        { from: "scope", to: "i2", dashed: true, arrow: "none" },
        { from: "scope", to: "i3", dashed: true, arrow: "none" },
        { from: "scope", to: "wbs", label: "これを基に作る" },
      ],
    },
  },
  {
    source: at(52),
    field: "プロジェクトマネジメント",
    answer: 2,
    text: "システム開発のプロジェクトにおいて、EVM を活用したパフォーマンス管理をしている。開発途中のある時点で EV－PV の値が負であるとき、どのような状況を示しているか。",
    choices: [
      { text: "スケジュール効率が、計画よりも良い。", note: "SV が正のときの状況。" },
      {
        text: "プロジェクトの完了が、計画よりも遅くなる。",
        note: "現時点の遅れであって、完了時期がそのまま遅れると決まったわけではない。",
      },
      {
        text: "プロジェクトの進捗が、計画よりも遅れている。",
        note: "EV－PV＝SV が負なので、出来高が計画を下回っている。これが正解。",
      },
      { text: "プロジェクトの進捗が、計画よりも進んでいる。", note: "SV が正のときの状況。" },
    ],
    explain:
      "EV（出来高）－PV（計画価値）はスケジュール差異（SV）。負ということは、その時点で計画していた作業量に出来高が届いていない、つまり進捗が計画より遅れていることを示す。",
    points: [
      "SV＝EV－PV は進捗、CV＝EV－AC はコスト。どちらも負なら不利、正なら有利。",
      "現時点の差異と完了時の見通しは別。完了見通しは EAC などの指標で評価する。",
    ],
    figure: [
      {
        type: "chart",
        caption:
          "現在の時点で EV が PV を下回っている ＝ SV（EV－PV）が負 ＝ 進捗が計画より遅れている（例）",
        x: { label: "時間", min: 0, max: 8 },
        y: { label: "コスト（金額）", min: 0, max: 110 },
        series: [
          {
            label: "PV（計画価値）",
            kind: "curve",
            points: [
              [0, 0],
              [1, 5],
              [2, 14],
              [3, 30],
              [4, 50],
              [5, 70],
              [6, 85],
              [7, 95],
              [8, 100],
            ],
          },
          {
            label: "EV（出来高）",
            kind: "curve",
            points: [
              [0, 0],
              [1, 4],
              [2, 11],
              [3, 22],
              [4, 35],
            ],
          },
          {
            label: "AC（実コスト）",
            kind: "curve",
            dashed: true,
            points: [
              [0, 0],
              [1, 5],
              [2, 13],
              [3, 27],
              [4, 44],
            ],
          },
        ],
        guides: [{ x: 4, label: "現在" }],
      },
      {
        type: "table",
        caption: "EVM の主な指標",
        headers: ["指標", "計算式", "負のときの意味"],
        rows: [
          ["スケジュール差異 SV", "EV － PV", "進捗が計画より遅れている"],
          ["コスト差異 CV", "EV － AC", "コストが計画を超過している"],
        ],
      },
    ],
  },
  {
    source: at(53),
    field: "プロジェクトマネジメント",
    answer: 0,
    text: "プロジェクトのスケジュールを短縮したい。当初の計画は図1のとおりである。作業Eを作業E1、E2、E3に分けて、図2のとおりに計画を変更すると、スケジュールは全体で何日短縮できるか。",
    stem: {
      image: fig(
        "q53-stem",
        1093,
        683,
        "作業A〜Iから成る当初のアローダイアグラム（図1）と、作業EをE1・E2・E3に分けダミー作業を加えた変更後のアローダイアグラム（図2）",
      ),
    },
    choices: [
      { text: "1", note: "図1の最早完了は28日、図2は27日なので1日短縮。これが正解。" },
      {
        text: "2",
        note: "2日短縮するには26日以内に終える必要がある。変更しないDとGを通る経路だけで27日掛かる。",
      },
      { text: "3", note: "E の経路（28日→25日）だけを見た値。A→B→D→G の27日を見落としている。" },
      {
        text: "4",
        note: "並列区間では短いE1だけでなく長いE2の完了も待つので、この区間だけでも4日は短縮できない。",
      },
    ],
    explain:
      "図1のクリティカルパスは A→B→E→H→I で 5＋8＋9＋4＋2＝28日。図2では E が E1（3）と E2（4）に分かれ、ダミー作業により E3 の開始は両方の完了を待つので 13＋4＝17日目から。E3 の2日を加えて19日、以降 H の4日と I の2日で25日。一方 A→B→D→G は 5＋8＋7＋7＝27日なので、全体は27日となり1日短縮できる。",
    points: [
      "分割しても、ダミー作業で合流する側は遅いほうに引きずられる。E1の3日ではなくE2の4日が効く。",
      "A→B→D→G の経路は 5＋8＋7＋7＝27日。E の経路が25日に縮んでも、変更後はこちらの27日がクリティカルパスになり、短縮は1日にとどまる。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "変更後（図2）。丸の数字は最早結合点時刻（日）。E の経路は 25 日に縮み、A→B→D→G の 27 日が全体を決める",
        cell: { w: 140, h: 84 },
        nodes: [
          { id: "n1", label: "0", col: 0, row: 0, shape: "circle", tone: "accent" },
          { id: "n2", label: "5", col: 1, row: 0, shape: "circle", tone: "accent" },
          { id: "n3", label: "13", col: 2, row: 0, shape: "circle", tone: "accent" },
          { id: "n4", label: "20", col: 3, row: 0, shape: "circle", tone: "accent" },
          { id: "n6", label: "17", col: 3.1, row: 1.15, shape: "circle" },
          { id: "n5", label: "17", col: 2.25, row: 1.6, shape: "circle" },
          { id: "n8", label: "12", col: 2, row: 2.7, shape: "circle" },
          { id: "n7", label: "19", col: 3, row: 2.7, shape: "circle" },
          { id: "n9", label: "23", col: 4, row: 2.7, shape: "circle" },
          { id: "end", label: "27", col: 5, row: 2.7, shape: "circle", tone: "accent" },
        ],
        edges: [
          { from: "n1", to: "n2", label: "A 5", tone: "accent" },
          { from: "n2", to: "n3", label: "B 8", tone: "accent" },
          { from: "n3", to: "n4", label: "D 7", tone: "accent" },
          { from: "n4", to: "end", label: "G 7", tone: "accent" },
          { from: "n2", to: "n8", label: "C 7" },
          { from: "n8", to: "n7", label: "F 5" },
          { from: "n3", to: "n5", label: "E1 3" },
          { from: "n3", to: "n6", label: "E2 4" },
          { from: "n6", to: "n5", dashed: true },
          { from: "n5", to: "n7", label: "E3 2" },
          { from: "n7", to: "n9", label: "H 4" },
          { from: "n9", to: "end", label: "I 2" },
        ],
      },
      {
        type: "table",
        caption: "主な経路の所要日数",
        headers: ["経路", "図1", "図2"],
        rows: [
          ["A→B→D→G", "27", "27"],
          ["A→B→E（E1・E2・E3）→H→I", "28", "25"],
          ["A→C→F→H→I", "5＋7＋5＋4＋2 ＝ 23", "23"],
          ["全体", "28 日", "27 日"],
        ],
      },
    ],
  },
  {
    source: at(54),
    field: "プロジェクトマネジメント",
    answer: 3,
    text: "プロジェクトマネジメントにおいて、コンティンジェンシー計画を作成するプロセスはどれか。",
    choices: [
      { text: "リスクの管理", note: "対応策の実行状況を監視するプロセス。" },
      { text: "リスクの特定", note: "どのようなリスクがあるかを洗い出すプロセス。" },
      { text: "リスクの評価", note: "発生確率と影響度からリスクの優先度を決めるプロセス。" },
      {
        text: "リスクへの対応",
        note: "リスクが顕在化したときの行動を定めるコンティンジェンシー計画は、対応策として作成する。これが正解。",
      },
    ],
    explain:
      "コンティンジェンシー計画は、リスクが実際に発生した場合に取る行動をあらかじめ定めておく計画。リスクマネジメントの流れの中では、特定・評価を経て対応策を決める「リスクへの対応」のプロセスで作成する。",
    points: [
      "contingency＝不測の事態。起きたときに何をするかを決めておくのが対応策の一種。",
      "発生そのものを減らす予防策と、発生後の行動を決める緊急時対応計画を区別する。",
    ],
    figure: {
      type: "diagram",
      caption: "コンティンジェンシー計画は「リスクへの対応」で、予防策と並べて決める",
      nodes: [
        {
          id: "id",
          label: "リスクの特定",
          col: 0,
          row: 0,
          shape: "round",
          note: "起こりうる事象を洗い出す",
        },
        {
          id: "ev",
          label: "リスクの評価",
          col: 1.35,
          row: 0,
          shape: "round",
          note: "発生確率と影響で順位付け",
        },
        { id: "rsp", label: "リスクへの対応", col: 2.7, row: 0, shape: "round", tone: "accent" },
        {
          id: "mon",
          label: "リスクの管理",
          col: 4.05,
          row: 0,
          shape: "round",
          note: "実行状況と効果を監視",
        },
        { id: "pre", label: "予防策\n（発生を減らす）", col: 2.1, row: 1.5 },
        {
          id: "cont",
          label: "コンティンジェンシー計画\n（発生後に取る行動）",
          col: 3.4,
          row: 1.5,
          tone: "ok",
        },
      ],
      edges: [
        { from: "id", to: "ev" },
        { from: "ev", to: "rsp" },
        { from: "rsp", to: "mon" },
        { from: "rsp", to: "pre", dashed: true },
        { from: "rsp", to: "cont", dashed: true, tone: "ok" },
      ],
    },
  },
  {
    source: at(55),
    field: "サービスマネジメント",
    answer: 0,
    text: "サービスマネジメントシステム（SMS）における是正処置の説明はどれか。",
    choices: [
      {
        text: "検出された不適合又はほかの望ましくない状況の原因を除去する、又は再発の起こりやすさを低減するための処置",
        note: "是正処置の定義。原因を取り除いて再発を防ぐ。これが正解。",
      },
      {
        text: "構成品目の変更の展開に伴って、構成情報を更新する処置",
        note: "構成管理の活動。",
      },
      {
        text: "パフォーマンスを向上するために繰り返し行われる活動であって、SMS 及びサービスの適切性、妥当性及び有効性を継続的に改善するための処置",
        note: "継続的改善の説明。",
      },
      {
        text: "問題を“記録・分類”し、“優先度付け”し、“必要ならばエスカレーション”し、“可能ならば解決する”一連の処置",
        note: "インシデント管理・問題管理の流れの説明。",
      },
    ],
    explain:
      "是正処置は、すでに起きた不適合について原因を取り除き、同じことが再び起こらないようにする処置。まだ起きていない潜在的な不適合の発生を防ぐ予防処置や、全体の底上げを図る継続的改善とは目的が異なる。",
    points: [
      "是正処置＝起きたことの原因除去、予防処置＝起きていないことの発生防止。時間軸が違う。",
      "「原因を除去する」という言い回しが是正処置の目印になる。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "是正処置は、すでに起きた不適合の原因を取り除いて再発を防ぐ。起きる前に手を打つのは予防処置",
        nodes: [
          {
            id: "pot",
            label: "潜在的な不適合\n（まだ起きていない）",
            col: 0,
            row: 0,
            note: "発生そのものを防ぐ",
          },
          { id: "occ", label: "不適合が起きた", col: 1.9, row: 0, tone: "ng" },
          {
            id: "fix",
            label: "原因を取り除く",
            col: 3.3,
            row: 0,
            tone: "ok",
            note: "再発の起こりやすさを\n下げる",
          },
        ],
        groups: [
          { label: "起きる前：予防処置", col: -0.1, row: -0.6, w: 1.2, h: 1.9 },
          { label: "起きた後：是正処置", col: 1.4, row: -0.6, w: 3, h: 1.9, tone: "ok" },
        ],
        edges: [
          { from: "pot", to: "occ", dashed: true },
          { from: "occ", to: "fix", label: "是正処置", tone: "ok" },
        ],
      },
      {
        type: "table",
        caption: "時間軸で区別する",
        headers: ["処置", "対象", "目的"],
        rows: [
          ["是正処置", "すでに起きた不適合", "原因を取り除き、再発を防ぐ"],
          ["予防処置", "まだ起きていない潜在的な不適合", "発生そのものを防ぐ"],
          ["継続的改善", "不適合の有無によらない", "有効性や効率を段階的に高める"],
        ],
      },
    ],
  },
  {
    source: at(56),
    field: "サービスマネジメント",
    answer: 1,
    text: "Y 社は、受注管理システムを運用し、顧客に受注管理サービスを提供している。日数が30日、月曜日の回数が4回である月において、サービス提供条件を達成するために許容されるサービスの停止時間は最大何時間か。ここで、サービスの停止時間は、小数第1位を切り捨てるものとする。",
    stem: {
      list: {
        title: "〔サービス提供条件〕",
        items: [
          "サービスは、計画停止時間を除いて、毎日0時から24時まで提供する。",
          "計画停止は、毎週月曜日の0時から6時まで実施する。",
          "サービスの可用性は99％以上とする。",
        ],
      },
    },
    choices: [
      {
        text: "0",
        note: "停止がなくても条件を満たすが、問われているのは許容できる最長時間。提供時間の1％までは余裕がある。",
      },
      {
        text: "6",
        note: "サービス提供時間は696時間。その1％は6.96時間で、切り捨てると6時間。これが正解。",
      },
      { text: "7", note: "6.96を切り上げた値。設問は切捨てを指定している。" },
      { text: "13", note: "計画停止時間を差し引かずに 720×0.01＋6 とした場合などの値。" },
    ],
    explain:
      "計画停止は月曜4回×6時間＝24時間で、これはサービス提供時間に含めない。したがってサービス提供時間は 30日×24時間－24時間＝696時間。可用性99％以上を満たすには停止時間が696×1％＝6.96時間以下であればよく、小数第1位を切り捨てて6時間。",
    points: [
      "計画停止は可用性の計算から除く。分母を720時間のままにすると答えがずれる。",
      "切上げにすると6.96時間を超えてしまい条件を満たせない。設問の丸め方の指定に従う。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "計画停止を除いた 696 時間が可用性の分母。その 1％ の 6.96 時間までが停止してよい時間",
        nodes: [
          { id: "total", label: "その月の総時間\n30 日 × 24 ＝ 720 時間", col: 1.5, row: 0 },
          {
            id: "plan",
            label: "計画停止\n6 時間 × 4 回 ＝ 24 時間",
            col: 0.4,
            row: 1.4,
            tone: "muted",
            note: "可用性の計算から除く",
          },
          {
            id: "svc",
            label: "サービス提供時間\n720 － 24 ＝ 696 時間",
            col: 2.6,
            row: 1.4,
            tone: "accent",
          },
          { id: "up", label: "稼働\n99％ 以上", col: 1.9, row: 2.8 },
          {
            id: "down",
            label: "停止 1％ 以下\n696 × 0.01 ＝ 6.96 時間",
            col: 3.3,
            row: 2.8,
            tone: "ok",
            note: "小数第 1 位を切り捨てて 6 時間",
          },
        ],
        edges: [
          { from: "total", to: "plan" },
          { from: "total", to: "svc" },
          { from: "svc", to: "up" },
          { from: "svc", to: "down" },
        ],
      },
      {
        type: "calc",
        caption: "許容停止時間の求め方",
        lines: [
          { expr: "30 × 24 ＝ 720 時間", note: "その月の総時間" },
          { expr: "6 × 4 ＝ 24 時間", note: "計画停止（毎週月曜 0〜6 時）" },
          { expr: "720 － 24 ＝ 696 時間", note: "サービス提供時間" },
          { expr: "696 × 0.01 ＝ 6.96 → 6 時間", note: "選択肢 イ" },
        ],
      },
    ],
  },
  {
    source: at(57),
    field: "サービスマネジメント",
    answer: 1,
    text: "フルバックアップ方式と差分バックアップ方式とを用いた運用に関する記述のうち、適切なものはどれか。",
    choices: [
      {
        text: "障害からの復旧時に差分バックアップのデータだけ処理すればよいので、フルバックアップ方式に比べ、差分バックアップ方式は復旧時間が短い。",
        note: "差分だけでは復元できない。フルバックアップからの復元が先に必要。",
      },
      {
        text: "フルバックアップのデータで復元した後に、差分バックアップのデータを反映させて復旧する。",
        note: "差分バックアップ方式の正しい復旧手順。これが正解。",
      },
      {
        text: "フルバックアップ方式と差分バックアップ方式とを併用して運用することはできない。",
        note: "差分バックアップは基準となるフルバックアップが前提なので、必ず併用する。",
      },
      {
        text: "フルバックアップ方式に比べ、差分バックアップ方式はバックアップに要する時間が長い。",
        note: "差分は変更分だけなので、取得時間は短い。",
      },
    ],
    explain:
      "差分バックアップは、直前のフルバックアップ以降に変更されたデータだけを取得する方式。取得は速いが、復旧にはフルバックアップを復元してから差分を反映する2段階が必要になる。",
    points: [
      "差分は「フルバックアップ以降の変更分」、増分は「前回のバックアップ以降の変更分」。",
      "取得が速いほど復旧に手間が掛かる。フル＞差分＞増分の順に復旧が複雑になる。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "木曜に障害が起きたときの復旧の手順（差分・増分は、日曜のフルに月〜水の分を足して戻す）",
        cell: { w: 130, h: 84 },
        nodes: [
          { id: "fA", label: "フル（水曜）", col: 0, row: 0 },
          { id: "rA", label: "復旧", col: 4.4, row: 0, shape: "round" },
          { id: "fB", label: "フル（日曜）", col: 0, row: 1.1 },
          {
            id: "dB",
            label: "差分（水曜）",
            col: 1.3,
            row: 1.1,
            tone: "ok",
            note: "月〜水の変更をまとめて持つ",
          },
          { id: "rB", label: "復旧", col: 4.4, row: 1.1, shape: "round", tone: "ok" },
          { id: "fC", label: "フル（日曜）", col: 0, row: 2.4 },
          { id: "i1", label: "増分（月）", col: 1.3, row: 2.4 },
          { id: "i2", label: "増分（火）", col: 2.3, row: 2.4 },
          { id: "i3", label: "増分（水）", col: 3.3, row: 2.4 },
          { id: "rC", label: "復旧", col: 4.4, row: 2.4, shape: "round" },
        ],
        groups: [
          { label: "毎回フル：最新のフルをそのまま戻す", col: -0.55, row: -0.05, w: 5.8, h: 0.9 },
          {
            label: "差分：フル → 最新の差分（2 段階）",
            col: -0.55,
            row: 1,
            w: 5.8,
            h: 1.15,
            tone: "ok",
          },
          {
            label: "増分：フル → 以降の増分をすべて順に",
            col: -0.55,
            row: 2.3,
            w: 5.8,
            h: 0.95,
          },
        ],
        edges: [
          { from: "fA", to: "rA", label: "これだけで復元" },
          { from: "fB", to: "dB", tone: "ok" },
          { from: "dB", to: "rB", tone: "ok", label: "最新の差分だけ反映" },
          { from: "fC", to: "i1" },
          { from: "i1", to: "i2" },
          { from: "i2", to: "i3" },
          { from: "i3", to: "rC" },
        ],
      },
      {
        type: "table",
        caption: "取得が速いほど、復旧に手間が掛かる",
        headers: ["方式", "取得するもの", "復旧の手順"],
        rows: [
          ["フルバックアップ", "全データ", "そのまま復元するだけ"],
          ["差分バックアップ", "直前のフル以降に変わったぶん", "フル → 最新の差分（2段階）"],
          [
            "増分バックアップ",
            "前回のバックアップ以降に変わったぶん",
            "フル → 以降の増分をすべて順に（最も手間）",
          ],
        ],
      },
    ],
  },
  {
    source: at(58),
    field: "システム監査",
    answer: 2,
    text: "システム監査人が作成する監査調書に関する記述として、適切なものはどれか。",
    choices: [
      {
        text: "監査調書の作成は任意であり、作成しなくても問題はない。",
        note: "監査意見の根拠となるので作成は必須。",
      },
      {
        text: "監査調書は、監査人自身の行動記録であり、監査チーム内でも他の監査人と共有すべきではない。",
        note: "監査チーム内での共有やレビューは行われる。",
      },
      {
        text: "監査調書は、監査の結論を支える合理的な根拠とするために、発見した事実及び発見事実に関する所見を記載する。",
        note: "監査調書の役割そのもの。これが正解。",
      },
      {
        text: "監査調書は、保管の必要がない監査人の備忘録である。",
        note: "監査の品質を示す証拠なので一定期間保管する。",
      },
    ],
    explain:
      "監査調書は、監査手続の実施記録と入手した監査証拠をまとめた文書。監査意見が独りよがりでないことを示す合理的な根拠になり、後日の検証にも使われるため、作成と適切な保管が求められる。",
    points: [
      "監査意見には必ず裏付けが要る。その裏付けを残すのが監査調書。",
      "監査証拠（事実）と監査人の所見（判断）を区別して記載する点も押さえておく。",
    ],
    figure: {
      type: "diagram",
      caption: "監査調書は、監査の結論（意見）を支える根拠。作成も保管も必要",
      nodes: [
        { id: "proc", label: "監査手続の実施", col: 0, row: 0, shape: "round" },
        { id: "evid", label: "監査証拠", col: 1.5, row: 0 },
        {
          id: "paper",
          label: "監査調書",
          col: 3,
          row: 0,
          tone: "ok",
          note: "発見事実と所見を記録・保管",
        },
        { id: "opin", label: "監査意見・報告", col: 4.7, row: 0, shape: "round", tone: "accent" },
      ],
      edges: [
        { from: "proc", to: "evid", label: "入手" },
        { from: "evid", to: "paper", label: "記録" },
        { from: "paper", to: "opin", label: "根拠になる" },
      ],
    },
  },
  {
    source: at(59),
    field: "システム監査",
    answer: 2,
    text: "販売管理システムにおいて、起票された受注伝票の入力が、漏れなく、かつ、重複することなく実施されていることを確かめる監査手続として、適切なものはどれか。",
    choices: [
      {
        text: "受注データから値引取引データなどの例外取引データを抽出し、承認の記録を確かめる。",
        note: "例外処理の承認を確かめる手続で、入力の網羅性は分からない。",
      },
      {
        text: "受注伝票の入力時に論理チェック及びフォーマットチェックが行われているか、テストデータ法で確かめる。",
        note: "入力値の妥当性の検証であって、伝票が全部入力されたかは確かめられない。",
      },
      {
        text: "販売管理システムから出力したプルーフリストと受注伝票との照合が行われているか、プルーフリストと受注伝票上の照合印を確かめる。",
        note: "伝票と入力結果を突き合わせる統制なので、漏れと重複の両方を検出できる。これが正解。",
      },
      {
        text: "並行シミュレーション法を用いて、受注伝票を処理するプログラムの論理の正確性を確かめる。",
        note: "プログラムの処理ロジックの検証で、入力の網羅性とは別。",
      },
    ],
    explain:
      "入力が漏れなく重複なく行われたかを確かめるには、入力結果の一覧（プルーフリスト）と元の受注伝票を1件ずつ突き合わせる統制が有効。監査人はその照合が実際に行われた証跡として、照合印を確かめる。",
    points: [
      "網羅性（漏れがない）と一意性（重複がない）は、入力元と入力結果の突合せでしか確認できない。",
      "論理チェックやフォーマットチェックは「入力された1件の正しさ」を見るもので、対象が違う。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "入力結果の一覧と元の伝票を 1 件ずつ突き合わせれば、漏れも重複も見つかる。監査人はその証跡を確かめる",
        nodes: [
          { id: "slip", label: "受注伝票", col: 0, row: 0 },
          { id: "sys", label: "販売管理\nシステム", col: 1.6, row: 0 },
          { id: "proof", label: "プルーフリスト\n（入力結果の一覧）", col: 3.2, row: 0 },
          {
            id: "chk",
            label: "1 件ずつ突き合わせ\n→ 照合印を押す",
            col: 1.6,
            row: 1.4,
            shape: "round",
            tone: "accent",
          },
          { id: "aud", label: "システム監査人", col: 1.6, row: 2.8, shape: "actor", tone: "ok" },
        ],
        edges: [
          { from: "slip", to: "sys", label: "入力" },
          { from: "sys", to: "proof", label: "出力" },
          { from: "slip", to: "chk" },
          { from: "proof", to: "chk" },
          { from: "aud", to: "chk", label: "照合印を確かめる", tone: "ok" },
        ],
      },
      {
        type: "table",
        caption: "何を確かめたいかで、見るコントロールが変わる",
        headers: ["確かめたいこと", "有効なコントロール", "監査人が見る証跡"],
        rows: [
          [
            "漏れなく・重複なく入力されたか",
            "入力結果の一覧と元の伝票の突合せ",
            "照合印、照合記録",
          ],
          ["1件の入力値が正しいか", "論理チェック、フォーマットチェック", "エラーリスト"],
          ["承認された取引か", "承認者の押印・権限設定", "承認印、権限一覧"],
        ],
      },
    ],
  },
  {
    source: at(60),
    field: "システム監査",
    answer: 1,
    text: "金融庁“財務報告に係る内部統制の評価及び監査に関する実施基準（令和元年）”における“IT への対応”に関する記述のうち、適切なものはどれか。",
    choices: [
      {
        text: "IT 環境とは、企業内部に限られた範囲での IT の利用状況である。",
        note: "IT 環境には社会や取引先など、組織を取り巻く外部の IT 利用状況も含まれる。",
      },
      {
        text: "IT の統制は、IT に係る全般統制及び IT に係る業務処理統制から成る。",
        note: "実施基準が示す IT の統制の構成。これが正解。",
      },
      {
        text: "IT の利用によって統制活動を自動化している場合、当該統制活動は有効であると評価される。",
        note: "自動化していれば有効というわけではなく、有効性は別途評価する必要がある。",
      },
      {
        text: "IT を利用せず手作業だけで内部統制を運用している場合、直ちに内部統制の不備となる。",
        note: "手作業であっても有効に運用されていれば不備とはされない。",
      },
    ],
    explain:
      "実施基準は“IT への対応”を IT 環境への対応と IT の利用及び統制に分け、IT の統制を IT に係る全般統制と IT に係る業務処理統制で構成すると示している。全般統制は業務処理統制が有効に機能する基盤を整えるもので、システムの開発・保守や運用管理、アクセス管理などが該当する。",
    points: [
      "全般統制は基盤、業務処理統制は個々の業務処理の正確性。上下関係で整理すると混ざらない。",
      "IT を使うかどうかは有効性の判断と直結しない。手作業でも統制が働いていればよい。",
    ],
    figure: {
      type: "diagram",
      caption: "実施基準の“IT への対応”。IT の統制は全般統制と業務処理統制の 2 つから成る",
      nodes: [
        { id: "root", label: "IT への対応", col: 1.5, row: 0 },
        {
          id: "env",
          label: "IT 環境への対応",
          col: 0.3,
          row: 1.2,
          note: "社外の状況も含む",
        },
        { id: "use", label: "IT の利用及び統制", col: 2.7, row: 1.2 },
        { id: "ctrl", label: "IT の統制", col: 2.7, row: 2.4, tone: "accent" },
        {
          id: "gen",
          label: "IT に係る全般統制",
          col: 1.8,
          row: 3.7,
          tone: "ok",
          note: "開発・保守、運用、アクセス管理など",
        },
        {
          id: "app",
          label: "IT に係る業務処理統制",
          col: 3.8,
          row: 3.7,
          tone: "ok",
          note: "個々の業務処理の正確性",
        },
      ],
      edges: [
        { from: "root", to: "env" },
        { from: "root", to: "use" },
        { from: "use", to: "ctrl" },
        { from: "ctrl", to: "gen" },
        { from: "ctrl", to: "app" },
        { from: "gen", to: "app", dashed: true, label: "基盤を整える" },
      ],
    },
  },
  {
    source: at(61),
    field: "システム戦略",
    answer: 1,
    text: "バックキャスティングの説明として、適切なものはどれか。",
    choices: [
      {
        text: "システム開発において、先にプロジェクト要員を確定し、リソースの範囲内で優先すべき機能から順次提供する開発手法",
        note: "資源を固定して優先順位で作る進め方の説明。",
      },
      {
        text: "前提として認識すべき制約を受け入れた上で未来のありたい姿を描き、予想される課題や可能性を洗い出し解決策を検討することによって、ありたい姿に近づける思考方法",
        note: "あるべき将来像から逆算する考え方。これが正解。",
      },
      {
        text: "組織において、下位から上位への発議を受け付けて経営の意思決定に反映するマネジメント手法",
        note: "ボトムアップ型のマネジメントの説明。",
      },
      {
        text: "投資戦略の有効性を検証する際に、過去のデータを用いてどの程度の利益が期待できるかをシミュレーションする手法",
        note: "バックテストの説明。",
      },
    ],
    explain:
      "バックキャスティングは、まず目指す将来像を定め、そこから現在へさかのぼって必要な施策を考える思考法。現状の延長線上で将来を予測するフォアキャスティングと対をなし、大きな変革が必要な課題に向く。",
    points: [
      "back＋casting＝未来から現在へ投げ返す。方向が逆のフォアキャスティングと対で覚える。",
      "カーボンニュートラルのように、現状の積上げでは届かない目標の検討に使われる。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "バックキャスティングは将来のありたい姿から現在へさかのぼって、打つ手を考える",
        nodes: [
          { id: "now", label: "現在", col: 0, row: 1, shape: "round" },
          {
            id: "goal",
            label: "ありたい姿\n（将来の目標）",
            col: 3.2,
            row: 0,
            shape: "round",
            tone: "ok",
          },
          {
            id: "ext",
            label: "現状の延長線上の未来",
            col: 3.2,
            row: 2,
            shape: "round",
            tone: "muted",
          },
        ],
        edges: [
          {
            from: "goal",
            to: "now",
            label: "バックキャスティング：\n逆算して施策を決める",
            tone: "ok",
          },
          { from: "now", to: "ext", label: "フォアキャスティング：\n積み上げて予測する" },
          { from: "goal", to: "ext", dashed: true, arrow: "none", label: "延長では届かない" },
        ],
      },
      {
        type: "table",
        caption: "考える向きが逆",
        headers: ["思考法", "出発点", "向く課題"],
        rows: [
          [
            "バックキャスティング",
            "目指す将来像（そこから現在へさかのぼる）",
            "現状の延長では届かない変革（カーボンニュートラルなど）",
          ],
          [
            "フォアキャスティング",
            "現状（そこから将来を予測する）",
            "現状の改善・積上げで届く課題",
          ],
        ],
      },
    ],
  },
  {
    source: at(62),
    field: "システム戦略",
    answer: 0,
    text: "A社は、ソリューションプロバイダから、顧客に対するワントゥワンマーケティングを実現する統合的なソリューションの提案を受けた。この提案に該当するソリューションとして、最も適切なものはどれか。",
    choices: [
      {
        text: "CRM ソリューション",
        note: "顧客との関係を管理し、個々の顧客に合わせた対応を支援する。これが正解。",
      },
      { text: "HRM ソリューション", note: "人的資源の管理を支援するソリューション。" },
      {
        text: "SCM ソリューション",
        note: "調達から販売までの供給連鎖を最適化するソリューション。",
      },
      { text: "財務管理ソリューション", note: "会計・財務業務を支援するソリューション。" },
    ],
    explain:
      "ワントゥワンマーケティングは、顧客一人ひとりの属性や購買履歴に応じた対応を行う手法。これを支えるのは顧客情報を統合的に管理する CRM（Customer Relationship Management）ソリューションである。",
    points: [
      "顧客が主語なら CRM、供給網が主語なら SCM、人材が主語なら HRM。対象で切り分ける。",
      "ワントゥワンは「個客」対応。顧客データの一元管理が前提になる。",
    ],
    figure: {
      type: "diagram",
      caption: "何を管理する仕組みかで分かれる。顧客一人ひとりとの関係を扱うのが CRM",
      nodes: [
        { id: "co", label: "自社", col: 1.6, row: 1, tone: "accent" },
        { id: "sup", label: "仕入先・物流", col: 0, row: 1 },
        { id: "cust", label: "顧客", col: 3.2, row: 1, shape: "actor", tone: "ok" },
        { id: "emp", label: "従業員", col: 1.6, row: 2.3, shape: "actor" },
        { id: "fin", label: "お金（会計・財務）", col: 1.6, row: -0.3 },
      ],
      edges: [
        { from: "sup", to: "co", arrow: "both", label: "SCM：供給の連鎖" },
        { from: "co", to: "cust", arrow: "both", label: "CRM：顧客との関係", tone: "ok" },
        { from: "co", to: "emp", arrow: "both", label: "HRM：人材" },
        { from: "co", to: "fin", arrow: "both", label: "財務管理" },
      ],
    },
  },
  {
    source: at(63),
    field: "システム戦略",
    answer: 3,
    text: "SOA を説明したものはどれか。",
    choices: [
      {
        text: "企業改革において既存の組織やビジネスルールを抜本的に見直し、業務フロー、管理機構及び情報システムを再構築する手法のこと",
        note: "BPR（ビジネスプロセスリエンジニアリング）の説明。",
      },
      {
        text: "企業の経営資源を有効に活用して経営の効率を向上させるために、基幹業務を部門ごとではなく統合的に管理するための業務システムのこと",
        note: "ERP の説明。",
      },
      {
        text: "発注者と IT アウトソーシングサービス提供者との間で、サービスの品質について合意した文書のこと",
        note: "SLA の説明。",
      },
      {
        text: "ビジネスプロセスの構成要素とそれを支援する IT 基盤を、ソフトウェア部品であるサービスとして提供するシステムアーキテクチャのこと",
        note: "SOA の説明。これが正解。",
      },
    ],
    explain:
      "SOA（Service Oriented Architecture）は、業務機能をサービスという単位の部品として実装し、それらを組み合わせてシステムを構築する設計思想。業務の変化に応じてサービスを組み替えられるため、柔軟性が高い。",
    points: [
      "頭字語を展開すると「サービス指向アーキテクチャ」。サービス＝部品と読めば説明が選べる。",
      "BPR は業務の再構築、ERP は統合業務パッケージ、SLA は品質の合意文書。並べて整理する。",
    ],
    figure: {
      type: "diagram",
      caption:
        "業務の機能をサービス（部品）として用意し、組み合わせてシステムにする。在庫と請求は両方の業務で使い回す",
      nodes: [
        { id: "p1", label: "通販の業務", col: 0.6, row: 0, shape: "round" },
        { id: "p2", label: "店舗の業務", col: 3, row: 0, shape: "round" },
        { id: "s1", label: "受注\nサービス", col: 0, row: 1.6 },
        { id: "s2", label: "在庫\nサービス", col: 1.2, row: 1.6, tone: "accent" },
        { id: "s3", label: "請求\nサービス", col: 2.4, row: 1.6, tone: "accent" },
        { id: "s4", label: "顧客管理\nサービス", col: 3.6, row: 1.6 },
      ],
      edges: [
        { from: "p1", to: "s1" },
        { from: "p1", to: "s2" },
        { from: "p1", to: "s3" },
        { from: "p2", to: "s2" },
        { from: "p2", to: "s3" },
        { from: "p2", to: "s4" },
      ],
    },
  },
  {
    source: at(64),
    field: "システム戦略",
    answer: 2,
    text: "IT 投資効果の評価方法において、キャッシュフローベースで初年度の投資によるキャッシュアウトを何年後に回収できるかという指標はどれか。",
    choices: [
      {
        text: "IRR（Internal Rate of Return）",
        note: "正味現在価値が0になる割引率。投資の利回りを示す指標。",
      },
      {
        text: "NPV（Net Present Value）",
        note: "将来のキャッシュフローを現在価値に割り引いて合計した金額。",
      },
      {
        text: "PBP（Pay Back Period）",
        note: "投資額を回収するまでの期間。これが正解。",
      },
      {
        text: "ROI（Return On Investment）",
        note: "投資額に対する利益の割合。期間ではなく比率を示す。",
      },
    ],
    explain:
      "PBP（回収期間法）は、投資額を毎年のキャッシュインで割るなどして、投じた資金を何年で取り戻せるかを示す指標。計算が簡単で分かりやすい一方、回収後のキャッシュフローや貨幣の時間価値を考慮しない。",
    points: [
      "設問が「何年後に回収できるか」と期間を問うている。期間を示す指標は PBP だけ。",
      "NPV と IRR は貨幣の時間価値を考慮する指標。PBP と対比して覚える。",
    ],
    figure: {
      type: "chart",
      caption:
        "例：初年度に 100 万円を投じ、毎年 30 万円ずつ回収すると、累計が 0 に戻る約 3.3 年が PBP",
      x: { label: "経過年数", min: 0, max: 5, ticks: [0, 1, 2, 3, 4, 5] },
      y: { label: "累計キャッシュフロー（万円）", min: -120, max: 60, ticks: [-100, -50, 0, 50] },
      series: [
        {
          label: "累計",
          points: [
            [0, -100],
            [1, -70],
            [2, -40],
            [3, -10],
            [4, 20],
            [5, 50],
          ],
        },
      ],
      marks: [
        { x: 0, y: -100, label: "初年度の投資（キャッシュアウト）", place: "right" },
        { x: 3.33, y: 0, label: "回収（約 3.3 年）", place: "left" },
      ],
    },
  },
  {
    source: at(65),
    field: "システム戦略",
    answer: 0,
    text: "システム開発の成果物が利害関係者の要件（要求事項）を満たしているという客観的な証拠を得るための検証手法として、JIS X 0166:2021（システム及びソフトウェア技術ーライフサイクルプロセスー要求エンジニアリング）では、インスペクション、分析又はシミュレーション、デモンストレーション、テストを挙げている。これらのうち、成果物となる文書について要件（要求事項）への遵守度合いを検査するものはどれか。",
    choices: [
      {
        text: "インスペクション",
        note: "成果物を目視で精査して要求事項への適合を確かめる。文書の検査に用いる。これが正解。",
      },
      { text: "テスト", note: "実際に動作させて測定し、結果を要求と照合する手法。" },
      {
        text: "デモンストレーション",
        note: "実際の運用に近い状況で動かして見せ、要求を満たすことを示す手法。",
      },
      {
        text: "分析又はシミュレーション",
        note: "モデルや計算によって、実機で確認できない特性を評価する手法。",
      },
    ],
    explain:
      "インスペクションは、成果物を実際に動かすのではなく、文書やソースコードなどを目視で精査して要求事項への適合を確かめる検証手法。動作する成果物がなくても実施できるため、設計書などの文書の検査に使われる。",
    points: [
      "4つの手法は「動かすかどうか」で大きく二分できる。インスペクションだけが静的な検査。",
      "テストは測定して合否を判定、デモンストレーションは実演して示す。目的の違いを押さえる。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "4 つの検証手法を、成果物を動かすかどうかで分ける。文書そのものを目視で精査するのがインスペクション",
        nodes: [
          { id: "root", label: "要求事項を満たすことの検証", col: 1.5, row: 0 },
          { id: "st", label: "成果物を動かさない", col: 0.5, row: 1.2, shape: "round" },
          { id: "dy", label: "成果物を動かす", col: 2.5, row: 1.2, shape: "round" },
          {
            id: "insp",
            label: "インスペクション",
            col: 0,
            row: 2.4,
            tone: "ok",
            note: "文書を目視で精査",
          },
          {
            id: "ana",
            label: "分析又は\nシミュレーション",
            col: 1,
            row: 2.4,
            note: "モデルや計算で評価",
          },
          { id: "test", label: "テスト", col: 2, row: 2.4, note: "実行して測定" },
          {
            id: "demo",
            label: "デモンストレーション",
            col: 3.05,
            row: 2.4,
            note: "動かして見せる",
          },
        ],
        edges: [
          { from: "root", to: "st" },
          { from: "root", to: "dy" },
          { from: "st", to: "insp", tone: "ok" },
          { from: "st", to: "ana" },
          { from: "dy", to: "test" },
          { from: "dy", to: "demo" },
        ],
      },
      {
        type: "table",
        caption: "動かすかどうかで二分できる",
        headers: ["検証手法", "やること", "動作する成果物"],
        rows: [
          ["インスペクション", "文書やソースコードを目視で精査する", "不要（静的）"],
          ["テスト", "実行して測定し、合否を判定する", "必要"],
          ["デモンストレーション", "実際に動かして示す", "必要"],
          ["分析又はシミュレーション", "モデルや計算で妥当性を示す", "不要"],
        ],
      },
    ],
  },
  {
    source: at(66),
    field: "経営・法務",
    answer: 3,
    text: "半導体メーカーが行っているファウンドリーサービスの説明として、適切なものはどれか。",
    choices: [
      {
        text: "商号や商標の使用権とともに、一定地域内での商品の独占販売権を与える。",
        note: "フランチャイズの説明。",
      },
      {
        text: "自社で半導体製品の企画、設計から製造までを一貫して行い、それを自社ブランドで販売する。",
        note: "垂直統合型（IDM）の説明。",
      },
      {
        text: "製造設備をもたず、半導体製品の企画、設計及び開発を専門に行う。",
        note: "ファブレスの説明。ファウンドリーの取引相手にあたる。",
      },
      {
        text: "他社からの製造委託を受けて、半導体製品の製造を行う。",
        note: "ファウンドリーサービスの説明。これが正解。",
      },
    ],
    explain:
      "ファウンドリーは、自社では製品の企画・設計を行わず、他社から委託を受けて半導体の製造だけを担う事業形態。設計に専念するファブレス企業と分業関係にある。",
    points: [
      "fab（製造設備）を持つのがファウンドリー、持たないのがファブレス。対で覚える。",
      "設計と製造を両方自社で行う従来型は IDM（垂直統合型デバイスメーカー）と呼ばれる。",
    ],
    figure: {
      type: "diagram",
      caption: "ファブレスが設計し、製造はファウンドリーが請け負う分業。両方を自社で行うのが IDM",
      nodes: [
        {
          id: "fab",
          label: "ファブレス企業",
          col: 0,
          row: 0,
          note: "企画・設計だけ（工場を持たない）",
        },
        {
          id: "fdy",
          label: "ファウンドリー",
          col: 2.6,
          row: 0,
          tone: "ok",
          note: "他社から製造を受託する",
        },
        { id: "idmD", label: "設計", col: 0, row: 1.8, tone: "muted" },
        { id: "idmM", label: "製造", col: 2.6, row: 1.8, tone: "muted" },
      ],
      groups: [
        {
          label: "IDM（垂直統合型）：1 社で設計から製造・販売まで",
          col: -0.3,
          row: 1.2,
          w: 3.75,
          h: 1.4,
        },
      ],
      edges: [
        { from: "fab", to: "fdy", bend: 0.2, label: "製造を委託（設計データ）" },
        { from: "fdy", to: "fab", bend: 0.2, label: "製造した半導体", tone: "ok" },
        { from: "idmD", to: "idmM", label: "社内で製造" },
      ],
    },
  },
  {
    source: at(67),
    field: "経営・法務",
    answer: 0,
    text: "H.I.アンゾフが提唱した成長マトリクスを説明したものはどれか。",
    choices: [
      {
        text: "既存製品か新製品かという製品軸と既存市場か新市場かという市場軸の両軸で捉え、事業成長戦略を考える。",
        note: "アンゾフの成長マトリクス。これが正解。",
      },
      {
        text: "コストで優位に立つかコスト以外で差別化するか、ターゲットを広くするか集中するかによって戦略を考える。",
        note: "ポーターの3つの基本戦略の説明。",
      },
      {
        text: "市場成長率が高いか低いか、相対的市場シェアが大きいか小さいかによって事業を捉え、資源配分の戦略を考える。",
        note: "PPM（プロダクトポートフォリオマネジメント）の説明。",
      },
      {
        text: "自社の内部環境の強みと弱み、取り巻く外部環境の機会と脅威を抽出し、取組方針を整理して戦略を考える。",
        note: "SWOT 分析の説明。",
      },
    ],
    explain:
      "アンゾフの成長マトリクスは、製品（既存／新規）と市場（既存／新規）の2軸で、市場浸透・新製品開発・新市場開拓・多角化の4つの成長戦略を整理したもの。",
    points: [
      "2軸の名前で判別できる。製品×市場ならアンゾフ、成長率×シェアなら PPM。",
      "既存製品×既存市場＝市場浸透、新製品×新市場＝多角化。4象限の名称も押さえておく。",
    ],
    figure: [
      {
        type: "quadrant",
        caption: "アンゾフの成長マトリクスは 製品 × 市場 の既存・新規で 4 つの成長戦略に分ける",
        x: { label: "市場", low: "既存市場", high: "新市場" },
        y: { label: "製品", low: "既存製品", high: "新製品" },
        cells: [
          { title: "新製品開発", note: "今の客へ新しい製品を出す" },
          { title: "多角化", note: "製品も市場も新しい。最もリスクが高い", tone: "accent" },
          { title: "市場浸透", note: "今の製品を今の市場でもっと売る" },
          { title: "新市場開拓", note: "今の製品を別の地域・客層へ売る" },
        ],
      },
      {
        type: "sketch",
        caption: "選択肢に出てくる手法の形。どれも 4 マスだが、軸（区分）の名前が違う",
        items: [
          {
            name: "アンゾフの成長マトリクス",
            note: "製品（既存・新規）× 市場（既存・新規）で成長戦略を 4 つに分ける。上の図とは縦横を入れ替えて描いた同じもの。これが正解の形。",
          },
          {
            name: "PPM",
            note: "市場成長率の高低 × 相対的市場シェアの大小で事業を 4 つに分け、資源配分を考える。",
          },
          {
            name: "SWOT分析",
            note: "内部環境の強み・弱みと、外部環境の機会・脅威を 4 つの枠に書き出す。",
          },
        ],
      },
    ],
  },
  {
    source: at(68),
    field: "経営・法務",
    answer: 2,
    text: "顧客から得る同意の範囲を段階的に広げながら、プロモーションを行うことが特徴的なマーケティング手法はどれか。",
    choices: [
      {
        text: "アフィリエイトマーケティング",
        note: "他のサイトに広告を掲載し、成果に応じて報酬を払う手法。",
      },
      {
        text: "差別型マーケティング",
        note: "複数のセグメントごとに異なる製品や施策を用意する手法。",
      },
      {
        text: "パーミッションマーケティング",
        note: "顧客の許諾を得たうえで、段階的に関係を深めながら働きかける手法。これが正解。",
      },
      {
        text: "バイラルマーケティング",
        note: "口コミが人づてに広がる仕組みを利用する手法。",
      },
    ],
    explain:
      "パーミッションマーケティングは、顧客から事前の許諾（パーミッション）を得たうえで情報提供を行い、信頼関係を築きながら段階的に同意の範囲を広げていく手法。一方的に送り付ける手法と対比される。",
    points: [
      "permission＝許諾。設問の“同意の範囲”という言葉がそのまま手掛かりになる。",
      "バイラル（viral）は「ウイルスのように広がる」。伝わり方に着目した用語。",
    ],
    figure: [
      {
        type: "sequence",
        caption:
          "パーミッションマーケティングは、顧客の許諾を得てから送り、信頼が深まるにつれて同意の範囲を広げていく",
        actors: ["企業", "顧客"],
        steps: [
          { from: "企業", to: "顧客", label: "情報を送ってよいか尋ねる" },
          { from: "顧客", to: "企業", label: "許諾（同意）", dashed: true },
          { from: "企業", to: "顧客", label: "同意した範囲で情報を送る" },
          { divider: "信頼関係が深まる" },
          { from: "企業", to: "顧客", label: "より広い範囲の同意を求める" },
          { from: "顧客", to: "企業", label: "同意の範囲を広げる", dashed: true, tone: "ok" },
          { from: "企業", to: "顧客", label: "広げた範囲でプロモーション", tone: "ok" },
        ],
      },
      {
        type: "table",
        caption: "顧客への近づき方の違い",
        headers: ["手法", "進め方", "語源・目印"],
        rows: [
          [
            "パーミッションマーケティング",
            "許諾を得てから情報を送り、同意の範囲を段階的に広げる",
            "permission＝許諾",
          ],
          ["バイラルマーケティング", "利用者の口コミで広がることを狙う", "viral＝ウイルスのように"],
          ["マスマーケティング", "不特定多数へ一斉に働きかける", "許諾を前提にしない"],
        ],
      },
    ],
  },
  {
    source: at(69),
    field: "経営・法務",
    answer: 1,
    text: "市場を消費者特性でセグメント化する際に、基準となる変数を、地理的変数、人口統計的変数、心理的変数、行動的変数に分類するとき、人口統計的変数に分類されるものはどれか。",
    choices: [
      { text: "社交性などの性格", note: "心理的変数に分類される。" },
      { text: "職業", note: "年齢・性別・所得などと並ぶ人口統計的変数。これが正解。" },
      { text: "人口密度", note: "地理的変数に分類される。" },
      { text: "製品の使用割合", note: "行動的変数に分類される。" },
    ],
    explain:
      "人口統計的（デモグラフィック）変数は、年齢、性別、職業、所得、家族構成など、人口統計で扱われる属性。地理的変数は地域や人口密度、心理的変数は性格やライフスタイル、行動的変数は購買頻度や使用量など行動に関する指標を指す。",
    points: [
      "「人口密度」は地理的変数。人口という語が付くが分類先が違うので引っ掛かりやすい。",
      "4分類は、どこに住むか（地理）・どんな属性か（人口統計）・どんな価値観か（心理）・どう行動するか（行動）で整理する。",
    ],
    figure: {
      type: "diagram",
      caption: "4 つの変数と選択肢の対応。職業は人口統計的変数（人口密度は地理的変数）",
      cell: { w: 170, h: 84 },
      nodes: [
        { id: "root", label: "セグメント化の変数", col: 1.5, row: 0 },
        { id: "geo", label: "地理的変数\n（地域など）", col: 0, row: 1.2 },
        {
          id: "demo",
          label: "人口統計的変数\n（年齢・性別など）",
          col: 1,
          row: 1.2,
          tone: "ok",
        },
        { id: "psy", label: "心理的変数\n（価値観など）", col: 2, row: 1.2 },
        { id: "beh", label: "行動的変数\n（購買の仕方）", col: 3, row: 1.2 },
        { id: "c1", label: "人口密度", col: 0, row: 2.4, tone: "muted" },
        { id: "c2", label: "職業", col: 1, row: 2.4, tone: "ok" },
        { id: "c3", label: "社交性などの性格", col: 2, row: 2.4, tone: "muted" },
        { id: "c4", label: "製品の使用割合", col: 3, row: 2.4, tone: "muted" },
      ],
      edges: [
        { from: "root", to: "geo" },
        { from: "root", to: "demo" },
        { from: "root", to: "psy" },
        { from: "root", to: "beh" },
        { from: "geo", to: "c1", dashed: true, arrow: "none" },
        { from: "demo", to: "c2", tone: "ok", arrow: "none" },
        { from: "psy", to: "c3", dashed: true, arrow: "none" },
        { from: "beh", to: "c4", dashed: true, arrow: "none" },
      ],
    },
  },
  {
    source: at(70),
    field: "経営・法務",
    answer: 2,
    text: "オープンイノベーションの説明として、適切なものはどれか。",
    choices: [
      {
        text: "外部の企業に製品開発の一部を任せることで、短期間で市場へ製品を投入する。",
        note: "単なる外注・アウトソーシングの説明。",
      },
      {
        text: "顧客に提供する製品やサービスを自社で開発することで、新たな価値を創出する。",
        note: "自前主義（クローズドイノベーション）の説明。",
      },
      {
        text: "自社と外部組織の技術やアイディアなどを組み合わせることで創出した価値を、さらに外部組織へ提供する。",
        note: "内外の知識を双方向にやり取りする。これが正解。",
      },
      {
        text: "自社の業務の工程を見直すことで、生産性向上とコスト削減を実現する。",
        note: "業務改善の説明。イノベーションの形態の話ではない。",
      },
    ],
    explain:
      "オープンイノベーションは、自社の技術やアイディアだけに頼らず、外部の組織と知識を出し入れしながら新たな価値を生み出す考え方。外部から取り入れるだけでなく、自社で生んだ価値を外部へ出すという双方向性が特徴。",
    points: [
      "外注との違いは「知識のやり取りが双方向か」。作業を任せるだけではオープンイノベーションではない。",
      "対義語はクローズドイノベーション（自前主義）。研究開発を自社に閉じる考え方。",
    ],
    figure: {
      type: "diagram",
      caption:
        "外部の技術やアイディアを取り入れて組み合わせ、生んだ価値を外部へも出す（出入りが双方向）",
      nodes: [
        { id: "ext", label: "大学・スタートアップ\nなど外部の技術", col: 0, row: 0.8 },
        { id: "rd", label: "自社の研究開発", col: 1.8, row: 0.8, tone: "accent" },
        { id: "mkt", label: "自社の市場（製品）", col: 3.8, row: 0.2, shape: "round" },
        { id: "out", label: "他社・新しい市場", col: 3.8, row: 1.4, shape: "round", tone: "ok" },
      ],
      edges: [
        { from: "ext", to: "rd", label: "取り入れる" },
        { from: "rd", to: "mkt", label: "製品化" },
        { from: "rd", to: "out", label: "ライセンス・提供", tone: "ok" },
      ],
    },
  },
  {
    source: at(71),
    field: "経営・法務",
    answer: 3,
    text: "CPS（サイバーフィジカルシステム）を活用している事例はどれか。",
    choices: [
      {
        text: "仮想化された標準的なシステム資源を用意しておき、業務内容に合わせてシステムの規模や構成をソフトウェアによって設定する。",
        note: "SDI（Software Defined Infrastructure）の説明。",
      },
      {
        text: "機器を販売するのではなく貸し出し、その機器に組み込まれたセンサーで使用状況を検知し、その情報を基に利用者から利用料金を徴収する。",
        note: "サブスクリプション型のサービス化の例。",
      },
      {
        text: "業務処理機能やデータ蓄積機能をサーバにもたせ、クライアント側はネットワーク接続と最小限の入出力機能だけをもたせてデスクトップの仮想化を行う。",
        note: "シンクライアントの説明。",
      },
      {
        text: "現実世界の都市の構造や活動状況のデータによって仮想世界を構築し、災害の発生や時間軸を自由に操作して、現実世界では実現できないシミュレーションを行う。",
        note: "現実世界のデータから仮想世界を作り、その結果を現実に生かす。これが正解。",
      },
    ],
    explain:
      "CPS は、現実世界（フィジカル空間）のデータをセンサーなどで集めて仮想世界（サイバー空間）に写し取り、そこで分析やシミュレーションを行った結果を現実世界にフィードバックする仕組み。都市のデジタルツインによる災害シミュレーションが典型例。",
    points: [
      "「現実→仮想→現実」の循環があるかどうかが判断の目印。",
      "デジタルツインは CPS を実現する代表的な手段。現実の対象を仮想空間に双子として再現する。",
    ],
    figure: {
      type: "diagram",
      caption: "CPS は 現実 → 仮想 → 現実 の循環。エの都市のシミュレーションは仮想側の典型例",
      nodes: [
        { id: "phys", label: "現実世界\n（フィジカル空間）", col: 0, row: 0, shape: "round" },
        {
          id: "cyber",
          label: "仮想世界\n（サイバー空間）",
          col: 2.8,
          row: 0,
          shape: "round",
          tone: "accent",
          note: "都市のデジタルツインで\n災害をシミュレーション",
        },
      ],
      edges: [
        { from: "phys", to: "cyber", bend: 0.3, label: "センサーでデータを集める" },
        { from: "cyber", to: "phys", bend: 0.3, label: "結果を現実に生かす", tone: "ok" },
      ],
    },
  },
  {
    source: at(72),
    field: "経営・法務",
    answer: 1,
    text: "個人が、インターネットを介して提示された単発の仕事を受託する働き方や、それによって形成される経済形態を表すものはどれか。",
    choices: [
      {
        text: "API エコノミー",
        note: "API の公開と連携によって生まれる経済圏。働き方の話ではない。",
      },
      {
        text: "ギグエコノミー",
        note: "単発の仕事を請け負う働き方とその経済形態。これが正解。",
      },
      { text: "シャドーエコノミー", note: "統計や課税に表れない地下経済のこと。" },
      {
        text: "トークンエコノミー",
        note: "ブロックチェーン上のトークンを媒介に価値をやり取りする経済圏。",
      },
    ],
    explain:
      "ギグ（gig）はもともと音楽家の単発の演奏を指す語。ギグエコノミーは、プラットフォームを介して単発・短期の仕事を個人が請け負う働き方と、それによって形成される経済のあり方を指す。",
    points: [
      "gig＝一度限りの仕事。語源を知っていれば意味を取り違えない。",
      "クラウドソーシングや配車・配達のプラットフォームが代表例。",
    ],
    figure: {
      type: "diagram",
      caption:
        "ギグエコノミーは、インターネット上に提示された単発の仕事を、個人が 1 件ずつ受託して働く形",
      nodes: [
        { id: "req", label: "仕事の依頼者\n（企業・個人）", col: 0, row: 0 },
        {
          id: "pf",
          label: "インターネット上の\nプラットフォーム",
          col: 1.9,
          row: 0,
          shape: "cloud",
        },
        { id: "worker", label: "個人", col: 3.8, row: 0, shape: "actor", tone: "ok" },
      ],
      edges: [
        { from: "req", to: "pf", label: "単発の仕事を提示" },
        { from: "pf", to: "worker", label: "選んで受託", tone: "ok" },
        {
          from: "worker",
          to: "req",
          via: [
            [3.8, 1.2],
            [0, 1.2],
          ],
          label: "作業を提供し、1 件ごとに報酬を受け取る",
          arrow: "both",
          dashed: true,
        },
      ],
    },
  },
  {
    source: at(73),
    field: "経営・法務",
    answer: 1,
    text: "スマートファクトリーで使用される AI を用いたマシンビジョンの目的として、適切なものはどれか。",
    choices: [
      {
        text: "作業者が装着した VR ゴーグルに作業プロセスを表示することによって、作業効率を向上させる。",
        note: "作業支援のための表示技術。マシンビジョンは機械が「見る」側の技術。",
      },
      {
        text: "従来の人間の目視検査を自動化し、検査効率を向上させる。",
        note: "カメラと AI で外観検査を自動化する。マシンビジョンの代表的な用途で、これが正解。",
      },
      {
        text: "需要予測を目的として、クラウドに蓄積した入出荷データを用いて機械学習を行い、生産数の最適化を行う。",
        note: "需要予測であって、画像を扱う技術ではない。",
      },
      {
        text: "設計変更内容を、AI を用いて吟味して、製造現場に正確に伝達する。",
        note: "設計情報の伝達であり、視覚による検査ではない。",
      },
    ],
    explain:
      "マシンビジョンは、カメラで取得した画像を機械が解析して判断する技術。AI を組み合わせることで、従来は熟練者の目視に頼っていた外観検査や欠陥検出を自動化し、精度と効率を高められる。",
    points: [
      "vision＝視覚。画像を機械が見て判断する用途かどうかで選択肢を絞れる。",
      "人が見るための表示（VR/AR）とは方向が逆。機械の目という位置づけを押さえる。",
    ],
    figure: {
      type: "diagram",
      caption:
        "マシンビジョンは機械の目。カメラの画像を AI が解析して良否を判定し、人の目視検査を自動化する",
      nodes: [
        { id: "prod", label: "ラインを流れる製品", col: 0, row: 0.5 },
        { id: "cam", label: "カメラで撮影", col: 1.45, row: 0.5 },
        {
          id: "ai",
          label: "AI が画像を解析\n良否を判定",
          col: 2.9,
          row: 0.5,
          tone: "accent",
        },
        { id: "good", label: "良品", col: 4.3, row: 0, tone: "ok" },
        { id: "bad", label: "不良品をはじく", col: 4.3, row: 1, tone: "ng" },
        {
          id: "human",
          label: "従来は人が目視で検査",
          col: 1.45,
          row: 1.8,
          tone: "muted",
        },
      ],
      edges: [
        { from: "prod", to: "cam" },
        { from: "cam", to: "ai", label: "画像" },
        { from: "ai", to: "good", tone: "ok" },
        { from: "ai", to: "bad", tone: "ng" },
        { from: "human", to: "ai", dashed: true, label: "自動化" },
      ],
    },
  },
  {
    source: at(74),
    field: "経営・法務",
    answer: 3,
    text: "BCM（Business Continuity Management）において考慮すべきレジリエンスの説明はどれか。",
    choices: [
      {
        text: "競争力の源泉となる、他社に真似のできない自社固有の強み",
        note: "コアコンピタンスの説明。",
      },
      {
        text: "想定される全てのリスクを回避して事業継続を行う方針",
        note: "全てのリスクを回避することは現実的でなく、レジリエンスの考え方とも異なる。",
      },
      {
        text: "大規模災害などの発生時に事業の継続を可能とするために事前に策定する計画",
        note: "BCP（事業継続計画）の説明。",
      },
      {
        text: "不測の事態が生じた場合の組織的対応力や、支障が生じた事業を復元させる力",
        note: "レジリエンスの説明。これが正解。",
      },
    ],
    explain:
      "レジリエンス（resilience）は「回復力・復元力」。想定外の事態が起きること自体は避けられないという前提に立ち、被害を受けても速やかに立ち直り事業を続けられる組織の力を指す。",
    points: [
      "リスクを避ける（回避）のではなく、受けた後に立ち直る力である点が要点。",
      "BCP は文書化された計画、BCM はその策定・運用・見直しを含むマネジメント全体。",
    ],
    figure: {
      type: "chart",
      caption:
        "レジリエンスが高い組織は、不測の事態で落ち込んでも小さく済み、早く元に戻る（概念図）",
      x: { label: "時間", min: 0, max: 10 },
      y: { label: "事業の操業度", min: 0, max: 110 },
      series: [
        {
          label: "レジリエンスが高い",
          color: 3,
          points: [
            [0, 100],
            [2, 100],
            [2.2, 70],
            [3, 78],
            [4, 92],
            [5, 100],
            [10, 100],
          ],
        },
        {
          label: "レジリエンスが低い",
          color: 2,
          dashed: true,
          points: [
            [0, 100],
            [2, 100],
            [2.2, 35],
            [4, 40],
            [6, 55],
            [8, 70],
            [10, 80],
          ],
        },
      ],
      guides: [{ x: 2, label: "不測の事態" }],
    },
  },
  {
    source: at(75),
    field: "経営・法務",
    answer: 3,
    text: "リーダーシップ論のうち、F.E.フィードラーが提唱するコンティンジェンシー理論の特徴はどれか。",
    choices: [
      {
        text: "優れたリーダーシップを発揮する、リーダー個人がもつ性格、知性、外観などの個人的資質の分析に焦点を当てている。",
        note: "特性理論（資質論）の説明。",
      },
      {
        text: "リーダーシップのスタイルについて、目標達成能力と集団維持能力の二つの次元に焦点を当てている。",
        note: "PM 理論の説明。",
      },
      {
        text: "リーダーシップの有効性は、部下の成熟（自律性）の度合いという状況要因に依存するとしている。",
        note: "SL 理論（状況対応リーダーシップ）の説明。",
      },
      {
        text: "リーダーシップの有効性は、リーダーがもつパーソナリティと、リーダーがどれだけ統制力や影響力を行使できるかという状況要因に依存するとしている。",
        note: "フィードラーのコンティンジェンシー理論の説明。これが正解。",
      },
    ],
    explain:
      "フィードラーのコンティンジェンシー理論は、唯一最善のリーダーシップスタイルは存在せず、有効性はリーダーのパーソナリティと、リーダーが状況をどれだけ統制できるかという状況要因の組合せで決まるとする理論。",
    points: [
      "状況要因を扱う理論は複数ある。フィードラーは「状況の統制のしやすさ」、SL 理論は「部下の成熟度」。",
      "特性理論はリーダー個人の資質、PM 理論は行動の2次元。何に着目しているかで区別する。",
    ],
    figure: {
      type: "chart",
      caption:
        "フィードラー：どちらの型のリーダーが成果を上げるかは、状況をどれだけ統制しやすいかで変わる（概念図）",
      x: {
        label: "状況の統制のしやすさ",
        min: 0,
        max: 100,
        ticks: [8, 50, 92],
        tickLabels: ["低い（不利）", "中程度", "高い（有利）"],
      },
      y: { label: "集団の業績", min: 0, max: 100 },
      series: [
        {
          label: "タスク志向のリーダー",
          kind: "curve",
          points: [
            [0, 82],
            [25, 60],
            [50, 35],
            [75, 60],
            [100, 82],
          ],
        },
        {
          label: "人間関係志向のリーダー",
          kind: "curve",
          dashed: true,
          points: [
            [0, 35],
            [25, 58],
            [50, 80],
            [75, 58],
            [100, 35],
          ],
        },
      ],
    },
  },
  {
    source: at(76),
    field: "経営・法務",
    answer: 1,
    text: "発生した故障について、発生要因ごとの件数の記録を基に、故障発生件数で上位を占める主な要因を明確に表現するのに適している図法はどれか。",
    choices: [
      { text: "特性要因図", note: "結果と要因の関係を魚の骨の形で整理する図。件数は表さない。" },
      {
        text: "パレート図",
        note: "件数の多い順に棒グラフを並べ、累積比率を折れ線で重ねる。上位要因が一目で分かる。これが正解。",
      },
      { text: "マトリックス図", note: "2つの要素の対応関係を行と列で整理する図。" },
      { text: "連関図", note: "複雑に絡み合う要因の因果関係を矢印で結んで整理する図。" },
    ],
    explain:
      "パレート図は、項目を件数の多い順に並べた棒グラフと累積比率の折れ線を組み合わせた図。全体の大部分を占める少数の要因（重点項目）を見つけるのに使う。",
    points: [
      "「上位を占める主な要因」という表現が出たらパレート図。重点指向の分析に使う。",
      "特性要因図は要因の洗い出し、パレート図は洗い出した要因の絞込み。役割が続いている。",
    ],
    figure: [
      {
        type: "chart",
        caption:
          "パレート図の例（合計 100 件）。多い順の棒に累積比率を重ねると、上位 2 要因で 7 割と分かる",
        x: {
          label: "故障の要因",
          min: 0.4,
          max: 5.6,
          ticks: [1, 2, 3, 4, 5],
          tickLabels: ["要因 A", "要因 B", "要因 C", "要因 D", "その他"],
        },
        y: {
          label: "件数（件）・累積比率（％）",
          min: 0,
          max: 100,
          ticks: [0, 20, 40, 60, 80, 100],
        },
        series: [
          {
            label: "件数",
            kind: "bar",
            points: [
              [1, 45],
              [2, 25],
              [3, 15],
              [4, 10],
              [5, 5],
            ],
          },
          {
            label: "累積比率",
            points: [
              [1, 45],
              [2, 70],
              [3, 85],
              [4, 95],
              [5, 100],
            ],
          },
        ],
        marks: [{ x: 2, y: 70, label: "70％", place: "left" }],
      },
      {
        type: "table",
        caption: "QC 七つ道具は役割が続いている",
        headers: ["図法", "形", "使う場面"],
        rows: [
          ["特性要因図", "魚の骨のように要因を枝分かれさせる", "要因を洗い出す"],
          [
            "パレート図",
            "件数の多い順の棒グラフ＋累積比率の折れ線",
            "洗い出した要因から重点を絞る",
          ],
          ["管理図", "時系列の折れ線＋管理限界線", "工程が安定しているかを見る"],
          ["散布図", "2つの値の点の散らばり", "2項目の相関を見る"],
        ],
      },
      {
        type: "sketch",
        caption: "件数の多い順に並ぶのはパレート図だけ",
        items: [
          {
            name: "パレート図",
            note: "件数の多い順に棒を並べ、累積比率の折れ線を重ねる。上位要因が一目で分かる。",
          },
          { name: "特性要因図", note: "要因を骨のように並べる。件数は表さない。" },
          { name: "連関図", note: "要因どうしの因果を矢印で結ぶ。件数は表さない。" },
          {
            name: "マトリックス図",
            note: "行と列の交点に印を付けて対応関係を見る。件数は表さない。",
          },
        ],
      },
    ],
  },
  {
    source: at(77),
    field: "経営・法務",
    answer: 3,
    text: "取得原価30万円の PC を2年間使用した後、廃棄処分し、廃棄費用2万円を現金で支払った。このときの固定資産の除却損は廃棄費用も含めて何万円か。ここで、耐用年数は4年、減価償却方法は定額法、定額法の償却率は0.250、残存価額は0円とする。",
    choices: [
      { text: "9.5", note: "" },
      { text: "13.0", note: "帳簿価額15万円から廃棄費用2万円を差し引いてしまった値。" },
      { text: "15.0", note: "帳簿価額のみ。廃棄費用を加えていない。" },
      {
        text: "17.0",
        note: "帳簿価額15万円＋廃棄費用2万円＝17万円。これが正解。",
      },
    ],
    explain:
      "年間の減価償却費は 30万円×0.250＝7.5万円。2年間で15万円償却し、帳簿価額は 30－15＝15万円。除却損は帳簿価額に廃棄費用を加えた 15＋2＝17万円になる。",
    points: [
      "除却損＝未償却の帳簿価額＋処分に要した費用。費用は加える（引かない）点に注意。",
      "定額法の償却額は毎年同じ。取得原価×償却率で求まる。",
    ],
    figure: [
      {
        type: "chart",
        caption:
          "定額法で毎年 7.5 万円ずつ減り、2 年後の帳簿価額は 15 万円。廃棄費用 2 万円を足すと除却損は 17 万円",
        x: { label: "経過年数", min: 0, max: 4, ticks: [0, 1, 2, 3, 4] },
        y: { label: "帳簿価額（万円）", min: 0, max: 35, ticks: [0, 7.5, 15, 22.5, 30] },
        series: [
          {
            label: "",
            points: [
              [0, 30],
              [1, 22.5],
              [2, 15],
              [3, 7.5],
              [4, 0],
            ],
          },
        ],
        guides: [{ x: 2, label: "廃棄" }],
        marks: [
          { x: 0, y: 30, label: "取得原価 30 万円", place: "right" },
          { x: 2, y: 15, label: "帳簿価額 15 万円", place: "right" },
        ],
      },
      {
        type: "calc",
        caption: "除却損の求め方",
        lines: [
          { expr: "30 × 0.250 ＝ 7.5 万円／年", note: "定額法の減価償却費" },
          { expr: "7.5 × 2 ＝ 15 万円", note: "2 年間の償却累計額" },
          { expr: "30 － 15 ＝ 15 万円", note: "廃棄時の帳簿価額" },
          { expr: "15 ＋ 2 ＝ 17 万円", note: "廃棄費用を加えて 選択肢 エ" },
        ],
      },
    ],
  },
  {
    source: at(78),
    field: "経営・法務",
    answer: 3,
    text: "プログラムの著作物について、著作権法上、適法である行為はどれか。",
    choices: [
      {
        text: "海賊版を複製したプログラムと事前に知りながら入手し、業務で使用した。",
        note: "違法に複製されたものと知って取得し使用する行為は侵害とみなされる。",
      },
      {
        text: "業務処理用に購入したプログラムを複製し、社内教育用として各部門に配布した。",
        note: "私的使用や保守目的の複製にあたらず、複製権の侵害。",
      },
      {
        text: "職務著作のプログラムを、作成した担当者が独断で複製し、他社に貸与した。",
        note: "職務著作の著作者は法人。担当者に処分する権利はない。",
      },
      {
        text: "処理速度を向上させるために、購入したプログラムを改変した。",
        note: "所有者が自ら利用するために必要な範囲での改変は認められている。これが正解。",
      },
    ],
    explain:
      "著作権法は、プログラムの著作物の複製物の所有者が、自ら電子計算機で利用するために必要と認められる限度で複製や翻案（改変）を行うことを認めている。処理速度の向上を目的とした改変はこれに該当する。",
    points: [
      "所有者が自分で使うための複製・改変は適法。ただし他人に配ったり貸したりすると別問題になる。",
      "職務著作は法人が著作者。作成した従業者個人が権利を持つわけではない。",
    ],
    figure: {
      type: "diagram",
      caption:
        "適法なのは、複製物の所有者が自ら使うために必要な範囲の改変。複製して各部門に配る・他社に貸す、海賊版と知って使うのは侵害",
      nodes: [
        { id: "pirate", label: "海賊版", col: 0, row: 1, tone: "ng" },
        {
          id: "owner",
          label: "自社",
          col: 1.9,
          row: 1,
          tone: "accent",
          note: "購入したプログラムの\n複製物の所有者",
        },
        { id: "depts", label: "社内の各部門", col: 3.8, row: 1 },
        {
          id: "staff",
          label: "作成した担当者",
          col: 0.6,
          row: 2.5,
          shape: "actor",
          note: "職務著作の著作者は法人",
        },
        { id: "other", label: "他社", col: 2.8, row: 2.5 },
      ],
      edges: [
        { from: "owner", to: "owner", label: "処理速度向上のため改変し、自ら使う", tone: "ok" },
        {
          from: "pirate",
          to: "owner",
          label: "知りながら入手・使用",
          tone: "ng",
          blocked: true,
        },
        { from: "owner", to: "depts", label: "複製して配布", tone: "ng", blocked: true },
        { from: "staff", to: "other", label: "独断で複製・貸与", tone: "ng", blocked: true },
      ],
    },
  },
  {
    source: at(79),
    field: "経営・法務",
    answer: 0,
    text: "匿名加工情報取扱事業者が、適正な匿名加工を行った匿名加工情報を第三者提供する際の義務として、個人情報保護法に規定されているものはどれか。",
    choices: [
      {
        text: "第三者に提供される匿名加工情報に含まれる個人に関する情報の項目及び提供方法を公表しなければならない。",
        note: "提供時に公表すべき事項として規定されている。これが正解。",
      },
      {
        text: "第三者へ提供した場合は、速やかに個人情報保護委員会へ提供した内容を報告しなければならない。",
        note: "提供のたびに委員会へ報告する義務はない。",
      },
      {
        text: "第三者への提供の手段は、ハードコピーなどの物理的な媒体を用いることに限られる。",
        note: "提供手段に制限はない。",
      },
      {
        text: "匿名加工情報であっても、第三者提供を行う際には事前に本人の承諾が必要である。",
        note: "本人の同意なく第三者提供できることが匿名加工情報の制度の眼目。",
      },
    ],
    explain:
      "匿名加工情報は、特定の個人を識別できないよう加工し、元の個人情報を復元できないようにした情報で、本人の同意なく第三者に提供できる。ただし、提供する情報の項目と提供方法をあらかじめ公表し、提供先に対して匿名加工情報である旨を明示する義務がある。",
    points: [
      "本人同意が不要な代わりに、公表と明示という透明性の確保が義務づけられている。",
      "識別行為の禁止（元の個人を特定しようとしてはならない）も併せて規定されている。",
    ],
    figure: {
      type: "diagram",
      caption:
        "本人の同意なく第三者に提供できる代わりに、項目と提供方法の公表と、提供先への明示が義務になる",
      nodes: [
        { id: "person", label: "本人", col: 0, row: 1, shape: "actor", tone: "muted" },
        { id: "biz", label: "匿名加工情報\n取扱事業者", col: 1.6, row: 1, tone: "accent" },
        { id: "third", label: "第三者（提供先）", col: 3.6, row: 1 },
        { id: "pub", label: "公表（Web サイトなど）", col: 1.6, row: 2.4, tone: "ok" },
      ],
      edges: [
        { from: "person", to: "biz", dashed: true, arrow: "none", label: "本人の同意は不要" },
        { from: "biz", to: "third", label: "提供（その旨を明示）", tone: "ok" },
        { from: "biz", to: "pub", label: "項目と提供方法を公表", tone: "ok" },
      ],
    },
  },
  {
    source: at(80),
    field: "経営・法務",
    answer: 1,
    text: "図は、企業と労働者の関係を表している。企業Bと労働者Cの関係に関する記述のうち、適切なものはどれか。",
    stem: {
      image: fig(
        "q80-stem",
        472,
        223,
        "企業Aと企業Bが“契約”で結ばれ、労働者Cが企業Aと雇用関係にあることを示す図",
      ),
    },
    choices: [
      {
        text: "“契約”が請負契約で、企業Aが受託者、企業Bが委託者であるとき、企業Bと労働者Cとの間には、指揮命令関係が生じる。",
        note: "請負では注文者が受託者の労働者に直接指示できない。指示すれば偽装請負になる。",
      },
      {
        text: "“契約”が出向にかかわる契約で、企業Aが企業Bに労働者Cを出向させたとき、企業Bと労働者Cとの間には指揮命令関係が生じる。",
        note: "出向先は出向者を指揮命令できる。これが正解。",
      },
      {
        text: "“契約”が労働者派遣契約で、企業Aが派遣元、企業Bが派遣先であるとき、企業Bと労働者Cの間にも、雇用関係が生じる。",
        note: "派遣先との間に生じるのは指揮命令関係であって、雇用関係ではない。",
      },
      {
        text: "“契約”が労働者派遣契約で、企業Aが派遣元、企業Bが派遣先であるとき、企業Bに労働者Cが出向しているといえる。",
        note: "派遣と出向は別の形態。出向では出向先とも雇用関係が生じる。",
      },
    ],
    explain:
      "出向では、労働者は出向元との雇用関係を保ったまま出向先とも雇用関係を結び、出向先の指揮命令を受けて働く。労働者派遣では雇用関係は派遣元だけで、派遣先には指揮命令権のみが生じる。請負では、注文者が請負業者の労働者に指揮命令することはできない。",
    points: [
      "雇用関係と指揮命令関係を分けて考える。派遣は指揮命令だけ、出向は両方が派遣先／出向先にある。",
      "請負で注文者が直接指示すると偽装請負になる。3形態の違いは頻出。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "契約の形ごとの、企業A・企業B・労働者C の関係",
        nodes: [
          { id: "a1", label: "企業A", col: 0, row: 0 },
          { id: "b1", label: "企業B", col: 2.2, row: 0 },
          { id: "c1", label: "労働者C", col: 1.15, row: 1.25 },
          { id: "a2", label: "企業A", col: 0, row: 2.75 },
          { id: "b2", label: "企業B", col: 2.2, row: 2.75 },
          { id: "c2", label: "労働者C", col: 1.15, row: 4 },
          { id: "a3", label: "企業A", col: 0, row: 5.5 },
          { id: "b3", label: "企業B", col: 2.2, row: 5.5 },
          { id: "c3", label: "労働者C", col: 1.15, row: 6.75 },
        ],
        groups: [
          {
            label: "請負：B は C に指揮命令できない（すれば偽装請負）",
            col: -0.45,
            row: -0.55,
            w: 3.5,
            h: 2.65,
          },
          {
            label: "労働者派遣：雇用は A だけ、指揮命令は B",
            col: -0.45,
            row: 2.2,
            w: 3.5,
            h: 2.65,
          },
          {
            label: "出向：B とも雇用関係を結び、B が指揮命令する（イ）",
            col: -0.45,
            row: 4.95,
            w: 3.5,
            h: 2.65,
            tone: "ok",
          },
        ],
        edges: [
          { from: "a1", to: "b1", arrow: "both", label: "請負契約" },
          { from: "a1", to: "c1", label: "雇用・指揮命令" },
          {
            from: "b1",
            to: "c1",
            label: "指揮命令できない",
            tone: "ng",
            blocked: true,
            labelAt: 0.4,
          },
          { from: "a2", to: "b2", arrow: "both", label: "労働者派遣契約" },
          { from: "a2", to: "c2", label: "雇用" },
          { from: "b2", to: "c2", label: "指揮命令", tone: "ok" },
          { from: "a3", to: "b3", arrow: "both", label: "出向契約" },
          { from: "a3", to: "c3", label: "雇用（出向元）" },
          { from: "b3", to: "c3", label: "雇用・指揮命令", tone: "ok" },
        ],
      },
    ],
  },
];
