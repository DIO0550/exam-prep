import type { Figure } from "../types";

/** 支援士の複数の回で同じ論点を扱うときに共用する解説図。 */
export const CRL: Figure = {
  type: "flow",
  caption: "CRLは発行者とシリアル番号を組にして照合する",
  steps: [
    { actor: "証明書", text: "発行者とシリアル番号を確認する" },
    { actor: "一覧", text: "対応する発行者の失効リストの署名と鮮度を確認する" },
    { actor: "照合", text: "対象の番号が失効済みとして載っていれば利用しない" },
  ],
};

export const OCSP: Figure = {
  type: "sequence",
  caption: "OCSPで個別に照会する場合の往復",
  actors: ["検証する側", "応答者"],
  steps: [
    { from: "検証する側", to: "応答者", label: "対象の証明書を識別して照会" },
    { from: "応答者", to: "検証する側", label: "署名付きの状態情報を返す", dashed: true },
    { over: ["検証する側"], note: "署名と有効な時間範囲も確認" },
  ],
};

export const SAML: Figure = {
  type: "sequence",
  caption: "SAMLによるブラウザ経由の認証連携の例",
  actors: ["サービス", "ブラウザ", "認証基盤"],
  steps: [
    { from: "サービス", to: "ブラウザ", label: "認証を依頼" },
    { from: "ブラウザ", to: "認証基盤", label: "認証要求を転送" },
    { from: "認証基盤", to: "ブラウザ", label: "認証結果を含む応答", dashed: true },
    { from: "ブラウザ", to: "サービス", label: "応答を転送", dashed: true },
    { over: ["サービス"], note: "署名・宛先・期限を確認" },
  ],
};

export const MINING: Figure = {
  type: "diagram",
  caption: "クリプトジャッキングで無断消費される資源",
  nodes: [
    { id: "n0", label: "本来の業務用\nCPU・GPU", col: 0, row: 0 },
    { id: "n1", label: "無許可の\n採掘処理", col: 0, row: 1 },
    { id: "n2", label: "処理遅延・\n電力消費増", col: 0, row: 2, tone: "accent" },
  ],
  edges: [
    { from: "n0", to: "n1" },
    { from: "n1", to: "n2" },
  ],
};

export const SMURF: Figure = {
  type: "table",
  caption: "サービス妨害で集中する通信の種類",
  headers: ["種類", "被害側で目立つもの"],
  rows: [
    ["Smurf", "多数のICMPエコー応答"],
    ["SYNフラッド", "TCPの接続開始要求"],
    ["HTTPフラッド", "Webへの大量の要求"],
  ],
};

export const SIDE: Figure = {
  type: "diagram",
  caption: "機器の仕様で定めた出力と、処理に伴う現象",
  nodes: [
    { id: "n0", label: "機器の処理", col: 0, row: 0.5 },
    { id: "n1", label: "正規の出力\n処理結果", col: 1, row: 0 },
    { id: "n2", label: "付随する現象\n時間・電力", col: 1, row: 1 },
  ],
  edges: [
    { from: "n0", to: "n1" },
    { from: "n0", to: "n2" },
  ],
};

export const CRYPTREC: Figure = {
  type: "table",
  caption: "出題時のCRYPTREC暗号リストの位置付け",
  headers: ["区分", "選定の考え方"],
  rows: [
    ["電子政府推奨", "実績なども踏まえて利用を推奨"],
    ["推奨候補", "安全性と実装性能を確認し、将来の推奨候補とする"],
    ["運用監視", "互換性維持などのため継続利用を監視"],
  ],
};

export const CSRF: Figure = {
  type: "table",
  caption: "CSRFとXSSでサーバ側が確認するもの",
  headers: ["対策", "確認する場面"],
  rows: [
    ["CSRF対策", "状態変更の要求を受けたときにトークンを照合"],
    ["XSS対策", "値を画面に出すときに出力先に合わせてエスケープ"],
  ],
};

export const OP25B: Figure = {
  type: "sequence",
  caption: "OP25Bが制限する経路と正規の投稿経路",
  actors: ["利用端末", "契約先メール", "外部メール"],
  steps: [
    {
      from: "利用端末",
      to: "外部メール",
      label: "外部への直接送信（TCP 25）",
      blocked: true,
      tone: "ng",
    },
    { from: "利用端末", to: "契約先メール", label: "認証して投稿（例は587番）" },
    { from: "契約先メール", to: "外部メール", label: "サーバ間で配送（25番）" },
  ],
};

