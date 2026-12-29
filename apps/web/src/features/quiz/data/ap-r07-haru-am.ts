import type { Question, Source } from "../types";

/**
 * 応用情報技術者試験 令和7年度 春期 午前（問1〜問80）。
 *
 * 問題文・選択肢・図・正解は独立行政法人情報処理推進機構（IPA）の著作物で、
 * リポジトリの LICENSE（MIT）の対象外。条件は docs/ipa-kakomon-usage-notes.md と
 * public/questions/LICENSE.md を参照。
 *
 * 取り込み方法（docs 3.1）:
 * - 問題文と選択肢は公開 PDF のページを目視で書き起こした
 * - 図はページ画像から切り出した（public/questions/ap-r07-haru-am/）
 * - 正解は同年度の解答例 PDF から取った
 * - 分野（field）と解説（explain / points / note）は本サイトで付けたもので、
 *   IPA の解答例ではない（docs 3.4）
 *
 * 出典 PDF:
 * - 問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07h_ap_am_qs.pdf
 * - 解答 https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07h_ap_am_ans.pdf
 */

const at = (no: number, modified?: string): Source => ({
  exam: "AP",
  era: "令和",
  year: 7,
  term: "haru",
  section: "am",
  no,
  modified,
});

const fig = (file: string, width: number, height: number, alt: string) => ({
  src: `/questions/ap-r07-haru-am/${file}.webp`,
  width,
  height,
  alt,
});