export const SPF: Figure = {
  type: "sequence",
  caption: "SPFで照合するのは配送してきたサーバのIP",
  actors: ["送信サーバ", "受信サーバ", "DNS"],
  steps: [
    { from: "送信サーバ", to: "受信サーバ", label: "メールを配送" },
    { from: "受信サーバ", to: "DNS", label: "エンベロープFromのドメインを照会" },
    { from: "DNS", to: "受信サーバ", label: "許可する送信元を示すSPF情報", dashed: true },
    { over: ["受信サーバ"], note: "接続元IPと照合" },
  ],
};

export const STATE: Figure = {
  type: "sequence",
  caption: "戻り通信の判定に使うのは直前の接続状態",
  actors: ["内部端末", "FW", "外部サーバ"],
  steps: [
    { from: "内部端末", to: "FW", label: "接続を開始" },
    { from: "FW", to: "外部サーバ", label: "許可した接続を記録して転送" },
    { from: "外部サーバ", to: "FW", label: "応答", dashed: true },
    { from: "FW", to: "内部端末", label: "記録と一致する戻り通信を許可", dashed: true },
  ],
};

export const FK: Figure = {
  type: "table",
  caption: "製品表に番号101だけがある場合の在庫登録",
  headers: ["在庫側の製品番号", "親表での照合", "結果"],
  rows: [
    ["101", "該当行あり", "登録できる"],
    ["102", "該当行なし", "参照制約違反"],
  ],
};

export const MASHUP: Figure = {
  type: "diagram",
  caption: "APIを組み合わせた店舗検索の例",
  nodes: [
    { id: "n0", label: "地図サービス", col: 0, row: 0 },
    { id: "n1", label: "店舗データ", col: 0, row: 1 },
    { id: "n2", label: "最寄りの店を\n地図に表示", col: 1, row: 0.5, tone: "accent" },
  ],
  edges: [
    { from: "n0", to: "n2" },
    { from: "n1", to: "n2" },
  ],
};

export const VA: Figure = {
  type: "table",
  caption: "証明書のライフサイクルを担当する機関",
  headers: ["担当", "受け付ける内容"],
  rows: [
    ["登録局（RA）", "本人確認を伴う発行申請"],
    ["発行局（IA）", "審査済みの証明書の発行"],
    ["検証局（VA）", "発行後の失効状態の問合せ"],
  ],
};

export const CVE: Figure = {
  type: "table",
  caption: "脆弱性情報を管理する台帳の列に例えると",
  headers: ["略語", "記録する情報"],
  rows: [
    ["CVE", "どの脆弱性かを指す識別子"],
    ["CVSS", "深刻度の評価値"],
    ["CWE", "原因となる弱点の種類"],
    ["CPE", "対象の製品やバージョン"],
  ],
};

export const DKIM: Figure = {
  type: "sequence",
  caption: "DKIMはメールの署名をDNSの公開鍵で検証する",
  actors: ["送信側", "受信側", "DNS"],
  steps: [
    { from: "送信側", to: "受信側", label: "署名付きメール" },
    { from: "受信側", to: "DNS", label: "署名ドメインとセレクタで照会" },
    { from: "DNS", to: "受信側", label: "公開鍵", dashed: true },
    { over: ["受信側"], note: "署名対象が変わっていないか検証" },
  ],
};

export const KIT: Figure = {
  type: "table",
  caption: "問題文が指す範囲を見分ける",
  headers: ["用語", "指すもの"],
  rows: [
    ["脆弱性", "製品に存在する欠陥"],
    ["エクスプロイトコード", "欠陥を利用するプログラム"],
    ["エクスプロイトキット", "複数のプログラムと管理機能をまとめたもの"],
  ],
};

export const SQL: Figure = {
  type: "sequence",
  caption: "SQLの構造と入力値を分ける静的プレースホルダの例",
  actors: ["アプリ", "DBMS"],
  steps: [
    { from: "アプリ", to: "DBMS", label: "値の位置を示したSQLのひな形" },
    { over: ["DBMS"], note: "SQLの構造を確定" },
    { from: "アプリ", to: "DBMS", label: "入力を値としてバインド" },
    { over: ["DBMS"], note: "値を条件に当てはめて実行" },
  ],
};

export const DNSSEC: Figure = {
  type: "sequence",
  caption: "DNSSECで検証するのは応答に含まれるデータの真正性",
  actors: ["端末", "検証用DNS", "権威DNS"],
  steps: [
    { from: "端末", to: "検証用DNS", label: "名前を問合せ" },
    { from: "検証用DNS", to: "権威DNS", label: "レコードを照会" },
    { from: "権威DNS", to: "検証用DNS", label: "レコード集合と署名", dashed: true },
    { over: ["検証用DNS"], note: "信頼の連鎖と署名を検証" },
    { from: "検証用DNS", to: "端末", label: "検証に成功した結果", dashed: true },
  ],
};

export const SOFT: Figure = {
  type: "diagram",
  caption: "障害の後に残る機能から設計の狙いを読む",
  nodes: [
    { id: "n0", label: "一部が故障", col: 0, row: 0.5 },
    { id: "n1", label: "縮退して継続\nフェールソフト", col: 1, row: 0 },
    { id: "n2", label: "安全側に移行\nフェールセーフ", col: 1, row: 1 },
  ],
  edges: [
    { from: "n0", to: "n1" },
    { from: "n0", to: "n2" },
  ],
};

export const COMMAND: Figure = {
  type: "table",
  caption: "入力値が渡る先と、そこに置く防御策",
  headers: ["解釈するもの", "入力の扱い"],
  rows: [
    ["シェル", "外部コマンドの呼出しを避け、専用APIを使う"],
    ["DBMS", "SQLのひな形と値を分ける"],
    ["ブラウザ", "出力先の文脈に応じて値をエスケープする"],
  ],
};

export const CHAIN: Figure = {
  type: "diagram",
  caption: "前のブロックへの参照で履歴をつなぐ",
  nodes: [
    { id: "n0", label: "Aの記録", col: 0, row: 0 },
    { id: "n1", label: "Bの記録\nAのハッシュ", col: 0, row: 1 },
    { id: "n2", label: "Cの記録\nBのハッシュ", col: 0, row: 2, tone: "accent" },
  ],
  edges: [
    { from: "n0", to: "n1" },
    { from: "n1", to: "n2" },
  ],
};

export const NOTICE: Figure = {
  type: "sequence",
  caption: "NOTICEの調査結果が機器の利用者へ届くまで",
  actors: ["NICT", "ISP", "利用者"],
  steps: [
    { from: "NICT", to: "ISP", label: "リスクのある機器の情報" },
    { from: "ISP", to: "利用者", label: "対象の契約者に注意喚起" },
    { over: ["利用者"], note: "設定や更新状況を点検" },
  ],
};

export const CRYPTORG: Figure = {
  type: "diagram",
  caption: "電子政府の暗号選定で役割を切り分ける",
  nodes: [
    { id: "n0", label: "CRYPTREC\n技術の評価", col: 0, row: 0 },
    { id: "n1", label: "総務省等\nリスト策定", col: 0, row: 1 },
    { id: "n2", label: "調達担当\n選定に利用", col: 0, row: 2, tone: "accent" },
  ],
  edges: [
    { from: "n0", to: "n1" },
    { from: "n1", to: "n2" },
  ],
};

export const MITB: Figure = {
  type: "flow",
  caption: "ログイン後の取引内容まで確認する理由",
  steps: [
    { actor: "ログイン", text: "本人の認証が成功する" },
    { actor: "取引", text: "端末に表示された内容と銀行が受け取る内容が異なるおそれ" },
    { actor: "確認", text: "別の信頼できる経路で振込先と金額を照合する" },
  ],
};