export const AP_R07_HARU_AM: [Question, ...Question[]] = [
  {
    source: at(1),
    field: "基礎理論",
    answer: 3,
    text: "論理式P、Qがいずれも真であるとき、論理式Rの真偽にかかわらず真になる式はどれか。ここで、“‾”は否定を、“∨”は論理和を、“∧”は論理積を、“→”は含意（“真 → 偽”となるときに限り偽となる演算）を表す。",
    choices: [
      {
        text: "",
        image: fig("q01-choice-a", 496, 46, "((P→Q)∧(Q→P))→(R→Qの否定) と書かれた論理式"),
        note: "前件は真、後件は R→Q̅ で、R が真のとき偽になる。全体が偽になり得る。",
      },
      {
        text: "",
        image: fig(
          "q01-choice-i",
          495,
          46,
          "((P→Q)∧(Q→Pの否定 全体の否定))→(Q→R) と書かれた論理式",
        ),
        note: "前件は真になり、後件は Q→R ＝ R。R が偽なら全体が偽になる。",
      },
      {
        text: "",
        image: fig("q01-choice-u", 496, 45, "((P→Qの否定)∨(Q→P))→(R→Qの否定) と書かれた論理式"),
        note: "前件は Q→P が真なので真。後件は R→Q̅ で、R が真のとき偽になる。",
      },
      {
        text: "",
        image: fig("q01-choice-e", 496, 49, "((P→Qの否定)∨(Q→Pの否定))→(Q→R) と書かれた論理式"),
        note: "P→Q̅ も Q→P̅ も偽なので前件が偽。前件が偽の含意は常に真。これが正解。",
      },
    ],
    explain:
      "P、Qがともに真なので、Q̅もP̅も偽である。エの前件は P→Q̅＝真→偽＝偽、Q→P̅＝真→偽＝偽で、その論理和も偽。含意は前件が偽なら後件によらず真になるので、Rの真偽にかかわらずエは真になる。",
    points: [
      "含意 A→B が偽になるのは「A が真かつ B が偽」のときだけ。前件が偽なら常に真。",
      "P、Qが真という条件を先に代入して、前件が偽になる式を探すと速い。",
    ],
    figure: [
      {
        type: "venn",
        caption: "含意 A→B を集合で見ると、偽になるのは「A だけ」の部分",
        sets: ["A（前件）", "B（後件）"],
        universe: "全体",
        panels: [
          {
            label: "A→B（＝A̅∨B）",
            shaded: ["0", "B", "AB"],
            note: "塗った部分が真。前件 A が偽（円 A の外）なら、B によらず必ず真",
          },
        ],
      },
      {
        type: "karnaugh",
        caption: "エの式のカルノー図。P＝1・Q＝1 の 2 マスは、R が 0 でも 1 でも 1",
        rows: ["P"],
        cols: ["Q", "R"],
        values: ["1110", "1111"],
        groups: ["1--", "-0-", "--1"],
      },
      {
        type: "karnaugh",
        caption: "アの式のカルノー図。P＝1・Q＝1 でも、R＝1 のマスだけ 0 になる",
        rows: ["P"],
        cols: ["Q", "R"],
        values: ["1111", "1101"],
        groups: ["0--", "-0-", "--0"],
      },
    ],
  },
  {
    source: at(2),
    field: "アルゴリズム",
    answer: 0,
    text: "0≦x≦1の範囲で単調に増加する連続関数f(x)がf(0)＜0≦f(1)を満たすときに、区間内でf(x)＝0であるxの値を近似的に求めるアルゴリズムにおいて、(2)は何回実行されるか。",
    stem: {
      list: {
        title: "〔アルゴリズム〕",
        items: [
          "(1) x₀←0、x₁←1とする。",
          "(2) x←(x₀＋x₁)／2 とする。",
          "(3) x₁−x＜0.001 ならばxの値を近似値として終了する。",
          "(4) f(x)≧0 ならばx₁←xとして、そうでなければx₀←xとする。",
          "(5) (2)に戻る。",
        ],
      },
    },
    choices: [
      { text: "10", note: "2¹⁰＝1,024＞1,000 で初めて条件を満たす。これが正解。" },
      { text: "20", note: "区間幅が1／2¹⁰まで縮めば終了する。半分の回数で足りる。" },
      { text: "100", note: "区間が半分ずつ縮むことを使っていない。" },
      { text: "1,000", note: "0.001 の逆数をそのまま回数にした誤答。二分法は指数的に縮む。" },
    ],
    explain:
      "二分法では中央の x を調べ、解を含む側だけを残す。単調に増加するので、f(x) が負なら解は右側にあり、0 以上なら左側の区間に解を残せる。どちらを選んでも幅は半分になる。判定するのは右端から中央までの距離なので、手順（2）の1回目で既に 1/2。9回目は 1/512 でまだ大きく、10回目の 1/1024 で初めて 0.001 未満になる。",
    points: [
      "手順（3）の判定は端点を更新する手順（4）より先にある。最後は中央を計算したところで終了するため、手順（2）は10回、手順（4）は9回。",
    ],
    figure: [
      {
        type: "table",
        caption: "最初の2回。どちらの側に解があっても右端までの距離は同じ",
        headers: ["手順（2）", "区間", "中央 x", "右端まで"],
        rows: [
          ["1回目", "0〜1", "0.5", "0.5"],
          ["2回目・左を残す場合", "0〜0.5", "0.25", "0.25"],
          ["2回目・右を残す場合", "0.5〜1", "0.75", "0.25"],
        ],
      },
      {
        type: "array",
        caption:
          "(2) を k 回実行した直後の x₁ − x。毎回半分になり、10 回目で初めて 0.001 を下回って終了する",
        cellWidth: 4,
        headers: [
          "1回目",
          "2回目",
          "3回目",
          "4回目",
          "5回目",
          "6回目",
          "7回目",
          "8回目",
          "9回目",
          "10回目",
        ],
        rows: [
          {
            label: "x₁ − x（分数）",
            cells: [
              "1/2",
              "1/4",
              "1/8",
              "1/16",
              "1/32",
              "1/64",
              "1/128",
              "1/256",
              "1/512",
              "1/1024",
            ],
            marked: [9],
          },
          {
            label: "（小数で約）",
            cells: [
              "0.5",
              "0.25",
              "0.125",
              "0.0625",
              "0.031",
              "0.016",
              "0.0078",
              "0.0039",
              "0.0020",
              "0.00098",
            ],
            marked: [9],
            note: "9 回目はまだ 0.001 以上。10 回目で 0.001 未満（ア）",
          },
        ],
      },
      {
        type: "calc",
        caption: "終了条件の求め方",
        lines: [
          { expr: "k 回目の x₁ − x ＝ 1 ／ 2ᵏ", note: "区間幅が毎回半分になる" },
          { expr: "1 ／ 2ᵏ ＜ 0.001", note: "終了条件" },
          { expr: "2ᵏ ＞ 1,000 → k ＝ 10", note: "2¹⁰＝1,024" },
        ],
      },
    ],
  },
  {
    source: at(3),
    field: "基礎理論",
    answer: 1,
    text: "AIにおける機械学習の過程において、過学習と疑われたときの解消方法として、最も適切なものはどれか。",
    choices: [
      {
        text: "訓練した時と同じ精度を出すために、訓練データをテストデータとして使用する。",
        note: "訓練データで評価すれば見かけの精度は上がるが、未知データへの性能は測れず、過学習を隠すだけ。",
      },
      {
        text: "精度を高めるために、元の訓練データに加工を施し、訓練データの量を増やす。",
        note: "データ拡張。訓練データの多様性が増し、特定の事例に過度に適合しにくくなる。これが正解。",
      },
      {
        text: "予測した結果に近づけるために、モデルをより複雑にする。",
        note: "モデルを複雑にするほど訓練データに合わせ込みやすくなり、過学習は悪化する。",
      },
      {
        text: "より多くの未知のデータに対して予測できるように、汎化性能を下げる。",
        note: "汎化性能とは未知データへの対応力そのもの。下げれば目的と逆になる。",
      },
    ],
    explain:
      "過学習は訓練データに合わせ込みすぎて未知データへの精度が落ちる状態。対策は「データを増やす」「モデルを単純にする」「正則化する」の3方向。元データを回転・反転・ノイズ付加などで加工して量を増やすデータ拡張は、この「データを増やす」に当たる。",
    points: [
      "過学習＝訓練データの精度は高いのに検証データの精度が低い状態。",
      "モデルを複雑にする・訓練データをテストに流用するのは、いずれも過学習を助長する。",
    ],
    figure: {
      type: "chart",
      caption: "モデルを複雑にしすぎると、訓練データの誤差は下がっても検証データの誤差が増える",
      x: { label: "モデルの複雑さ", min: 0, max: 10 },
      y: { label: "誤差", min: 0, max: 10 },
      series: [
        {
          label: "訓練データの誤差",
          kind: "curve",
          points: [
            [0.5, 8.5],
            [2, 6],
            [4, 4],
            [6, 2.6],
            [8, 1.6],
            [10, 1],
          ],
        },
        {
          label: "検証データの誤差",
          kind: "curve",
          points: [
            [0.5, 9],
            [2, 6.8],
            [4, 5.2],
            [5, 5],
            [6, 5.3],
            [8, 6.5],
            [10, 8],
          ],
        },
      ],
      guides: [{ x: 5, label: "ちょうどよい" }],
      areas: [
        {
          points: [
            [5, 0],
            [10, 0],
            [10, 10],
            [5, 10],
          ],
          label: "過学習",
          tone: "ng",
        },
      ],
    },
  },
  {
    source: at(4),
    field: "基礎理論",
    answer: 1,
    text: "リアルタイム性が求められる組込みシステムにおいて、システムへの入力に対するリアルタイムな応答の方法として、最も適切なものはどれか。",
    choices: [
      {
        text: "OSを使用しないで応答する。",
        note: "OSの有無は手段の一つ。リアルタイムOSを使っても期限内応答は実現できる。",
      },
      {
        text: "定められた制限時間内に応答する。",
        note: "リアルタイム性の定義そのもの。これが正解。",
      },
      {
        text: "入力された順序を守って応答する。",
        note: "順序保証と期限保証は別物。優先度の高い処理を先に処理する場合もある。",
      },
      { text: "入力時刻を記録して応答する。", note: "記録しても応答が期限内に終わる保証はない。" },
    ],
    explain:
      "リアルタイムシステムの「リアルタイム」は「速い」ではなく「決められた時間制約を必ず守る」こと。入力から応答までの時間に上限（デッドライン）があり、それを超えないことが要件になる。",
    points: [
      "ハードリアルタイム＝期限超過が致命的、ソフトリアルタイム＝多少の超過を許容。どちらも基準は期限。",
      "平均応答時間ではなく最悪応答時間で設計するのが、リアルタイムシステムの基本。",
    ],
    figure: [
      {
        type: "timeline",
        caption: "平均が速くても、1 回でも期限を超えればリアルタイムとはいえない",
        span: 12,
        unit: "ミリ秒",
        groups: [
          {
            label: "毎回、期限内に応答する",
            verdict: "ok",
            note: "最悪でも 7 ミリ秒。期限 8 ミリ秒を守る",
            tracks: [
              { label: "応答 1", bars: [{ start: 0, length: 5, label: "処理", tone: 1 }] },
              { label: "応答 2", bars: [{ start: 0, length: 6, label: "処理", tone: 1 }] },
              { label: "応答 3", bars: [{ start: 0, length: 7, label: "処理", tone: 1 }] },
            ],
            deadline: { at: 8, label: "期限" },
          },
          {
            label: "平均は速いが、1 回超える",
            verdict: "ng",
            note: "平均は約 5.3 ミリ秒でも、応答 3 が期限に間に合わない",
            tracks: [
              { label: "応答 1", bars: [{ start: 0, length: 2, label: "処理", tone: 1 }] },
              { label: "応答 2", bars: [{ start: 0, length: 3, label: "処理", tone: 1 }] },
              { label: "応答 3", bars: [{ start: 0, length: 8, label: "処理", tone: 1 }] },
            ],
            deadline: { at: 8, label: "期限" },
            missed: { track: "応答 3", start: 8, length: 3 },
          },
        ],
      },
      {
        type: "table",
        caption: "リアルタイムは「速い」ではなく「期限を守る」",
        headers: ["種類", "期限を超えると", "設計の基準"],
        rows: [
          ["ハードリアルタイム", "致命的（制御が破綻する）", "最悪応答時間が期限内に収まること"],
          ["ソフトリアルタイム", "多少は許容される（品質が落ちる）", "期限を守れる割合"],
          ["よくある誤解", "平均応答時間が速ければよい", "平均ではなく最悪値で設計する"],
        ],
      },
    ],
  },
  {
    source: at(5),
    field: "アルゴリズム",
    answer: 2,
    text: "A、B、Cの順序で入力されるデータがある。各データについてスタックへの挿入と取出しを1回ずつ行うことができる場合、データの出力順序は何通りあるか。",
    stem: {
      image: fig("q05-stem", 341, 238, "右から A, B, C が入り、左へ取り出されるスタックの図"),
    },
    choices: [
      {
        text: "3",
        note: "最初に出せる文字が3種類あっても、その後の順序は一つに決まらない。A から始まるだけで ABC と ACB がある。",
      },
      { text: "4", note: "A 始まりと B 始まりで各2通り。全て積んでから取り出す CBA も作れる。" },
      { text: "5", note: "A 始まり2通り、B 始まり2通り、C 始まり1通りで重複なく数えられる。" },
      {
        text: "6",
        note: "制限なく並べると6通りだが、CAB では C の直後に B を飛ばして A を出すことになる。",
      },
    ],
    explain:
      "スタックでは、最後に入れたものから取り出す。入力は A、B、C の順で固定だが、全部を積む前に取り出してもよい。そこで最初に何を出すかで分ける。A を先に出すと残りは BC と CB。B を先に出すと、底の A をすぐ出すか、先に C を積むかで BAC と BCA が作れる。C を先に出すには全部積むので、残りは BA に決まる。",
    points: [
      "最初の出力ごとに 2＋2＋1＝5 通り。A を出したいとき、その上に B が残っていれば、B を飛び越して A を取り出すことはできない。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "C を最初に出すと、スタックには B の下に A が残る（C A B は作れない）",
        nodes: [
          { id: "b", label: "B", col: 1, row: 0.6, tone: "ok", note: "いちばん上" },
          { id: "a", label: "A", col: 1, row: 1.6, tone: "ng", note: "底" },
          { id: "out", label: "出力\nC → ？", col: 3.2, row: 1.1 },
        ],
        groups: [{ label: "A・B・C を積み C を出した後", col: 0.55, row: -0.1, w: 1.25, h: 2.7 }],
        edges: [
          { from: "b", to: "out", label: "次に出せるのは B", tone: "ok" },
          { from: "a", to: "out", label: "A は先に出せない", tone: "ng", blocked: true },
        ],
      },
      {
        type: "table",
        caption: "作れる出力順序",
        headers: ["出力順序", "可否", "理由"],
        rows: [
          ["A B C", "可", "入れるたびに取り出す"],
          ["A C B", "可", "Aを出し、B・Cを積んでCから出す"],
          ["B A C", "可", "A・Bを積んでB・Aの順に出す"],
          ["B C A", "可", "A・Bを積みBを出し、Cを積んで出す"],
          ["C B A", "可", "3つ積んでから順に出す"],
          ["C A B", "不可", "Cの次に取り出せるのはBで、Aは取り出せない"],
        ],
      },
    ],
  },
  {
    source: at(6),
    field: "アルゴリズム",
    answer: 2,
    text: "図の2分探索木に1と0の二つの要素を順に追加したAVL木として、適切なものはどれか。",
    stem: {
      image: fig(
        "q06-stem",
        356,
        316,
        "根が5、左に3（子は2と4）、右に7（左の子は6）をもつ2分探索木",
      ),
    },
    choices: [
      {
        text: "",
        image: fig("q06-choice-a", 473, 432, "根が3で、右部分木が5・4・6・7と続く2分探索木"),
        note: "根が3に変わっている。今回の追加では根の付近で回転は起きない。",
      },
      {
        text: "",
        image: fig("q06-choice-i", 471, 429, "根が4で、左右に2と6を置いた高さのそろった2分探索木"),
        note: "全体を組み直した形。AVL木の挿入では、崩れた最小の部分木だけを回転する。",
      },
      {
        text: "",
        image: fig(
          "q06-choice-u",
          414,
          433,
          "根が5、左に3（子は1と4）、1の子が0と2、右に7（左の子は6）の2分探索木",
        ),
        note: "節2で右回転して1を上げた形。これが正解。",
      },
      {
        text: "",
        image: fig(
          "q06-choice-e",
          471,
          433,
          "根が5、左に3（子は1と4）、右に6（右の子は7）の2分探索木",
        ),
        note: "右部分木が6・7に変わっている。7と6の位置は変わらないので誤り。",
      },
    ],
    explain:
      "1を追加すると2の左の子になるが、各節の平衡度は±1以内なので回転は不要。次に0を追加すると1の左の子になり、節2の左右の高さの差が2になって崩れる。左の左に偏った形（LL型）なので節2で右回転し、1を親、0と2をその子にする。結果は5を根、3の子が1と4、1の子が0と2、7の左の子が6の木になる。",
    points: [
      "AVL木は全ての節で「左部分木の高さ−右部分木の高さ」が−1〜1に収まる2分探索木。",
      "崩れた節から見て「左の左」ならLL型で1回の右回転。回転するのは崩れた最も下の節。",
    ],
    figure: [
      {
        type: "tree",
        caption: "1 と 0 を追加した直後。節 2 は左だけ 2 段深く、左の左に偏っている（LL 型）",
        nodes: [
          { at: 1, label: "5" },
          { at: 2, label: "3" },
          { at: 3, label: "7" },
          { at: 4, label: "2", tone: "ng", note: "崩れた節" },
          { at: 5, label: "4" },
          { at: 6, label: "6" },
          { at: 8, label: "1" },
          { at: 16, label: "0", tone: "accent", note: "追加" },
        ],
      },
      {
        type: "tree",
        caption: "節 2 で右回転した結果。1 が親になり、0 と 2 がその子になる（ウ）",
        nodes: [
          { at: 1, label: "5" },
          { at: 2, label: "3" },
          { at: 3, label: "7" },
          { at: 4, label: "1", tone: "ok" },
          { at: 5, label: "4" },
          { at: 6, label: "6" },
          { at: 8, label: "0" },
          { at: 9, label: "2" },
        ],
      },
    ],
  },
  {
    source: at(7),
    field: "アルゴリズム",
    answer: 2,
    text: "fact(n)は、非負の整数nに対してnの階乗を返す。fact(n)の再帰的な定義はどれか。",
    choices: [
      {
        text: "if n＝0 then return 0 else return n×fact(n−1)",
        note: "0!＝1なので基底が誤り。0を返すと全ての結果が0になる。",
      },
      {
        text: "if n＝0 then return 0 else return n×fact(n＋1)",
        note: "基底も誤りで、しかもnが増える方向に呼ぶので停止しない。",
      },
      {
        text: "if n＝0 then return 1 else return n×fact(n−1)",
        note: "0!＝1を基底とし、n!＝n×(n−1)!で再帰する。これが正解。",
      },
      {
        text: "if n＝0 then return 1 else return n×fact(n＋1)",
        note: "nが増え続けて基底の0に到達しない。",
      },
    ],
    explain:
      "階乗の定義は0!＝1、n!＝n×(n−1)!（n≧1）。再帰関数にはこの2つ、すなわち「基底（終了条件）で1を返す」と「引数を1減らして自分を呼ぶ」が必要になる。",
    points: [
      "再帰は「基底が正しいか」と「引数が基底に近づくか」の2点を確認する。",
      "0!＝1は約束ごと。基底を0にすると全体が0になるので、すぐ見分けられる。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "fact(3) の呼出し。引数を 1 ずつ減らして基底に届き、掛け算が戻ってくる",
        nodes: [
          { id: "f3", label: "fact(3)", col: 0, row: 0, note: "3 × 2 ＝ 6 を返す" },
          { id: "f2", label: "fact(2)", col: 1.3, row: 0 },
          { id: "f1", label: "fact(1)", col: 2.6, row: 0 },
          { id: "f0", label: "fact(0)", col: 3.9, row: 0, tone: "ok", note: "基底：1 を返す" },
        ],
        edges: [
          { from: "f3", to: "f2", bend: 0.2, label: "呼ぶ" },
          { from: "f2", to: "f1", bend: 0.2, label: "呼ぶ" },
          { from: "f1", to: "f0", bend: 0.2, label: "呼ぶ" },
          { from: "f0", to: "f1", bend: 0.2, dashed: true, label: "1" },
          { from: "f1", to: "f2", bend: 0.2, dashed: true, label: "1×1＝1" },
          { from: "f2", to: "f3", bend: 0.2, dashed: true, label: "2×1＝2" },
        ],
      },
      {
        type: "calc",
        caption: "再帰の定義に要るのは「基底」と「1つ減らす呼出し」",
        lines: [
          { expr: "fact(0) ＝ 1", note: "基底（終了条件）。0! ＝ 1 は約束ごと" },
          { expr: "fact(n) ＝ n × fact(n−1)　（n ≧ 1）", note: "引数を 1 減らして自分を呼ぶ" },
          { expr: "確かめること", note: "基底が正しいか、引数が基底に近づくか" },
        ],
      },
    ],
  },
  {
    source: at(8),
    field: "コンピュータ構成",
    answer: 2,
    text: "同じ命令セットをもつコンピュータAとBとがある。それぞれのCPUクロック周期、及びあるプログラムを実行したときのCPI（Cycles Per Instruction）は、表のとおりである。そのプログラムを実行したとき、コンピュータAの処理時間は、コンピュータBの処理時間の何倍になるか。",
    stem: {
      table: {
        headers: ["", "CPUクロック周期", "CPI"],
        rows: [
          ["コンピュータA", "1ナノ秒", "4.0"],
          ["コンピュータB", "4ナノ秒", "0.5"],
        ],
      },
    },
    choices: [
      { text: "1／32", note: "クロック周期とCPIの比を取り違えて割った値。" },
      { text: "1／2", note: "AとBを逆にした値。Aのほうが1命令に時間が掛かる。" },
      { text: "2", note: "A＝1×4.0＝4ナノ秒、B＝4×0.5＝2ナノ秒で、4÷2＝2倍。これが正解。" },
      { text: "8", note: "クロック周期どうし、CPIどうしを別々に掛け合わせた誤り。" },
    ],
    explain:
      "1命令あたりの実行時間はクロック周期×CPI。Aは1ナノ秒×4.0＝4ナノ秒、Bは4ナノ秒×0.5＝2ナノ秒。同じプログラムなら実行する命令数は等しいので、処理時間の比は1命令あたりの時間の比に等しく、4÷2＝2倍になる。",
    points: [
      "処理時間 ＝ 命令数 × CPI × クロック周期。命令セットが同じなら命令数は約分できる。",
      "クロック周期（秒）と動作周波数（Hz）は逆数。周期が短いほど速い。",
    ],
    figure: [
      {
        type: "timeline",
        caption: "同じ 8 ナノ秒で、A は 2 命令、B は平均 4 命令を終える",
        span: 8,
        unit: "ナノ秒",
        groups: [
          {
            label: "コンピュータA",
            note: "クロック周期 1 ナノ秒 × CPI 4.0 ＝ 1 命令 4 ナノ秒",
            tracks: [
              {
                label: "クロック",
                bars: [
                  { start: 0, length: 1, label: "", tone: 1 },
                  { start: 1, length: 1, label: "", tone: 1 },
                  { start: 2, length: 1, label: "", tone: 1 },
                  { start: 3, length: 1, label: "", tone: 1 },
                  { start: 4, length: 1, label: "", tone: 1 },
                  { start: 5, length: 1, label: "", tone: 1 },
                  { start: 6, length: 1, label: "", tone: 1 },
                  { start: 7, length: 1, label: "", tone: 1 },
                ],
              },
              {
                label: "命令",
                bars: [
                  { start: 0, length: 4, label: "1 命令", tone: 2 },
                  { start: 4, length: 4, label: "1 命令", tone: 2 },
                ],
              },
            ],
          },
          {
            label: "コンピュータB",
            note: "クロック周期 4 ナノ秒 × CPI 0.5 ＝ 1 命令 2 ナノ秒（1 クロックで平均 2 命令）",
            tracks: [
              {
                label: "クロック",
                bars: [
                  { start: 0, length: 4, label: "1 クロック", tone: 1 },
                  { start: 4, length: 4, label: "1 クロック", tone: 1 },
                ],
              },
              {
                label: "命令",
                bars: [
                  { start: 0, length: 2, label: "1 命令", tone: 2 },
                  { start: 2, length: 2, label: "1 命令", tone: 2 },
                  { start: 4, length: 2, label: "1 命令", tone: 2 },
                  { start: 6, length: 2, label: "1 命令", tone: 2 },
                ],
              },
            ],
          },
        ],
      },
      {
        type: "calc",
        caption: "1命令あたりの実行時間",
        lines: [
          { expr: "A ＝ 1 ナノ秒 × 4.0 ＝ 4 ナノ秒", note: "クロック周期 × CPI" },
          { expr: "B ＝ 4 ナノ秒 × 0.5 ＝ 2 ナノ秒", note: "同上" },
          { expr: "4 ÷ 2 ＝ 2 倍", note: "選択肢 ウ" },
        ],
      },
    ],
  },
  {
    source: at(9),
    field: "コンピュータ構成",
    answer: 3,
    text: "DMAコントローラーの説明として、適切なものはどれか。",
    choices: [
      { text: "MPUでは時間が掛かる積和演算を、高速に行う。", note: "DSPやアクセラレータの説明。" },
      {
        text: "仮想メモリ機能、メモリ保護機能などのメモリ管理機能を提供する。",
        note: "MMU（メモリ管理ユニット）の説明。",
      },
      {
        text: "動作クロックに合わせてカウントするカウントレジスタをもち、それによって時間の経過を保持する。",
        note: "タイマ／カウンタの説明。",
      },
      {
        text: "メモリと入出力装置、又はメモリとメモリとの間のデータ転送を、MPUを介さずに行う。",
        note: "DMA（Direct Memory Access）の定義そのもの。これが正解。",
      },
    ],
    explain:
      "DMAコントローラーは、CPUの代わりにバスを使ってメモリと入出力装置の間のデータ転送を行う専用回路。CPUは転送の開始を指示するだけで、転送中は別の処理を進められるので、システム全体の処理効率が上がる。",
    points: [
      "DMA＝CPUを介さない転送。転送完了は割込みでCPUに通知される。",
      "MMU（メモリ管理）、DSP（信号処理）、タイマ（計時）との役割の違いで見分ける。",
    ],
    figure: {
      type: "diagram",
      caption: "DMA 転送。データは CPU を通らず、CPU は指示と完了の受け取りだけ",
      nodes: [
        { id: "cpu", label: "CPU", col: 0, row: 0, note: "転送中は別の処理を進める" },
        { id: "dmac", label: "DMA\nコントローラー", col: 2.4, row: 0, tone: "accent" },
        { id: "mem", label: "メモリ", col: 0, row: 2, shape: "db" },
        { id: "io", label: "入出力装置", col: 2.4, row: 2 },
      ],
      edges: [
        { from: "cpu", to: "dmac", bend: 0.15, label: "① 転送元・先・量を設定し開始" },
        { from: "dmac", to: "cpu", bend: 0.15, dashed: true, label: "③ 完了を割込みで通知" },
        { from: "dmac", to: "io", dashed: true, arrow: "none", label: "転送を制御" },
        { from: "io", to: "mem", arrow: "both", tone: "accent", label: "② バスで直接転送" },
      ],
    },
  },
  {
    source: at(10),
    field: "コンピュータ構成",
    answer: 0,
    text: "オブジェクトストレージの特徴として、適切なものはどれか。",
    choices: [
      {
        text: "オブジェクトにはユニークな識別子が割り当てられ、識別子を使ってアクセスする。",
        note: "オブジェクトストレージはIDとメタデータでデータを管理し、フラットな空間をIDで引く。これが正解。",
      },
      {
        text: "オブジェクトの内容を更新する際、上書き更新をする。",
        note: "更新は部分書換えではなくオブジェクト単位の置換えが基本で、版を新たに作る実装が多い。",
      },
      {
        text: "広域分散を実現するためには、遠隔地のストレージと静止点を設けて同期を行う必要がある。",
        note: "ブロックストレージのレプリケーションの話。オブジェクトストレージは複数拠点への複製を前提に作られている。",
      },
      {
        text: "ストレージはディレクトリの概念を使った階層構造である。",
        note: "ファイルストレージの特徴。オブジェクトストレージは階層をもたないフラットな構造。",
      },
    ],
    explain:
      "オブジェクトストレージは、データ本体・メタデータ・一意な識別子をまとめた「オブジェクト」の集合としてデータを保持する。ディレクトリ階層をもたずフラットな名前空間をIDで参照するので、規模を大きくしても検索経路が深くならず、拡張しやすい。",
    points: [
      "3方式の違い：ブロック（区画単位）、ファイル（階層とパス）、オブジェクト（IDとメタデータ）。",
      "オブジェクトストレージはHTTPベースのAPIでアクセスするものが多く、大量の非構造データ向き。",
    ],
    figure: {
      type: "diagram",
      caption: "ファイルストレージはパスで階層をたどり、オブジェクトストレージは ID で直接引く",
      cell: { w: 130, h: 72 },
      nodes: [
        { id: "root", label: "/", col: 0.8, row: 0.2 },
        { id: "d1", label: "営業", col: 0.2, row: 1.3 },
        { id: "d2", label: "経理", col: 1.4, row: 1.3 },
        { id: "f1", label: "見積.xlsx", col: 0.2, row: 2.4, note: "パス /営業/見積.xlsx" },
        { id: "o1", label: "", col: 3.4, row: 0.4, fields: ["ID a1f3", "データ", "メタデータ"] },
        { id: "o2", label: "", col: 3.4, row: 1.3, fields: ["ID 7c02", "データ", "メタデータ"] },
        { id: "o3", label: "", col: 3.4, row: 2.2, fields: ["ID e9b8", "データ", "メタデータ"] },
        { id: "app", label: "アプリ", col: 5.1, row: 1.3, shape: "actor" },
      ],
      groups: [
        { label: "ファイル（ディレクトリの階層）", col: 0.2, row: -0.4, w: 2.1, h: 3.9 },
        { label: "オブジェクト（階層のない平らな空間）", col: 3, row: -0.4, w: 1.8, h: 3.9 },
      ],
      edges: [
        { from: "root", to: "d1" },
        { from: "root", to: "d2" },
        { from: "d1", to: "f1" },
        { from: "app", to: "o2", label: "ID で取得" },
      ],
    },
  },
  {
    source: at(11),
    field: "システム構成",
    answer: 3,
    text: "マルチプロセッサによる並列処理で得られる高速化率（単一プロセッサのときと比べた倍率）Eを、次の式によって評価する。r＝0.9のアプリケーションの高速化率がr＝0.3のものの3倍となるのは、プロセッサが何台のときか。ここで、並列化に伴うオーバーヘッドは考慮しないものとする。",
    stem: {
      list: {
        items: [
          "E ＝ 1／(1−r＋r／n)",
          "n：プロセッサの台数（1≦n）",
          "r：対象とする処理のうち、並列化が可能な部分の割合（0≦r≦1）",
        ],
      },
    },
    choices: [
      { text: "3", note: "式に代入すると 0.7＋0.1＝0.8 と 3×(0.1＋0.3)＝1.2 で一致しない。" },
      { text: "4", note: "同様に一致しない。" },
      { text: "5", note: "同様に一致しない。" },
      { text: "6", note: "0.4＝2.4／n を解いてn＝6。これが正解。" },
    ],
    explain:
      "式の分母どうしで比べる。E(0.9)＝3×E(0.3)は 1／(0.1＋0.9／n)＝3／(0.7＋0.3／n) と書ける。たすきに掛けて 0.7＋0.3／n＝0.3＋2.7／n、整理すると 0.4＝2.4／n となり、n＝6。",
    points: [
      "この式はアムダールの法則。nをいくら増やしてもEは1／(1−r)（r＝0.9なら10倍）を超えない。",
      "比を問われたら分子をそろえ、分母どうしの関係式に直すと計算が軽くなる。",
    ],
    figure: [
      {
        type: "chart",
        caption: "n＝6 で、r＝0.9 の E（4）が r＝0.3 の E（4／3）のちょうど 3 倍になる",
        x: { label: "プロセッサの台数 n", min: 1, max: 12, ticks: [1, 2, 4, 6, 8, 10, 12] },
        y: { label: "高速化率 E", min: 0, max: 6, ticks: [0, 1, 2, 3, 4, 5, 6] },
        series: [
          {
            label: "r＝0.9",
            kind: "curve",
            points: [
              [1, 1],
              [2, 1.818],
              [3, 2.5],
              [4, 3.077],
              [5, 3.571],
              [6, 4],
              [8, 4.706],
              [10, 5.263],
              [12, 5.714],
            ],
          },
          {
            label: "r＝0.3",
            kind: "curve",
            points: [
              [1, 1],
              [2, 1.176],
              [3, 1.25],
              [4, 1.29],
              [5, 1.316],
              [6, 1.333],
              [8, 1.356],
              [10, 1.37],
              [12, 1.379],
            ],
          },
        ],
        guides: [{ x: 6, label: "n＝6" }],
        marks: [
          { x: 6, y: 4, label: "E＝4", place: "left" },
          { x: 6, y: 1.333, label: "E＝4／3", place: "below" },
        ],
      },
      {
        type: "calc",
        caption: "台数nの求め方",
        lines: [
          { expr: "1 ／(0.1 ＋ 0.9／n) ＝ 3 ／(0.7 ＋ 0.3／n)", note: "E(0.9)＝3×E(0.3)" },
          { expr: "0.7 ＋ 0.3／n ＝ 0.3 ＋ 2.7／n", note: "たすきに掛ける" },
          { expr: "0.4 ＝ 2.4／n → n ＝ 6", note: "選択肢 エ" },
        ],
      },
    ],
  },
  {
    source: at(12),
    field: "システム構成",
    answer: 1,
    text: "二つのシステムA、Bの稼働率をそれぞれα_A（0＜α_A＜1）、α_B（0＜α_B＜1）、MTBFをそれぞれMTBF_A、MTBF_B、MTTRをそれぞれMTTR_A、MTTR_Bとしたとき、これらの関係として、常に成り立つものはどれか。",
    choices: [
      {
        text: "α_A＝α_Bならば、MTBF_A＝MTBF_Bであり、かつMTTR_A＝MTTR_Bである。",
        note: "稼働率が同じでも、MTBFとMTTRが同じ比率であればよい。値そのものが等しいとは限らない。",
      },
      {
        text: "α_A＝α_Bならば、MTTR_A／MTBF_A＝MTTR_B／MTBF_Bである。",
        note: "稼働率はMTTR／MTBFだけで決まる。これが正解。",
      },
      {
        text: "α_A＞α_Bならば、MTBF_A＞MTBF_Bであり、かつMTTR_A＞MTTR_Bである。",
        note: "稼働率が高いほうがMTTRも長いという関係は成り立たない。",
      },
      {
        text: "α_A＞α_Bならば、MTTR_A／MTBF_A＞MTTR_B／MTBF_Bである。",
        note: "比が小さいほど稼働率は高い。不等号の向きが逆。",
      },
    ],
    explain:
      "稼働率は α＝MTBF／(MTBF＋MTTR)。分子・分母をMTBFで割ると α＝1／(1＋MTTR／MTBF) となり、αはMTTR／MTBFだけで決まる単調減少の関数である。したがってαが等しいことと、MTTR／MTBFが等しいことは同値になる。",
    points: [
      "稼働率はMTBFとMTTRの「比」で決まる。両方を同じ倍率にしても稼働率は変わらない。",
      "MTTR／MTBFが大きいほど稼働率は低い。エは不等号の向きを確かめるだけで落とせる。",
    ],
    figure: [
      {
        type: "timeline",
        caption: "MTBF と MTTR の値が違っても、比が同じなら稼働率は同じ（ア は誤り、イ が正しい）",
        span: 20,
        unit: "時間",
        groups: [
          {
            label: "システムA",
            note: "MTBF 4・MTTR 1 → 稼働率 4／5 ＝ 0.8",
            tracks: [
              {
                label: "稼働",
                bars: [
                  { start: 0, length: 4, label: "稼働", tone: 1 },
                  { start: 5, length: 4, label: "稼働", tone: 1 },
                  { start: 10, length: 4, label: "稼働", tone: 1 },
                  { start: 15, length: 4, label: "稼働", tone: 1 },
                ],
              },
              {
                label: "修理",
                bars: [
                  { start: 4, length: 1, label: "", tone: 4 },
                  { start: 9, length: 1, label: "", tone: 4 },
                  { start: 14, length: 1, label: "", tone: 4 },
                  { start: 19, length: 1, label: "", tone: 4 },
                ],
              },
            ],
          },
          {
            label: "システムB",
            note: "MTBF 8・MTTR 2 → 稼働率 8／10 ＝ 0.8",
            tracks: [
              {
                label: "稼働",
                bars: [
                  { start: 0, length: 8, label: "稼働", tone: 1 },
                  { start: 10, length: 8, label: "稼働", tone: 1 },
                ],
              },
              {
                label: "修理",
                bars: [
                  { start: 8, length: 2, label: "修理", tone: 4 },
                  { start: 18, length: 2, label: "修理", tone: 4 },
                ],
              },
            ],
          },
        ],
      },
      {
        type: "calc",
        caption: "稼働率を比の形に直す",
        lines: [
          { expr: "α ＝ MTBF ／(MTBF ＋ MTTR)", note: "稼働率の定義" },
          { expr: "＝ 1 ／(1 ＋ MTTR／MTBF)", note: "分子・分母をMTBFで割る" },
          { expr: "α が等しい ⇔ MTTR／MTBF が等しい", note: "選択肢 イ" },
        ],
      },
    ],
  },
  {
    source: at(13),
    field: "システム構成",
    answer: 3,
    text: "図のように3個の装置を並列と直列に組み合わせて構成したシステムがある。装置単体の稼働率と、システムの稼働率の関係を示したグラフはどれか。ここで、3個の装置の稼働率は、全て等しいものとする。",
    stem: {
      image: fig("q13-stem", 397, 152, "装置2台の並列に、装置1台を直列でつないだシステムの図"),
    },
    choices: [
      {
        text: "",
        image: fig("q13-choice-a", 406, 387, "全区間で破線より上にある、上に凸のグラフ"),
        note: "並列だけの構成ならこの形になるが、直列の装置があるので稼働率は装置単体を上回らない。",
      },
      {
        text: "",
        image: fig("q13-choice-i", 402, 391, "破線と重なる直線のグラフ"),
        note: "装置1台だけの場合。冗長化も直列化もしていない形。",
      },
      {
        text: "",
        image: fig("q13-choice-u", 407, 392, "前半は破線より下、後半は破線より上を通るS字のグラフ"),
        note: "途中で破線を上回るが、f(x)＝2x²−x³は0＜x＜1で常にxを下回る。",
      },
      {
        text: "",
        image: fig("q13-choice-e", 401, 392, "全区間で破線より下にあり、両端で破線に接するグラフ"),
        note: "f(x)＝2x²−x³。0＜x＜1では常にxより小さく、x＝0と1で一致する。これが正解。",
      },
    ],
    explain:
      "並列部分の稼働率は 1−(1−x)²＝2x−x²、これに直列の1台を掛けて f(x)＝(2x−x²)×x＝2x²−x³ になる。f(x)−x＝−x(x−1)² は0≦x≦1で常に0以下なので、グラフは両端を除いて必ずy＝xの下側を通る。f(0.5)＝0.375、f(0.9)＝0.891 と確かめられる。",
    points: [
      "直列は掛け算、並列は「両方とも落ちる確率を引く」。組み合わせて式にしてから比べる。",
      "直列の装置が1つでも入ると、システムの稼働率は装置単体の稼働率を超えられない。",
    ],
    figure: [
      {
        type: "chart",
        caption: "f(x)＝2x²−x³ は両端（x＝0、1）で y＝x と一致し、その間は常に下を通る（エ）",
        x: { label: "装置単体の稼働率 x", min: 0, max: 1, ticks: [0, 0.5, 1] },
        y: { label: "システムの稼働率", min: 0, max: 1, ticks: [0, 0.5, 1] },
        series: [
          {
            label: "f(x)＝2x²−x³",
            kind: "curve",
            labelAt: 9,
            points: [
              [0, 0],
              [0.1, 0.019],
              [0.2, 0.072],
              [0.3, 0.153],
              [0.4, 0.256],
              [0.5, 0.375],
              [0.6, 0.504],
              [0.7, 0.637],
              [0.8, 0.768],
              [0.9, 0.891],
              [1, 1],
            ],
          },
          {
            label: "y＝x（装置単体）",
            dashed: true,
            points: [
              [0, 0],
              [1, 1],
            ],
          },
        ],
        guides: [{ x: 0.5 }],
        marks: [{ x: 0.5, y: 0.375, label: "0.375", place: "below" }],
      },
      {
        type: "calc",
        caption: "システムの稼働率",
        lines: [
          { expr: "並列2台 ＝ 1 −(1 − x)² ＝ 2x − x²", note: "両方が落ちる場合を除く" },
          { expr: "全体 ＝ (2x − x²)× x ＝ 2x² − x³", note: "直列の1台を掛ける" },
          { expr: "f(0.5) ＝ 0.375 ＜ 0.5", note: "y＝x の下側" },
          { expr: "f(0.9) ＝ 0.891 ＜ 0.9", note: "上回ることはない" },
        ],
      },
    ],
  },
  {
    source: at(14),
    field: "ソフトウェア",
    answer: 1,
    text: "リアルタイムOSにおいて、実行中のタスクがプリエンプションによって遷移する状態はどれか。",
    choices: [
      { text: "休止状態", note: "タスクが生成される前、又は終了した後の状態。" },
      {
        text: "実行可能状態",
        note: "CPUを取り上げられただけで、割り当てられればすぐ動ける。これが正解。",
      },
      { text: "終了状態", note: "タスク自身が処理を終えたときの遷移先。" },
      {
        text: "待ち状態",
        note: "入出力完了やイベントを待つときの状態。自ら待ちに入るのであってプリエンプションではない。",
      },
    ],
    explain:
      "プリエンプションは、より優先度の高いタスクが実行可能になったときなどに、OSが実行中のタスクからCPUを取り上げること。取り上げられたタスクは動ける条件を失っていないので、待ち状態ではなく実行可能状態に移り、順番が回ればまた実行状態に戻る。",
    points: [
      "実行状態→実行可能状態がプリエンプション、実行状態→待ち状態が入出力要求などの自発的な待ち。",
      "待ち状態から直接実行状態には戻らない。待ちが解けるとまず実行可能状態に入る。",
    ],
    figure: {
      type: "diagram",
      caption: "タスクの状態遷移。プリエンプションは実行から実行可能へ戻る遷移",
      cell: { w: 120, h: 84 },
      nodes: [
        { id: "dormant", label: "休止", col: 0, row: 0, shape: "circle" },
        { id: "ready", label: "実行可能", col: 1.5, row: 0, shape: "circle", tone: "ok" },
        { id: "run", label: "実行", col: 3.8, row: 0, shape: "circle" },
        { id: "wait", label: "待ち", col: 2.65, row: 1.7, shape: "circle" },
      ],
      edges: [
        { from: "dormant", to: "ready", label: "起動" },
        { from: "ready", to: "run", bend: 0.3, label: "ディスパッチ" },
        { from: "run", to: "ready", bend: 0.3, label: "プリエンプション", tone: "ok" },
        { from: "run", to: "wait", label: "入出力要求など" },
        { from: "wait", to: "ready", label: "待ちの解除" },
        {
          from: "run",
          to: "dormant",
          via: [
            [3.8, -1.1],
            [0, -1.1],
          ],
          label: "終了",
        },
      ],
    },
  },
  {
    source: at(15),
    field: "ソフトウェア",
    answer: 2,
    text: "仮想記憶管理におけるページ置換えアルゴリズムとしてLRU方式を採用する。主記憶のページ枠が、4000、5000、6000、7000番地（いずれも16進数）の4ページ分で、プログラムが参照するページ番号の順が、1→2→3→4→2→5→3→1→6→5→4のとき、最後の参照ページ4は何番地にページインされているか。ここで、最初の1→2→3→4の参照で、それぞれのページは4000、5000、6000、7000番地にページインされるものとする。",
    choices: [
      { text: "4000", note: "ページ5が入り、直前の参照でも使われているので追い出されない。" },
      { text: "5000", note: "ページ6が入っている。追い出されるのはもっと古い枠。" },
      {
        text: "6000",
        note: "ページ3が残っていて、最後の時点では最も古い参照になる。これが正解。",
      },
      { text: "7000", note: "ページ1が入っており、ページ3より後に参照されている。" },
    ],
    explain:
      "LRUは最後に参照された時刻が最も古いページを追い出す。参照をたどると、ページ5は4000（最後の参照は10番目）、ページ6は5000（9番目）、ページ3は6000（7番目）、ページ1は7000（8番目）に入っている。最後にページ4を読み込む時点で最も古いのは6000番地のページ3なので、そこが置き換わる。",
    points: [
      "LRUは「最後に使った時刻」で比較する。参照のたびに時刻を更新するのを忘れない。",
      "ヒットした場合も時刻の更新が起きる。5番目のページ2、10番目のページ5がこれに当たる。",
      "LRU の「古い」は最後に使ってからの経過時間。例えば A・B・C を順に入れて A をもう一度使うと、次に追い出すのは B。入れた順で決める FIFO なら A になる。",
    ],
    figure: {
      type: "array",
      caption: "LRU での各枠の移り変わり（最後の参照 4 は 6000 番地へ）",
      headers: ["4000", "5000", "6000", "7000"],
      rows: [
        { label: "参照 1", cells: ["1", "", "", ""], marked: [0] },
        { label: "参照 2", cells: ["1", "2", "", ""], marked: [1] },
        { label: "参照 3", cells: ["1", "2", "3", ""], marked: [2] },
        { label: "参照 4", cells: ["1", "2", "3", "4"], marked: [3], note: "4枠が埋まる" },
        { label: "参照 2", cells: ["1", "2", "3", "4"], note: "ヒット。2 を使った時刻だけ更新" },
        {
          label: "参照 5",
          cells: ["5", "2", "3", "4"],
          marked: [0],
          note: "最も古い 1 を追い出す",
        },
        { label: "参照 3", cells: ["5", "2", "3", "4"], note: "ヒット。3 の時刻を更新" },
        {
          label: "参照 1",
          cells: ["5", "2", "3", "1"],
          marked: [3],
          note: "最も古い 4 を追い出す",
        },
        {
          label: "参照 6",
          cells: ["5", "6", "3", "1"],
          marked: [1],
          note: "最も古い 2 を追い出す",
        },
        { label: "参照 5", cells: ["5", "6", "3", "1"], note: "ヒット。5 の時刻を更新" },
        {
          label: "参照 4",
          cells: ["5", "6", "4", "1"],
          marked: [2],
          note: "最も古い 3 を追い出す。4 は 6000 番地へ",
        },
      ],
    },
  },
  {
    source: at(16, "選択肢の表を1行ずつの記述に変更"),
    field: "ソフトウェア",
    answer: 0,
    text: "表は、OSSのライセンスごとに、そのライセンスのOSSを利用したプログラムを配布するとき、ソースコードを公開しなければならないかどうかを示す。a〜dに入れるライセンスの適切な組合せはどれか。ここで、表中の“○”は公開しなければならないことを表し、“×”は公開しなくてもよいことを表す。",
    stem: {
      image: fig(
        "q16-stem",
        950,
        305,
        "修正・静的リンク・動的リンクの3行と、OSSライセンスa〜dの4列で公開義務の有無を示す表",
      ),
    },
    choices: [
      {
        text: "a＝GPL、b＝LGPL、c＝MPL、d＝BSD",
        note: "動的リンクまで公開義務が及ぶのはGPL、静的リンクまでがLGPL、修正部分だけがMPL、義務なしがBSD。これが正解。",
      },
      {
        text: "a＝GPL、b＝MPL、c＝BSD、d＝LGPL",
        note: "BSDに静的リンクの公開義務はなく、LGPLに義務が全く無いわけでもない。",
      },
      {
        text: "a＝LGPL、b＝GPL、c＝MPL、d＝BSD",
        note: "LGPLは動的リンクしただけのプログラムの公開を求めない。aには当たらない。",
      },
      {
        text: "a＝LGPL、b＝MPL、c＝BSD、d＝GPL",
        note: "GPLは最も公開義務が強く、全て×のdには当たらない。",
      },
    ],
    explain:
      "コピーレフトの強さの順に並べる。GPLはリンクした側にも及ぶので3行とも○。LGPLはライブラリとして動的にリンクする分には及ばないので、修正と静的リンクが○。MPLはファイル単位のコピーレフトで、改変したソースだけが○。BSDは公開義務がなく全て×。",
    points: [
      "コピーレフトの強さ：GPL ＞ LGPL ＞ MPL ＞ BSD／MIT／Apache。",
      "LGPLは動的リンクなら利用側のソースを公開しなくてよい点が、GPLとの分かれ目。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "問題の表で○（ソースコードの公開が要る）の範囲。コピーレフトが強いほど範囲が広い（a＝GPL、b＝LGPL、c＝MPL、d＝BSD）",
        cell: { w: 150, h: 50 },
        nodes: [
          {
            id: "h1",
            label: "OSS を修正した\nプログラム",
            col: 1.2,
            row: 0,
            shape: "text",
            tone: "muted",
          },
          {
            id: "h2",
            label: "OSS に静的リンク\nしたプログラム",
            col: 2.4,
            row: 0,
            shape: "text",
            tone: "muted",
          },
          {
            id: "h3",
            label: "OSS に動的リンク\nしたプログラム",
            col: 3.6,
            row: 0,
            shape: "text",
            tone: "muted",
          },
          { id: "gpl", label: "a＝GPL", col: 2.4, row: 1.1, w: 3.467, tone: "accent" },
          { id: "lgpl", label: "b＝LGPL", col: 1.8, row: 2.1, w: 2.267, tone: "accent" },
          { id: "mpl", label: "c＝MPL", col: 1.2, row: 3.1, w: 1.067, tone: "accent" },
          {
            id: "bsd",
            label: "d＝BSD／MIT／Apache：どれも公開の義務なし",
            col: 2.4,
            row: 4,
            shape: "text",
          },
        ],
      },
      {
        type: "table",
        caption: "コピーレフトの強さの順（○＝ソースコードの公開が要る）",
        headers: ["ライセンス", "改変した部分", "静的リンク", "動的リンク"],
        rows: [
          ["GPL", "○", "○", "○"],
          ["LGPL", "○", "○", "×"],
          ["MPL", "○", "×", "×"],
          ["BSD／MIT／Apache", "×", "×", "×"],
        ],
      },
    ],
  },
  {
    source: at(17),
    field: "ソフトウェア",
    answer: 3,
    text: "OpenAPI Specificationに従ったAPIの定義・開発を支援する機能を提供するOSSはどれか。",
    choices: [
      { text: "curl", note: "コマンドラインからHTTPなどの通信を行う転送ツール。" },
      { text: "OpenAM", note: "シングルサインオンなどを提供するアクセス管理基盤。" },
      { text: "Serverspec", note: "サーバの構成が意図どおりかをテストするツール。" },
      {
        text: "Swagger",
        note: "OpenAPI Specificationの定義書作成・閲覧・コード生成を支援するツール群。これが正解。",
      },
    ],
    explain:
      "OpenAPI SpecificationはREST APIの仕様をYAML／JSONで記述するための標準仕様で、もとはSwagger仕様と呼ばれていた。Swagger Editor・Swagger UI・Swagger Codegenなどのツール群が、定義の作成、ドキュメント表示、クライアント／サーバのコード生成を支援する。",
    points: [
      "OpenAPI＝仕様、Swagger＝その仕様を扱うツール群、という関係で押さえる。",
      "curl（通信）、OpenAM（認証）、Serverspec（構成テスト）はいずれもAPI定義の支援ではない。",
    ],
    figure: {
      type: "diagram",
      caption: "OpenAPI は定義の書き方（仕様）、Swagger はそれを扱うツール群",
      cell: { w: 135, h: 84 },
      nodes: [
        { id: "ed", label: "Swagger Editor", col: 0, row: 1 },
        {
          id: "spec",
          label: "API の定義\n（YAML／JSON）",
          col: 1.6,
          row: 1,
          tone: "accent",
          note: "書き方の決まり＝\nOpenAPI Specification",
        },
        { id: "ui", label: "Swagger UI", col: 3.2, row: 0.2 },
        { id: "cg", label: "Swagger Codegen", col: 3.2, row: 1.8 },
        { id: "doc", label: "API ドキュメント", col: 4.8, row: 0.2 },
        { id: "code", label: "クライアント／\nサーバのコード", col: 4.8, row: 1.8 },
      ],
      edges: [
        { from: "ed", to: "spec", label: "書く・検証" },
        { from: "spec", to: "ui" },
        { from: "ui", to: "doc", label: "表示" },
        { from: "spec", to: "cg" },
        { from: "cg", to: "code", label: "生成" },
      ],
    },
  },
  {
    source: at(18),
    field: "ハードウェア",
    answer: 2,
    text: "8ビットD/A変換器を使って負でない電圧を発生させる。使用するD/A変換器は、最下位の1ビットの変化で出力が10ミリV変化する。データに0を与えたときの出力は0ミリVである。データに16進数で82を与えたときの出力は何ミリVか。",
    choices: [
      { text: "820", note: "16進数の82を10進数の82とみなして10倍した誤り。" },
      { text: "1,024", note: "2¹⁰の値で、この問題の計算とは関係がない。" },
      { text: "1,300", note: "16進数82＝10進数130、130×10＝1,300ミリV。これが正解。" },
      { text: "1,312", note: "16進数82を164（＝0x82×2）などと読み違えた値。" },
    ],
    explain:
      "16進数の82は 8×16＋2＝130。最下位1ビットあたり10ミリVなので、出力は 130×10＝1,300ミリVになる。データ0で0ミリVなのでオフセットはない。",
    points: [
      "分解能（1LSBあたりの電圧）×データの値が出力。まず基数変換を済ませる。",
      "8ビットなら0〜255の256段階。最大出力は255×10＝2,550ミリV。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "データ (82)₁₆ は 2 進数で 1000 0010、10 進数で 130。1 あたり 10 ミリV なので出力は 1,300 ミリV",
        cell: { w: 140, h: 84 },
        nodes: [
          {
            id: "data",
            label: "データ (82)₁₆ ＝ (1000 0010)₂",
            col: 1,
            row: 0,
            fields: ["1", "0", "0", "0", "0", "0", "1", "0"],
            note: "重み 128 と 2 のビットが 1\n128 ＋ 2 ＝ 130",
          },
          {
            id: "dac",
            label: "8 ビット\nD/A 変換器",
            col: 3,
            row: 0,
            note: "最下位 1 ビットで\n10 ミリV",
          },
          {
            id: "out",
            label: "出力（ウ）\n130 × 10 ＝ 1,300 ミリV",
            col: 4.6,
            row: 0,
            tone: "ok",
          },
        ],
        edges: [
          { from: "data", to: "dac" },
          { from: "dac", to: "out" },
        ],
      },
      {
        type: "calc",
        caption: "出力電圧の求め方",
        lines: [
          { expr: "(82)₁₆ ＝ 8 × 16 ＋ 2 ＝ 130", note: "16進数を10進数に直す" },
          { expr: "130 × 10 ミリV ＝ 1,300 ミリV", note: "1LSB＝10ミリV" },
        ],
      },
    ],
  },
  {
    source: at(19),
    field: "ハードウェア",
    answer: 1,
    text: "産業機器の制御装置として使われるPLCの説明として、適切なものはどれか。",
    choices: [
      {
        text: "自動制御であり、偏差の比例、積分及び微分の3要素で制御する。",
        note: "PID制御の説明。PLCの上で実装されることはあるが、PLCそのものの説明ではない。",
      },
      {
        text: "主としてラダー図を用いたシーケンスプログラムによって制御する。",
        note: "PLC（Programmable Logic Controller）の定義。これが正解。",
      },
      {
        text: "電圧及び電流のアナログ信号をデジタル信号に変換する。",
        note: "A/D変換器の説明。",
      },
      {
        text: "リレーシーケンス回路のハードウェアによって制御する。",
        note: "PLC以前のリレー盤の説明。PLCはこれをプログラムで置き換えたもの。",
      },
    ],
    explain:
      "PLCは、リレー回路で組んでいたシーケンス制御をプログラムで実現する産業用コントローラ。リレー回路図に似たラダー図で論理を記述でき、配線を変えずにプログラムの書換えだけで動作を変更できる点が特徴になる。",
    points: [
      "PLC＝ラダー図によるシーケンス制御。「ハードウェアのリレー回路」との対比で覚える。",
      "PID制御は連続量のフィードバック制御で、シーケンス制御とは制御の考え方が異なる。",
    ],
    figure: {
      type: "diagram",
      caption:
        "PLC は、リレー盤の配線で組んでいたシーケンス制御を、ラダー図のプログラムで置き換えたもの",
      cell: { w: 150, h: 84 },
      nodes: [
        { id: "in1", label: "入力\n（スイッチ・センサー）", col: 0, row: 0.5 },
        {
          id: "relay",
          label: "リレー盤（エ）\n配線で論理を組む",
          col: 1.7,
          row: 0.5,
          tone: "muted",
          note: "動作を変えるには\n配線をやり直す",
        },
        { id: "out1", label: "出力\n（モーター・ランプ）", col: 3.4, row: 0.5 },
        { id: "in2", label: "入力\n（スイッチ・センサー）", col: 0, row: 2.35 },
        {
          id: "plc",
          label: "PLC（イ）\nラダー図の\nシーケンスプログラム",
          col: 1.7,
          row: 2.35,
          tone: "ok",
          note: "プログラムの書換えで\n動作を変えられる",
        },
        { id: "out2", label: "出力\n（モーター・ランプ）", col: 3.4, row: 2.35 },
      ],
      groups: [
        { label: "PLC 以前：リレー回路のハードウェア", col: -0.15, row: 0.1, w: 4.65, h: 1.7 },
        { label: "PLC", col: -0.15, row: 1.85, w: 4.65, h: 1.9, tone: "ok" },
      ],
      edges: [
        { from: "in1", to: "relay" },
        { from: "relay", to: "out1" },
        { from: "in2", to: "plc" },
        { from: "plc", to: "out2" },
      ],
    },
  },
  {
    source: at(20),
    field: "ハードウェア",
    answer: 1,
    text: "FPGAなどに実装するデジタル回路を記述し、論理合成するために使用される言語はどれか。",
    choices: [
      { text: "DDL", note: "データベースのスキーマを定義するデータ定義言語。" },
      {
        text: "HDL",
        note: "ハードウェア記述言語。VHDLやVerilog HDLが代表例。これが正解。",
      },
      { text: "UML", note: "ソフトウェアの構造や振る舞いを図で表す統一モデリング言語。" },
      { text: "XML", note: "構造化文書を記述するマークアップ言語。" },
    ],
    explain:
      "HDL（Hardware Description Language）は、デジタル回路の動作や構造をテキストで記述する言語。記述を論理合成ツールに掛けるとゲートレベルの回路に変換され、FPGAの構成データやASICの設計データになる。",
    points: [
      "代表的なHDLはVHDLとVerilog HDL。どちらも論理合成とシミュレーションに使う。",
      "DDL（データベース定義）、UML（モデリング）、XML（文書）は回路記述の言語ではない。",
    ],
    figure: {
      type: "diagram",
      caption:
        "HDL で書いた回路の記述を論理合成するとゲートの回路になり、FPGA の構成データや ASIC の設計データになる",
      cell: { w: 140, h: 84 },
      nodes: [
        {
          id: "hdl",
          label: "HDL で回路を記述（イ）\n（VHDL・Verilog HDL）",
          col: 0,
          row: 0.6,
          tone: "ok",
        },
        { id: "syn", label: "論理合成", col: 1.8, row: 0.6, shape: "round" },
        {
          id: "sim",
          label: "シミュレーション\n（動作の確認）",
          col: 1.8,
          row: 1.9,
          shape: "round",
        },
        { id: "gate", label: "ゲートレベルの\n回路", col: 3.3, row: 0.6 },
        { id: "fpga", label: "FPGA の\n構成データ", col: 4.8, row: 0 },
        { id: "asic", label: "ASIC の\n設計データ", col: 4.8, row: 1.2 },
      ],
      edges: [
        { from: "hdl", to: "syn" },
        { from: "hdl", to: "sim" },
        { from: "syn", to: "gate" },
        { from: "gate", to: "fpga" },
        { from: "gate", to: "asic" },
      ],
    },
  },
  {
    source: at(21),
    field: "ハードウェア",
    answer: 2,
    text: "IoTシステムにおいて、センサーの値をゲートウェイに送信するセンサーノードの消費電流を抑えるため、図のような間欠動作を考える。センサーノードの動作時間は10ミリ秒で、その間は平均して10mAの電流が流れる。待機中は常に0.1μAの電流が流れる。間欠動作の平均電流を1μA以下にするための待機時間として、最も短いものはどれか。ここで、平均電流の値を求める時間は十分に長いものとする。",
    stem: {
      image: fig(
        "q21-stem",
        978,
        325,
        "動作時間10ミリ秒に10mA、待機時間に0.1μAが流れる間欠動作の電流波形",
      ),
    },
    choices: [
      { text: "1.1秒", note: "平均電流は約90μAで、1μAをはるかに超える。" },
      { text: "11.1秒", note: "平均電流は約9μAでまだ足りない。" },
      { text: "111.1秒", note: "99.99≦0.9T を解いてT≧111.1秒。これが正解。" },
      { text: "1111.1秒", note: "条件は満たすが「最も短いもの」ではない。" },
    ],
    explain:
      "1周期の電気量は 10mA×0.01秒＝100μA・秒と、0.1μA×T秒の和。周期は(0.01＋T)秒なので、平均電流は (100＋0.1T)／(0.01＋T)≦1 を満たせばよい。整理すると 100＋0.1T≦0.01＋T、すなわち 99.99≦0.9T となり、T≧111.1秒。",
    points: [
      "平均電流＝1周期の電気量÷1周期の時間。動作分と待機分を足してから割る。",
      "動作中の電気量100μA・秒に対して目標が1μAなので、周期は100秒以上必要だと見当が付く。",
    ],
    figure: [
      {
        type: "chart",
        caption: "待機時間を延ばすほど平均電流は下がり、111.1 秒で 1μA に届く",
        x: { label: "待機時間 T（秒）", min: 0, max: 200, ticks: [0, 50, 100, 150, 200] },
        y: { label: "平均電流（μA）", min: 0, max: 10, ticks: [0, 1, 5, 10] },
        series: [
          {
            label: "平均電流",
            kind: "curve",
            labelAt: 2,
            points: [
              [11.1, 9.1],
              [15, 6.762],
              [20, 5.097],
              [30, 3.432],
              [50, 2.1],
              [75, 1.433],
              [100, 1.1],
              [111.1, 1],
              [150, 0.767],
              [200, 0.6],
            ],
          },
        ],
        guides: [{ y: 1, label: "目標 1μA" }, { x: 111.1 }],
        marks: [{ x: 111.1, y: 1, label: "T＝111.1 秒", place: "right" }],
      },
      {
        type: "calc",
        caption: "待機時間Tの求め方",
        lines: [
          { expr: "動作分 ＝ 10mA × 0.01 秒 ＝ 100 μA・秒", note: "1周期あたりの電気量" },
          { expr: "(100 ＋ 0.1T)／(0.01 ＋ T) ≦ 1", note: "平均電流を1μA以下にする" },
          { expr: "99.99 ≦ 0.9T → T ≧ 111.1 秒", note: "選択肢 ウ" },
        ],
      },
    ],
  },
  {
    source: at(22, "選択肢の表を1行ずつの記述に変更"),
    field: "ヒューマンインタフェース",
    answer: 2,
    text: "ユーザーインタフェースのユーザビリティを評価する手法には、利用者が参加するものと専門家だけで実施するものとがある。利用者が参加する手法と専門家だけで実施する手法との適切な組合せはどれか。",
    choices: [
      {
        text: "利用者が参加する手法＝アンケート、専門家だけで実施する手法＝回顧法",
        note: "回顧法は作業後に利用者へ振り返りを尋ねる手法で、利用者が参加する側。",
      },
      {
        text: "利用者が参加する手法＝回顧法、専門家だけで実施する手法＝思考発話法",
        note: "思考発話法は利用者に操作しながら考えを話してもらう手法で、専門家だけでは実施できない。",
      },
      {
        text: "利用者が参加する手法＝思考発話法、専門家だけで実施する手法＝ヒューリスティック評価法",
        note: "思考発話法は利用者が参加、ヒューリスティック評価法は専門家が経験則で点検する。これが正解。",
      },
      {
        text: "利用者が参加する手法＝認知的ウォークスルー法、専門家だけで実施する手法＝ヒューリスティック評価法",
        note: "認知的ウォークスルー法は専門家が利用者の思考を想定してたどる手法で、利用者は参加しない。",
      },
    ],
    explain:
      "利用者が参加する手法はアンケート、回顧法、思考発話法、ユーザーテストなど。専門家だけで行う手法はヒューリスティック評価法と認知的ウォークスルー法が代表で、いずれも実利用者を呼ばずに専門家が経験則や想定に基づいて問題点を洗い出す。",
    points: [
      "「発話」「回顧」「アンケート」は利用者の声を集める手法なので利用者が参加する側。",
      "ヒューリスティック評価法＝経験則との照合、認知的ウォークスルー法＝手順を専門家がなぞる。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "利用者に操作や回答をしてもらう手法と、専門家だけで点検する手法。思考発話法は前者、ヒューリスティック評価法は後者（ウ）",
        cell: { w: 140, h: 70 },
        nodes: [
          { id: "user", label: "利用者", col: 0, row: 0.7, shape: "actor" },
          { id: "q", label: "アンケート", col: 1.4, row: 0.35 },
          { id: "think", label: "思考発話法（ウ）", col: 2.8, row: 0.35, tone: "ok" },
          { id: "retro", label: "回顧法", col: 1.4, row: 1.05 },
          { id: "test", label: "ユーザーテスト", col: 2.8, row: 1.05 },
          { id: "pro", label: "専門家", col: 0, row: 2.25, shape: "actor" },
          {
            id: "heu",
            label: "ヒューリスティック\n評価法（ウ）",
            col: 1.4,
            row: 2.15,
            tone: "ok",
          },
          { id: "walk", label: "認知的\nウォークスルー法", col: 2.8, row: 2.15 },
        ],
        groups: [
          { label: "利用者が参加する手法", col: -0.1, row: 0.25, w: 4, h: 1.7 },
          { label: "専門家だけで実施する手法", col: -0.1, row: 1.95, w: 4, h: 1.35 },
        ],
      },
      {
        type: "table",
        caption: "ユーザビリティ評価の手法と、誰が関わるか",
        headers: ["手法", "実施者", "やり方"],
        rows: [
          ["アンケート", "利用者が参加", "使ったあとに質問紙で意見を集める"],
          ["思考発話法", "利用者が参加", "操作しながら考えていることを声に出してもらう"],
          ["回顧法", "利用者が参加", "操作の後で振り返って語ってもらう"],
          ["ユーザーテスト", "利用者が参加", "課題を与えて操作の様子を観察する"],
          ["ヒューリスティック評価法", "専門家だけ", "経験則の一覧と照らして問題点を洗い出す"],
          ["認知的ウォークスルー法", "専門家だけ", "想定利用者になったつもりで手順をなぞる"],
        ],
      },
    ],
  },
  {
    source: at(23),
    field: "マルチメディア",
    answer: 2,
    text: "W3Cで仕様が定義され、矩形や円、直線、文字列などの図形オブジェクトをXML形式で記述し、Webページでの図形描画にも使うことができる画像フォーマットはどれか。",
    choices: [
      {
        text: "OpenGL",
        note: "3次元グラフィックスを描くためのAPI規格で、画像フォーマットではない。",
      },
      { text: "PNG", note: "可逆圧縮のラスタ画像フォーマット。XMLでは記述しない。" },
      {
        text: "SVG",
        note: "Scalable Vector Graphics。W3C勧告のXMLベースのベクタ画像形式。これが正解。",
      },
      { text: "TIFF", note: "印刷や画像処理で使われるラスタ画像フォーマット。" },
    ],
    explain:
      "SVGはW3Cが仕様を定めたベクタ形式の画像フォーマットで、図形を座標と属性のXML要素として記述する。拡大・縮小しても輪郭が滑らかで、CSSやJavaScriptから操作できるため、Webページの図やアイコンに広く使われる。",
    points: [
      "ベクタ（SVG）は拡大に強い、ラスタ（PNG・JPEG・TIFF）は画素の集まりなので拡大で粗くなる。",
      "SVGはテキストなので差分管理や検索ができる点も特徴。",
    ],
    figure: {
      type: "diagram",
      caption:
        "SVG は図形を座標や半径の XML 要素で書くベクタ形式。拡大しても描き直すので輪郭が滑らか。ラスタ形式は画素の並び",
      cell: { w: 150, h: 84 },
      nodes: [
        {
          id: "xml",
          label: '<circle cx="50"\ncy="50" r="40"/>',
          col: 0,
          row: 0.55,
          tone: "ok",
          note: "XML のテキスト（ウ）",
        },
        { id: "vec", label: "拡大しても\n輪郭が滑らか", col: 2.4, row: 0.55, tone: "ok" },
        {
          id: "px",
          label: "画素（点）ごとの\n色の並び",
          col: 0,
          row: 2.05,
          note: "PNG・TIFF（イ・エ）",
        },
        { id: "ras", label: "拡大すると\n輪郭が粗くなる", col: 2.4, row: 2.05, tone: "ng" },
      ],
      groups: [
        {
          label: "SVG：ベクタ形式（W3C が仕様を定義）",
          col: -0.15,
          row: 0.3,
          w: 3.5,
          h: 1.4,
          tone: "ok",
        },
        { label: "ラスタ形式", col: -0.15, row: 1.75, w: 3.5, h: 1.4 },
      ],
      edges: [
        { from: "xml", to: "vec", label: "拡大して描く" },
        { from: "px", to: "ras", label: "拡大して描く" },
      ],
    },
  },
  {
    source: at(24),
    field: "データベース",
    answer: 3,
    text: "大量のIoTデバイスから送信される大量で、かつ様々な形式のデータを格納可能なデータモデルのうち、行ごとに任意の列数をもち、かつ列ごとに複数の値をもつことによって、柔軟なデータ格納を実現しているデータモデルはどれか。",
    choices: [
      { text: "グラフ", note: "ノードとエッジで関係を表すモデル。つながりの探索に強い。" },
      {
        text: "ドキュメント",
        note: "JSONなどの文書単位で格納するモデル。列という概念はもたない。",
      },
      { text: "リレーショナル", note: "全ての行が同じ列構成をもつ。列数は行ごとに変えられない。" },
      {
        text: "ワイドカラム",
        note: "行ごとに列の集合が異なり、列に複数の値を持てる。これが正解。",
      },
    ],
    explain:
      "ワイドカラム型（列指向）のNoSQLは、行キーの下に任意個の列を持たせる構造で、行ごとに列の顔ぶれが違ってもよい。列をまとめたカラムファミリ単位で扱え、センサーごとに項目が異なるような大量データの格納に向く。",
    points: [
      "NoSQLの4類型：キーバリュー、ドキュメント、列指向（ワイドカラム）、グラフ。",
      "リレーショナルは表のスキーマが固定。行ごとに列数が変わる要件は列指向が受け持つ。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "ワイドカラム型は、行ごとに列の数も種類も違ってよい",
        cell: { w: 150, h: 64 },
        nodes: [
          { id: "h1", label: "行キー", col: 0, row: -0.8, shape: "text" },
          { id: "h2", label: "列（名前と値）", col: 1.6, row: -0.8, shape: "text" },
          { id: "k1", label: "sensor-01", col: 0, row: 0, tone: "accent" },
          { id: "k2", label: "sensor-02", col: 0, row: 1.1, tone: "accent" },
          { id: "k3", label: "sensor-03", col: 0, row: 2.2, tone: "accent" },
          {
            id: "r1",
            label: "",
            col: 1.46,
            row: 0,
            fields: ["温度 21.5／21.7", "湿度 40"],
            note: "1 つの列に複数の値（時刻ごとの版）",
          },
          {
            id: "r2",
            label: "",
            col: 1.61,
            row: 1.1,
            fields: ["温度 20.1", "気圧 1013", "照度 300"],
          },
          { id: "r3", label: "", col: 1.09, row: 2.2, fields: ["振動 0.2"] },
        ],
        edges: [
          { from: "k1", to: "r1" },
          { from: "k2", to: "r2" },
          { from: "k3", to: "r3" },
        ],
      },
      {
        type: "table",
        caption: "NoSQL の4類型",
        headers: ["型", "データの持ち方", "向いているもの"],
        rows: [
          [
            "ワイドカラム型（列指向）",
            "行キーの下に任意個の列。行ごとに列数が違ってよい",
            "IoT のように項目がそろわない大量データ",
          ],
          ["キーバリュー型", "キーと値の対", "キーを指定した高速な取り出し"],
          ["ドキュメント指向", "JSON などの文書", "構造が可変のデータ"],
          ["グラフ指向", "頂点と辺", "つながりをたどる処理"],
        ],
      },
    ],
  },
  {
    source: at(25),
    field: "データベース",
    answer: 2,
    text: "UMLを用いて表した図のデータモデルを関係データベース上に実装する際の解釈のうち、適切なものはどれか。",
    stem: {
      image: fig(
        "q25-stem",
        814,
        649,
        "顧客・注文・品目・付加情報の4クラスと、付加情報が顧客にコンポジションで結ばれた制約付きのUML図",
      ),
    },
    choices: [
      {
        text: "“指定送付先”を指定する際、“付加情報”表のどの行でも選択できる。",
        note: "制約により、注文の顧客と付加情報の注文主が一致する行に限られる。",
      },
      {
        text: "“付加情報”表と“顧客”表の行数は一致していなければならない。",
        note: "顧客1に対し付加情報は0件以上（多重度＊）なので、行数が一致するとは限らない。",
      },
      {
        text: "“付加情報”表には“顧客”表に対する参照制約を指定する。",
        note: "付加情報は顧客1に対して多。多側に外部キーを置き、顧客を参照する。これが正解。",
      },
      {
        text: "“付加情報”表には“注文”表に対する参照制約を指定する。",
        note: "注文と付加情報は「注文が0..1の付加情報を指す」関係なので、外部キーは注文側に置く。",
      },
    ],
    explain:
      "1対多の関連は、多側の表に1側の主キーを外部キーとして持たせて実装する。図の顧客と付加情報は「顧客1—付加情報＊（注文主）」なので、付加情報表に顧客番号を外部キーとして持たせ、顧客表への参照制約を指定する。注文と付加情報は「注文＊—付加情報0..1（指定送付先）」なので、外部キーは注文表側に置く。",
    points: [
      "参照制約を置くのは常に「多」側の表。1側の主キーを外部キーとして持つ。",
      "0..1 との関連は、参照する側（この図では注文）に列を用意し、NULLを許す形で実装する。",
    ],
    figure: {
      type: "diagram",
      caption: "外部キーは「多」側に置く。付加情報は顧客を、注文は付加情報を参照する",
      nodes: [
        { id: "cust", label: "顧客", col: 0.8, row: 0, fields: ["顧客番号", "請求先", "主送付先"] },
        {
          id: "extra",
          label: "付加情報",
          col: 0.8,
          row: 2.2,
          fields: ["顧客番号", "識別番号", "副送付先"],
        },
        {
          id: "order",
          label: "注文",
          col: 3.5,
          row: 2.2,
          fields: ["指定送付先", "注文番号", "受注日", "数量"],
          note: "顧客番号・品目番号の列は省略",
        },
      ],
      edges: [
        {
          from: "extra",
          to: "cust",
          via: [
            [-0.25, 2.2],
            [-0.25, 0],
          ],
          label: "参照制約（ウ）",
          tone: "ok",
        },
        { from: "order", to: "extra", label: "0..1（NULL 可）", labelAt: 0.6 },
      ],
    },
  },
  {
    source: at(26),
    field: "データベース",
    answer: 1,
    text: "関係を第2正規形から第3正規形に変換する手順はどれか。",
    choices: [
      {
        text: "候補キー以外の属性から、候補キーの一部の属性に対して関数従属性がある場合、その関係を分解する。",
        note: "ボイス・コッド正規形に関わる分解で、第3正規形への変換手順ではない。",
      },
      {
        text: "候補キー以外の属性間に関数従属性がある場合、その関係を分解する。",
        note: "推移的関数従属を取り除く操作。これが正解。",
      },
      {
        text: "候補キーの一部の属性から、候補キー以外の属性への関数従属性がある場合、その関係を分解する。",
        note: "部分関数従属の除去で、第1正規形から第2正規形への変換。",
      },
      {
        text: "一つの属性に複数の値が入っている場合、単一の値になるように分解する。",
        note: "繰返し項目の除去で、非正規形から第1正規形への変換。",
      },
    ],
    explain:
      "第3正規形は、候補キー以外の属性が候補キーに推移的に従属しない形。キー→A→Bのように非キー属性どうしの関数従属があると推移的従属が生じるので、その従属を別の関係に切り出して取り除く。",
    points: [
      "第1正規形＝繰返しを排除、第2正規形＝部分関数従属を排除、第3正規形＝推移的関数従属を排除。",
      "「非キー属性どうしの従属」がキーワードなら第3正規形への変換。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "社員番号 → 部門コード → 部門名 の推移的従属を、表を分けて取り除く",
        cell: { w: 150, h: 70 },
        nodes: [
          { id: "key", label: "社員番号\n（キー）", col: 0, row: 0, tone: "accent" },
          { id: "dept", label: "部門コード", col: 1.8, row: 0 },
          { id: "dname", label: "部門名", col: 3.6, row: 0 },
          {
            id: "arrow",
            label: "↓ 非キーどうしの従属を別の表へ切り出す（第3正規形）",
            col: 1.8,
            row: 1.2,
            shape: "text",
          },
          {
            id: "t1",
            label: "社員",
            col: 0.9,
            row: 2.4,
            fields: ["社員番号", "氏名", "部門コード"],
          },
          { id: "t2", label: "部門", col: 3.1, row: 2.4, fields: ["部門コード", "部門名"] },
        ],
        edges: [
          { from: "key", to: "dept", label: "決まる" },
          { from: "dept", to: "dname", label: "非キーどうしの従属", tone: "ng" },
          {
            from: "key",
            to: "dname",
            via: [
              [0, -1],
              [3.6, -1],
            ],
            dashed: true,
            label: "推移的に従属",
          },
        ],
      },
      {
        type: "table",
        caption: "正規形は「何を取り除いたか」で決まる",
        headers: ["正規形", "取り除くもの", "見分け方"],
        rows: [
          ["第1正規形", "繰返し項目", "1つの欄に複数の値が入っていないか"],
          ["第2正規形", "部分関数従属", "複合キーの一部だけで決まる属性が無いか"],
          ["第3正規形", "推移的関数従属", "非キー属性どうしの従属が無いか"],
        ],
      },
    ],
  },
  {
    source: at(27),
    field: "データベース",
    answer: 0,
    text: "SQL文に示す参照制約が存在する“商品”表と“受注”表とがある。“商品”表の行を削除したとき、削除した行の商品コードと同じ値の商品コードをもつ“受注”表の行を自動的に削除するSQL文として、aに入れる字句はどれか。",
    stem: {
      list: {
        title: "〔SQL文〕",
        items: [
          "CREATE TABLE 商品 (",
          "　　商品コード　　CHAR(4) PRIMARY KEY,",
          "　　商品名　　　　VARCHAR(64)",
          ")",
          "CREATE TABLE 受注 (",
          "　　受注番号　　　INTEGER PRIMARY KEY,",
          "　　商品コード　　CHAR(4),",
          "　　受注個数　　　INTEGER,",
          "　　納品日　　　　CHAR(8),",
          "　　FOREIGN KEY (商品コード) REFERENCES 商品(商品コード)",
          "　　ON DELETE ［ a ］",
          ")",
        ],
      },
    },
    choices: [
      {
        text: "CASCADE",
        note: "親の行の削除を子の行へ波及させ、参照している行も削除する。これが正解。",
      },
      {
        text: "RESTRICT",
        note: "参照している行があるときは親の削除自体を拒否する。子の行は削除されない。",
      },
      {
        text: "SET DEFAULT",
        note: "子の外部キーの値を既定値に置き換える。行は残る。",
      },
      { text: "SET NULL", note: "子の外部キーの値をNULLにする。行は残る。" },
    ],
    explain:
      "ON DELETEには参照される側の行が削除されたときの動作を指定する。CASCADEは参照している側の行も連鎖して削除する。RESTRICT（NO ACTION）は削除を拒否、SET NULL／SET DEFAULTは外部キーの値だけを書き換えて行は残す。",
    points: [
      "「一緒に消す」ならCASCADE。「消させない」ならRESTRICT。",
      "ON UPDATEにも同じ選択肢があり、こちらは主キーの更新を子へ波及させるかを決める。",
    ],
    figure: {
      type: "diagram",
      caption: "ON DELETE CASCADE。商品 P001 を消すと、P001 を参照する受注の行も消える",
      cell: { w: 150, h: 60 },
      nodes: [
        {
          id: "p1",
          label: "商品",
          col: 0.7,
          row: 0,
          fields: ["P001", "ボールペン"],
          tone: "ng",
          note: "この行を削除",
        },
        {
          id: "p2",
          label: "",
          col: 0.7,
          row: 1.2,
          fields: ["P002", "ノート"],
          note: "列：商品コード・商品名",
        },
        { id: "o1", label: "受注", col: 3, row: 0, fields: ["1", "P001", "10"], tone: "ng" },
        { id: "o2", label: "", col: 3, row: 1, fields: ["2", "P001", "5"], tone: "ng" },
        {
          id: "o3",
          label: "",
          col: 3,
          row: 2,
          fields: ["3", "P002", "3"],
          note: "列：受注番号・商品コード・受注個数",
        },
      ],
      edges: [
        { from: "o1", to: "p1", tone: "ng", label: "参照している行も消える" },
        { from: "o2", to: "p1", tone: "ng" },
        { from: "o3", to: "p2" },
      ],
    },
  },
  {
    source: at(28),
    field: "データベース",
    answer: 1,
    text: "和両立である関係RとSがある。R∩Sと等しいものはどれか。ここで、−は差演算、∩は共通演算を表す。",
    choices: [
      { text: "(R−S)−(S−R)", note: "R−SからS−Rを引いてもR−Sのまま。共通部分は含まれない。" },
      { text: "R−(R−S)", note: "RからRだけにある部分を取り除くと共通部分が残る。これが正解。" },
      { text: "R−(S−R)", note: "S−RはRと重ならないので、引いてもRのまま。" },
      { text: "S−(R−S)", note: "R−SはSと重ならないので、引いてもSのまま。" },
    ],
    explain:
      "R−SはRにだけ含まれる部分。Rからそれを取り除けば、Rのうち両方に含まれる部分すなわちR∩Sだけが残る。ベン図でRの領域からSと重ならない部分を消すと、重なりの部分が残ることから確かめられる。",
    points: [
      "差演算の基本：A−(A−B)＝A∩B。集合演算の定番の書換え。",
      "A−BはBと重なりを持たないので、B−(A−B)＝B のように「引いても変わらない」形に注意。",
    ],
    figure: {
      type: "venn",
      caption: "選択肢の式を塗り分けると、R∩S と同じになるのはイだけ",
      sets: ["R", "S"],
      panels: [
        { label: "R∩S（問いの式）", shaded: ["AB"] },
        { label: "ア (R−S)−(S−R)", shaded: ["A"], verdict: "ng", note: "R−S のまま" },
        { label: "イ R−(R−S)", shaded: ["AB"], verdict: "ok", note: "R から R だけの部分を除く" },
        { label: "ウ R−(S−R)", shaded: ["A", "AB"], verdict: "ng", note: "R のまま" },
        { label: "エ S−(R−S)", shaded: ["B", "AB"], verdict: "ng", note: "S のまま" },
      ],
    },
  },
  {
    source: at(29),
    field: "ネットワーク",
    answer: 1,
    text: "無線LANのアクセスポイントやIP電話機などに、LANケーブルを利用して給電も行う仕組みはどれか。",
    choices: [
      { text: "PLC", note: "電力線を通信線として使う電力線搬送通信。向きが逆。" },
      {
        text: "PoE",
        note: "Power over Ethernet。LANケーブルで給電する仕組み。これが正解。",
      },
      { text: "UPS", note: "停電時に電力を供給する無停電電源装置。" },
      { text: "USB", note: "周辺機器接続の規格。給電もできるがLANケーブルは使わない。" },
    ],
    explain:
      "PoEはIEEE 802.3afなどで標準化された、イーサネットのLANケーブルでデータと電力を同時に送る仕組み。電源コンセントが取りにくい天井のアクセスポイントや監視カメラ、IP電話機の設置を容易にする。",
    points: [
      "PoE＝LANケーブルで給電、PLC＝電力線で通信。名前が似ているので向きで区別する。",
      "給電側をPSE、受電側をPDと呼ぶ。規格により給電できる電力の上限が異なる。",
    ],
    figure: {
      type: "diagram",
      caption: "PoE は LAN ケーブルで電力も送り、PLC は電力線でデータを送る（向きが逆）",
      nodes: [
        { id: "sw", label: "PoE スイッチ\n（給電側 PSE）", col: 0, row: 0.6, tone: "accent" },
        {
          id: "ap",
          label: "無線 LAN の AP\n（受電側 PD）",
          col: 2.6,
          row: 0,
          note: "電源コンセントが要らない",
        },
        { id: "ph", label: "IP 電話機\n（受電側 PD）", col: 2.6, row: 1.3 },
        { id: "pa", label: "PLC アダプタ", col: 0, row: 2.8 },
        { id: "pb", label: "PLC アダプタ", col: 2.6, row: 2.8 },
      ],
      groups: [
        { label: "PoE（LAN ケーブルで給電）", col: -0.05, row: -0.15, w: 3.7, h: 2.4 },
        { label: "PLC（電力線で通信）", col: -0.05, row: 2.75, w: 3.7, h: 0.9 },
      ],
      edges: [
        { from: "sw", to: "ap", label: "データ＋電力", tone: "accent" },
        { from: "sw", to: "ph", tone: "accent" },
        { from: "pa", to: "pb", arrow: "both", label: "電力線でデータ" },
      ],
    },
  },
  {
    source: at(30),
    field: "ネットワーク",
    answer: 1,
    text: "MTU（Maximum Transmission Unit）が1,500バイトに設定されたIPv4ネットワークで、2,000バイトのデータをTCPを用いて送信するときに、二つ目に送信されるパケットに含まれるデータは何バイトか。ここで、TCPヘッダー長は20バイト、IPヘッダー長は20バイト、イーサネットのヘッダー長とトレーラー長は、それぞれ14バイトと4バイトとする。また、データを複数パケットに分割して送信するときは、先に送信するパケットに格納できる上限までデータを含めて送信するものとする。",
    choices: [
      { text: "500", note: "MTUからイーサネットのヘッダーとトレーラーも引いた場合の値。" },
      { text: "540", note: "1つ目が1,460バイトなので、2,000−1,460＝540バイト。これが正解。" },
      { text: "580", note: "ヘッダーをどちらか一方しか引いていない。" },
      { text: "598", note: "TCPヘッダーだけを2回引くなど、引く対象を取り違えた値。" },
    ],
    explain:
      "MTUはIPパケット（IPヘッダーを含む）の最大長を表す。1,500バイトからIPヘッダー20バイトとTCPヘッダー20バイトを引いた1,460バイトが1パケットで運べるデータの上限。1つ目に1,460バイトを詰めるので、2つ目は 2,000−1,460＝540バイトになる。",
    points: [
      "MTUの1,500バイトにイーサネットのヘッダー・トレーラーは含まれない。引くのはIPとTCPだけ。",
      "1,500−20−20＝1,460 がイーサネット上のTCPの最大セグメント長（MSS）。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "MTU に数えるのは IP ヘッダー・TCP ヘッダー・データ。イーサネットのヘッダーとトレーラーは外側",
        cell: { w: 150, h: 70 },
        nodes: [
          {
            id: "p1",
            label: "1 つ目のパケット",
            col: 2,
            row: 0,
            fields: [
              "Eth ヘッダー 14",
              "IP ヘッダー 20",
              "TCP ヘッダー 20",
              "データ 1,460",
              "トレーラー 4",
            ],
            note: "MTU 1,500 ＝ 20 ＋ 20 ＋ 1,460",
          },
          {
            id: "p2",
            label: "2 つ目のパケット",
            col: 2,
            row: 1.6,
            fields: [
              "Eth ヘッダー 14",
              "IP ヘッダー 20",
              "TCP ヘッダー 20",
              "  データ 540  ",
              "トレーラー 4",
            ],
            tone: "ok",
            note: "残りの 2,000 − 1,460 ＝ 540",
          },
        ],
      },
      {
        type: "calc",
        caption: "2つ目のパケットのデータ長",
        lines: [
          { expr: "1,500 − 20 − 20 ＝ 1,460 バイト", note: "IPヘッダーとTCPヘッダーを引く" },
          { expr: "2,000 − 1,460 ＝ 540 バイト", note: "残りが2つ目に入る" },
        ],
      },
    ],
  },
  {
    source: at(31),
    field: "ネットワーク",
    answer: 3,
    text: "次のルーティングテーブルをもつルータが宛先IPアドレス192.168.1.1のパケットを受信したとき、選択されるネクストホップはどれか。ここで、宛先IPアドレスの条件を満たす宛先ネットワークが複数あるときは、それらのうちで、サブネットマスクが最も長い宛先ネットワークのネクストホップを選択する。",
    stem: {
      table: {
        headers: ["宛先ネットワーク", "ネクストホップ"],
        rows: [
          ["0.0.0.0/0", "10.1.0.1"],
          ["192.168.0.0/16", "10.1.0.2"],
          ["192.168.1.0/24", "10.1.0.3"],
          ["192.168.1.0/26", "10.1.0.4"],
        ],
      },
    },
    choices: [
      {
        text: "10.1.0.1",
        note: "デフォルトルート（/0）。ほかに一致する経路があるので選ばれない。",
      },
      { text: "10.1.0.2", note: "/16で一致するが、より長い一致がある。" },
      { text: "10.1.0.3", note: "/24で一致するが、/26のほうが長い。" },
      { text: "10.1.0.4", note: "/26で一致し、4つの中で最長。これが正解。" },
    ],
    explain:
      "192.168.1.1は0.0.0.0/0、192.168.0.0/16、192.168.1.0/24、192.168.1.0/26のいずれにも含まれる。/26は192.168.1.0〜192.168.1.63の範囲で、192.168.1.1もその中に入る。最長一致（ロンゲストマッチ）の原則により、最もプレフィックス長の大きい/26のネクストホップ10.1.0.4が選ばれる。",
    points: [
      "ルーティングは最長一致で決まる。/0のデフォルトルートは最後の受け皿。",
      "/26はホスト部6ビットで64アドレス区切り。192.168.1.1は最初のブロックに入る。",
    ],
    figure: {
      type: "diagram",
      caption: "192.168.1.1 は 4 つの経路すべてに含まれる。いちばん内側（最長一致）の /26 を選ぶ",
      cell: { w: 150, h: 60 },
      nodes: [{ id: "dst", label: "宛先 192.168.1.1", col: 1.5, row: 1.8, tone: "ok" }],
      groups: [
        { label: "0.0.0.0/0（すべて）→ 10.1.0.1", col: 0, row: 0, w: 4, h: 3.6 },
        { label: "192.168.0.0/16 → 10.1.0.2", col: 0.2, row: 0.4, w: 3.6, h: 3 },
        { label: "192.168.1.0/24（.0〜.255）→ 10.1.0.3", col: 0.4, row: 0.8, w: 3.2, h: 2.4 },
        {
          label: "192.168.1.0/26（.0〜.63）→ 10.1.0.4　最長",
          col: 0.6,
          row: 1.2,
          w: 2.8,
          h: 1.8,
          tone: "ok",
        },
      ],
    },
  },
  {
    source: at(32),
    field: "ネットワーク",
    answer: 2,
    text: "あるサブネットでは、ルータやスイッチなどのネットワーク機器にIPアドレスを割り当てる際、割当て可能なアドレスの末尾から降順に使用するルールを採用している。このサブネットのネットワークアドレスを10.16.32.64/26とするとき、10番目に割り当てられるネットワーク機器のアドレスはどれか。ここで、ネットワーク機器1台に対して、このサブネット内のアドレス1個を割り当てるものとする。",
    choices: [
      { text: "10.16.32.54", note: "このサブネットの範囲（.64〜.127）の外にある。" },
      { text: "10.16.32.55", note: "同じく範囲外。" },
      { text: "10.16.32.117", note: ".126から降順に10番目。126−9＝117。これが正解。" },
      { text: "10.16.32.118", note: "ブロードキャストの.127を1番目に数えた場合の値。" },
    ],
    explain:
      "/26はホスト部が6ビットなので64アドレス区切り。ネットワークアドレス10.16.32.64のサブネットは10.16.32.64〜10.16.32.127で、ブロードキャストは10.16.32.127。割当て可能なのは.65〜.126で、末尾から降順に使うと1番目が.126、10番目は 126−9＝117 になる。",
    points: [
      "ネットワークアドレスとブロードキャストアドレスは機器に割り当てられない。",
      "降順でn番目＝（最大の割当て可能アドレス）−(n−1)。オフバイワンに注意。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "割当て可能な .65〜.126 を末尾から数えると、10 番目は .117",
        cell: { w: 78, h: 60 },
        nodes: [
          { id: "a64", label: ".64", col: 0, row: 0, tone: "muted", note: "ネット\nワーク" },
          { id: "a65", label: ".65", col: 1, row: 0 },
          { id: "d1", label: "…", col: 2, row: 0, shape: "text" },
          { id: "a117", label: ".117", col: 3, row: 0, tone: "ok", note: "10 番目" },
          { id: "a118", label: ".118", col: 4, row: 0, note: "9 番目" },
          { id: "d2", label: "…", col: 5, row: 0, shape: "text" },
          { id: "a125", label: ".125", col: 6, row: 0, note: "2 番目" },
          { id: "a126", label: ".126", col: 7, row: 0, tone: "accent", note: "1 番目" },
          { id: "a127", label: ".127", col: 8, row: 0, tone: "muted", note: "ブロード\nキャスト" },
        ],
        groups: [{ label: "機器に割り当てられる範囲", col: 1, row: -0.6, w: 7, h: 2.1 }],
        edges: [{ from: "a126", to: "a117", bend: -1.2, label: "降順に数える", tone: "accent" }],
      },
      {
        type: "calc",
        caption: "割当て可能な範囲と10番目",
        lines: [
          { expr: "/26 → 64 アドレス区切り", note: "ホスト部は6ビット" },
          {
            expr: "10.16.32.64 〜 10.16.32.127",
            note: ".64＝ネットワーク、.127＝ブロードキャスト",
          },
          { expr: "割当て可能 ＝ .65 〜 .126", note: "降順に使うと1番目は.126" },
          { expr: "126 − 9 ＝ 117", note: "10番目は 10.16.32.117" },
        ],
      },
    ],
  },
  {
    source: at(33),
    field: "ネットワーク",
    answer: 0,
    text: "TCP/IPネットワークで、データ転送用と制御用とに異なるウェルノウンポート番号が割り当てられているプロトコルはどれか。",
    choices: [
      {
        text: "FTP",
        note: "制御用に20番ではなく21番、データ転送用に20番を使う。これが正解。",
      },
      { text: "POP3", note: "110番だけを使う。" },
      { text: "SMTP", note: "25番だけを使う。" },
      {
        text: "SNMP",
        note: "161番（要求）と162番（トラップ）だが、これは制御とデータの分離ではない。",
      },
    ],
    explain:
      "FTPは制御用コネクション（21番）でコマンドと応答をやり取りし、ファイルの実体は別のデータ用コネクション（アクティブモードでは20番）で転送する。1つのセッションで2本のコネクションを使い分ける点が、ほかのプロトコルと異なる。",
    points: [
      "FTPの20番＝データ、21番＝制御。番号と役割の対応を逆に覚えないよう注意。",
      "パッシブモードではサーバ側のデータポートが動的に決まる。ファイアウォール越えで使われる。",
    ],
    figure: [
      {
        type: "sequence",
        caption: "FTP は制御用とデータ用の 2 本のコネクションを使い分ける（アクティブモード）",
        actors: ["クライアント", "FTP サーバ"],
        steps: [
          { divider: "制御用のコネクション（21 番）" },
          { from: "クライアント", to: "FTP サーバ", label: "接続する（宛先ポート 21）" },
          { from: "クライアント", to: "FTP サーバ", label: "コマンド（ファイルを要求）" },
          { from: "FTP サーバ", to: "クライアント", label: "応答", dashed: true },
          { divider: "データ用のコネクション（20 番）" },
          { from: "FTP サーバ", to: "クライアント", label: "接続する（送信元ポート 20）" },
          { from: "FTP サーバ", to: "クライアント", label: "ファイルの実体を送る", tone: "accent" },
        ],
      },
      {
        type: "table",
        caption: "FTP が使う2本のコネクション",
        headers: ["コネクション", "ポート番号", "運ぶもの・つなぐ向き"],
        rows: [
          ["制御用", "21", "コマンドと応答。クライアントから接続する"],
          ["データ用（アクティブモード）", "20", "ファイルの実体。サーバから接続しに行く"],
          [
            "データ用（パッシブモード）",
            "サーバが指定する動的ポート",
            "ファイルの実体。クライアントから接続する",
          ],
        ],
      },
    ],
  },
  {
    source: at(34),
    field: "ネットワーク",
    answer: 2,
    text: "30kバイトのJPEGファイルを電子メールに添付するとき、実際の転送データはおよそ何kバイトになるか。ここで、添付ファイルはMIME base64を用いてエンコーディングされるものとする。",
    choices: [
      { text: "20", note: "逆に小さくなる計算。base64は圧縮ではない。" },
      { text: "30", note: "エンコードによる増加を見ていない。" },
      { text: "40", note: "3バイトが4文字になるので4／3倍。30×4／3＝40kバイト。これが正解。" },
      { text: "60", note: "2倍にした値。16進表現ならこうなるがbase64は4／3倍。" },
    ],
    explain:
      "base64は元データを6ビットずつ区切って印字可能な文字に置き換える方式で、3バイト（24ビット）が4文字になる。したがってデータ量は約4／3倍に増え、30kバイトは 30×4／3＝40kバイトになる。",
    points: [
      "base64は4／3倍（約33％増）。改行が入るぶんだけさらに少し増える。",
      "JPEGはすでに圧縮済みなので、エンコードで小さくなることはない。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "base64 は 3 バイト（24 ビット）を 6 ビットずつ 4 文字にする",
        cell: { w: 150, h: 70 },
        nodes: [
          { id: "t1", label: "元のデータ\n3 バイト（24 ビット）", col: 0, row: 0, shape: "text" },
          { id: "t2", label: "6 ビットずつ\nに区切る", col: 0, row: 1, shape: "text" },
          { id: "t3", label: "1 つずつ文字\nに置き換える", col: 0, row: 2, shape: "text" },
          {
            id: "b",
            label: "",
            col: 2.2,
            row: 0,
            fields: ["   8 ビット   ", "   8 ビット   ", "   8 ビット   "],
          },
          {
            id: "s",
            label: "",
            col: 2.2,
            row: 1,
            fields: ["6 ビット", "6 ビット", "6 ビット", "6 ビット"],
          },
          {
            id: "c",
            label: "",
            col: 2.2,
            row: 2,
            fields: ["1 文字目", "2 文字目", "3 文字目", "4 文字目"],
            tone: "accent",
            note: "3 バイトが 4 文字 → 4／3 倍",
          },
        ],
        edges: [
          { from: "b", to: "s" },
          { from: "s", to: "c" },
        ],
      },
      {
        type: "calc",
        caption: "base64による増加",
        lines: [
          { expr: "3 バイト（24 ビット）→ 4 文字", note: "6ビットずつに区切る" },
          { expr: "30k × 4 ／ 3 ＝ 40k バイト", note: "選択肢 ウ" },
        ],
      },
    ],
  },
  {
    source: at(35),
    field: "セキュリティ",
    answer: 2,
    text: "デジタル庁、総務省及び経済産業省が策定した“電子政府における調達のために参照すべき暗号のリスト（CRYPTREC暗号リスト）”を構成する暗号リストの説明のうち、適切なものはどれか。",
    choices: [
      {
        text: "推奨候補暗号リストとは、CRYPTRECによって安全性及び実装性能が確認された暗号技術のうち、市場における利用実績が十分であるか今後の普及が見込まれると判断され、当該技術の利用を推奨するもののリストである。",
        note: "これは電子政府推奨暗号リストの説明。推奨候補暗号リストは、今後推奨に移る可能性のある暗号のリスト。",
      },
      {
        text: "推奨候補暗号リストとは、候補段階に格下げされ、互換性維持目的で利用する暗号技術のリストである。",
        note: "互換性維持のために容認するのは運用監視暗号リスト。",
      },
      {
        text: "電子政府推奨暗号リストとは、CRYPTRECによって安全性及び実装性能が確認された暗号技術のうち、市場における利用実績が十分であるか今後の普及が見込まれると判断され、当該技術の利用を推奨するもののリストである。",
        note: "安全性や実装性能の確認に加え、利用実績や普及の見込みも評価され、既に利用を推奨する区分に入っている。",
      },
      {
        text: "電子政府推奨暗号リストとは、推奨段階に格下げされ、互換性維持目的で利用する暗号技術のリストである。",
        note: "格下げされたものを載せるのは運用監視暗号リスト。",
      },
    ],
    explain:
      "CRYPTREC暗号リストは3つのリストから成る。電子政府推奨暗号リストは安全性・実装性能が確認され、利用実績や今後の普及が見込まれるとして利用を推奨するもの。推奨候補暗号リストは推奨リストに掲載される可能性があるもの。運用監視暗号リストは推奨すべき状態でなくなったが、互換性維持のため利用を容認するものである。",
    points: [
      "3リストの位置付け：推奨（本命）／推奨候補（予備軍）／運用監視（引退間近）。",
      "「互換性維持目的」というキーワードが出たら運用監視暗号リスト。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "3 つのリストの関係。推奨候補から推奨へ、推奨から運用監視へ移る",
        cell: { w: 170, h: 84 },
        nodes: [
          {
            id: "cand",
            label: "推奨候補\n暗号リスト",
            col: 0,
            row: 0,
            note: "今後、推奨に\n載る可能性",
          },
          {
            id: "rec",
            label: "電子政府推奨\n暗号リスト",
            col: 1.6,
            row: 0,
            tone: "ok",
            note: "安全性・実装性能を確認し\n利用を推奨（ウ）",
          },
          {
            id: "mon",
            label: "運用監視\n暗号リスト",
            col: 3.2,
            row: 0,
            tone: "muted",
            note: "互換性維持のためだけに\n利用を容認",
          },
        ],
        edges: [
          { from: "cand", to: "rec", label: "推奨へ" },
          { from: "rec", to: "mon", label: "推奨すべき\n状態でなくなる" },
        ],
      },
      {
        type: "table",
        caption: "CRYPTREC 暗号リストの3つの区分",
        headers: ["リスト", "位置づけ", "目印になる言葉"],
        rows: [
          ["電子政府推奨暗号リスト", "安全性と実装性能が確認され、利用を推奨する", "推奨する"],
          ["推奨候補暗号リスト", "推奨リストに載る可能性がある", "候補"],
          [
            "運用監視暗号リスト",
            "推奨すべき状態ではないが、互換性維持のため容認する",
            "互換性維持",
          ],
        ],
      },
    ],
  },
  {
    source: at(36),
    field: "セキュリティ",
    answer: 1,
    text: "Webサーバのログを分析したところ、Webサーバへの攻撃と思われるHTTPリクエストヘッダーが記録されていた。次のHTTPリクエストヘッダーから推測できる、攻撃者が悪用しようとしていた可能性が高い脆弱性はどれか。ここで、HTTPリクエストヘッダー中の“%20”は空白を意味する。",
    stem: {
      list: {
        title: "〔HTTPリクエストヘッダーの一部〕",
        items: [
          "GET /cgi-bin/submit.cgi?user=;cat%20/etc/passwd HTTP/1.1",
          "Accept: */*",
          "Accept-Language: ja",
          "UA-CPU: x86",
          "Accept-Encoding: gzip, deflate",
          "User-Agent: （省略）",
          "Host: test.example.com",
          "Connection: Keep-Alive",
        ],
      },
    },
    choices: [
      {
        text: "HTTPヘッダーインジェクション（HTTP Response Splitting）",
        note: "改行コードを注入してレスポンスを分割する攻撃。ここでは改行ではなくシェルの区切りが使われている。",
      },
      {
        text: "OSコマンドインジェクション",
        note: "「;」でコマンドを区切り、catコマンドを実行させようとしている。これが正解。",
      },
      {
        text: "SQLインジェクション",
        note: "SQLの断片（' OR や UNION SELECT など）は含まれていない。",
      },
      {
        text: "クロスサイトスクリプティング",
        note: "スクリプトタグやJavaScriptの断片は含まれていない。",
      },
    ],
    explain:
      "リクエストのuserパラメータに「;cat /etc/passwd」が入っている。「;」はシェルでコマンドを区切る文字で、CGIが受け取った値をそのままシェルに渡していると、後続のcatコマンドが実行されてパスワードファイルの内容が読み出される。これがOSコマンドインジェクションである。",
    points: [
      "注入された文字で攻撃を見分ける。「; | ` $( )」ならOSコマンド、「' -- UNION」ならSQL。",
      "対策はシェルを起動する関数を使わないこと。エスケープに頼る対策は漏れが生じやすい。",
    ],
    figure: {
      type: "sequence",
      caption: "OS コマンドインジェクションの成立手順",
      actors: ["攻撃者", "Web サーバ\n（CGI）", "シェル"],
      steps: [
        {
          from: "攻撃者",
          to: "Web サーバ\n（CGI）",
          label: "user=;cat /etc/passwd を送る",
          tone: "ng",
        },
        { from: "Web サーバ\n（CGI）", to: "シェル", label: "入力をそのままコマンドに埋め込む" },
        { over: ["シェル"], note: "「;」の後ろも別の\nコマンドとして実行", tone: "ng" },
        { from: "シェル", to: "Web サーバ\n（CGI）", label: "/etc/passwd の中身", dashed: true },
        {
          from: "Web サーバ\n（CGI）",
          to: "攻撃者",
          label: "応答に中身が載って漏れる",
          dashed: true,
          tone: "ng",
        },
      ],
    },
  },
  {
    source: at(37),
    field: "セキュリティ",
    answer: 1,
    text: "暗号機能を実装したIoT機器における脅威のうち、サイドチャネル攻撃に該当するものはどれか。",
    choices: [
      {
        text: "暗号化関数を線形近似する式を導き、その線形近似式から秘密情報の取得を試みる。",
        note: "線形解読法。暗号アルゴリズムそのものを数学的に解析する手法。",
      },
      {
        text: "機器が発する電磁波を測定することによって秘密情報の取得を試みる。",
        note: "処理に伴う物理的な漏れを観測する。これが正解。",
      },
      {
        text: "二つの平文の差とそれぞれの暗号文の差の関係から、秘密情報の取得を試みる。",
        note: "差分解読法。これも数学的な解析。",
      },
      {
        text: "理論的にあり得る復号鍵の全てを機器に入力して秘密情報の取得を試みる。",
        note: "総当たり攻撃（ブルートフォース）。",
      },
    ],
    explain:
      "サイドチャネル攻撃は、暗号アルゴリズムの数学的な弱点ではなく、機器が処理中に漏らす物理的な情報（消費電力、処理時間、電磁波、動作音など）を測定して鍵を推定する攻撃。電磁波の観測はその典型例である。",
    points: [
      "「物理的な観測」ならサイドチャネル、「式の解析」なら線形・差分解読法。",
      "代表例：タイミング攻撃、電力解析攻撃（SPA／DPA）、電磁波解析、故障利用攻撃。",
    ],
    figure: {
      type: "diagram",
      caption: "サイドチャネル攻撃は、処理中に漏れる物理的な情報から鍵を推定する",
      cell: { w: 150, h: 70 },
      nodes: [
        { id: "pt", label: "平文", col: 0, row: 0 },
        { id: "dev", label: "IoT 機器\n（暗号処理・秘密鍵）", col: 1.6, row: 0, tone: "accent" },
        { id: "ct", label: "暗号文", col: 3.2, row: 0 },
        { id: "em", label: "電磁波", col: 0.8, row: 1.5, shape: "round", tone: "ng" },
        { id: "pw", label: "消費電力", col: 1.6, row: 1.5, shape: "round", tone: "ng" },
        { id: "tm", label: "処理時間", col: 2.4, row: 1.5, shape: "round", tone: "ng" },
        {
          id: "atk",
          label: "攻撃者",
          col: 1.6,
          row: 2.8,
          shape: "actor",
          tone: "ng",
          note: "測定して鍵を推定（イ）",
        },
      ],
      groups: [
        {
          label: "線形・差分解読法が使うのは平文と暗号文（数学的な解析）",
          col: 0.15,
          row: -0.25,
          w: 3.9,
          h: 1.25,
        },
      ],
      edges: [
        { from: "pt", to: "dev" },
        { from: "dev", to: "ct" },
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
    source: at(38),
    field: "セキュリティ",
    answer: 2,
    text: "PKIを構成するOCSPを利用する目的はどれか。",
    choices: [
      {
        text: "誤って破棄してしまった秘密鍵の再発行処理の進捗状況を問い合わせる。",
        note: "秘密鍵は認証局が管理するものではなく、OCSPの用途でもない。",
      },
      {
        text: "デジタル証明書から生成した鍵情報の交換がOCSPクライアントとOCSPレスポンダーの間で失敗した際、認証状態を確認する。",
        note: "OCSPは鍵交換を行わない。",
      },
      {
        text: "デジタル証明書が失効しているかどうかの状態を問い合わせる。",
        note: "OCSP（Online Certificate Status Protocol）の目的そのもの。これが正解。",
      },
      {
        text: "有効期限が切れたデジタル証明書の更新処理の進捗状況を確認する。",
        note: "証明書の更新手続はOCSPの対象外。",
      },
    ],
    explain:
      "OCSPは、デジタル証明書が失効していないかをOCSPレスポンダーにオンラインで問い合わせるプロトコル。CRL（証明書失効リスト）を丸ごとダウンロードする方式に比べ、必要な証明書だけをその場で確認でき、失効情報が新しいという利点がある。",
    points: [
      "失効確認の手段はCRLとOCSPの2つ。OCSPは1件ずつのリアルタイム照会。",
      "OCSPステープリングは、サーバがあらかじめ取得した応答をTLSハンドシェイクで提示する方式。",
    ],
    figure: [
      {
        type: "sequence",
        caption: "OCSP は証明書 1 件の失効状態をその場で問い合わせる",
        actors: ["ブラウザ\n（OCSP クライアント）", "Web サーバ", "OCSP\nレスポンダー"],
        steps: [
          { from: "ブラウザ\n（OCSP クライアント）", to: "Web サーバ", label: "接続する" },
          {
            from: "Web サーバ",
            to: "ブラウザ\n（OCSP クライアント）",
            label: "サーバ証明書",
            dashed: true,
          },
          {
            from: "ブラウザ\n（OCSP クライアント）",
            to: "OCSP\nレスポンダー",
            label: "この証明書は失効している？",
          },
          {
            from: "OCSP\nレスポンダー",
            to: "ブラウザ\n（OCSP クライアント）",
            label: "有効／失効／不明（署名付き）",
            dashed: true,
            tone: "ok",
          },
          { over: ["ブラウザ\n（OCSP クライアント）"], note: "失効していれば\n接続をやめる" },
        ],
      },
      {
        type: "table",
        caption: "証明書の失効確認の2方式",
        headers: ["方式", "確認のしかた", "長所", "短所"],
        rows: [
          [
            "CRL",
            "失効リストを丸ごと取得して照合する",
            "都度の問合せが要らない",
            "リストが大きい。更新までの遅れが出る",
          ],
          [
            "OCSP",
            "証明書1件ずつをレスポンダーへ照会する",
            "通信量が少なく、情報が新しい",
            "レスポンダーが落ちると確認できない",
          ],
        ],
      },
    ],
  },
  {
    source: at(39),
    field: "セキュリティ",
    answer: 2,
    text: "欧米などの企業、組織で行われている“セキュリティクリアランス”の事例はどれか。",
    choices: [
      {
        text: "インターネットと重要な秘密情報を取り扱う組織内ネットワークとを、物理的に分離する。",
        note: "ネットワーク分離（エアギャップ）の例。人ではなく設備の対策。",
      },
      {
        text: "重要な秘密情報へのアクセス権を付与されたアカウントを定期的に調べ、不要な場合は削除する。",
        note: "アカウントの棚卸し。権限管理の運用であって適性評価ではない。",
      },
      {
        text: "重要な秘密情報を取り扱う部署に配属される予定の個人の適性を評価する。",
        note: "人に対する適性評価がセキュリティクリアランス。これが正解。",
      },
      {
        text: "離席時に机の上の重要な秘密情報を含む書類や媒体を片付ける。",
        note: "クリアデスクの例。",
      },
    ],
    explain:
      "セキュリティクリアランスは、機密情報を取り扱う人物について、経歴や信頼性などを調査して適性を評価し、資格を与える制度。設備や運用の対策ではなく「人」を対象にする点が特徴である。",
    points: [
      "クリアランス（clearance）＝適格性の認定。クリアデスクとは別の概念。",
      "日本でも重要経済安保情報の保護及び活用に関する法律で同様の適性評価制度が整備された。",
    ],
    figure: {
      type: "diagram",
      caption:
        "セキュリティクリアランスは「人」の適性を評価して、秘密情報を扱う資格を与える制度。設備や運用の対策とは対象が違う",
      cell: { w: 150, h: 84 },
      nodes: [
        { id: "person", label: "配属予定の個人", col: 0, row: 0.5, shape: "actor" },
        {
          id: "eval",
          label: "適性評価\n（経歴・信頼性の調査）",
          col: 1.6,
          row: 0.5,
          tone: "ok",
          note: "セキュリティ\nクリアランス（ウ）",
        },
        { id: "info", label: "重要な秘密情報", col: 3.3, row: 0.5, shape: "db" },
        { id: "a", label: "ア ネットワークを\n物理的に分離", col: 0, row: 2.25, tone: "muted" },
        { id: "i", label: "イ アカウントの\n棚卸し", col: 1.6, row: 2.25, tone: "muted" },
        { id: "e", label: "エ クリアデスク", col: 3.2, row: 2.25, tone: "muted" },
      ],
      groups: [
        {
          label: "人ではなく、設備や運用の対策",
          col: -0.1,
          row: 1.75,
          w: 4.3,
          h: 1.4,
        },
      ],
      edges: [
        { from: "person", to: "eval" },
        { from: "eval", to: "info", label: "資格を得た人\nだけが扱う" },
      ],
    },
  },
  {
    source: at(40),
    field: "セキュリティ",
    answer: 1,
    text: "ソフトウェアの情報セキュリティ対策のうち、SBOM（Software Bill Of Materials）管理ツールを用いることができるものはどれか。",
    choices: [
      {
        text: "ソフトウェアでの利用者認証に用いるアカウントの一元管理",
        note: "IDおよびアクセス管理（IAM）の領域。",
      },
      {
        text: "ソフトウェアについての脆弱性管理",
        note: "構成部品の一覧と脆弱性情報を突き合わせて影響範囲を特定できる。これが正解。",
      },
      {
        text: "ソフトウェアのソースコードについてのバージョン管理、アクセス制御及び改ざん防止",
        note: "構成管理システムやリポジトリの役割。",
      },
      {
        text: "ソフトウェアのソースコードのバックアップとマルウェア混入防止",
        note: "バックアップやマルウェア対策はSBOMの機能ではない。",
      },
    ],
    explain:
      "SBOMは、製品に含まれるソフトウェア部品（OSSやライブラリ）とそのバージョン、依存関係をまとめた一覧。脆弱性情報が公表されたときに、自社製品のどこに影響するかを即座に突き止められるので、脆弱性管理の基盤として使われる。",
    points: [
      "SBOM＝ソフトウェア部品表。サプライチェーンの透明性を確保する仕組み。",
      "代表的な形式はSPDXとCycloneDX。脆弱性データベースと突き合わせて使う。",
    ],
    figure: {
      type: "diagram",
      caption: "SBOM と公表された脆弱性情報を突き合わせれば、影響する製品がすぐ分かる",
      nodes: [
        { id: "vuln", label: "脆弱性情報の公表\n（部品名と版）", col: 0, row: 0, tone: "ng" },
        { id: "sbom", label: "SBOM（部品表）\n製品ごとの部品と版", col: 0, row: 1.6, shape: "db" },
        { id: "match", label: "突き合わせ", col: 1.8, row: 0.8, shape: "round", tone: "accent" },
        { id: "hit", label: "影響する製品を特定\n→ 更新・回避策", col: 3.5, row: 0.8, tone: "ok" },
      ],
      edges: [
        { from: "vuln", to: "match" },
        { from: "sbom", to: "match" },
        { from: "match", to: "hit" },
      ],
    },
  },
  {
    source: at(41),
    field: "セキュリティ",
    answer: 1,
    text: "cookieにSecure属性を設定しなかったときと比較した、設定したときのWebブラウザの動作として、適切なものはどれか。",
    choices: [
      {
        text: "cookieに設定された有効期間を過ぎると、Webブラウザがcookieを無効であると判断する。",
        note: "Expires／Max-Age属性の働き。",
      },
      {
        text: "URL内のスキームがhttpsのときだけ、Webブラウザからcookieが送出される。",
        note: "Secure属性の定義そのもの。これが正解。",
      },
      {
        text: "WebブラウザがアクセスするURL内のパスとcookieに設定されたパスのプレフィックスが一致するときだけ、Webブラウザからcookieが送出される。",
        note: "Path属性の働き。",
      },
      {
        text: "WebブラウザではJavaScriptによるcookieの読出しが禁止される。",
        note: "HttpOnly属性の働き。",
      },
    ],
    explain:
      "Secure属性を付けたcookieは、HTTPS（暗号化された通信）でのみ送信される。平文のHTTPでは送られないので、通信路上での盗聴によるセッションIDの漏えいを防げる。",
    points: [
      "cookieの主な属性：Secure（HTTPS限定）、HttpOnly（スクリプトから読めない）、SameSite（他サイトからの送信制限）、Path／Domain（送信範囲）、Expires（有効期限）。",
      "Secureは盗聴対策、HttpOnlyはXSSによる窃取対策。狙う脅威が違う。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "Secure 属性の cookie は HTTPS のときだけ送られ、平文の通信には載らない",
        nodes: [
          { id: "br", label: "ブラウザ\n（Secure 付き cookie）", col: 0, row: 0.8 },
          { id: "s1", label: "https:// のページ", col: 3, row: 0, tone: "ok" },
          {
            id: "s2",
            label: "http:// のページ",
            col: 3,
            row: 1.6,
            note: "平文の通信。盗聴されても\ncookie は流れていない",
          },
        ],
        edges: [
          { from: "br", to: "s1", label: "cookie を送る（暗号化）", tone: "ok" },
          { from: "br", to: "s2", label: "cookie を送らない", tone: "ng", blocked: true },
        ],
      },
      {
        type: "table",
        caption: "cookie の属性は、狙う脅威が違う",
        headers: ["属性", "効果", "防ぎたいこと"],
        rows: [
          ["Secure", "HTTPS のときだけ送信する", "通信路での盗聴"],
          ["HttpOnly", "スクリプトから読めなくする", "XSS による窃取"],
          ["SameSite", "他サイトからの送信を制限する", "CSRF"],
          ["Expires／Max-Age", "有効期限を決める", "残り続けることによる悪用"],
        ],
      },
    ],
  },
  {
    source: at(42),
    field: "セキュリティ",
    answer: 1,
    text: "Webアプリケーションソフトウェアの開発におけるOSコマンドインジェクション対策はどれか。",
    choices: [
      {
        text: "SQL文の組立ては全てプレースホルダで実装する。",
        note: "SQLインジェクション対策。",
      },
      {
        text: "シェルを起動できる言語機能を利用した実装を避ける。",
        note: "そもそもシェルを呼ばなければコマンドを注入されない。これが正解。",
      },
      {
        text: "直接メモリにアクセスできる言語機能を利用した実装を避ける。",
        note: "バッファオーバフロー対策。",
      },
      {
        text: "利用者が入力したファイル名にディレクトリが含まれていないかのエラーチェックを実装する。",
        note: "ディレクトリトラバーサル対策。",
      },
    ],
    explain:
      "OSコマンドインジェクションは、利用者の入力がシェルに渡ることで起きる。したがって最も確実な対策は、シェルを起動する関数（system、exec、バッククォートなど）を使わず、シェルを経由せずにプログラムを呼び出すか、外部コマンドの利用自体をやめること。",
    points: [
      "「シェルを呼ばない」が第一の対策。やむを得ない場合はシェルの特殊文字をエスケープする。",
      "攻撃ごとの対策：SQLはプレースホルダ、XSSはエスケープ、トラバーサルはパスの検査。",
    ],
    figure: {
      type: "diagram",
      caption: "シェルを起動しなければ、「;」以降が別のコマンドとして実行されることはない",
      cell: { w: 140, h: 84 },
      nodes: [
        { id: "in", label: "利用者の入力\na.txt; cat /etc/passwd", col: 0, row: 1 },
        { id: "app", label: "Web アプリ", col: 1.7, row: 1 },
        { id: "sh", label: "シェルを起動する\n関数（system など）", col: 3.3, row: 0, tone: "ng" },
        { id: "api", label: "シェルを通さず\n処理を直接呼ぶ", col: 3.3, row: 2, tone: "ok" },
        { id: "r1", label: "「;」以降も\nコマンドとして実行", col: 4.9, row: 0, shape: "text" },
        {
          id: "r2",
          label: "「;」はただの文字\n（ファイル名の一部）",
          col: 4.9,
          row: 2,
          shape: "text",
        },
      ],
      edges: [
        { from: "in", to: "app" },
        { from: "app", to: "sh", tone: "ng", label: "使わない" },
        { from: "app", to: "api", tone: "ok", label: "こちらで実装（イ）" },
        { from: "sh", to: "r1", tone: "ng" },
        { from: "api", to: "r2", tone: "ok" },
      ],
    },
  },
  {
    source: at(43),
    field: "セキュリティ",
    answer: 2,
    text: "VPNで使用されるプロトコルであるIPsec、L2TP、TLSの、OSI基本参照モデルにおける相対的な位置関係はどれか。",
    stem: {
      image: fig(
        "q43-stem",
        918,
        306,
        "上位層から下位層への矢印と、IPsec・L2TP・TLSを積む4通りの組合せA〜Dを示す図",
      ),
    },
    choices: [
      { text: "A", note: "上からIPsec、L2TP、TLSの順。TLSが最下位になっており誤り。" },
      { text: "B", note: "上からIPsec、TLS、L2TPの順。IPsecがTLSより上位になっており誤り。" },
      {
        text: "C",
        note: "上からTLS、IPsec、L2TPの順。層の対応と一致する。これが正解。",
      },
      { text: "D", note: "上からTLS、L2TP、IPsecの順。L2TPとIPsecが逆。" },
    ],
    explain:
      "L2TPはデータリンク層（第2層）のトンネリングプロトコル、IPsecはネットワーク層（第3層）、TLSはトランスポート層より上（第4〜5層付近）で動作する。上位層から並べるとTLS、IPsec、L2TPの順になる。",
    points: [
      "名前が手掛かり。L2TP＝Layer 2 Tunneling Protocol で第2層。",
      "IPsecはIPパケットを保護するので第3層、TLSはTCPの上に乗るのでそれより上位。",
    ],
    figure: {
      type: "diagram",
      caption: "動く層で並べると、上から TLS → IPsec → L2TP（C）",
      cell: { w: 150, h: 60 },
      nodes: [
        { id: "l5", label: "第5〜7層", col: 0.5, row: 0, w: 1.6 },
        { id: "l4", label: "第4層 トランスポート層（TCP）", col: 0.5, row: 1, w: 1.6 },
        { id: "l3", label: "第3層 ネットワーク層（IP）", col: 0.5, row: 2, w: 1.6 },
        { id: "l2", label: "第2層 データリンク層", col: 0.5, row: 3, w: 1.6 },
        { id: "tls", label: "TLS", col: 2.6, row: 0.5, tone: "accent" },
        { id: "ipsec", label: "IPsec", col: 2.6, row: 2, tone: "accent" },
        { id: "l2tp", label: "L2TP", col: 2.6, row: 3, tone: "accent" },
      ],
      edges: [
        { from: "tls", to: "l4", dashed: true, label: "TCP の上で動く" },
        { from: "ipsec", to: "l3", dashed: true, label: "IP パケットを保護" },
        { from: "l2tp", to: "l2", dashed: true, label: "名前のとおり第2層" },
      ],
    },
  },
  {
    source: at(44),
    field: "セキュリティ",
    answer: 2,
    text: "パスワードクラックの対策のうち、ストレッチングに該当するものはどれか。",
    choices: [
      {
        text: "あらかじめ利用者だけが知っている質問と答えをシステムに登録しておき、普段と異なるログイン方法の場合に追加で質問を行う。",
        note: "リスクベース認証の追加認証。",
      },
      {
        text: "一定時間内にパスワードを一定回数誤ったとき、それ以降のログインを試行できないようにする。",
        note: "アカウントロックの説明。",
      },
      {
        text: "パスワードの照合のためのハッシュ値を、パスワードに対してハッシュ化を繰り返して、求める。",
        note: "ハッシュ化を何千回も繰り返すのがストレッチング。これが正解。",
      },
      {
        text: "パスワードの照合のためのハッシュ値を、パスワードに利用者IDごとに異なる文字列を付加してからハッシュ化して、求める。",
        note: "ソルトの説明。",
      },
    ],
    explain:
      "ストレッチングは、パスワードのハッシュ化を数千〜数十万回繰り返して1回の照合に掛かる時間を意図的に長くする手法。総当たりや辞書攻撃に必要な時間が回数分だけ増えるので、攻撃コストを引き上げられる。",
    points: [
      "ソルト＝同じパスワードでも違うハッシュにする（レインボーテーブル対策）。",
      "ストレッチング＝1回の計算を重くする（総当たり対策）。両方を併用するのが基本。",
    ],
    figure: {
      type: "diagram",
      caption: "ストレッチングはハッシュ化を何度も繰り返し、1 回の照合を重くする",
      cell: { w: 115, h: 70 },
      nodes: [
        { id: "pw", label: "パスワード", col: 0, row: 0 },
        { id: "salt", label: "ソルト\n（利用者ごとに違う）", col: 0, row: 1.3 },
        { id: "h1", label: "ハッシュ", col: 1.5, row: 0.65, shape: "round" },
        { id: "h2", label: "ハッシュ", col: 2.5, row: 0.65, shape: "round" },
        { id: "dots", label: "…", col: 3.2, row: 0.65, shape: "text" },
        { id: "hn", label: "ハッシュ", col: 3.9, row: 0.65, shape: "round" },
        { id: "out", label: "保存する\nハッシュ値", col: 5.1, row: 0.65, shape: "db" },
      ],
      groups: [
        {
          label: "ストレッチング：数千〜数十万回くり返す（ウ）",
          col: 1.45,
          row: 0.5,
          w: 3.5,
          h: 1.05,
          tone: "ok",
        },
      ],
      edges: [
        { from: "pw", to: "h1" },
        { from: "salt", to: "h1" },
        { from: "h1", to: "h2" },
        { from: "h2", to: "dots" },
        { from: "dots", to: "hn" },
        { from: "hn", to: "out" },
      ],
    },
  },
  {
    source: at(45),
    field: "開発技術",
    answer: 0,
    text: "デザインレビューの目的はどれか。",
    choices: [
      {
        text: "設計工程内で、設計工程の成果物の問題点を発見する。",
        note: "設計の誤りを後工程に持ち越さないために、その工程内で行う。これが正解。",
      },
      {
        text: "品質保証部門が、全成果物の出荷の可否を判定する。",
        note: "出荷判定会議などの話で、設計工程のレビューではない。",
      },
      {
        text: "品質保証部門によるプログラムのサンプリング検査によって、設計者では気付かない品質上の問題点を発見する。",
        note: "プログラムの抜取り検査。対象が設計成果物ではない。",
      },
      {
        text: "プロジェクトマネジメントのプロセス上の問題点を発見する。",
        note: "マネジメントレビューやプロセス監査の目的。",
      },
    ],
    explain:
      "デザインレビューは、設計書などの設計工程の成果物を関係者が持ち寄って検討し、誤りや漏れをその工程のうちに見つける活動。欠陥は後工程で見つかるほど修正コストが増えるので、上流で摘み取ることが目的になる。",
    points: [
      "レビューは「工程内で成果物の欠陥を見つける」活動。テストは動かして確認する活動。",
      "欠陥の修正コストは工程が進むほど跳ね上がる。上流での検出が費用対効果が高い。",
    ],
    figure: {
      type: "chart",
      caption:
        "欠陥は後の工程で見つかるほど直すコストが大きい。デザインレビューは設計工程のうちに見つける（模式図）",
      x: {
        label: "欠陥を見つけた工程",
        min: 0.5,
        max: 5.5,
        ticks: [1, 2, 3, 4, 5],
        tickLabels: ["要件定義", "設計", "製造", "テスト", "運用"],
      },
      y: { label: "修正に掛かるコスト", min: 0, max: 10 },
      series: [
        {
          label: "修正コスト",
          kind: "bar",
          points: [
            [1, 0.6],
            [2, 1],
            [3, 2],
            [4, 4.5],
            [5, 9],
          ],
        },
      ],
      marks: [{ x: 2, y: 1, label: "ここで見つける", place: "above" }],
    },
  },
  {
    source: at(46),
    field: "開発技術",
    answer: 0,
    text: "システムをバージョンアップするとき、システムの稼働環境を二つ用意しておき、一方の環境で現バージョンのシステムを稼働させた状態のままで他方の環境のシステムをバージョンアップし、ロードバランサーなどを使って稼働環境を切り替える。これによって、切替えに伴うシステムのダウンタイムを短くするとともに、バージョンアップしたシステムで不具合が発生したときには、元のバージョンに切り戻す時間を短くすることができる。この手法を何というか。",
    choices: [
      {
        text: "ブルーグリーンデプロイメント",
        note: "本番環境を2系統用意して切り替える手法。これが正解。",
      },
      {
        text: "ホットスタンバイ",
        note: "待機系を動かしたまま備える冗長構成。可用性の仕組みであって配置の手法ではない。",
      },
      {
        text: "ホットスワップ",
        note: "電源を入れたまま部品を交換するハードウェアの機能。",
      },
      {
        text: "ローリングアップデート",
        note: "サーバを1台ずつ順番に更新する手法。2環境を切り替えるわけではない。",
      },
    ],
    explain:
      "ブルーグリーンデプロイメントは、現行（ブルー）と新版（グリーン）の2つの本番環境を用意し、新版の準備が整ったらロードバランサーで振り向け先を切り替える手法。切替えが一瞬で済み、問題が起きても元の環境に戻すだけで切り戻せる。",
    points: [
      "ブルーグリーン＝環境ごと切り替える。切戻しが速いのが最大の利点。",
      "ローリングアップデートは台数を分けて順次更新するので、新旧が一時的に混在する。",
    ],
    figure: {
      type: "diagram",
      caption: "ブルーグリーンデプロイメント。振り向け先を切り替えるだけで移行でき、戻すのも一瞬",
      nodes: [
        { id: "user", label: "利用者", col: 0, row: 1, shape: "actor" },
        { id: "lb", label: "ロード\nバランサー", col: 1.4, row: 1, tone: "accent" },
        { id: "blue", label: "ブルー環境\n現行版", col: 3.2, row: 0 },
        { id: "green", label: "グリーン環境\n新版", col: 3.2, row: 2, tone: "ok" },
      ],
      edges: [
        { from: "user", to: "lb" },
        { from: "lb", to: "green", label: "切り替えて振り向ける", tone: "ok" },
        { from: "lb", to: "blue", label: "不具合時はこちらへ戻す", dashed: true },
      ],
    },
  },
  {
    source: at(47),
    field: "開発技術",
    answer: 1,
    text: "ソフトウェアの保守性を定量評価するときに使用する指標として、適切なものはどれか。",
    choices: [
      {
        text: "（運用期間中に発生した不具合件数）÷（プログラムの規模）",
        note: "不具合密度で、信頼性の指標。",
      },
      {
        text: "（適正規模の基準を満たすプログラムの数）÷（プログラムの総数）",
        note: "適正な大きさに分割できている割合。読みやすさ・直しやすさを表す。これが正解。",
      },
      {
        text: "（テスト実施済みの分岐の数）÷（プログラムの総分岐数）",
        note: "分岐網羅率で、テストの十分性の指標。",
      },
      {
        text: "（プログラムの推定総エラー数）−（摘出エラー数）",
        note: "残存エラー数の推定で、信頼性の指標。",
      },
    ],
    explain:
      "保守性は、修正や機能追加のしやすさを表す品質特性。1本のプログラムが大きすぎると理解や修正の負担が増えるので、モジュールが適正な規模に収まっている割合は保守性の代理指標になる。不具合件数や残存エラー数は信頼性、分岐網羅率はテストの十分性の指標である。",
    points: [
      "品質特性ごとに指標が違う。信頼性＝不具合密度、保守性＝構造の指標、テスト＝網羅率。",
      "規模以外の保守性指標には、循環的複雑度や結合度・凝集度などがある。",
    ],
    figure: {
      type: "table",
      caption: "品質特性ごとに測る指標が違う",
      headers: ["品質特性", "指標の例", "測っていること"],
      rows: [
        [
          "保守性",
          "モジュールが適正な規模に収まっている割合、循環的複雑度、結合度・凝集度",
          "直しやすさ",
        ],
        ["信頼性", "不具合件数、残存エラー数、不具合密度", "落ちにくさ"],
        ["テストの十分性", "命令網羅率、分岐網羅率", "どこまで試したか"],
      ],
    },
  },
  {
    source: at(48),
    field: "開発技術",
    answer: 3,
    text: "XP（Extreme Programming）のプラクティスの一つであるものはどれか。",
    choices: [
      { text: "構造化プログラミング", note: "順次・選択・反復で構成する古典的な設計技法。" },
      {
        text: "コンポーネント指向プログラミング",
        note: "部品を組み合わせて開発する考え方。XPのプラクティスではない。",
      },
      {
        text: "ビジュアルプログラミング",
        note: "図形要素でプログラムを組み立てる方式。",
      },
      {
        text: "ペアプログラミング",
        note: "2人1組でコードを書くXPの代表的なプラクティス。これが正解。",
      },
    ],
    explain:
      "XPは、少人数のチームで短い反復を回すアジャイル開発手法。ペアプログラミング、テスト駆動開発、リファクタリング、継続的インテグレーション、小さなリリース、共同所有などのプラクティスを組み合わせる。",
    points: [
      "XPのプラクティスは「ペアプログラミング」「テスト駆動開発」「リファクタリング」が頻出。",
      "構造化プログラミングやコンポーネント指向は、XP以前からある一般的な設計の考え方。",
    ],
    figure: {
      type: "diagram",
      caption:
        "ペアプログラミングは 2 人 1 組で 1 つのコードを書く XP のプラクティス。ほかの選択肢は XP に限らない一般の考え方",
      cell: { w: 150, h: 70 },
      nodes: [
        { id: "d", label: "書く人", col: 0, row: 0.6, shape: "actor" },
        { id: "n", label: "見る人", col: 1.1, row: 0.6, shape: "actor" },
        {
          id: "pp",
          label: "ペアプログラミング（エ）\n2 人 1 組で 1 つのコードを書く",
          col: 0.55,
          row: 1.9,
          tone: "ok",
        },
        { id: "tdd", label: "テスト駆動開発", col: 2.5, row: 0.6 },
        { id: "ref", label: "リファクタリング", col: 3.8, row: 0.6 },
        { id: "ci", label: "継続的\nインテグレーション", col: 2.5, row: 1.9 },
        { id: "rel", label: "小さなリリース", col: 3.8, row: 1.9 },
        { id: "a", label: "ア 構造化プログラミング", col: 0.4, row: 3.55, tone: "muted" },
        { id: "i", label: "イ コンポーネント指向", col: 2, row: 3.55, tone: "muted" },
        { id: "u", label: "ウ ビジュアルプログラミング", col: 3.7, row: 3.55, tone: "muted" },
      ],
      groups: [
        { label: "XP のプラクティス（例）", col: 0.2, row: 0.35, w: 4.75, h: 2.55, tone: "ok" },
        {
          label: "XP のプラクティスではない（一般的な設計・開発の考え方）",
          col: 0.2,
          row: 2.95,
          w: 4.75,
          h: 1.5,
        },
      ],
      edges: [
        { from: "d", to: "pp", arrow: "none" },
        { from: "n", to: "pp", arrow: "none" },
      ],
    },
  },
  {
    source: at(49),
    field: "開発技術",
    answer: 2,
    text: "分散システムの脆弱性を実験によって発見する手法であるカオスエンジニアリングには、五つの原則がある。この原則のうちの三つは、“定常状態における振る舞いの仮説を立てる”、“実世界の事象を多様化させる”、“継続的に実行できるよう実験を自動化する”である。あと二つの原則の組みはどれか。",
    choices: [
      {
        text: "“開発環境で実験を行う”、“影響範囲を局所化する”",
        note: "開発環境では本番特有の負荷や構成を再現できない。原則は本番環境での実験。",
      },
      {
        text: "“開発環境で実験を行う”、“影響範囲を広く捉える”",
        note: "環境も影響範囲の扱いも原則と逆。",
      },
      {
        text: "“本番環境で実験を行う”、“影響範囲を局所化する”",
        note: "本番で実験しつつ、被害が広がらないように抑える。これが正解。",
      },
      {
        text: "“本番環境で実験を行う”、“影響範囲を広く捉える”",
        note: "環境は正しいが、影響を広げるのは原則と逆。",
      },
    ],
    explain:
      "カオスエンジニアリングは、本番環境にあえて障害を注入してシステムの耐性を確かめる手法。実際の利用者トラフィックの下でなければ本当の弱点は見えないので本番環境で実験するが、利用者への被害を抑えるため影響範囲（ブラストラジウス）を最小限に抑えることが原則になっている。",
    points: [
      "5原則：定常状態の仮説／実世界の事象の多様化／本番環境での実験／実験の自動化／影響範囲の局所化。",
      "「本番で行う」と「被害を抑える」は一見矛盾するが、両立させるのがこの手法の要点。",
    ],
    figure: {
      type: "quadrant",
      caption: "残り 2 つの原則の組合せ。本番環境で実験し、影響範囲は局所化する",
      x: { label: "実験する環境", low: "開発環境", high: "本番環境" },
      y: { label: "影響範囲", low: "局所化する", high: "広く捉える" },
      cells: [
        { title: "イ", note: "開発環境で、影響を広く捉える。環境も影響範囲も原則と逆" },
        { title: "エ", note: "本番環境は正しいが、影響を広げるのは原則と逆" },
        { title: "ア", note: "影響の局所化は正しいが、開発環境では本番特有の弱点が見えない" },
        {
          title: "ウ（原則どおり）",
          note: "本番の利用者トラフィックの下で実験しつつ、被害が広がらないよう抑える",
          tone: "ok",
        },
      ],
    },
  },
  {
    source: at(50),
    field: "開発技術",
    answer: 1,
    text: "スクラムにおいて繰り返し実行するイベントのうち、ステークホルダに作業の結果をプレゼンテーションして、プロダクトゴールに対する進捗について話し合い、必要に応じてスコープを調整するイベントはどれか。",
    choices: [
      {
        text: "スプリントプランニング",
        note: "スプリントの開始時に、何をどう作るかを計画するイベント。",
      },
      {
        text: "スプリントレビュー",
        note: "スプリントの成果をステークホルダに示し、今後の方向を話し合う。これが正解。",
      },
      {
        text: "デイリースクラム",
        note: "開発者が毎日15分行う、当日の計画を合わせるイベント。",
      },
      {
        text: "レトロスペクティブ",
        note: "スプリントの進め方そのものを振り返り、改善策を決めるイベント。",
      },
    ],
    explain:
      "スプリントレビューは、スプリントの終盤にステークホルダを招いて成果物（インクリメント）を確認してもらい、得られた意見を踏まえてプロダクトバックログを調整する場。プロダクトそのものを検査するイベントである。",
    points: [
      "スプリントレビュー＝成果物（プロダクト）の検査、レトロスペクティブ＝プロセスの検査。",
      "ステークホルダが参加するのはスプリントレビュー。レトロスペクティブはスクラムチームだけ。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "スクラムのイベントの流れ。ステークホルダが加わるのはスプリントレビュー",
        cell: { w: 140, h: 84 },
        nodes: [
          { id: "plan", label: "スプリント\nプランニング", col: 0, row: 1, shape: "round" },
          { id: "daily", label: "デイリー\nスクラム", col: 1.5, row: 1, shape: "round" },
          {
            id: "review",
            label: "スプリント\nレビュー",
            col: 3,
            row: 1,
            shape: "round",
            tone: "ok",
          },
          { id: "retro", label: "レトロ\nスペクティブ", col: 4.5, row: 1, shape: "round" },
          { id: "sh", label: "ステークホルダ", col: 3, row: -0.2, shape: "actor" },
        ],
        edges: [
          { from: "plan", to: "daily" },
          { from: "daily", to: "daily", label: "毎日" },
          { from: "daily", to: "review" },
          { from: "review", to: "retro" },
          {
            from: "retro",
            to: "plan",
            via: [
              [4.5, 2.1],
              [0, 2.1],
            ],
            dashed: true,
            label: "次のスプリントへ",
          },
          { from: "review", to: "sh", arrow: "both", label: "成果を見せ、意見をもらう" },
        ],
      },
      {
        type: "table",
        caption: "何を検査する場かで見分ける",
        headers: ["イベント", "検査するもの", "参加者"],
        rows: [
          ["スプリントレビュー", "成果物（インクリメント）", "スクラムチーム＋ステークホルダ"],
          ["スプリントレトロスペクティブ", "進め方（プロセス）", "スクラムチームだけ"],
          ["デイリースクラム", "当日の計画と障害", "開発者"],
        ],
      },
    ],
  },
  {
    source: at(51),
    field: "プロジェクトマネジメント",
    answer: 3,
    text: "プロジェクトマネジメントにおける“プロジェクト憲章”の説明はどれか。",
    choices: [
      {
        text: "プロジェクトの実行、監視、管理の方法を規定するために、スケジュール、リスクなどに関するマネジメントの役割や責任などを記した文書",
        note: "プロジェクトマネジメント計画書の説明。",
      },
      {
        text: "プロジェクトのスコープを定義するために、プロジェクトの目標、成果物、要求事項及び境界を記した文書",
        note: "プロジェクトスコープ記述書の説明。",
      },
      {
        text: "プロジェクトの目標を達成し、必要な成果物を作成するために、プロジェクトで実行する作業を階層構造で記した文書",
        note: "WBS（作業分解構成図）の説明。",
      },
      {
        text: "プロジェクトを正式に認可するために、ビジネスニーズ、目標、成果物、プロジェクトマネージャ、及びプロジェクトマネージャの責任・権限を記した文書",
        note: "プロジェクト憲章の定義そのもの。これが正解。",
      },
    ],
    explain:
      "プロジェクト憲章は、プロジェクトの立上げ時にスポンサーが発行し、プロジェクトの存在を正式に認可する文書。プロジェクトマネージャを任命し、その権限を明示することで、組織の資源を使える根拠になる。",
    points: [
      "憲章＝立上げで作る認可文書。計画書やスコープ記述書はその後の計画プロセスで作る。",
      "「プロジェクトマネージャの任命と権限付与」が書かれていれば憲章と判断してよい。",
    ],
    figure: {
      type: "diagram",
      caption: "憲章は立上げでスポンサーが発行し、計画の文書はその後に作る",
      nodes: [
        { id: "sp", label: "スポンサー", col: 0, row: 1, shape: "actor" },
        {
          id: "ch",
          label: "プロジェクト憲章",
          col: 1.4,
          row: 1,
          tone: "ok",
          note: "正式な認可\nPM の任命と権限（エ）",
        },
        {
          id: "pmp",
          label: "プロジェクト\nマネジメント計画書",
          col: 3.1,
          row: 0.2,
          note: "進め方の全体像（ア）",
        },
        {
          id: "scope",
          label: "スコープ記述書",
          col: 3.1,
          row: 1.8,
          note: "成果物と作業範囲（イ）",
        },
        { id: "wbs", label: "WBS", col: 4.6, row: 1.8, note: "作業の階層（ウ）" },
      ],
      groups: [
        { label: "立上げ", col: 0.15, row: 0.05, w: 2.5, h: 2.8 },
        { label: "計画", col: 3, row: 0.05, w: 2.5, h: 2.8 },
      ],
      edges: [
        { from: "sp", to: "ch", label: "発行" },
        { from: "ch", to: "pmp" },
        { from: "ch", to: "scope" },
        { from: "scope", to: "wbs", label: "分解" },
      ],
    },
  },
  {
    source: at(52),
    field: "プロジェクトマネジメント",
    answer: 1,
    text: "EVMを使用してマネジメントをしているプロジェクトで、進捗に関する指標値は次のとおりであった。このプロジェクトに対する適切な評価と対策はどれか。",
    stem: {
      list: {
        title: "〔進捗に関する指標値〕",
        items: [
          "CPI（コスト効率指数）：0.9",
          "SPI（スケジュール効率指数）：1.1",
          "BAC（完成時総予算）に基づくTCPI（残作業効率指数）：1.2",
        ],
      },
    },
    choices: [
      {
        text: "コストが予算を超えているが、スケジュールには余裕があり、残作業のコスト効率を計画よりも上げる必要はないので、CPIに基づいて完成までに必要なコストを予測する。",
        note: "TCPIが1.2なので、残作業では計画以上の効率が求められている。",
      },
      {
        text: "コストが予算を超えているので、完成時総予算を超過するおそれがあるが、スケジュールには余裕があるので、残作業のコスト効率を上げる対策を検討するか、コンティンジェンシー予備費の使用を検討する。",
        note: "CPI＜1、SPI＞1、TCPI＞1の3つと整合する。これが正解。",
      },
      {
        text: "コストには余裕があるが、スケジュールが予定より遅れており、残作業のコスト効率を計画よりも上げる必要があるので、ファストトラッキングなどを用いたスケジュール短縮を検討するとともに、コンティンジェンシー予備費の使用を検討する。",
        note: "CPIとSPIの読みが逆。コストが超過しスケジュールは進んでいる。",
      },
      {
        text: "コストには余裕があるので、残作業のコスト効率を計画よりも上げる必要はないが、スケジュールが予定より遅れているので、クラッシングなどを用いたスケジュール短縮を検討する。",
        note: "3つの指標のいずれとも合わない。",
      },
    ],
    explain:
      "CPI＝0.9＜1はコスト効率が計画を下回っている、つまり予算を超過している状態。SPI＝1.1＞1はスケジュールが計画より進んでいる状態。TCPI＝1.2＞1は、完成時総予算内に収めるには残作業を計画より2割高い効率でこなす必要があることを示す。したがって、残作業の効率改善か予備費の使用を検討することになる。",
    points: [
      "CPI＝EV／AC、SPI＝EV／PV。どちらも1未満なら悪化、1超なら良好。",
      "TCPI＞1は「残りをこれまで以上に効率よくやらないと予算に収まらない」という警告。",
    ],
    figure: [
      {
        type: "chart",
        caption:
          "EV が PV を上回る（SPI＞1、進んでいる）一方、AC が EV を上回る（CPI＜1、予算超過）",
        x: { label: "時間", min: 0, max: 6 },
        y: { label: "金額", min: 0, max: 140 },
        series: [
          {
            label: "PV（計画価値）",
            points: [
              [0, 0],
              [5, 100],
            ],
          },
          {
            label: "EV（出来高）",
            points: [
              [0, 0],
              [5, 110],
            ],
          },
          {
            label: "AC（実コスト）",
            points: [
              [0, 0],
              [5, 122.2],
            ],
          },
        ],
        guides: [{ x: 5, label: "現在" }],
      },
      {
        type: "calc",
        caption: "EVM の指標の読み方（1 を境に良し悪しが変わる）",
        lines: [
          { expr: "CPI ＝ EV ／ AC ＝ 0.9 ＜ 1", note: "コスト効率が計画を下回る＝予算超過" },
          { expr: "SPI ＝ EV ／ PV ＝ 1.1 ＞ 1", note: "スケジュールは計画より進んでいる" },
          { expr: "TCPI ＝ 1.2 ＞ 1", note: "残作業を計画より2割高い効率でこなす必要がある" },
          { expr: "取るべき手", note: "残作業の効率改善か、予備費の使用を検討する" },
        ],
      },
    ],
  },
  {
    source: at(53),
    field: "プロジェクトマネジメント",
    answer: 3,
    text: "プロジェクトの期間を短縮する方法のうち、クラッシングに該当するものはどれか。",
    choices: [
      {
        text: "作業の前後関係を組み直し、実施する順番を変える。",
        note: "順序の見直しであって、資源の投入ではない。",
      },
      {
        text: "作業を分析し、同時に実施できる部分を複数の作業に分割し、並行して実施する。",
        note: "先行作業の完了を待たず次の作業を始めるのがファストトラッキング。作業自体を短くするクラッシングとは違う。",
      },
      {
        text: "先行作業の一部の成果物が完成した時点で、後続作業を開始する。",
        note: "これもファストトラッキング（作業の重ね合わせ）。",
      },
      {
        text: "プロジェクトの外部から要員を調達し、クリティカルパス上の作業に投入する。",
        note: "資源を追加投入して期間を縮める。これが正解。",
      },
    ],
    explain:
      "クラッシングは、要員や設備などの資源を追加投入して作業期間を短縮する方法。コストの増加と引換えに期間を縮める。一方のファストトラッキングは、本来は順番に行う作業を並行させる方法で、手戻りのリスクが増える。",
    points: [
      "クラッシング＝金（資源）で時間を買う。ファストトラッキング＝リスクで時間を買う。",
      "どちらもクリティカルパス上の作業に適用しないと全体の期間は縮まらない。",
    ],
    figure: {
      type: "timeline",
      caption: "クラッシングは資源を足して作業を短くし、ファストトラッキングは作業を重ねる",
      span: 8,
      unit: "週",
      groups: [
        {
          label: "元の計画",
          note: "クリティカルパス上に A → B",
          tracks: [
            { label: "作業 A", bars: [{ start: 0, length: 4, label: "A", tone: 1 }] },
            { label: "作業 B", bars: [{ start: 4, length: 4, label: "B", tone: 2 }] },
          ],
        },
        {
          label: "クラッシング（エ）",
          verdict: "ok",
          note: "外部から要員を足して B を短くする。コストが増える",
          tracks: [
            { label: "作業 A", bars: [{ start: 0, length: 4, label: "A", tone: 1 }] },
            { label: "作業 B", bars: [{ start: 4, length: 2, label: "B＋要員", tone: 2 }] },
          ],
        },
        {
          label: "ファストトラッキング（イ・ウ）",
          note: "B を A の途中から並行させる。手戻りのリスクが増える",
          tracks: [
            { label: "作業 A", bars: [{ start: 0, length: 4, label: "A", tone: 1 }] },
            { label: "作業 B", bars: [{ start: 2, length: 4, label: "B", tone: 2 }] },
          ],
        },
      ],
    },
  },
  {
    source: at(54),
    field: "プロジェクトマネジメント",
    answer: 2,
    text: "あるシステム開発プロジェクトのシステムテストにおけるテスト密度及び欠陥密度の値は、図に示した領域①〜領域④のうち、領域④の範囲内であった。品質管理基準に照らして評価すると、行うべき活動として最も適切なものはどれか。ここで、このプロジェクトの品質管理基準では、定量評価の基準として、表に従ってテスト密度及び欠陥密度の基準値を設定した上で、テスト密度は基準値の80％以上であること、かつ、欠陥密度は基準値の80％以上120％未満であることと定めている。",
    stem: {
      table: {
        caption: "品質指標と基準値",
        headers: ["品質指標", "算出方法", "基準値"],
        rows: [
          ["テスト密度", "テストケース数（件）÷ システムの規模（KLOC）", "20（件／KLOC）"],
          ["欠陥密度", "検出欠陥数（件）÷ システムの規模（KLOC）", "0.1（件／KLOC）"],
        ],
      },
      image: fig(
        "q54-stem",
        746,
        527,
        "横軸テスト密度16、縦軸欠陥密度0.08と0.12で区切った領域①〜④を示すグラフ",
      ),
    },
    choices: [
      {
        text: "欠陥密度は基準を満たしているが、システムの品質に問題がないか、欠陥の妥当性を確認する。",
        note: "欠陥密度は0.08未満で基準の下限を下回っており、満たしていない。",
      },
      {
        text: "システムの欠陥が多いので、検出した欠陥の原因を分析した上で、システムの品質改善に取り組む。",
        note: "欠陥密度が上限を超えた領域②の場合の対応。",
      },
      {
        text: "システムの欠陥を十分に検出できていない懸念があるので、テストの観点に漏れがないかなど、テストケースの妥当性を確認する。",
        note: "テスト量は足りているのに欠陥が少なすぎる状態への対応。これが正解。",
      },
      {
        text: "テスト密度が不足しているので、システムの規模に見合うテストケース数以上となるように、テストケースを追加する。",
        note: "テスト密度が16未満の領域①の場合の対応。",
      },
    ],
    explain:
      "基準値はテスト密度20、欠陥密度0.1。テスト密度の下限は20×80％＝16、欠陥密度の範囲は0.1×80％＝0.08以上0.1×120％＝0.12未満である。領域④はテスト密度が16以上で欠陥密度が0.08未満なので、テストは十分に実施したのに欠陥がほとんど出ていない状態。テストの観点自体が漏れている可能性を疑い、テストケースの妥当性を確認する。",
    points: [
      "図の16、0.08、0.12はいずれも基準値に80％・120％を掛けた値。まず対応を確かめる。",
      "テスト密度が足りない→ケースを追加、欠陥が多すぎる→品質改善、欠陥が少なすぎる→ケースの妥当性確認。",
    ],
    figure: [
      {
        type: "chart",
        caption: "領域ごとに取るべき活動。④はテストを十分にしたのに欠陥が少なすぎる",
        x: { label: "テスト密度（件／KLOC）", min: 0, max: 30, ticks: [0, 16] },
        y: { label: "欠陥密度（件／KLOC）", min: 0, max: 0.2, ticks: [0, 0.08, 0.12] },
        series: [],
        areas: [
          {
            points: [
              [0, 0],
              [16, 0],
              [16, 0.2],
              [0, 0.2],
            ],
            label: "① テスト不足\n→ ケースを追加（エ）",
            tone: "muted",
          },
          {
            points: [
              [16, 0.12],
              [30, 0.12],
              [30, 0.2],
              [16, 0.2],
            ],
            label: "② 欠陥が多い\n→ 品質改善（イ）",
            tone: "muted",
          },
          {
            points: [
              [16, 0.08],
              [30, 0.08],
              [30, 0.12],
              [16, 0.12],
            ],
            label: "③ 基準を満たす",
            tone: "ok",
          },
          {
            points: [
              [16, 0],
              [30, 0],
              [30, 0.08],
              [16, 0.08],
            ],
            label: "④ 欠陥が少なすぎる\n→ ケースの妥当性を確認（ウ）",
            tone: "accent",
          },
        ],
      },
      {
        type: "calc",
        caption: "基準値から境界線を求める",
        lines: [
          { expr: "テスト密度の下限 ＝ 20 × 80％ ＝ 16", note: "図の縦の破線" },
          { expr: "欠陥密度の下限 ＝ 0.1 × 80％ ＝ 0.08", note: "図の下の横破線" },
          { expr: "欠陥密度の上限 ＝ 0.1 × 120％ ＝ 0.12", note: "図の上の横破線" },
          { expr: "領域④ ＝ テスト密度は十分、欠陥密度が下限未満", note: "テストケースを疑う" },
        ],
      },
    ],
  },
  {
    source: at(55),
    field: "サービスマネジメント",
    answer: 1,
    text: "あるサービスでは〔サービス可用性のSLA〕に基づき、サービス可用性の目標値の遵守状況を月ごとに測定して評価している。ある月の実績値は99.3％だった。この月にサービス可用性の目標値を達成するためには、サービス停止時間は、最低、何時間少なければよかったか。",
    stem: {
      list: {
        title: "〔サービス可用性のSLA〕",
        items: [
          "サービス可用性の目標値：99.5％以上",
          "サービス提供時間帯：7時〜22時",
          "サービス提供日数：20日／月",
        ],
      },
    },
    choices: [
      { text: "0.4", note: "提供時間を1日あたりで計算するなど、母数を取り違えた値。" },
      { text: "0.6", note: "300時間×(99.5％−99.3％)＝0.6時間。これが正解。" },
      { text: "1.3", note: "計算の根拠が合わない。" },
      { text: "1.95", note: "提供時間を24時間×月日数などで計算した場合の値。" },
    ],
    explain:
      "サービス提供時間は1日15時間（7時〜22時）×20日＝300時間。実績99.3％なら停止時間は300×0.7％＝2.1時間、目標99.5％なら300×0.5％＝1.5時間まで許される。差は2.1−1.5＝0.6時間なので、停止時間が0.6時間少なければ目標を達成できた。",
    points: [
      "可用性の母数は「サービス提供時間帯」。24時間×日数ではない点に注意する。",
      "停止時間の差＝提供時間×（目標可用性−実績可用性）と、直接求めてもよい。",
    ],
    figure: [
      {
        type: "chart",
        caption:
          "提供時間 300 時間のうち停止が 1.5 時間までなら可用性 99.5％。実績の停止 2.1 時間より 0.6 時間少なければよかった",
        x: {
          label: "月の停止時間（時間）",
          min: 0,
          max: 3,
          ticks: [0, 1.5, 2.1, 3],
        },
        y: {
          label: "可用性（％）＝ (300 − 停止時間) ÷ 300 × 100",
          min: 99,
          max: 100,
          ticks: [99, 99.3, 99.5, 100],
        },
        series: [
          {
            label: "",
            points: [
              [0, 100],
              [0.9, 99.7],
              [3, 99],
            ],
          },
        ],
        guides: [{ y: 99.5, label: "目標 99.5％" }],
        marks: [
          { x: 1.5, y: 99.5, label: "目標ちょうど：停止 1.5 時間", place: "right" },
          { x: 2.1, y: 99.3, label: "実績：停止 2.1 時間", place: "right" },
        ],
        areas: [
          {
            points: [
              [1.5, 99],
              [2.1, 99],
              [2.1, 99.3],
              [1.5, 99.5],
            ],
            label: "0.6 時間（イ）",
            tone: "ok",
            labelAt: [1.8, 99.12],
          },
        ],
      },
      {
        type: "calc",
        caption: "不足していた停止時間",
        lines: [
          { expr: "15 時間 × 20 日 ＝ 300 時間", note: "月間のサービス提供時間" },
          { expr: "300 × 0.7％ ＝ 2.1 時間", note: "実績99.3％のときの停止時間" },
          { expr: "300 × 0.5％ ＝ 1.5 時間", note: "目標99.5％で許される停止時間" },
          { expr: "2.1 − 1.5 ＝ 0.6 時間", note: "選択肢 イ" },
        ],
      },
    ],
  },
  {
    source: at(56, "選択肢の表を1行ずつの記述に変更"),
    field: "サービスマネジメント",
    answer: 2,
    text: "A社は、自社がオンプレミスで運用している業務システムを、クラウドサービスへ段階的に移行する。段階的移行では、初めにネットワークとサーバをIaaSに移行し、次に全てのミドルウェアをPaaSに移行する。A社が行っているシステム運用作業のうち、この移行によって不要となるシステム運用作業の組合せはどれか。",
    stem: {
      list: {
        title: "〔A社が行っているシステム運用作業〕",
        items: [
          "① 業務システムのバッチ処理のジョブ監視",
          "② 物理サーバの起動、停止のオペレーション",
          "③ ハードウェアの異常を警告する保守ランプの目視監視",
          "④ ミドルウェアへのパッチ適用",
        ],
      },
    },
    choices: [
      {
        text: "IaaSへの移行によって不要となる作業＝①、PaaSへの移行によって不要となる作業＝②、④",
        note: "①のジョブ監視は業務システムの運用なので、IaaSでもPaaSでも利用者に残る。",
      },
      {
        text: "IaaSへの移行によって不要となる作業＝①、③、PaaSへの移行によって不要となる作業＝②",
        note: "②の物理サーバ操作はIaaSへの移行時点で不要になる。",
      },
      {
        text: "IaaSへの移行によって不要となる作業＝②、③、PaaSへの移行によって不要となる作業＝④",
        note: "ハードウェア関連はIaaS、ミドルウェア関連はPaaSで事業者側に移る。これが正解。",
      },
      {
        text: "IaaSへの移行によって不要となる作業＝③、PaaSへの移行によって不要となる作業＝②、④",
        note: "②もIaaSへの移行で不要になる。",
      },
    ],
    explain:
      "IaaSではハードウェアと仮想化基盤を事業者が管理するので、物理サーバの起動・停止（②）と保守ランプの目視監視（③）は不要になる。PaaSではさらにOSやミドルウェアまで事業者が管理するので、ミドルウェアへのパッチ適用（④）が不要になる。業務システムのジョブ監視（①）はアプリケーション層の作業で、どちらの形態でも利用者の責任範囲に残る。",
    points: [
      "責任分界点：IaaS＝ハードウェアまで、PaaS＝ミドルウェアまで、SaaS＝アプリケーションまで事業者。",
      "アプリケーションそのものの運用（ジョブ監視やデータ管理）はSaaSにしない限り残る。",
    ],
    figure: {
      type: "diagram",
      caption: "形態ごとの責任分界点。色の付いた層は事業者が管理し、利用者の作業から外れる",
      cell: { w: 150, h: 48 },
      nodes: [
        { id: "onp", label: "オンプレミス", col: 0, row: -0.9, shape: "text" },
        { id: "onp-app", label: "アプリケーション", col: 0, row: 0, w: 1 },
        { id: "onp-mw", label: "ミドルウェア", col: 0, row: 1, w: 1 },
        { id: "onp-os", label: "OS", col: 0, row: 2, w: 1 },
        { id: "onp-virt", label: "仮想化基盤", col: 0, row: 3, w: 1 },
        { id: "onp-hw", label: "ハードウェア", col: 0, row: 4, w: 1 },
        { id: "iaas", label: "IaaS", col: 1, row: -0.9, shape: "text" },
        { id: "iaas-app", label: "アプリケーション", col: 1, row: 0, w: 1 },
        { id: "iaas-mw", label: "ミドルウェア", col: 1, row: 1, w: 1 },
        { id: "iaas-os", label: "OS", col: 1, row: 2, w: 1 },
        { id: "iaas-virt", label: "仮想化基盤", col: 1, row: 3, w: 1, tone: "accent" },
        { id: "iaas-hw", label: "ハードウェア", col: 1, row: 4, w: 1, tone: "accent" },
        { id: "paas", label: "PaaS", col: 2, row: -0.9, shape: "text" },
        { id: "paas-app", label: "アプリケーション", col: 2, row: 0, w: 1 },
        { id: "paas-mw", label: "ミドルウェア", col: 2, row: 1, w: 1, tone: "accent" },
        { id: "paas-os", label: "OS", col: 2, row: 2, w: 1, tone: "accent" },
        { id: "paas-virt", label: "仮想化基盤", col: 2, row: 3, w: 1, tone: "accent" },
        { id: "paas-hw", label: "ハードウェア", col: 2, row: 4, w: 1, tone: "accent" },
        { id: "saas", label: "SaaS", col: 3, row: -0.9, shape: "text" },
        { id: "saas-app", label: "アプリケーション", col: 3, row: 0, w: 1, tone: "accent" },
        { id: "saas-mw", label: "ミドルウェア", col: 3, row: 1, w: 1, tone: "accent" },
        { id: "saas-os", label: "OS", col: 3, row: 2, w: 1, tone: "accent" },
        { id: "saas-virt", label: "仮想化基盤", col: 3, row: 3, w: 1, tone: "accent" },
        { id: "saas-hw", label: "ハードウェア", col: 3, row: 4, w: 1, tone: "accent" },
        { id: "t1", label: "① ジョブ監視\n→ PaaS でも残る", col: 4.05, row: 0, shape: "text" },
        { id: "t4", label: "④ パッチ適用\n→ PaaS で不要", col: 4.05, row: 1, shape: "text" },
        {
          id: "t23",
          label: "②③ 物理サーバの操作・\n保守ランプ → IaaS で不要",
          col: 4.05,
          row: 4,
          shape: "text",
        },
        {
          id: "legend",
          label: "色付き＝事業者が管理　白＝利用者が管理",
          col: 1.5,
          row: 5.1,
          shape: "text",
        },
      ],
    },
  },
  {
    source: at(57),
    field: "サービスマネジメント",
    answer: 0,
    text: "サービスの継続的改善で、改善の達成目標を設定して活動するとき、“サービスの提供やマネジメントの成功に重要な要因”を特定したものを何というか。",
    choices: [
      {
        text: "CSF",
        note: "Critical Success Factor（重要成功要因）。成功のために押さえるべき要因。これが正解。",
      },
      { text: "KGI", note: "Key Goal Indicator。最終的な目標の達成度を測る指標。" },
      { text: "KPI", note: "Key Performance Indicator。CSFの達成度を測る中間指標。" },
      {
        text: "OKR",
        note: "Objectives and Key Results。目標と主要な成果を組にした目標管理の枠組み。",
      },
    ],
    explain:
      "CSFは、目標を達成するうえで決定的に重要な要因のこと。まずKGI（最終目標）を定め、それを達成するために何が鍵になるかをCSFとして特定し、CSFの達成度を測る具体的な数値をKPIとして設定する、という順に組み立てる。",
    points: [
      "KGI＝ゴールの指標、CSF＝ゴールに効く要因、KPI＝CSFを測る指標。",
      "「要因」と書かれていればCSF、「指標」と書かれていればKGIかKPI。",
    ],
    figure: {
      type: "diagram",
      caption: "KGI を決め、効く要因を CSF に、CSF を測る数値を KPI にする",
      nodes: [
        { id: "kgi", label: "KGI\n最終目標の指標", col: 0, row: 0, tone: "accent" },
        { id: "csf", label: "CSF\n成功に決定的な要因", col: 0, row: 1.3, tone: "ok" },
        { id: "kpi", label: "KPI\nCSF を測る指標", col: 0, row: 2.6 },
        {
          id: "e1",
          label: "例：サービスの解約率を年5%以下にする",
          col: 2.3,
          row: 0,
          shape: "text",
        },
        { id: "e2", label: "例：問合せへの一次回答の速さ", col: 2.3, row: 1.3, shape: "text" },
        {
          id: "e3",
          label: "例：一次回答までの平均時間 30 分以内",
          col: 2.3,
          row: 2.6,
          shape: "text",
        },
      ],
      edges: [
        { from: "kgi", to: "csf", label: "達成の鍵は何か" },
        { from: "csf", to: "kpi", label: "どう測るか" },
        { from: "kgi", to: "e1", dashed: true, arrow: "none" },
        { from: "csf", to: "e2", dashed: true, arrow: "none" },
        { from: "kpi", to: "e3", dashed: true, arrow: "none" },
      ],
    },
  },
  {
    source: at(58),
    field: "システム監査",
    answer: 2,
    text: "システム監査におけるウォークスルー法の説明として、適切なものはどれか。",
    choices: [
      {
        text: "機密データの保管状況に関する資料及び文書類を入手し、内容を点検する。",
        note: "査閲では文書の内容を確認する。実際の取引を選んで処理を順にたどるところまでは示されていない。",
      },
      {
        text: "システムの運用状況について、関係者に口頭で問い合わせ、回答を入手する。",
        note: "質問法は担当者に尋ねて情報を得る。回答どおりにデータが流れるかは別途確認が必要。",
      },
      {
        text: "データの生成から入力、処理、出力、利活用までのプロセス、及び組み込まれている一連のコントロールを確認する。",
        note: "データの流れを追跡して統制を確かめる。これが正解。",
      },
      {
        text: "テストデータを監査対象プログラムで処理し、期待した結果が出力されるかどうかを確かめる。",
        note: "テストデータ法では用意した入力に対する処理結果を検証する。実際の取引の経路を追う方法とは異なる。",
      },
    ],
    explain:
      "ウォークスルー法は、監査対象の業務やデータの流れを、発生から最終的な利用まで順にたどり、途中に組み込まれているコントロールが意図どおり働いているかを確かめる技法。実際の処理を追跡するので、文書の記載と実態の食い違いを見つけやすい。",
    points: [
      "監査技法の区別：査閲（文書）、質問（口頭）、ウォークスルー（流れの追跡）、テストデータ法（試験データ投入）。",
      "監査証跡をたどるという点では突合・照合法とも近いが、ウォークスルーは統制の確認が主眼。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "ウォークスルー法は、データの流れを発生から利用まで順にたどり、コントロールを確かめる",
        cell: { w: 128, h: 80 },
        nodes: [
          { id: "gen", label: "生成", col: 0, row: 0, shape: "round" },
          {
            id: "inp",
            label: "入力",
            col: 1,
            row: 0,
            shape: "round",
            note: "コントロール\n（入力チェック）",
          },
          {
            id: "proc",
            label: "処理",
            col: 2,
            row: 0,
            shape: "round",
            note: "コントロール\n（照合）",
          },
          {
            id: "out",
            label: "出力",
            col: 3,
            row: 0,
            shape: "round",
            note: "コントロール\n（出力の確認）",
          },
          { id: "use", label: "利活用", col: 4, row: 0, shape: "round" },
        ],
        edges: [
          { from: "gen", to: "inp" },
          { from: "inp", to: "proc" },
          { from: "proc", to: "out" },
          { from: "out", to: "use" },
          {
            from: "gen",
            to: "use",
            via: [
              [0, 1.3],
              [4, 1.3],
            ],
            dashed: true,
            tone: "accent",
            label: "監査人がこの順にたどり、途中のコントロールを確かめる（ウ）",
          },
        ],
      },
      {
        type: "table",
        caption: "監査技法は「何をして確かめるか」で分かれる",
        headers: ["技法", "やること", "分かること"],
        rows: [
          [
            "ウォークスルー法",
            "業務やデータの流れを発生から利用まで順にたどる",
            "統制が意図どおり働いているか。文書と実態の食い違い",
          ],
          ["査閲", "文書や記録を読む", "記載されている内容"],
          ["質問", "担当者に口頭で尋ねる", "運用の実態"],
          ["テストデータ法", "試験データを投入する", "処理が正しいか"],
        ],
      },
    ],
  },
  {
    source: at(59),
    field: "システム監査",
    answer: 2,
    text: "システム監査における“監査手続”として、最も適切なものはどれか。",
    choices: [
      {
        text: "監査計画の立案や監査業務の進捗管理を行うための手続",
        note: "監査計画や監査の管理に関する手続で、監査手続そのものではない。",
      },
      {
        text: "監査結果を受けて、監査報告書に監査人の結論や指摘事項を記述する手続",
        note: "結論を依頼者に伝える報告の段階。監査手続はその結論の根拠となる証拠を得るために行う。",
      },
      {
        text: "監査項目について、十分かつ適切な証拠を入手するための手続",
        note: "例えば入退室の記録を許可者名簿と照合する作業が監査手続。名簿は証拠、照合して導いた結論は監査結果に当たる。",
      },
      {
        text: "監査テーマに合わせて、監査チームを編成する手続",
        note: "監査体制の準備であって、証拠入手の手続ではない。",
      },
    ],
    explain:
      "監査手続は、監査人が監査意見を裏付ける監査証拠を、十分かつ適切に入手するために実施する一連の手順。予備調査・本調査で用いる質問、査閲、突合、ウォークスルーなどの具体的な技法が監査手続に当たる。",
    points: [
      "監査手続＝証拠を集める手順。計画立案や報告書作成とは区別する。",
      "「十分かつ適切な監査証拠」は監査意見の根拠。手続はそのための手段。",
    ],
    figure: {
      type: "diagram",
      caption:
        "監査手続は、監査証拠を十分かつ適切に集めるための手順。計画や体制づくり、報告書の作成は別の段階",
      cell: { w: 145, h: 84 },
      nodes: [
        {
          id: "plan",
          label: "監査計画",
          col: 0,
          row: 0,
          shape: "round",
          note: "計画の立案・進捗管理（ア）\n体制・チームの編成（エ）",
        },
        {
          id: "proc",
          label: "監査手続の実施（ウ）",
          col: 1.6,
          row: 0,
          shape: "round",
          tone: "ok",
          note: "質問・査閲・突合・\nウォークスルーなど",
        },
        {
          id: "evid",
          label: "監査証拠",
          col: 3.1,
          row: 0,
          shape: "db",
          note: "十分かつ適切なもの\n＝監査意見の根拠",
        },
        {
          id: "rep",
          label: "監査報告",
          col: 4.5,
          row: 0,
          shape: "round",
          note: "結論や指摘事項を\n報告書に記述（イ）",
        },
      ],
      edges: [
        { from: "plan", to: "proc" },
        { from: "proc", to: "evid", label: "集める" },
        { from: "evid", to: "rep" },
      ],
    },
  },
  {
    source: at(60),
    field: "システム監査",
    answer: 0,
    text: "システム管理基準（令和5年）における、ユーザ受入テストに関する監査のチェックポイントとして、適切なものはどれか。",
    choices: [
      {
        text: "構築された情報システムに、業務要件が適切に反映されていることを確認するために、利用者の立場からテストされていること",
        note: "ユーザ受入テストの目的そのもの。これが正解。",
      },
      {
        text: "情報システムの稼働後に、IT戦略における目標を達成しているかどうかを確認するために、客観的な情報に基づいてテストされていること",
        note: "稼働後の投資効果評価に関する観点で、受入テストの段階ではない。",
      },
      {
        text: "利用者からのシステム要件が適切に反映されていることを確認するために、情報システムの全ての構成要素について、中間成果物も含めてレビューされていること",
        note: "設計工程のレビューに関する観点。テストではない。",
      },
      {
        text: "利用者が情報システムを利用できるようにするために、情報システムの移行後に、移行結果について、本番環境が利用可能かどうかレビューされていること",
        note: "移行に関する観点。",
      },
    ],
    explain:
      "ユーザ受入テストは、開発したシステムが業務要件を満たしているかどうかを、開発側ではなく利用部門の立場で確認するテスト。監査ではこの「利用者の視点で業務要件の充足を確かめているか」が主要なチェックポイントになる。",
    points: [
      "受入テストの主体は利用部門。開発側の視点で行う結合テスト・システムテストと区別する。",
      "「稼働後の効果測定」「移行結果の確認」「設計のレビュー」は、それぞれ別の工程の観点。",
    ],
    figure: {
      type: "diagram",
      caption: "V 字モデル。受入テストは要件定義に対応し、利用者の立場で業務要件を確かめる",
      cell: { w: 130, h: 60 },
      nodes: [
        { id: "req", label: "要件定義\n（業務要件）", col: 0, row: 0 },
        { id: "ext", label: "外部設計", col: 0.5, row: 1 },
        { id: "int", label: "内部設計", col: 1, row: 2 },
        { id: "pd", label: "プログラム設計", col: 1.5, row: 3 },
        { id: "prg", label: "プログラミング", col: 2.25, row: 4 },
        { id: "ut", label: "単体テスト", col: 3, row: 3 },
        { id: "it", label: "結合テスト", col: 3.5, row: 2 },
        { id: "st", label: "システムテスト", col: 4, row: 1 },
        { id: "uat", label: "受入テスト\n（利用者の立場）", col: 4.5, row: 0, tone: "ok" },
      ],
      edges: [
        { from: "req", to: "ext" },
        { from: "ext", to: "int" },
        { from: "int", to: "pd" },
        { from: "pd", to: "prg" },
        { from: "prg", to: "ut" },
        { from: "ut", to: "it" },
        { from: "it", to: "st" },
        { from: "st", to: "uat" },
        {
          from: "req",
          to: "uat",
          dashed: true,
          arrow: "none",
          tone: "ok",
          label: "業務要件を満たすか確かめる（ア）",
        },
        { from: "ext", to: "st", dashed: true, arrow: "none" },
        { from: "int", to: "it", dashed: true, arrow: "none" },
        { from: "pd", to: "ut", dashed: true, arrow: "none" },
      ],
    },
  },
  {
    source: at(61),
    field: "システム戦略",
    answer: 1,
    text: "DX認定制度における認定基準に含まれている事項はどれか。",
    choices: [
      {
        text: "経営ビジョン及びDX戦略を策定して対外発信を行うことに加えて、ビジネスモデルの革新などデジタル技術活用の成果目標も既に達成していること",
        note: "認定は準備が整った企業を対象とするもので、成果の達成までは求めない。",
      },
      {
        text: "経営ビジョン及びビジネスモデルの方向性を公表するとともに、策定したビジネスモデルを実現するための方策として、DX戦略を公表していること",
        note: "ビジョンとDX戦略の策定・公表が基準の中心。これが正解。",
      },
      {
        text: "申請対象が、中小企業基本法で定められた中小企業であること",
        note: "企業規模による制限はなく、事業者であれば規模を問わず申請できる。",
      },
      {
        text: "デジタルガバナンス・コード3.0の全項目に対応していること",
        note: "全項目への対応ではなく、認定基準として定められた事項を満たすことが求められる。",
      },
    ],
    explain:
      "DX認定制度は、情報処理の促進に関する法律に基づき、デジタルガバナンス・コードの基本的事項に対応した事業者を国が認定する制度。経営ビジョンやビジネスモデルの方向性を示し、その実現手段としてDX戦略を策定して公表していることなどが認定基準になっている。",
    points: [
      "DX認定は「準備が整っている」ことの認定。成果の達成を条件にはしていない。",
      "対象は企業規模を問わない。「DX銘柄」は上場企業が対象という点と混同しない。",
    ],
    figure: {
      type: "diagram",
      caption:
        "DX 認定は、ビジョンと DX 戦略を策定・公表して準備が整った事業者を認定する。成果の達成は条件ではない",
      cell: { w: 150, h: 84 },
      nodes: [
        {
          id: "vis",
          label: "経営ビジョンと\nビジネスモデルの\n方向性を公表",
          col: 0,
          row: 0.55,
        },
        { id: "str", label: "実現の方策として\nDX 戦略を公表", col: 1.6, row: 0.55 },
        {
          id: "cert",
          label: "DX 認定\n（準備が整った事業者）",
          col: 3.3,
          row: 0.55,
          tone: "accent",
          note: "企業規模は問わない（ウ ×）\nデジタルガバナンス・コードの\n全項目は求めない（エ ×）",
          notePlace: "right",
        },
        {
          id: "res",
          label: "成果の達成\n（ビジネスモデルの革新など）",
          col: 3.3,
          row: 2.2,
          tone: "muted",
          note: "認定の条件ではない（ア ×）",
        },
      ],
      groups: [
        { label: "認定基準の中心（イ）", col: -0.05, row: 0.35, w: 2.7, h: 1.2, tone: "ok" },
      ],
      edges: [
        { from: "vis", to: "str" },
        { from: "str", to: "cert" },
        { from: "cert", to: "res", dashed: true, label: "その後" },
      ],
    },
  },
  {
    source: at(62),
    field: "システム戦略",
    answer: 0,
    text: "A社は、ソリューションプロバイダから、顧客に対するワントゥワンマーケティングを実現する統合的なソリューションの提案を受けた。この提案に該当するソリューションとして、適切なものはどれか。",
    choices: [
      {
        text: "CRMソリューション",
        note: "顧客情報を統合し、個々の顧客に合わせた対応を行う。これが正解。",
      },
      { text: "HRMソリューション", note: "人材の採用・育成・評価を支援する。対象が顧客ではない。" },
      {
        text: "SCMソリューション",
        note: "調達から販売までの供給連鎖を最適化する。顧客個別の対応が目的ではない。",
      },
      { text: "財務管理ソリューション", note: "会計や資金の管理を支援する。" },
    ],
    explain:
      "ワントゥワンマーケティングは、顧客一人ひとりの属性や購買履歴に応じて個別に働きかける手法。これを支えるのがCRM（Customer Relationship Management）で、営業・販売・サポートの各接点で得た顧客情報を統合し、長期的な関係づくりに使う。",
    points: [
      "CRM＝顧客との関係、SCM＝供給連鎖、HRM＝人材、ERP＝経営資源の統合。対象で見分ける。",
      "ワントゥワン、顧客生涯価値（LTV）、顧客ロイヤルティといった語はCRMの周辺用語。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "CRM は接点ごとに得た顧客情報を統合し、顧客一人ひとりに合わせた働きかけ（ワントゥワンマーケティング）に使う",
        cell: { w: 150, h: 84 },
        nodes: [
          { id: "cust", label: "顧客", col: 0, row: 1, shape: "actor" },
          { id: "touch", label: "営業・販売・\nサポートの接点", col: 1.6, row: 0 },
          {
            id: "db",
            label: "CRM（ア）\n顧客情報を統合",
            col: 3.2,
            row: 1,
            shape: "db",
            tone: "ok",
            note: "属性・購買履歴など",
          },
          { id: "one", label: "一人ひとりに合わせた\n提案・対応", col: 1.6, row: 2 },
        ],
        edges: [
          { from: "cust", to: "touch", label: "問合せ・購買" },
          { from: "touch", to: "db", label: "記録" },
          { from: "db", to: "one", label: "分析" },
          { from: "one", to: "cust", label: "ワントゥワン\nマーケティング" },
        ],
      },
      {
        type: "table",
        caption: "対象で見分ける",
        headers: ["略語", "対象", "周辺の言葉"],
        rows: [
          ["CRM", "顧客との関係", "ワントゥワンマーケティング、顧客生涯価値（LTV）、ロイヤルティ"],
          ["SCM", "供給連鎖", "在庫、納期"],
          ["ERP", "経営資源全体", "会計・人事・生産の統合"],
          ["HRM", "人材", "採用・育成・評価"],
        ],
      },
    ],
  },
  {
    source: at(63),
    field: "システム戦略",
    answer: 3,
    text: "クラウドサービスなどの提供を迅速に実現するためのプロビジョニングの説明はどれか。",
    choices: [
      {
        text: "企業の情報システムの企画、設計、開発、導入、保守などのサービスを、一貫して又は工程の幾つかを部分的に提供する。",
        note: "システムインテグレーションは複数の製品や機能を組み合わせてシステムを構築すること。資源を割り当てる作業とは異なる。",
      },
      {
        text: "業種や事業内容などで共通する複数の企業や組織が共同でデータセンターを運用して、それぞれがインターネットを通して各種サービスを利用する。",
        note: "共通の目的を持つ組織が利用するコミュニティクラウド。利用者の範囲を表す分類。",
      },
      {
        text: "自社でハードウェア、ネットワークなどの環境を用意し、業務パッケージなどを導入して利用する運用形態にする。",
        note: "自社の設備で運用するオンプレミス。設備を置く場所と、必要な資源を用意する手順は別の観点。",
      },
      {
        text: "利用者の需要を予想し、ネットワーク設備やシステムリソースなどを計画的に調達して強化し、利用者の要求に応じたサービスを提供できるように備える。",
        note: "必要な資源をあらかじめ用意し、要求に応じて割り当てる。これが正解。",
      },
    ],
    explain:
      "プロビジョニングは、需要を見越して設備や計算資源をあらかじめ用意し、利用者の要求に応じて即座に割り当てられるようにしておくこと。クラウドではこの準備があるからこそ、申込みから短時間でサーバやストレージを使い始められる。",
    points: [
      "プロビジョニング＝「あらかじめ供給できる状態にしておく」こと。",
      "シンプロビジョニングは、実際の使用量に応じて後から実領域を割り当てるストレージ技術。",
    ],
    figure: [
      {
        type: "chart",
        caption: "需要が増える前に、資源を先回りして用意しておく",
        x: { label: "時間", min: 0, max: 10 },
        y: { label: "量", min: 0, max: 110 },
        series: [
          {
            label: "利用者の需要（予想）",
            kind: "curve",
            points: [
              [0, 10],
              [2, 16],
              [4, 26],
              [6, 40],
              [8, 58],
              [10, 80],
            ],
          },
          {
            label: "用意した資源",
            kind: "step",
            points: [
              [0, 30],
              [3.5, 50],
              [6.5, 75],
              [9, 100],
              [10, 100],
            ],
          },
        ],
      },
      {
        type: "table",
        caption: "紛らわしい2つのプロビジョニング",
        headers: ["用語", "していること", "効果"],
        rows: [
          [
            "プロビジョニング",
            "需要を見越して資源をあらかじめ用意し、すぐ割り当てられる状態にする",
            "申込みから短時間で使い始められる",
          ],
          [
            "シンプロビジョニング",
            "見かけ上の容量だけ先に割り当て、実領域は使用量に応じて後から確保する",
            "ストレージの無駄を減らす",
          ],
        ],
      },
    ],
  },
  {
    source: at(64),
    field: "システム戦略",
    answer: 2,
    text: "製品Xと製品Yを販売している企業が、見積作成と提案書作成に掛かる業務時間を、それぞれ20％削減できるシステムの構築を検討している。Activity-Based Costingを用いて、次の条件が洗い出された。本システム構築による製品Xの見積作成と製品Xの提案書作成に関する月間総人件費削減効果は幾らか。",
    stem: {
      list: {
        title: "〔条件〕",
        items: [
          "製品Xの見積作成に掛かる月間業務時間は、50時間",
          "製品Xの提案書作成に掛かる月間業務時間は、50時間",
          "製品Yの見積作成に掛かる月間業務時間は、100時間",
          "製品Yの提案書作成に掛かる月間業務時間は、400時間",
          "製品Xと製品Yの見積作成に掛かる月間総人件費は、60万円",
          "製品Xと製品Yの提案書作成に掛かる月間総人件費は、360万円",
          "見積作成と提案書作成は、それぞれ人件費単価が異なる部門が担っている。",
          "製品Xと製品Yの見積作成に掛かる人件費単価は、同じである。",
          "製品Xと製品Yの提案書作成に掛かる人件費単価は、同じである。",
        ],
      },
    },
    choices: [
      { text: "4万円", note: "見積作成ぶんの削減額だけ。提案書作成ぶんを足していない。" },
      { text: "8万円", note: "提案書作成ぶんの削減額だけ。" },
      { text: "12万円", note: "4万円＋8万円＝12万円。これが正解。" },
      { text: "14万円", note: "単価の計算に製品Yの時間を含め損ねた場合などの値。" },
    ],
    explain:
      "活動ごとに単価を求める。見積作成は合計150時間で60万円なので単価0.4万円／時間、製品Xぶんは50時間×0.4＝20万円。提案書作成は合計450時間で360万円なので単価0.8万円／時間、製品Xぶんは50時間×0.8＝40万円。それぞれ20％削減すると4万円と8万円で、合計12万円になる。",
    points: [
      "ABCは活動ごとに配賦率（単価）を出してから対象に割り当てる。活動をまたいで平均しない。",
      "見積作成と提案書作成は単価が異なるので、必ず別々に計算する。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "ABC では活動ごとに単価（配賦率）を求め、製品が使った時間で割り当てる。製品 X の人件費 60 万円の 20％が 12 万円",
        cell: { w: 150, h: 84 },
        nodes: [
          {
            id: "est",
            label: "見積作成\n60 万円 ÷ 150 時間\n＝ 0.4 万円／時間",
            col: 0,
            row: 0,
          },
          {
            id: "prop",
            label: "提案書作成\n360 万円 ÷ 450 時間\n＝ 0.8 万円／時間",
            col: 0,
            row: 2.4,
          },
          {
            id: "x",
            label: "製品 X\n20 ＋ 40 ＝ 60 万円",
            col: 3.4,
            row: 0,
            tone: "ok",
            note: "20％削減\n4 ＋ 8 ＝ 12 万円（ウ）",
            notePlace: "right",
          },
          {
            id: "y",
            label: "製品 Y\n40 ＋ 320 ＝ 360 万円",
            col: 3.4,
            row: 2.4,
            tone: "muted",
          },
        ],
        edges: [
          { from: "est", to: "x", label: "50 時間 × 0.4 ＝ 20 万円", tone: "ok" },
          { from: "est", to: "y", label: "100 時間 × 0.4 ＝ 40 万円", labelAt: 0.2 },
          { from: "prop", to: "x", label: "50 時間 × 0.8 ＝ 40 万円", labelAt: 0.2, tone: "ok" },
          { from: "prop", to: "y", label: "400 時間 × 0.8 ＝ 320 万円" },
        ],
      },
      {
        type: "calc",
        caption: "活動ごとの単価と削減額",
        lines: [
          { expr: "見積作成 ＝ 60 万円 ÷(50 ＋ 100)＝ 0.4 万円／時間", note: "活動の配賦率" },
          { expr: "提案書作成 ＝ 360 万円 ÷(50 ＋ 400)＝ 0.8 万円／時間", note: "活動の配賦率" },
          { expr: "製品X ＝ 50 × 0.4 ＋ 50 × 0.8 ＝ 60 万円", note: "製品Xに掛かる人件費" },
          { expr: "60 × 20％ ＝ 12 万円", note: "選択肢 ウ" },
        ],
      },
    ],
  },
  {
    source: at(65),
    field: "システム戦略",
    answer: 0,
    text: "システム管理基準（令和5年）によれば、企画プロセスにおけるビジネス分析の達成目標の一つとして、適切なものはどれか。",
    choices: [
      {
        text: "あるべきビジネスモデル及び業務プロセスによって生じる問題やメリットが明確にされている。",
        note: "ビジネス分析はあるべき姿と現状を突き合わせる活動。これが正解。",
      },
      {
        text: "関連する情報システム及び情報システムの構成要素間のインタフェースが特定されている。",
        note: "開発プロセスの設計に関する観点。",
      },
      {
        text: "重要な情報システムの遂行能力・性能・稼動率などの実績の測定量が明確にされている。",
        note: "運用プロセスの実績管理に関する観点。",
      },
      {
        text: "優先順位付けされた要望が業務要件として明確にされ、利用者及び関係者と合意されている。",
        note: "要件定義に関する観点で、ビジネス分析の次の段階。",
      },
    ],
    explain:
      "企画プロセスのビジネス分析は、目指すビジネスモデルや業務プロセスを描き、現状と比べて何が課題になり、どのような効果が得られるのかを明らかにする活動。個々のシステム要件や設計の詳細を決める段階ではない。",
    points: [
      "企画プロセスの流れ：ビジネス分析 → 情報システム化の方針 → 全体開発計画。",
      "「インタフェース」「性能の測定量」は開発・運用プロセスの語。企画段階の観点ではない。",
    ],
    figure: {
      type: "diagram",
      caption:
        "ビジネス分析は企画プロセスの最初。あるべき姿を描いて問題やメリットを明らかにする。ほかの選択肢は後の段階の観点",
      cell: { w: 140, h: 84 },
      nodes: [
        {
          id: "ba",
          label: "ビジネス分析",
          col: 0,
          row: 0.55,
          shape: "round",
          tone: "ok",
          note: "あるべき姿と現状を比べ\n問題とメリットを明確に（ア）",
        },
        { id: "pol", label: "情報システム化\nの方針", col: 1.6, row: 0.55, shape: "round" },
        { id: "plan", label: "全体開発計画", col: 3.2, row: 0.55, shape: "round" },
        {
          id: "req",
          label: "要件定義",
          col: 0,
          row: 2.35,
          shape: "round",
          tone: "muted",
          note: "要望を業務要件にして\n関係者と合意（エ）",
        },
        {
          id: "dev",
          label: "開発",
          col: 1.6,
          row: 2.35,
          shape: "round",
          tone: "muted",
          note: "構成要素間の\nインタフェースの特定（イ）",
        },
        {
          id: "ops",
          label: "運用",
          col: 3.2,
          row: 2.35,
          shape: "round",
          tone: "muted",
          note: "性能・稼動率などの\n実績の測定量（ウ）",
        },
      ],
      groups: [{ label: "企画プロセス", col: -0.1, row: 0.3, w: 4.3, h: 1.45, tone: "ok" }],
      edges: [
        { from: "ba", to: "pol" },
        { from: "pol", to: "plan" },
        {
          from: "plan",
          to: "req",
          via: [
            [3.2, 1.55],
            [0, 1.55],
          ],
          dashed: true,
          label: "この後",
        },
        { from: "req", to: "dev" },
        { from: "dev", to: "ops" },
      ],
    },
  },
  {
    source: at(66),
    field: "システム戦略",
    answer: 1,
    text: "ベンダーX社に対して、表に示すように要件定義フェーズから運用テストフェーズまでを委託したい。X社との契約に当たって、“情報システム・モデル取引・契約書＜第二版＞”に照らし、各フェーズの契約形態を整理した。a〜dの契約形態のうち、準委任型が適切であるとされるものはどれか。",
    stem: {
      table: {
        headers: [
          "要件定義",
          "システム外部設計",
          "システム内部設計",
          "ソフトウェア設計、プログラミング、ソフトウェアテスト",
          "システム結合",
          "システムテスト",
          "運用テスト",
        ],
        rows: [["a", "準委任型又は請負型", "b", "請負型", "c", "準委任型又は請負型", "d"]],
      },
    },
    choices: [
      {
        text: "a、b",
        note: "bのシステム内部設計は成果物が明確なので請負型が適切とされる。",
      },
      {
        text: "a、d",
        note: "要件定義と運用テストはいずれもユーザー主体で、ベンダーは支援に回る。これが正解。",
      },
      { text: "b、c", note: "いずれも成果物が定まる工程で請負型が適切とされる。" },
      {
        text: "b、d",
        note: "d の運用テストは利用者が主体だが、b の内部設計は完成させる成果物が明確なので、設問では請負型に対応する。",
      },
    ],
    explain:
      "モデル取引・契約書では、成果物の完成を約束できる工程は請負型、ユーザー側が主体となりベンダーが支援する工程は準委任型としている。要件定義（a）はユーザーが自らの業務要件を決める工程、運用テスト（d）はユーザーが自らの業務で検証する工程なので、いずれも準委任型が適切とされる。内部設計（b）とシステム結合（c）は成果物が特定できるので請負型になる。",
    points: [
      "請負＝仕事の完成を約束、準委任＝善管注意義務をもって事務を処理する。完成責任の有無が分かれ目。",
      "ユーザーが主体の工程（要件定義・運用テスト）は準委任型、ベンダーが作り込む工程は請負型。",
    ],
    figure: {
      type: "diagram",
      caption: "工程ごとの契約類型。ユーザーが主体の a と d が準委任型",
      nodes: [
        {
          id: "a",
          label: "a 要件定義",
          col: 0,
          row: 0,
          tone: "ok",
          note: "ユーザー主体\n→ 準委任型",
        },
        {
          id: "ext",
          label: "システム外部設計",
          col: 1.5,
          row: 0,
          tone: "muted",
          note: "準委任型又は請負型",
        },
        { id: "b", label: "b システム内部設計", col: 3, row: 0, note: "ベンダー主体\n→ 請負型" },
        { id: "sw", label: "ソフトウェア設計〜\nテスト：請負型", col: 4.5, row: 0 },
        { id: "c", label: "c システム結合", col: 0, row: 2, note: "ベンダー主体\n→ 請負型" },
        {
          id: "st",
          label: "システムテスト",
          col: 1.5,
          row: 2,
          tone: "muted",
          note: "準委任型又は請負型",
        },
        {
          id: "d",
          label: "d 運用テスト",
          col: 3,
          row: 2,
          tone: "ok",
          note: "ユーザー主体\n→ 準委任型",
        },
      ],
      edges: [
        { from: "a", to: "ext" },
        { from: "ext", to: "b" },
        { from: "b", to: "sw" },
        {
          from: "sw",
          to: "c",
          via: [
            [4.5, 1.2],
            [0, 1.2],
          ],
        },
        { from: "c", to: "st" },
        { from: "st", to: "d" },
      ],
    },
  },
  {
    source: at(67),
    field: "経営・法務",
    answer: 2,
    text: "市場成長率と相対的市場シェアから、市場と企業との関係を分析し、自社製品や事業についての最適な資源配分方針を求めるための手法はどれか。",
    choices: [
      { text: "3C", note: "顧客・競合・自社の3つの視点で市場環境を分析する枠組み。" },
      { text: "BSC", note: "4つの視点で戦略目標と指標を整理するバランススコアカード。" },
      {
        text: "PPM",
        note: "市場成長率と相対的市場シェアの2軸で事業を4象限に分ける。これが正解。",
      },
      { text: "SWOT", note: "強み・弱み・機会・脅威を整理する分析手法。" },
    ],
    explain:
      "PPM（プロダクトポートフォリオマネジメント）は、縦軸に市場成長率、横軸に相対的市場シェアを取り、事業を「花形」「金のなる木」「問題児」「負け犬」の4象限に分類する。金のなる木で得た資金を問題児や花形に投じるなど、資源配分の方針を決めるために使う。",
    points: [
      "PPMの2軸は市場成長率（資金の必要度）と相対的市場シェア（資金の生む力）。",
      "「金のなる木」は成長率が低くシェアが高い。安定した資金源になる。",
    ],
    figure: [
      {
        type: "quadrant",
        caption: "PPM は市場成長率と相対的市場シェアの高低で 4 つに分ける",
        x: { label: "相対的市場シェア", low: "低", high: "高" },
        y: { label: "市場成長率", low: "低", high: "高" },
        cells: [
          { title: "問題児", note: "資金を使う。投資して花形へ育てる" },
          { title: "花形", note: "稼ぐが投資も要る。シェアを維持する", tone: "accent" },
          { title: "負け犬", note: "どちらも小さい。撤退を検討" },
          { title: "金のなる木", note: "安定した資金源。得た資金を他へ回す", tone: "ok" },
        ],
      },
      {
        type: "sketch",
        caption: "選択肢の 4 つの手法の形。市場成長率とシェアの 2 軸で事業を分けるのは PPM だけ",
        items: [
          {
            name: "PPM",
            note: "市場成長率と相対的市場シェアの 2 軸で事業を 4 つに分け、資源配分の方針を決める。これが正解の形（ウ）。見本はシェアの高い側を左に描く慣例の向き",
          },
          {
            name: "3C分析",
            note: "顧客（市場）・競合・自社の 3 つの視点で環境を見る。2 軸の分類ではない（ア）",
          },
          {
            name: "バランススコアカード",
            note: "財務・顧客・業務プロセス・学習と成長の 4 視点で、戦略目標と指標を整理する（イ）",
          },
          {
            name: "SWOT分析",
            note: "内部の強み・弱みと外部の機会・脅威の 4 つに整理する。軸は市場成長率やシェアではない（エ）",
          },
        ],
      },
    ],
  },
  {
    source: at(68),
    field: "経営・法務",
    answer: 0,
    text: "プライスライニング戦略はどれか。",
    choices: [
      {
        text: "消費者が選択しやすいように、複数の価格帯に分けて商品を用意する。",
        note: "松・竹・梅のように価格の段階を設ける。これが正解。",
      },
      {
        text: "商品の品質の良さやステータスを訴えるために意図的に価格を高く設定する。",
        note: "威光価格（プレステージ価格）の説明。",
      },
      {
        text: "商品本体の価格を安く設定し、関連消耗品の販売で利益を得る。",
        note: "キャプティブ価格（消耗品モデル）の説明。",
      },
      {
        text: "新商品に高い価格を設定して早い段階で利益を回収する。",
        note: "スキミングプライシング（上澄み吸収価格）の説明。",
      },
    ],
    explain:
      "プライスライニングは、商品を数段階の価格帯（プライスライン）に整理して品ぞろえする戦略。価格の刻みが限られるので消費者は比較しやすく、販売側も在庫や陳列を管理しやすくなる。",
    points: [
      "価格戦略の名称は混同しやすい。ライニング（段階）、スキミング（高値で回収）、ペネトレーション（低価格で浸透）。",
      "キャプティブ価格は本体を安く、消耗品で回収する方式。プリンタとインクが典型例。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "プライスライニングは、商品を松・竹・梅のような少数の価格帯に分けてそろえ、消費者が比べて選びやすくする",
        cell: { w: 150, h: 70 },
        nodes: [
          { id: "cons", label: "消費者", col: 0, row: 1, shape: "actor" },
          { id: "hi", label: "松：高価格帯", col: 2.5, row: 0, fields: ["商品", "商品", "商品"] },
          {
            id: "mid",
            label: "竹：中価格帯",
            col: 2.5,
            row: 1,
            fields: ["商品", "商品", "商品"],
          },
          { id: "lo", label: "梅：低価格帯", col: 2.5, row: 2, fields: ["商品", "商品", "商品"] },
        ],
        groups: [
          {
            label: "価格帯を数段階に絞る（ア）",
            col: 2.38,
            row: -0.35,
            w: 1.25,
            h: 3.2,
            tone: "ok",
          },
        ],
        edges: [
          { from: "cons", to: "hi" },
          { from: "cons", to: "mid", label: "価格帯で\n比べて選ぶ" },
          { from: "cons", to: "lo" },
        ],
      },
      {
        type: "table",
        caption: "紛らわしい価格戦略",
        headers: ["戦略", "やり方", "ねらい"],
        rows: [
          [
            "プライスライニング",
            "数段階の価格帯に整理して品ぞろえする",
            "消費者は比較しやすく、売る側は管理しやすい",
          ],
          ["スキミングプライシング", "初期に高価格で出す", "開発費を早く回収する"],
          ["ペネトレーションプライシング", "初期に低価格で出す", "早くシェアを取る"],
          ["キャプティブプライシング", "本体を安く、消耗品で回収する", "プリンタとインクなど"],
        ],
      },
    ],
  },
  {
    source: at(69),
    field: "経営・法務",
    answer: 2,
    text: "カーシェアビジネスをビジネスモデルキャンバスに当てはめた。bに該当するものはどれか。なお、ア〜エはa〜dのいずれかに該当する。",
    stem: {
      list: {
        title: "〔カーシェアビジネス〕",
        items: [
          "カーディーラーから車両を調達し、維持・メンテナンスしながら、その車両を提携駐車場に保管・準備する。",
          "必要なときだけ車両を使いたい人が登録する会員制度を構築し、会員から月会費を徴収する。",
          "会員向けのWebサイトで、会員に使いたい車両や利用時間などを予約してもらい、会員に対して車両の時間貸しを行い、利用料を徴収する。",
        ],
      },
      image: fig(
        "q69-stem",
        1094,
        323,
        "KP・KA・KR・VP・CR・CH・CS・C$・R$の枠にa〜dの空欄を置いたビジネスモデルキャンバス",
      ),
    },
    choices: [
      { text: "月会費、利用料", note: "収益の流れ（R$）なのでdに入る。" },
      { text: "車両", note: "主要な資源（KR）なのでaに入る。" },
      {
        text: "車両の時間貸し",
        note: "価値提案（VP）。顧客に何を提供するかを表す。これが正解。",
      },
      { text: "必要なときだけ車両を使いたい人", note: "顧客セグメント（CS）なのでcに入る。" },
    ],
    explain:
      "bはVP（Value Propositions＝価値提案）の欄で、顧客に提供する価値を書く。カーシェアが顧客に提供しているのは「必要なときだけ車両を時間単位で借りられること」なので「車両の時間貸し」が入る。aはKR（主要資源）で車両、cはCS（顧客セグメント）で必要なときだけ車両を使いたい人、dはR$（収益の流れ）で月会費と利用料になる。",
    points: [
      "ビジネスモデルキャンバスの9要素：KP・KA・KR・VP・CR・CH・CS・C$・R$。",
      "VPは「顧客にとっての価値」。自社の活動（KA）や資源（KR）と取り違えないようにする。",
    ],
    figure: {
      type: "diagram",
      caption: "カーシェアのビジネスモデルキャンバス。b は VP（価値提案）",
      cell: { w: 150, h: 56 },
      nodes: [
        { id: "kp", label: "KP\nカーディーラー\n提携駐車場", col: 0, row: 0.65, w: 0.99 },
        { id: "ka", label: "KA\n維持・\nメンテナンス", col: 1, row: 0, w: 0.99 },
        { id: "kr", label: "KR（a）\n車両", col: 1, row: 1.3, w: 0.99, tone: "accent" },
        { id: "vp", label: "VP（b）\n車両の時間貸し", col: 2, row: 0.65, w: 0.99, tone: "ok" },
        { id: "cr", label: "CR\n会員制度", col: 3, row: 0, w: 0.99 },
        { id: "ch", label: "CH\nWeb サイト", col: 3, row: 1.3, w: 0.99 },
        {
          id: "cs",
          label: "CS（c）\n必要なときだけ\n車両を使いたい人",
          col: 4,
          row: 0.65,
          w: 0.99,
          tone: "accent",
        },
        {
          id: "cost",
          label: "C$\n調達・維持・メンテナンス費用、駐車場代",
          col: 0.752,
          row: 2.7,
          w: 2.49,
        },
        {
          id: "rev",
          label: "R$（d）\n月会費、利用料",
          col: 3.248,
          row: 2.7,
          w: 2.49,
          tone: "accent",
        },
      ],
    },
  },
  {
    source: at(70),
    field: "経営・法務",
    answer: 2,
    text: "フリーミアムの特徴はどれか。",
    choices: [
      {
        text: "Webサイト内の広告だけを収益源としているので、サービスの維持・拡大が困難である。",
        note: "広告モデルの説明。フリーミアムの収益源は有料版の課金。",
      },
      {
        text: "全ての利用者に広く課金するモデルである。",
        note: "無料の利用者がいることがフリーミアムの前提。",
      },
      {
        text: "有料と無料の境界が明確になっていて、高度な機能や充実した内容など有料のサービスの優位性がはっきりしている。",
        note: "無料版と有料版の線引きが明確であることが成立の条件。これが正解。",
      },
      {
        text: "利用者ごとに掛かるコストが大きいので、少数の利用者が限定的に使うような場合にだけ、より高い効果が見込める。",
        note: "フリーミアムは1人あたりの追加費用がごく小さいデジタルサービスで成り立つ。",
      },
    ],
    explain:
      "フリーミアムは、基本機能を無料で提供して多くの利用者を集め、その一部に高機能版を有料で使ってもらう収益モデル。無料でどこまで使え、課金すると何が得られるのかがはっきりしていないと有料版への移行が起きないため、境界の設計が成否を分ける。",
    points: [
      "フリーミアム＝free＋premium。無料の利用者が多数、有料は少数という構造。",
      "1人増えても追加費用がほぼ生じないデジタルサービスだからこそ成り立つモデル。",
    ],
    figure: {
      type: "diagram",
      caption:
        "フリーミアムは、基本機能を無料にして利用者を多く集め、その一部に有料版を使ってもらう。無料と有料の境界がはっきりしていることが鍵",
      cell: { w: 150, h: 84 },
      nodes: [
        {
          id: "svc",
          label: "デジタルサービス",
          col: 1.5,
          row: 0,
          note: "1 人増えても追加費用は\nごく小さい",
          notePlace: "right",
        },
        {
          id: "free",
          label: "無料の利用者（多数）",
          col: 0,
          row: 1.8,
          shape: "actor",
          note: "基本機能を無料で使う",
        },
        {
          id: "paid",
          label: "有料の利用者（一部）",
          col: 3,
          row: 1.8,
          shape: "actor",
          tone: "ok",
          note: "高度な機能・充実した内容に\n料金を払う（これが収益源）",
        },
      ],
      edges: [
        { from: "svc", to: "free", label: "無料版" },
        { from: "svc", to: "paid", label: "有料版" },
        {
          from: "free",
          to: "paid",
          label: "境界がはっきりしていると\n一部が有料へ移る（ウ）",
          tone: "ok",
        },
      ],
    },
  },
  {
    source: at(71),
    field: "経営・法務",
    answer: 1,
    text: "クラウドで学習し、エッジデバイスで推論する機械学習ベースのエッジAIにおいて、エッジデバイスで行われる推論処理として、適切なものはどれか。",
    choices: [
      {
        text: "一定の環境の中で試行錯誤を行い、行動に報酬を与えることで学習するプロセス",
        note: "報酬を基に行動の選び方を学ぶのが強化学習。学習済みのモデルで今回の結果を出す段階とは異なる。",
      },
      {
        text: "学習したモデルに従い、実際にデータの識別などを行うプロセス",
        note: "例えば画像の特徴を学ぶのは訓練。端末が新たに撮った1枚を学習済みモデルに渡し、何が写っているかを判定するのが推論。",
      },
      {
        text: "識別などを行うためのモデルを、正解のラベルを付けたデータによって作成するプロセス",
        note: "正解付きの例から規則を学ぶ教師あり学習。設問の端末は既に学んだ規則を新しい入力に適用する側。",
      },
      {
        text: "識別などを行うためのモデルを、正解のラベルを付けないデータによって作成するプロセス",
        note: "データのまとまりを見つける教師なし学習。ここで問われているのは、既に作ったモデルの利用段階。",
      },
    ],
    explain:
      "機械学習は、データからモデルを作る「学習（訓練）」と、できたモデルに新しいデータを当てはめて判断する「推論」の2段階に分かれる。エッジAIでは、計算量の大きい学習をクラウドで行い、現場のデバイスでは推論だけを実行することで、応答の速さと通信量の削減を両立させる。",
    points: [
      "学習＝モデルを作る、推論＝モデルを使う。エッジ側は推論だけを担当する構成が一般的。",
      "エッジで推論する利点は、低遅延・通信量削減・データを外に出さないことによる秘匿性。",
    ],
    figure: {
      type: "diagram",
      caption: "学習はクラウドで、推論はエッジデバイスで行う",
      nodes: [
        { id: "data", label: "大量の\n学習データ", col: 0, row: 0, shape: "db" },
        { id: "train", label: "学習（訓練）\nモデルを作る", col: 1.5, row: 0, shape: "round" },
        { id: "model", label: "学習済み\nモデル", col: 3, row: 0 },
        { id: "sensor", label: "現場のデータ\n（画像・センサー）", col: 1.5, row: 2 },
        {
          id: "infer",
          label: "推論（イ）\nモデルを使って判断",
          col: 3,
          row: 2,
          shape: "round",
          tone: "ok",
        },
        {
          id: "result",
          label: "識別の結果",
          col: 4.5,
          row: 2,
          note: "低遅延・通信量の削減・\nデータを外に出さない",
        },
      ],
      groups: [
        { label: "クラウド", col: 0.05, row: -0.25, w: 3.85, h: 1.25 },
        { label: "エッジデバイス", col: 1.4, row: 1.85, w: 4.15, h: 1.4 },
      ],
      edges: [
        { from: "data", to: "train" },
        { from: "train", to: "model" },
        { from: "model", to: "infer", label: "モデルを配る" },
        { from: "sensor", to: "infer" },
        { from: "infer", to: "result" },
      ],
    },
  },
  {
    source: at(72),
    field: "経営・法務",
    answer: 3,
    text: "スマートファクトリーで使用されるAIを用いたマシンビジョンの目的として、適切なものはどれか。",
    choices: [
      {
        text: "クラウドに蓄積した入出荷データを用いてAIが需要予測し、生産数を最適化する。",
        note: "需要予測であって、画像認識ではない。",
      },
      {
        text: "作業者が装着したVRゴーグルにAIが作業状況に応じたガイドを表示することによって、作業効率を向上させる。",
        note: "作業支援のためのXR活用。マシンビジョンではない。",
      },
      {
        text: "設計変更内容をAIによって整理し、製造現場に正確に伝達する。",
        note: "情報共有の仕組みで、視覚による検査ではない。",
      },
      {
        text: "人間の目視検査をAIが代替し、検査効率を向上させる。",
        note: "カメラで撮った画像をAIが判定する。これが正解。",
      },
    ],
    explain:
      "マシンビジョンは、カメラで撮影した画像を機械が解析して判断する技術。従来は人が目視で行っていた外観検査や寸法測定をAIが代替することで、検査の速度と安定性を高め、見落としを減らせる。",
    points: [
      "マシンビジョン＝「機械の目」。画像を入力として判定するのが本質。",
      "需要予測（データ分析）やXRによる作業支援は、目的も入力データも異なる。",
    ],
    figure: {
      type: "diagram",
      caption:
        "マシンビジョンはカメラの画像を AI が判定する「機械の目」。人が目で見ていた外観検査を代わりに行う",
      cell: { w: 140, h: 84 },
      nodes: [
        { id: "prod", label: "製造ラインの\n製品", col: 0, row: 0 },
        { id: "cam", label: "カメラで撮影", col: 1.5, row: 0 },
        {
          id: "ai",
          label: "AI が画像から\n良・不良を判定",
          col: 3,
          row: 0,
          shape: "round",
          tone: "ok",
        },
        { id: "good", label: "良品", col: 4.4, row: -0.55 },
        { id: "bad", label: "不良品", col: 4.4, row: 0.55, tone: "ng" },
        { id: "human", label: "人の目視検査", col: 3, row: 1.7, shape: "actor", tone: "muted" },
      ],
      edges: [
        { from: "prod", to: "cam" },
        { from: "cam", to: "ai", label: "画像" },
        { from: "ai", to: "good" },
        { from: "ai", to: "bad" },
        {
          from: "ai",
          to: "human",
          dashed: true,
          arrow: "none",
          label: "代わりに行う（エ）",
          tone: "ok",
        },
      ],
    },
  },
  {
    source: at(73),
    field: "経営・法務",
    answer: 2,
    text: "コンピテンシーモデルの説明はどれか。",
    choices: [
      {
        text: "権限行使と命令統制による労務管理を批判し、目標管理制度や経営参加制度などによる動機付けが有効であるとしたもの",
        note: "マグレガーのX理論・Y理論の説明。",
      },
      {
        text: "最適なリーダーシップの唯一のスタイルは存在せず、望ましいリーダーシップのスタイルは、状況に応じて異なるとしたもの",
        note: "リーダーシップの状況適合理論（コンティンジェンシー理論）の説明。",
      },
      {
        text: "人材の評価や育成の基準とするために、恒常的に成果に結び付けることができる個人の行動や思考特性を定義したもの",
        note: "高い成果を生む行動特性を定義したもの。これが正解。",
      },
      {
        text: "人間の基本的欲求を低次から、生理的欲求、安全の欲求、所属と愛の欲求、承認の欲求、自己実現の欲求としたもの",
        note: "マズローの欲求段階説の説明。",
      },
    ],
    explain:
      "コンピテンシーは、高い成果を継続的に上げる人に共通して見られる行動特性のこと。これを職務ごとに整理したものがコンピテンシーモデルで、採用、評価、育成の共通の物差しとして使われる。",
    points: [
      "コンピテンシー＝知識や資格ではなく「実際の行動」に着目した能力の捉え方。",
      "動機付けの理論（X理論・Y理論、欲求段階説、動機付け衛生理論）とは別の枠組み。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "コンピテンシーモデルは、高い成果を上げ続ける人に共通する行動・思考特性を定義し、採用・評価・育成の物差しにする",
        cell: { w: 140, h: 84 },
        nodes: [
          { id: "high", label: "高い成果を\n上げ続ける人", col: 0, row: 1, shape: "actor" },
          {
            id: "ext",
            label: "共通する行動・\n思考特性を抽出",
            col: 1.5,
            row: 1,
            shape: "round",
          },
          {
            id: "model",
            label: "コンピテンシーモデル（ウ）\n職務ごとに定義",
            col: 3.2,
            row: 1,
            tone: "ok",
          },
          { id: "r1", label: "採用", col: 4.9, row: 0.2 },
          { id: "r2", label: "評価", col: 4.9, row: 1 },
          { id: "r3", label: "育成", col: 4.9, row: 1.8 },
        ],
        edges: [
          { from: "high", to: "ext" },
          { from: "ext", to: "model" },
          { from: "model", to: "r1" },
          { from: "model", to: "r2", label: "共通の物差し" },
          { from: "model", to: "r3" },
        ],
      },
      {
        type: "table",
        caption: "何に着目して人を捉えるか",
        headers: ["枠組み", "着目するもの", "使い道"],
        rows: [
          [
            "コンピテンシーモデル",
            "高い成果を上げる人に共通する行動特性",
            "採用・評価・育成の共通の物差し",
          ],
          ["職能資格制度", "知識や経験の等級", "処遇の決定"],
          ["動機付け理論", "人が何で動くか（欲求・衛生要因）", "働きかけ方の設計"],
        ],
      },
    ],
  },
  {
    source: at(74),
    field: "経営・法務",
    answer: 3,
    text: "様々な需要予測モデルのもととなっている時系列モデルに関する記述として、適切なものはどれか。",
    choices: [
      {
        text: "移動平均法では、平均する期間を長くするほど、短期的な需要の変化の影響が大きくなる。",
        note: "期間を長くするほど短期の変動はならされ、影響は小さくなる。",
      },
      {
        text: "移動平均法は、長期的な需要のトレンドを把握するのには向かないが、直近の需要の変化を把握するのには向いている。",
        note: "説明が逆。移動平均は変動をならして傾向を見る手法。",
      },
      {
        text: "指数平滑法では、平滑化定数の値が0％に近いほど直前の実績値を重視し、100％に近いほど過去の実績値を重視する。",
        note: "平滑化定数が大きいほど直前の実績を重視する。説明が逆。",
      },
      {
        text: "指数平滑法は、過去の実績値よりも直近の実績値を用いるほど予測の精度が向上すると考えられる場合に有効な手法である。",
        note: "直近ほど重みを大きくする手法なので、この前提に合う。これが正解。",
      },
    ],
    explain:
      "指数平滑法の予測値は「平滑化定数α×直前の実績値＋(1−α)×前回の予測値」で求める。αが大きいほど直前の実績が強く反映され、小さいほど過去の予測（＝過去の実績の蓄積）が残る。したがって直近の動きを重視したい場合に向く。移動平均法は期間を長く取るほど短期の変動をならし、長期の傾向を見やすくする。",
    points: [
      "指数平滑法：予測値＝α×直前実績＋(1−α)×前回予測。αが大きい＝直近重視。",
      "移動平均法は期間が長いほど滑らかになり、短期変動への反応は鈍くなる。",
    ],
    figure: [
      {
        type: "chart",
        caption: "実績が急に増えたとき、α が大きいほど予測がすぐ追いつく",
        x: { label: "期", min: 0.5, max: 9.5, ticks: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
        y: { label: "需要量", min: 80, max: 160, ticks: [100, 150] },
        series: [
          {
            label: "実績値",
            kind: "bar",
            points: [
              [1, 100],
              [2, 100],
              [3, 100],
              [4, 100],
              [5, 150],
              [6, 150],
              [7, 150],
              [8, 150],
            ],
          },
          {
            label: "予測 α＝0.8",
            points: [
              [1, 100],
              [2, 100],
              [3, 100],
              [4, 100],
              [5, 100],
              [6, 140],
              [7, 148],
              [8, 149.6],
              [9, 149.92],
            ],
          },
          {
            label: "予測 α＝0.2",
            points: [
              [1, 100],
              [2, 100],
              [3, 100],
              [4, 100],
              [5, 100],
              [6, 110],
              [7, 118],
              [8, 124.4],
              [9, 129.52],
            ],
          },
        ],
      },
      {
        type: "calc",
        caption: "指数平滑法。α の大きさが「どこを重視するか」を決める",
        lines: [
          {
            expr: "予測値 ＝ α × 直前の実績値 ＋ (1−α) × 前回の予測値",
            note: "α は平滑化定数（0〜1）",
          },
          { expr: "α が大きい → 直前の実績を強く反映", note: "直近の動きを重視したいとき" },
          { expr: "α が小さい → 過去の予測が長く残る", note: "変動をならしたいとき" },
          { expr: "移動平均法は期間が長いほど滑らか", note: "短期の変動への反応は鈍くなる" },
        ],
      },
    ],
  },
  {
    source: at(75),
    field: "経営・法務",
    answer: 2,
    text: "引き出された多くの事実やアイディアを、類似するものでグルーピングしていく収束技法はどれか。",
    choices: [
      { text: "NM法", note: "類比（アナロジー）を使って発想する発散技法。" },
      { text: "ゴードン法", note: "テーマを伏せて自由に発想させる発散技法。" },
      {
        text: "親和図法",
        note: "カードを似たもの同士でまとめて構造化する収束技法。これが正解。",
      },
      { text: "ブレーンストーミング", note: "批判せずに多くの案を出す発散技法。" },
    ],
    explain:
      "親和図法（KJ法）は、集めた事実や意見を1件ずつカードに書き、内容が近いものを寄せてグループを作り、見出しを付けて構造化していく手法。発散して得た大量の情報を整理してまとめる収束技法に分類される。",
    points: [
      "発散技法＝案を増やす（ブレーンストーミング、NM法、ゴードン法）、収束技法＝まとめる（親和図法、連関図法）。",
      "親和図法は新QC七つ道具の一つ。言語データの整理に使う。",
    ],
    figure: {
      type: "diagram",
      caption: "発散技法で案を増やし、収束技法でまとめる。親和図法は収束の側",
      cell: { w: 150, h: 60 },
      nodes: [
        { id: "bs", label: "ブレーンストーミング", col: 0, row: 0 },
        { id: "nm", label: "NM 法", col: 0, row: 1 },
        { id: "gd", label: "ゴードン法", col: 0, row: 2 },
        { id: "ideas", label: "たくさんの\n事実やアイディア", col: 1.8, row: 1, shape: "cloud" },
        { id: "kj", label: "親和図法（ウ）", col: 3.6, row: 0.5, tone: "ok" },
        { id: "rk", label: "連関図法", col: 3.6, row: 1.5 },
      ],
      groups: [
        { label: "発散技法（案を増やす）", col: -0.15, row: -0.25, w: 1.3, h: 3.2 },
        { label: "収束技法（まとめる）", col: 3.6, row: -0.25, w: 1, h: 3.2 },
      ],
      edges: [
        { from: "bs", to: "ideas" },
        { from: "nm", to: "ideas" },
        { from: "gd", to: "ideas" },
        { from: "ideas", to: "kj", tone: "ok" },
        { from: "ideas", to: "rk" },
      ],
    },
  },
  {
    source: at(76),
    field: "経営・法務",
    answer: 3,
    text: "表から、卸売業A社と小売業B社の財務指標を比較したとき、卸売業A社について適切な記述はどれか。",
    stem: {
      table: {
        caption: "単位 百万円",
        headers: ["", "卸売業A社", "小売業B社"],
        rows: [
          ["売上高", "800", "1,000"],
          ["営業利益", "20", "90"],
          ["総資産", "100", "900"],
        ],
      },
    },
    choices: [
      {
        text: "売上高、総資産の額がともに低く、総資産回転率も低い。",
        note: "総資産回転率はA社が8回でB社の約1.1回より高い。",
      },
      {
        text: "売上高営業利益率が高く、総資産営業利益率も高い。",
        note: "売上高営業利益率はA社2.5％、B社9％でA社のほうが低い。",
      },
      {
        text: "営業利益、総資産の額がともに低く、総資産営業利益率も低い。",
        note: "総資産営業利益率はA社20％、B社10％でA社のほうが高い。",
      },
      {
        text: "総資産回転率が高く、総資産営業利益率も高い。",
        note: "回転率8回対約1.1回、利益率20％対10％でいずれもA社が上。これが正解。",
      },
    ],
    explain:
      "総資産回転率＝売上高÷総資産は、A社が800÷100＝8回、B社が1,000÷900≒1.1回。総資産営業利益率＝営業利益÷総資産は、A社が20÷100＝20％、B社が90÷900＝10％。いずれもA社が上回る。売上高営業利益率はA社2.5％、B社9％でA社が下回るので、利益率の低さを資産の回転の速さで補っている姿が読み取れる。",
    points: [
      "総資産営業利益率＝売上高営業利益率×総資産回転率。薄利多売型は回転率で稼ぐ。",
      "金額の大小ではなく比率で比べる。設問も比率に関する記述を問うている。",
    ],
    figure: [
      {
        type: "diagram",
        caption: "総資産営業利益率 ＝ 売上高営業利益率 × 総資産回転率。A 社は回転の速さで稼ぐ",
        cell: { w: 150, h: 76 },
        nodes: [
          { id: "ra", label: "総資産営業利益率\n20％", col: 1, row: 0, tone: "ok" },
          { id: "ma", label: "売上高営業利益率\n2.5％", col: 0.3, row: 1.4 },
          { id: "xa", label: "×", col: 1, row: 1.4, shape: "text" },
          { id: "ta", label: "総資産回転率\n8 回", col: 1.7, row: 1.4, tone: "ok" },
          { id: "rb", label: "総資産営業利益率\n10％", col: 3.6, row: 0 },
          { id: "mb", label: "売上高営業利益率\n9％", col: 2.9, row: 1.4 },
          { id: "xb", label: "×", col: 3.6, row: 1.4, shape: "text" },
          { id: "tb", label: "総資産回転率\n約 1.1 回", col: 4.3, row: 1.4 },
        ],
        groups: [
          { label: "卸売業 A 社（薄利で回転が速い）", col: 0.25, row: -0.6, w: 2.4, h: 3 },
          { label: "小売業 B 社", col: 2.85, row: -0.6, w: 2.4, h: 3 },
        ],
        edges: [
          { from: "ra", to: "ma", arrow: "none" },
          { from: "ra", to: "ta", arrow: "none" },
          { from: "rb", to: "mb", arrow: "none" },
          { from: "rb", to: "tb", arrow: "none" },
        ],
      },
      {
        type: "table",
        caption: "主な比率の比較",
        headers: ["指標", "卸売業A社", "小売業B社"],
        rows: [
          ["売上高営業利益率", "20÷800＝2.5％", "90÷1,000＝9％"],
          ["総資産回転率", "800÷100＝8回", "1,000÷900≒1.1回"],
          ["総資産営業利益率", "20÷100＝20％", "90÷900＝10％"],
        ],
      },
    ],
  },
  {
    source: at(77),
    field: "経営・法務",
    answer: 2,
    text: "売上高が7,000万円のとき、200万円の損失、売上高が9,000万円のとき、600万円の利益と予想された。売上高が8,000万円のときの変動費は何万円か。ここで、売上高が変わっても変動費率は変わらないものとする。",
    choices: [
      { text: "3,200", note: "固定費3,000万円に近い値だが、問われているのは変動費。" },
      { text: "4,000", note: "変動費率を0.5として計算した場合の値。" },
      { text: "4,800", note: "変動費率0.6×8,000万円＝4,800万円。これが正解。" },
      { text: "5,600", note: "変動費率0.7として計算した場合の値。" },
    ],
    explain:
      "利益＝売上高×(1−変動費率)−固定費。売上高が2,000万円増えると利益は800万円増えるので、限界利益率(1−変動費率)＝800÷2,000＝0.4、すなわち変動費率は0.6。売上高8,000万円のときの変動費は 8,000×0.6＝4,800万円になる。",
    points: [
      "2点の差を取ると固定費が消え、限界利益率がすぐ求まる。",
      "限界利益率＝1−変動費率。固定費は 7,000×0.4＋200＝3,000万円と確かめられる。",
    ],
    figure: [
      {
        type: "chart",
        caption: "売上高 8,000 万円のとき、総費用 7,800 から固定費 3,000 を引いた 4,800 が変動費",
        x: { label: "売上高（万円）", min: 0, max: 10000, ticks: [0, 5000, 8000, 10000] },
        y: { label: "金額（万円）", min: 0, max: 10000, ticks: [0, 3000, 5000, 10000] },
        series: [
          {
            label: "売上高線",
            points: [
              [0, 0],
              [10000, 10000],
            ],
          },
          {
            label: "総費用線",
            points: [
              [0, 3000],
              [10000, 9000],
            ],
          },
          {
            label: "固定費線",
            points: [
              [0, 3000],
              [10000, 3000],
            ],
            dashed: true,
          },
        ],
        areas: [
          {
            points: [
              [0, 3000],
              [8000, 3000],
              [8000, 7800],
            ],
            label: "変動費",
            tone: "accent",
          },
        ],
        guides: [{ x: 8000 }],
        marks: [
          { x: 8000, y: 7800, label: "7,800", place: "below" },
          { x: 7500, y: 7500, label: "損益分岐点", place: "left" },
        ],
      },
      {
        type: "calc",
        caption: "変動費の求め方",
        lines: [
          { expr: "(600 −(−200))÷(9,000 − 7,000)＝ 0.4", note: "限界利益率" },
          { expr: "変動費率 ＝ 1 − 0.4 ＝ 0.6", note: "売上高に対する変動費の割合" },
          { expr: "8,000 × 0.6 ＝ 4,800 万円", note: "選択肢 ウ" },
        ],
      },
    ],
  },
  {
    source: at(78),
    field: "経営・法務",
    answer: 1,
    text: "著作権法及び関連法令によれば、生成AIを利用して画像を生成する行為又はその生成物の利用が著作権侵害にあたるか否かに関して、適切な記述はどれか。",
    choices: [
      {
        text: "AIが既存の著作権で保護されている画像をデータセットとして学習している場合は、そのAIを利用して画像を生成すると、いかなる場合も著作権侵害になる。",
        note: "学習に使ったこと自体が直ちに侵害になるわけではない。生成物ごとに判断される。",
      },
      {
        text: "AIを利用して生成した画像が著作権で保護された既存の画像と類似しており、それを公開した場合、著作権侵害となる可能性がある。",
        note: "類似性と依拠性が認められれば侵害になり得る。これが正解。",
      },
      {
        text: "AIを利用して生成した画像は、AIが自動的に創作したものであるため、いかなる状況でも著作権の対象外となり、著作権侵害の懸念は生じない。",
        note: "他人の著作物に類似していれば、生成手段にかかわらず侵害になり得る。",
      },
      {
        text: "AIを利用して生成した画像は、生成した本人の私的使用に限って、利用が認められており、商業利用を行った場合は、いかなる場合も著作権侵害となる。",
        note: "商業利用が直ちに侵害になるわけではない。既存の著作物との関係で判断される。",
      },
    ],
    explain:
      "生成AIによる画像が既存の著作物の著作権を侵害するかどうかは、通常の著作権侵害と同じく「類似性」と「依拠性」で判断される。既存の画像とよく似たものを生成して公開すれば、侵害と評価される可能性がある。一方、学習に使われたこと自体や、商業利用であることだけを理由に一律に侵害となるわけではない。",
    points: [
      "侵害の判断は生成物ごと。「いかなる場合も」と言い切る選択肢はまず疑う。",
      "類似性＝表現が似ていること、依拠性＝既存の著作物に依拠して作られたこと。",
    ],
    figure: [
      {
        type: "venn",
        caption: "類似性と依拠性の両方がそろうと、著作権侵害になり得る",
        sets: ["類似性がある", "依拠性がある"],
        universe: "AI で生成した画像",
        panels: [
          {
            label: "侵害になり得る部分",
            shaded: ["AB"],
            note: "既存の著作物と表現が似ていて、しかもそれに依拠して作られたもの",
          },
        ],
      },
      {
        type: "table",
        caption: "侵害かどうかは2つの要件で判断する",
        headers: ["要件", "意味", "生成 AI の場合"],
        rows: [
          ["類似性", "表現が既存の著作物と似ていること", "似た画像を生成して公開すれば問われうる"],
          [
            "依拠性",
            "既存の著作物に依拠して作られたこと",
            "学習データに含まれていれば、利用者が知らなくても通常は推認される（似ていなければ侵害にならない）",
          ],
          ["よくある誤り", "—", "「いかなる場合も侵害」「商業利用なら侵害」と言い切る記述"],
        ],
      },
    ],
  },
  {
    source: at(79),
    field: "経営・法務",
    answer: 1,
    text: "資金決済法における暗号資産に関する記述として、適切なものはどれか。",
    choices: [
      {
        text: "暗号資産交換業者は、情報の安全管理や広告・勧誘規制などの行為規制は受けるが、資本金額や純資産額などの財務的規制は受けない。",
        note: "登録には資本金額や純資産額の要件があり、財務的規制も受ける。",
      },
      {
        text: "暗号資産は、不特定の者に対して使用でき、電子的に記録され、移転できるものであり、法定通貨又は法定通貨建ての資産ではないが、法定通貨と相互に交換できる。",
        note: "資金決済法が定める暗号資産の要件に沿う。これが正解。",
      },
      {
        text: "暗号資産は、ブロックチェーン技術を用いて集中管理されており、法定通貨と同様、銀行などの金融機関で入手・交換できる。",
        note: "ブロックチェーンは分散管理の技術。入手・交換は暗号資産交換業者を通じて行う。",
      },
      {
        text: "利用者の保有する暗号資産の残高や取引は、発行者によって利用者ごとに管理されているので、利用者は保有している暗号資産を発行者の指定する加盟店だけで使用できる。",
        note: "特定の加盟店でしか使えないものは前払式支払手段などに当たり、暗号資産の要件を満たさない。",
      },
    ],
    explain:
      "資金決済法では、暗号資産を「不特定の者に対して代金の支払に使用でき、不特定の者との間で法定通貨と相互に交換できる財産的価値で、電子的に記録され移転できるもの」と定めている。法定通貨や法定通貨建ての資産（前払式支払手段など）は除かれる。",
    points: [
      "「不特定の者」に対して使え、交換できることが要件。使える店が限られるものは該当しない。",
      "暗号資産交換業は登録制で、財務要件・分別管理・広告規制などの規制を受ける。",
    ],
    figure: {
      type: "diagram",
      caption:
        "暗号資産は、不特定の者への代金の支払に使え、不特定の者との間で法定通貨と相互に交換できる、電子的に記録・移転される財産的価値。交換の窓口が暗号資産交換業者",
      cell: { w: 140, h: 84 },
      nodes: [
        { id: "user", label: "利用者", col: 0, row: 1, shape: "actor" },
        {
          id: "ca",
          label: "暗号資産（イ）",
          col: 1.6,
          row: 1,
          tone: "ok",
          note: "電子的に記録され移転できる\n法定通貨・法定通貨建てではない",
        },
        { id: "shop", label: "不特定の者\n（店・個人）", col: 1.6, row: -0.6, shape: "actor" },
        {
          id: "exch",
          label: "暗号資産交換業者",
          col: 3.2,
          row: 1,
          note: "法定通貨との交換の窓口\n登録制で、財務規制も受ける（ア ×）",
        },
        { id: "fiat", label: "法定通貨\n（円など）", col: 4.6, row: 1 },
      ],
      edges: [
        { from: "user", to: "ca", label: "保有" },
        { from: "ca", to: "shop", label: "代金の支払に使える" },
        { from: "ca", to: "exch", arrow: "both" },
        { from: "exch", to: "fiat", arrow: "both" },
      ],
    },
  },
  {
    source: at(80),
    field: "経営・法務",
    answer: 3,
    text: "欧州へ電子部品を輸出するには、RoHS指令への対応が必要である。このRoHS指令の目的として、適切なものはどれか。",
    choices: [
      {
        text: "家電製品から有用な部品や材料をリサイクルし、廃棄物を減量するとともに、資源の有効利用を推進する。",
        note: "WEEE指令や家電リサイクル法の目的。",
      },
      {
        text: "機器が発生する電磁妨害が、無線通信機器及びその他の機器の正常な動作を妨げるレベルを超えないようにする。",
        note: "EMC指令の目的。",
      },
      {
        text: "大量破壊兵器の開発及び拡散、通常兵器の過剰備蓄に関わるおそれがある場合など、国際社会の平和と安全を脅かす輸出行為を防止する。",
        note: "安全保障輸出管理の目的。",
      },
      {
        text: "電気電子製品の生産から処分までの全ての段階で、有害物質が環境及び人の健康に及ぼす危険を最小化する。",
        note: "特定有害物質の使用を制限する指令。これが正解。",
      },
    ],
    explain:
      "RoHS指令は、電気電子機器に含まれる鉛、水銀、カドミウム、六価クロム、特定の臭素系難燃剤などの有害物質の使用を制限するEUの指令。製造から廃棄までの各段階で有害物質が環境や人体に及ぼす影響を抑えることを目的としている。",
    points: [
      "RoHS＝有害物質の使用制限（入口）、WEEE＝廃電気電子機器の回収・リサイクル（出口）。",
      "EMC指令は電磁両立性、REACH規則は化学物質の登録・評価。目的の違いで見分ける。",
    ],
    figure: [
      {
        type: "diagram",
        caption:
          "RoHS は入口で有害物質の使用を制限し、生産から廃棄までの全段階の危険を減らす。WEEE は廃棄後の回収",
        cell: { w: 140, h: 84 },
        nodes: [
          { id: "mat", label: "部品・材料", col: 0, row: 0, shape: "round" },
          { id: "prod", label: "生産", col: 1.3, row: 0, shape: "round" },
          { id: "use", label: "使用", col: 2.6, row: 0, shape: "round" },
          { id: "disp", label: "廃棄", col: 3.9, row: 0, shape: "round" },
          {
            id: "rohs",
            label: "RoHS 指令（入口）\n鉛・水銀などを使わせない",
            col: 0.65,
            row: 1.5,
            tone: "ok",
          },
          { id: "weee", label: "WEEE 指令（出口）\n回収・リサイクル", col: 3.9, row: 1.5 },
        ],
        groups: [
          {
            label: "RoHS の目的：生産から廃棄までの全段階で有害物質の危険を減らす（エ）",
            col: -0.1,
            row: -0.5,
            w: 4.9,
            h: 1.3,
            tone: "ok",
          },
        ],
        edges: [
          { from: "mat", to: "prod" },
          { from: "prod", to: "use" },
          { from: "use", to: "disp" },
          { from: "rohs", to: "mat", dashed: true },
          { from: "rohs", to: "prod", dashed: true },
          { from: "weee", to: "disp", dashed: true },
        ],
      },
      {
        type: "table",
        caption: "EU の主な規制の役割分担",
        headers: ["規制", "対象", "目的"],
        rows: [
          [
            "RoHS指令",
            "電気電子機器に含まれる物質",
            "鉛・水銀・カドミウムなど有害物質の使用制限（入口）",
          ],
          ["WEEE指令", "廃棄された電気電子機器", "回収とリサイクルの義務付け（出口）"],
          ["EMC指令", "電磁両立性", "電磁妨害を出さず、受けても正常に動くこと"],
          ["REACH規則", "化学物質全般", "登録・評価・認可・制限"],
        ],
      },
    ],
  },
];