export const DBMOVE: Figure[] = [
  {
    type: "diagram",
    caption: "移設後はWebAPからDBへ向かう通信だけがこのFWを通る",
    nodes: [
      { id: "web", label: "WebAP", col: 0, row: 0 },
      { id: "fw", label: "FW", col: 1, row: 0, tone: "accent" },
      { id: "db", label: "DB", col: 2, row: 0, shape: "db" },
      { id: "pc", label: "管理PC", col: 2, row: 1 },
    ],
    edges: [
      { from: "web", to: "fw" },
      { from: "fw", to: "db", label: "ODBC" },
      { from: "pc", to: "db", label: "SSH" },
    ],
    groups: [
      { label: "DMZ", col: 0, row: 0, w: 1, h: 1 },
      { label: "内部", col: 2, row: 0, w: 1, h: 2 },
    ],
    cell: { h: 128 },
  },
  {
    type: "table",
    caption: "DBの移設でFWを通る経路が入れ替わる",
    headers: ["DBへの通信", "移設前", "移設後"],
    rows: [
      ["管理PCのSSH", "内部からDMZへ通過", "内部で完結し許可ルールは不要"],
      ["WebAPのODBC", "DMZ内で完結", "DMZから内部へ通す許可が必要"],
    ],
  },
];

export const SMTPAUTH: Figure = {
  type: "sequence",
  caption: "SMTP-AUTHは投稿者を送信サーバで認証する",
  actors: ["メーラ", "送信サーバ", "宛先サーバ"],
  steps: [
    { from: "メーラ", to: "送信サーバ", label: "保護した通信路で認証" },
    { from: "送信サーバ", to: "メーラ", label: "認証成功", dashed: true },
    { from: "メーラ", to: "送信サーバ", label: "メールを投稿" },
    { from: "送信サーバ", to: "宛先サーバ", label: "宛先へ配送" },
  ],
};

export const STP: Figure = {
  type: "flow",
  caption: "STPは物理的な冗長性を残してループを防ぐ",
  steps: [
    { actor: "選出", text: "基準となるルートブリッジを決める" },
    { actor: "平常時", text: "余分な経路でのフレーム転送を止めて木構造にする" },
    { actor: "障害時", text: "経路を再計算し、予備の経路を使えるようにする" },
  ],
};

export const COMMIT: Figure = {
  type: "sequence",
  caption: "ログを永続化すればデータ本体は後から反映できる",
  actors: ["アプリ", "DBMS", "永続記憶"],
  steps: [
    { from: "アプリ", to: "DBMS", label: "コミットを要求" },
    { from: "DBMS", to: "永続記憶", label: "更新ログとコミット記録を書き出す" },
    { from: "永続記憶", to: "DBMS", label: "永続化を確認", dashed: true },
    { from: "DBMS", to: "アプリ", label: "コミット完了", dashed: true },
    { from: "DBMS", to: "永続記憶", label: "未反映のデータを後から書き出せる" },
  ],
};

export const CAA: Figure = {
  type: "sequence",
  caption: "CAAは証明書の発行前に確認する",
  actors: ["ドメイン管理者", "DNS", "認証局"],
  steps: [
    { from: "ドメイン管理者", to: "DNS", label: "発行を許可する認証局を登録" },
    { from: "認証局", to: "DNS", label: "対象のドメインを照会", dashed: true },
    { from: "DNS", to: "認証局", label: "CAAレコード" },
    { over: ["認証局"], note: "自局が発行可能か判断" },
  ],
};

export const CASB: Figure = {
  type: "flow",
  caption: "CASBで未承認クラウドの利用を管理する例",
  steps: [
    { actor: "可視化", text: "通信ログなどから利用中のサービスを洗い出す" },
    { actor: "判断", text: "承認済みの一覧や社内規程と照合する" },
    { actor: "制御", text: "機密ファイルの持出しを制限し、担当者に通知する" },
  ],
};

export const HSTS: Figure = {
  type: "sequence",
  caption: "HSTSを記憶した後はHTTP要求を送る前に切り替わる",
  actors: ["ブラウザ", "Webサーバ"],
  steps: [
    { from: "ブラウザ", to: "Webサーバ", label: "最初のHTTPS接続" },
    { from: "Webサーバ", to: "ブラウザ", label: "HTTPS応答でHSTSを通知", dashed: true },
    { over: ["ブラウザ"], note: "有効期間中のHTTP指定をHTTPSに変更" },
    { from: "ブラウザ", to: "Webサーバ", label: "最初からHTTPSで要求" },
  ],
};

export const OWE: Figure = {
  type: "table",
  caption: "公衆無線LANで区別したい暗号化と認証",
  headers: ["方式", "無線区間の暗号化", "利用者の認証"],
  rows: [
    ["従来のオープン接続", "なし", "なし"],
    ["Enhanced Open", "端末ごとに暗号化", "なし"],
    ["WPA2-Enterprise", "あり", "802.1Xで認証"],
  ],
};

export const TDD: Figure = {
  type: "flow",
  caption: "テスト駆動開発で変更を小さく進める1周",
  steps: [
    { actor: "失敗", text: "必要な振る舞いをテストに書き、失敗を確認する" },
    { actor: "成功", text: "そのテストを通す最小限の実装を加える" },
    { actor: "整理", text: "テストが通る状態を保ちながら構造を改善する" },
  ],
};

export const ADVERSARIAL: Figure = {
  type: "table",
  caption: "学習時と利用時のどこで異常が起きるか",
  headers: ["種類", "変化するデータ", "影響する段階"],
  rows: [
    ["データ汚染", "学習用データ", "モデルを作る段階"],
    ["敵対的サンプル", "判定対象の入力", "学習済みモデルの推論時"],
  ],
};

export const PTH: Figure = {
  type: "table",
  caption: "認証情報の保護で区別すべき対象",
  headers: ["事象", "保護・監視の対象"],
  rows: [
    ["パスワード流出", "平文での保存や送信の有無"],
    ["Pass-the-Hash", "端末の認証情報と不審な横断ログオン"],
    ["セッションの不正利用", "発行済みセッションの識別子"],
  ],
};

export const PQC: Figure = {
  type: "table",
  caption: "耐量子計算機暗号と量子鍵配送の役割",
  headers: ["名称", "使う環境", "目的"],
  rows: [
    ["PQC", "従来のコンピュータ", "量子計算機の利用も考慮した暗号・署名など"],
    ["QKD", "量子通信路と認証された古典通信路", "両者で鍵を共有"],
  ],
};

export const FIPS: Figure = {
  type: "table",
  caption: "評価対象の単位を切り分ける",
  headers: ["規格", "主な対象"],
  rows: [
    ["FIPS 140-3", "暗号処理を担うモジュール"],
    ["ISO/IEC 15408", "IT製品などのセキュリティ機能と保証"],
    ["ISO/IEC 27001", "組織の情報セキュリティマネジメントシステム"],
  ],
};

export const WPA: Figure = {
  type: "table",
  caption: "WPA3で接続時の本人確認をどう行うか",
  headers: ["方式", "利用者の識別", "認証の仕組み"],
  rows: [
    ["Personal", "共通のパスフレーズを知る端末", "SAE"],
    ["Enterprise", "個別の資格情報を持つ端末や利用者", "IEEE 802.1XとEAP"],
  ],
};

export const TLS13: Figure = {
  type: "table",
  caption: "TLS 1.3の暗号スイート名を読む例",
  headers: ["要素", "TLS_AES_128_GCM_SHA256の場合"],
  rows: [
    ["認証付き暗号", "AES_128_GCM"],
    ["鍵導出などのハッシュ", "SHA256"],
    ["鍵交換方式・署名方式", "スイート名には含まれず別に合意"],
  ],
};

export const MEDIA: Figure = {
  type: "table",
  caption: "コンテンツ保護方式を利用対象で見分ける",
  headers: ["方式", "利用例"],
  rows: [
    ["AACS", "市販のブルーレイディスクなど"],
    ["CPRM", "録画用DVDなどの記録型媒体"],
    ["HDCP", "映像機器とディスプレイ間の伝送"],
  ],
};

export const QKD: Figure = {
  type: "table",
  caption: "鍵を共有する段階と本文を保護する段階",
  headers: ["段階", "役割"],
  rows: [
    ["量子鍵配送", "量子通信と認証された古典通信で鍵を共有"],
    ["ワンタイムパッド", "本文と同じ長さの一様ランダムな秘密鍵を一度だけ使用"],
  ],
};

export const IMAPS: Figure = {
  type: "table",
  caption: "メールを送る場面と受け取る場面のポート例",
  headers: ["用途", "方式", "TCPポート"],
  rows: [
    ["サーバ上のメールを読む", "IMAPS", "993"],
    ["メールを投稿する", "SubmissionとSTARTTLS", "587"],
    ["サーバ間で配送する", "SMTP", "25"],
  ],
};

export const MAC: Figure = {
  type: "sequence",
  caption: "MACの受信側は同じ共通鍵で認証符号を計算する",
  actors: ["送信側", "受信側"],
  steps: [
    { over: ["送信側"], note: "本文と共有する鍵からMACを計算" },
    { from: "送信側", to: "受信側", label: "本文とMAC" },
    { over: ["受信側"], note: "受信した本文と共通鍵で再計算" },
    { over: ["受信側"], note: "受け取ったMACと照合" },
  ],
};

export const CA: Figure = {
  type: "sequence",
  caption: "審査と発行を担当する機関を分けて見る",
  actors: ["申請者", "登録局RA", "発行局IA"],
  steps: [
    { from: "申請者", to: "登録局RA", label: "申請と本人確認資料" },
    { over: ["登録局RA"], note: "本人確認と申請内容の審査" },
    { from: "登録局RA", to: "発行局IA", label: "承認した申請を連携" },
    { over: ["発行局IA"], note: "証明書に署名して発行" },
  ],
};

export const FRAME: Figure = {
  type: "table",
  caption: "正規ページの埋込みを制御する二つの応答ヘッダー",
  headers: ["仕組み", "指定の例", "意味"],
  rows: [
    ["CSPのframe-ancestors", "'none'", "他のフレームからの埋込みを拒否"],
    ["X-Frame-Options", "SAMEORIGIN", "同一オリジン内の埋込みに限定"],
  ],
};

export const DNSPROTECT: Figure = {
  type: "flow",
  caption: "DNSキャッシュの誤った登録を防ぐ確認点",
  steps: [
    { actor: "問合せ時", text: "送信元ポートと識別子を予測しにくくする" },
    { actor: "応答時", text: "問合せの内容や通信相手との対応を確認する" },
    { actor: "署名の検証", text: "DNSSECで検証に失敗したデータを信用しない" },
  ],
};

export const ISMAP: Figure = {
  type: "flow",
  caption: "政府機関がクラウドを調達する前の評価",
  steps: [
    { actor: "事業者", text: "対象サービスの管理策を整え、監査を受ける" },
    { actor: "制度側", text: "審査を経てクラウドサービスをリストに登録する" },
    { actor: "調達側", text: "登録範囲と自組織の要件を照合する" },
  ],
};

export const CSF: Figure = {
  type: "flow",
  caption: "設問が指定するCSF 1.1の五つの機能を障害例で読む",
  steps: [
    { actor: "識別", text: "重要なサーバと依存先を把握する" },
    { actor: "防御", text: "管理操作を許可された人に限定する" },
    { actor: "検知", text: "いつもと異なる操作を発見する" },
    { actor: "対応", text: "影響範囲を調べて拡大を防ぐ" },
    { actor: "復旧", text: "保全したデータからサービスを戻す" },
  ],
};

export const TIMING: Figure = {
  type: "table",
  caption: "サイドチャネルの分類は付随して現れる量で決まる",
  headers: ["分類", "着目する量"],
  rows: [
    ["タイミング", "処理が終わるまでの時間"],
    ["電力に関するもの", "機器が消費する電力"],
    ["電磁波に関するもの", "機器から漏れる電磁波"],
  ],
};

export const EVIDENCE: Figure = {
  type: "flow",
  caption: "ARPキャッシュの次に何を保全するか",
  steps: [
    { actor: "揮発する情報", text: "動的に追加された経路情報は電源断で消える" },
    { actor: "ローカルの記録", text: "ディスクのファイルは通常、電源断後も残る" },
    { actor: "外部の記録", text: "別サーバのログは対象PCの停止だけでは失われない" },
  ],
};

export const AUDIT: Figure = {
  type: "flow",
  caption: "リスクに応じて監査時間の配分を変える",
  steps: [
    { actor: "評価", text: "障害の起きやすさと業務への影響を見積もる" },
    { actor: "計画", text: "リスクの大きな領域へ監査人と時間を重点配分する" },
    { actor: "見直し", text: "業務や環境の変化でリスクが変われば計画を調整する" },
  ],
};

export const MIRAI: Figure = {
  type: "flow",
  caption: "IoT機器をボット化させないための管理例",
  steps: [
    { actor: "導入時", text: "初期認証情報を変更し、不要な遠隔管理を停止する" },
    { actor: "運用中", text: "更新を適用し、外部に公開する機能を限定する" },
    { actor: "監視時", text: "普段と異なる大量通信を検知して機器を隔離する" },
  ],
};

export const CPS: Figure = {
  type: "table",
  caption: "証明書に関する文書は何を知りたいかで選ぶ",
  headers: ["文書", "確認できる内容"],
  rows: [
    ["CP（証明書ポリシー）", "どの用途・条件で証明書を使うか"],
    ["CPS（認証局運用規程）", "認証局が申請の審査・発行・失効をどう行うか"],
    ["CRL（失効リスト）", "どの証明書が期限前に失効したか"],
  ],
};

export const OAUTH: Figure = {
  type: "sequence",
  caption: "OAuth 2.0で写真の読取りだけを許可する例（概要）",
  actors: ["利用者", "認可サーバ", "アプリ", "写真API"],
  steps: [
    { from: "利用者", to: "認可サーバ", label: "写真の読取りに同意" },
    { from: "認可サーバ", to: "アプリ", label: "アクセストークンを発行" },
    { from: "アプリ", to: "写真API", label: "トークンを添えて要求" },
    { over: ["写真API"], note: "許可された範囲を確認" },
    { from: "写真API", to: "アプリ", label: "写真を返す", dashed: true },
  ],
};

export const DOT1X: Figure = {
  type: "sequence",
  caption: "IEEE 802.1Xで認証を求める端末と中継する装置",
  actors: ["サプリカント", "認証装置", "認証サーバ"],
  steps: [
    { from: "サプリカント", to: "認証装置", label: "端末がEAPで応答" },
    { from: "認証装置", to: "認証サーバ", label: "スイッチやAPが中継" },
    { from: "認証サーバ", to: "認証装置", label: "認証成功を通知", dashed: true },
    { over: ["認証装置"], note: "対象ポートの通信を許可" },
  ],
};

export const CONTROL: Figure = {
  type: "table",
  caption: "利用者管理のどこに統制を置くか",
  headers: ["統制", "適用する範囲", "例"],
  rows: [
    ["全般統制", "業務システムを支える運用全体", "ID登録や削除の管理手続"],
    ["業務処理統制", "個別のアプリに組み込む処理", "利用者認証や取引の入力チェック"],
  ],
};

export const MITRE: Figure = {
  type: "table",
  caption: "脆弱性と観測した行動では参照する資料が異なる",
  headers: ["知りたいこと", "参照先"],
  rows: [
    ["どの脆弱性か", "CVE"],
    ["どのような弱点の種類か", "CWE"],
    ["どんな目的・手法の行動が観測されたか", "MITRE ATT&CK"],
  ],
};

export const SECURE_COOKIE: Figure = {
  type: "sequence",
  caption: "Secure付きCookieを受け取った後の送信先",
  actors: ["ブラウザ", "同じサイト"],
  steps: [
    { from: "同じサイト", to: "ブラウザ", label: "HTTPSでSecure付きCookieを設定", dashed: true },
    { from: "ブラウザ", to: "同じサイト", label: "HTTPSの要求にはCookieを付与" },
    { from: "ブラウザ", to: "同じサイト", label: "HTTPの要求にはこのCookieを付けない" },
  ],
};

export const BROADCAST: Figure = {
  type: "sequence",
  caption: "ルータは受け取った一斉送信フレームを別のLANへ流さない",
  actors: ["LAN内の端末", "ルータ", "別のLAN"],
  steps: [
    { from: "LAN内の端末", to: "ルータ", label: "宛先MACが全ビット1のフレーム" },
    { from: "ルータ", to: "別のLAN", label: "同じフレームは中継しない", blocked: true, tone: "ng" },
  ],
};

export const MAIL_TLS: Figure = {
  type: "sequence",
  caption: "通信路を保護するTLSは中継するたびに接続が分かれる",
  actors: ["送信サーバ", "中継サーバ", "受信サーバ"],
  steps: [
    { from: "送信サーバ", to: "中継サーバ", label: "一つ目のTLS接続" },
    { over: ["中継サーバ"], note: "この区間のTLSはここで終了" },
    { from: "中継サーバ", to: "受信サーバ", label: "別のTLS接続で配送" },
  ],
};
