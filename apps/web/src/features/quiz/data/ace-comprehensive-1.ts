import type { Question, Source } from "../types";

/**
 * Google Cloud Associate Cloud Engineer 対策 総合問題集 1（問1〜問50）。
 *
 * IPA の過去問題と違い、**問題文・選択肢・正解・解説のすべてを本サイトで書き下ろしている**。
 * どこかの認定試験の実際の設問ではなく、公式の模擬試験でもない。
 *
 * 典拠にした公開資料:
 * - Google Cloud「Associate Cloud Engineer 認定試験ガイド」（4 セクションの出題範囲。reference には節番号を書く）
 *
 * このセットは試験ガイドの全4セクション（環境の設定・計画と実装・運用・アクセスとセキュリティ）を
 * バランスよく網羅した総合演習である。単一選択42問・複数選択8問（各セクション2問）で構成し、
 * 実務の判断軸・CLI 操作・セキュリティ設計を横断的に確認する。
 */

const GUIDE = "Google Cloud「Associate Cloud Engineer 認定試験ガイド」";

const at = (no: number, section: string): Source => ({
  kind: "original",
  deck: "ace-comprehensive-1",
  label: "ACE 総合1",
  no,
  reference: `${GUIDE} ${section}`,
});

const S1 = "セクション1 環境の設定";
const S2 = "セクション2 計画と実装";
const S3 = "セクション3 運用";
const S4 = "セクション4 アクセスとセキュリティ";

export const ACE_COMPREHENSIVE_1: [Question, ...Question[]] = [
  // ───────── セクション1 環境の設定（問1〜問10） ─────────
  {
    source: at(1, "1.1"),
    field: S1,
    answer: 0,
    text: "LA社は Google Cloud の 1 つの組織配下で、EC 事業部と物流事業部のそれぞれに本番・開発の複数プロジェクトを運用している。事業部ごとの管理者には自事業部配下の全プロジェクトを管理させつつ、全社共通のセキュリティ統制は組織全体へ一括適用し、新規プロジェクトにも自動で効かせたい。最適なリソース階層の設計はどれか。",
    choices: [
      {
        text: "組織の下に事業部別フォルダを置き、さらに配下に環境別フォルダを作ってプロジェクトを配置する。",
        note: "組織 → 事業部フォルダ → 環境フォルダ → プロジェクトの入れ子階層にすれば、組織全体の統制と事業部・環境単位の IAM 継承を両立できる。これが正解。",
      },
      {
        text: "事業部ごとに独立した Google Cloud 組織を 2 つ作成し、各組織の直下へ全プロジェクトを並列に配置する。",
        note: "組織を事業部単位で分けると、全社共通の組織ポリシーを一括適用しにくくなり、ID や請求の統合管理も煩雑になる。",
      },
      {
        text: "全事業部のプロジェクトを組織直下へ並列に置き、事業部名と環境名のラベルを付けて IAM 条件で制御する。",
        note: "プロジェクトのラベルは費用集計や検索の用途であり、IAM ポリシーの継承境界やアクセス制御の仕組みとしては機能しない。",
      },
      {
        text: "事業部ごとに単一の巨大プロジェクトを作成し、配下の全環境リソースを命名規則とネットワーク分離で管理する。",
        note: "本番と開発を同一プロジェクトへ同居させると、クォータ・IAM・課金境界が混在し誤操作が本番へ波及しやすくなる。",
      },
    ],
    explain:
      "Google Cloud のリソース階層は「組織 → フォルダ（入れ子可能） → プロジェクト → リソース」で構成され、IAM ロールや組織のポリシーは上位から下位へ自動的に継承される。全社共通の統制は単一の組織ノードに設定し、その下に事業部フォルダ、さらにその下に本番・開発などの環境フォルダを設けてプロジェクトを配置することで、管理権限の委任と新規プロジェクトへの自動継承を無理なく両立できる。",
    points: [
      "フォルダは入れ子にでき、事業部別・環境別の階層で IAM や組織ポリシーをまとめて継承できる。",
      "全社共通のガバナンスを維持するため、事業部ごとに組織自体を分割する構成は原則避ける。",
      "ラベルは課金分析や整理の目印であり、フォルダのような IAM 継承境界の代わりにはならない。",
    ],
  },
  {
    source: at(2, "1.1"),
    field: S1,
    answer: 2,
    text: "LB社は新しく作成したプロジェクト lb-analytics で Pub/Sub トピックを作成しようとしたところ、「Pub/Sub API がこのプロジェクトで有効になっていない」というエラーが発生した。最小限の影響範囲でこのエラーを解消する CLI 操作として最も適切なものはどれか。",
    choices: [
      {
        text: "組織ノードに対して gcloud services enable pubsub.googleapis.com を実行し全配下へ一括反映する。",
        note: "gcloud services enable はプロジェクト単位の操作であり、組織ノード全体に一括適用する仕組みではない。",
      },
      {
        text: "対象プロジェクトに roles/pubsub.admin を追加付与して対象 API が初回実行時に自動有効化されるのを待つ。",
        note: "IAM ロールを付与しても無効状態のサービス API が自動で有効になるわけではない。",
      },
      {
        text: "対象プロジェクトで gcloud services enable pubsub.googleapis.com を実行し API を有効化する。",
        note: "Google Cloud の各サービス API はプロジェクト単位で有効化する。--project=lb-analytics を指定して有効化するのが最小範囲かつ正確である。これが正解。",
      },
      {
        text: "Cloud Billing アカウントの管理画面から対象プロジェクト向けの Pub/Sub API 利用枠を事前に割り当てて有効にする。",
        note: "API の有効化は Service Usage API の管理対象であり、請求先アカウント画面から利用枠を割り当てる操作ではない。",
      },
    ],
    explain:
      "Google Cloud では、Compute Engine や Pub/Sub などの各サービスを利用する前に、対象プロジェクトごとに該当の API を有効化する必要がある。CLI では gcloud services enable pubsub.googleapis.com --project=lb-analytics のようにプロジェクト単位で有効化する。なお、この操作を行うには roles/serviceusage.serviceUsageAdmin などの権限が必要になる。",
    points: [
      "サービス API の有効化・無効化はプロジェクト単位で行う。",
      "CLI での有効化コマンドは gcloud services enable <サービス名>。",
      "IAM ロールが付与されていても、対象 API が無効ならリソース作成は失敗する。",
    ],
  },
  {
    source: at(3, "1.1"),
    field: S1,
    answer: 1,
    text: "LC社のエンジニアは、1 台の作業端末から開発用プロジェクト lc-dev（アカウント dev@lc.example）と本番用プロジェクト lc-prod（アカウント ops@lc.example）の両方を gcloud CLI で操作している。誤操作を防ぎつつ、アカウント・プロジェクト・既定リージョンをまとめて安全に切り替える方法として最も適切なものはどれか。",
    choices: [
      {
        text: "開発用と本番用で別々の OS ユーザーを作成し、作業を切り替えるたびに再ログインして既定の認証情報を個別に切り替える。",
        note: "OS ユーザーを分けるのは手間が大きく、gcloud CLI に標準で用意されている名前付き構成の仕組みを活かせていない。",
      },
      {
        text: "gcloud config configurations create で環境別の構成を作成し、activate で切り替えて運用する。",
        note: "名前付き構成（configurations）を使えば、アカウント・プロジェクト・リージョン/ゾーンの組を 1 コマンドで切り替えられ、誤操作防止に有効である。これが正解。",
      },
      {
        text: "gcloud config set project を毎回手動で打ち替え、認証アカウントは両環境で共通のオーナー権限を使い回す。",
        note: "プロジェクトだけを切り替えてアカウントを共有すると、本番への誤爆リスクと過剰権限の問題が残る。",
      },
      {
        text: "gcloud auth application-default login を環境ごとに実行し、プロジェクト ID を環境変数へ上書き保存する。",
        note: "application-default login はクライアント ライブラリ向けの ADC 設定であり、gcloud コマンド自体のアカウント切り替えとは別である。",
      },
    ],
    explain:
      "gcloud CLI の名前付き構成（gcloud config configurations）を使うと、開発用・本番用といった用途ごとに、認証アカウント・対象プロジェクト・既定のリージョンやゾーンなどのプロパティ一式を保存できる。gcloud config configurations create prod で作成して各値を設定し、作業時には gcloud config configurations activate prod で一括切り替えを行うことで、アカウントやプロジェクトの取り違えを防げる。",
    points: [
      "複数環境の切り替えには gcloud config configurations create / activate / list を使う。",
      "名前付き構成はアカウント・プロジェクト・リージョン/ゾーンをまとめて保持できる。",
      "gcloud auth application-default login はアプリ/ライブラリ用（ADC）であり、gcloud CLI 本体の認証とは役割が異なる。",
    ],
  },
  {
    source: at(4, "1.1"),
    field: S1,
    answer: [0, 2],
    text: "LD社は 5 つの開発チームに所属する 120 名のエンジニアへ Google Cloud 環境を展開するにあたり、入社・異動・退職時の権限管理と監査を効率化したい。Google Cloud のベスト プラクティスに沿った ID・権限設計として適切なものを2つ選べ。",
    choices: [
      {
        text: "Cloud Identity で企業ドメインのユーザーを一元管理し、既存の社内 IdP と連携してアカウントを同期する。",
        note: "個人の Gmail ではなく Cloud Identity で企業管理アカウントを発行し、既存 IdP と SSO・プロビジョニング連携することで退職時の即時失効も可能になる。これが正解。",
      },
      {
        text: "監査時の追跡性を高めるため、IAM ポリシーでは Google グループを使わず個人アカウントへ直接ロールを付与する。",
        note: "個人単位で IAM ポリシーを付与すると異動・退職時のメンテナンス漏れが起きやすい。監査ログにはグループ経由でも実行者個人（principalEmail）が記録される。",
      },
      {
        text: "職務やチーム単位で Google グループを作成し、ロールはグループへ付与してメンバーの増減だけで権限を管理する。",
        note: "IAM ロールを Google グループへ紐付けておけば、人員の増減や異動をグループ メンバーシップの変更だけで安全に反映できる。これが正解。",
      },
      {
        text: "異動時の作業を減らすため、全エンジニアを単一の Google グループへ所属させて全プロジェクトの編集者ロールを付与する。",
        note: "全員に全プロジェクトの編集者ロールを付与するのは最小権限の原則に反し、誤操作や侵害時の影響範囲が過大になる。",
      },
    ],
    explain:
      "企業で Google Cloud を運用する際の基本は、Cloud Identity（または Google Workspace）で組織ドメイン配下のユーザーを一元管理し、既存の社内 IdP（Active Directory や Okta など）と連携することである。さらに、IAM ポリシーでは個人アカウントではなく職務・チーム別の Google グループへロールを付与することで、入社・異動・退職時の権限変更をグループ管理に集約できる。なお、グループ経由で権限を得た場合も Cloud Audit Logs には操作した個人のメールアドレスが記録されるため、監査上の追跡性は損なわれない。",
    points: [
      "ユーザー管理は Cloud Identity と社内 IdP 連携で一元化する。",
      "IAM ロールは個人ではなく職務・チーム単位の Google グループへ付与する。",
      "グループ経由のアクセスでも、Cloud Audit Logs には実行した個人の ID が記録される。",
    ],
  },
  {
    source: at(5, "1.1"),
    field: S1,
    answer: 3,
    text: "LE社の運用担当者が、自分のローカル Linux 端末で gcloud container clusters get-credentials を実行した直後に kubectl get pods を実行したところ、gke-gcloud-auth-plugin が見つからない旨のエラーで接続できなかった。この問題を解決するための対応として最も適切なものはどれか。",
    choices: [
      {
        text: "kubectl auth reconcile を実行してクラスタ側の RBAC 定義を再構築し、認証プラグインなしで接続する。",
        note: "kubectl auth reconcile は RBAC マニフェストの差分適用コマンドであり、GKE の認証プラグイン不足は解消しない。",
      },
      {
        text: "gcloud container clusters update でクラスタ側の認証方式を基本認証へ戻し、静的パスワードで接続する。",
        note: "GKE のレガシー基本認証は廃止されており、セキュリティ観点からも使用できない。",
      },
      {
        text: "gcloud auth login --enable-gdrive-access を再実行し、ローカルの kubeconfig へ認証トークンを書き戻す。",
        note: "Google Drive スコープの追加は GKE の kubectl 認証とは無関係であり、不足しているプラグインの代わりにならない。",
      },
      {
        text: "gcloud components install gke-gcloud-auth-plugin でプラグインを導入し、認証情報を再取得する。",
        note: "GKE 1.26 以降では kubectl がクラスタ認証を行うために gke-gcloud-auth-plugin が必須である。CLI へプラグインをインストールすれば解消する。これが正解。",
      },
    ],
    explain:
      "GKE では kubectl からクラスタへ認証する際に、gke-gcloud-auth-plugin バイナリを使用して Google Cloud の認証トークンを取得する仕組みになっている。Cloud Shell には標準で導入済みだが、ローカル端末に Google Cloud CLI をインストールした直後は未導入の場合がある。tar アーカイブ版 CLI では gcloud components install gke-gcloud-auth-plugin（apt/yum などのパッケージ管理版では google-cloud-cli-gke-gcloud-auth-plugin パッケージ）を導入することで解決する。",
    points: [
      "ローカル端末から GKE へ kubectl 接続するには gke-gcloud-auth-plugin が必要。",
      "tar 版 gcloud CLI では gcloud components install gke-gcloud-auth-plugin で導入する。",
      "Cloud Shell には gcloud・kubectl・gke-gcloud-auth-plugin があらかじめ同梱されている。",
    ],
  },
  {
    source: at(6, "1.2"),
    field: S1,
    answer: 0,
    text: "LF社の財務部門が管理する Cloud Billing アカウントに対して、インフラ担当者が新規プロジェクトを紐付けられるようにしたい。支払い方法の変更や他の請求管理者の編集は許可せず、最小権限でプロジェクトの紐付けだけを許可する場合、付与すべき IAM ロールの組み合わせとして最も適切なものはどれか。",
    choices: [
      {
        text: "プロジェクト側で roles/billing.projectManager、請求先アカウント側で roles/billing.user を付与する。",
        note: "プロジェクトを請求先アカウントへ紐付けるには、プロジェクト側での紐付け権限と請求先アカウント側での利用権限の双方が必要である。これが正解。",
      },
      {
        text: "プロジェクト側で roles/viewer、請求先アカウント側で roles/billing.viewer を付与して紐付け操作を許可する。",
        note: "閲覧者ロールだけでは課金リンクの作成・変更といった書き込み操作は実行できない。",
      },
      {
        text: "組織ノード側で roles/billing.admin と roles/billing.costsManager の両方を付与して一括管理させる。",
        note: "roles/billing.admin は支払い方法の変更や請求管理者の追加・削除まで許可してしまうため過剰権限である。",
      },
      {
        text: "プロジェクト側で roles/editor、請求先アカウント側で roles/billing.costsManager を付与して紐付けさせる。",
        note: "roles/billing.costsManager は予算やエクスポートの管理用であり、プロジェクトを請求先アカウントへ紐付ける権限を持たない。",
      },
    ],
    explain:
      "プロジェクトを Cloud Billing アカウントへ関連付ける（リンクする）操作は、プロジェクト側と請求先アカウント側の双方に対する権限チェックが行われる。最小権限の組み合わせは、対象プロジェクト（または上位のフォルダ・組織）に対する roles/billing.projectManager（プロジェクト課金管理者）と、対象請求先アカウントに対する roles/billing.user（請求先アカウント ユーザー）である。roles/billing.admin は支払い方法の変更まで可能になるため、要件に対して権限が広すぎる。",
    points: [
      "プロジェクトの課金リンクには「プロジェクト側」と「請求先アカウント側」の 2 つの権限が必要。",
      "最小権限は roles/billing.projectManager（プロジェクト側）+ roles/billing.user（請求先アカウント側）。",
      "roles/billing.costsManager は予算・エクスポート管理向けで、紐付け権限は含まない。",
    ],
  },
  {
    source: at(7, "1.2"),
    field: S1,
    answer: 1,
    text: "LG社は検証用のサンドボックス プロジェクトで、月額利用料が 5 万円に達した時点で課金を自動停止し、それ以上のコスト発生を防ぎたい。Cloud Billing の仕組みを踏まえた設計として最も適切なものはどれか。",
    choices: [
      {
        text: "Cloud Billing の予算設定で上限到達時の自動停止チェックを有効にし、課金リンクを自動で解除させる。",
        note: "Cloud Billing の予算機能には、しきい値到達時に課金やリソースを自動停止するチェックボックスは存在しない。",
      },
      {
        text: "予算アラートの通知先として Pub/Sub トピックを指定し、Cloud Run functions から課金リンクを解除する。",
        note: "予算アラート自体は通知しか行わないため、Pub/Sub 連携と Cloud Run functions を組み合わせてプログラムから課金を無効化するのが公式パターンである。これが正解。",
      },
      {
        text: "Cloud Monitoring のアラート ポリシーで請求額のしきい値を監視し、超過時にプロジェクトを自動削除する。",
        note: "Cloud Monitoring の標準アラート ポリシーで請求額を直接監視してプロジェクトを自動削除する機能はない。",
      },
      {
        text: "請求先アカウントに支出上限ポリシーを設定し、しきい値到達後の新規 API 呼び出しをすべて自動で遮断する。",
        note: "Cloud Billing には利用額に応じて自動的に API 呼び出しを遮断する支出上限ポリシーは用意されていない。",
      },
    ],
    explain:
      "Cloud Billing の予算（Budgets）とアラートは、実費や予測額がしきい値を超えた際にメールや Pub/Sub へ通知を送る機能であり、予算を設定しただけでは課金やリソース稼働は停止されない。上限到達時にコストを自動で止めたい場合は、予算のプログラマティック通知先として Pub/Sub トピックを設定し、メッセージを受信した Cloud Run functions から Cloud Billing API を呼び出して対象プロジェクトの課金リンクを解除（または対象リソースを停止）する仕組みを実装する。なお、課金リンクを解除するとプロジェクト内の全リソースが停止するため、本番環境ではなく検証環境向きである。",
    points: [
      "Cloud Billing の予算アラートは通知のみであり、自動で支出上限（キャップ）をかけない。",
      "自動停止したい場合は「予算 → Pub/Sub → Cloud Run functions → 課金無効化（またはリソース停止）」で組む。",
      "課金無効化は全サービスを停止させる強い操作なので、本番環境では慎重に扱う。",
    ],
  },
  {
    source: at(8, "1.2"),
    field: S1,
    answer: 2,
    text: "LH社は複数チームが共用する GKE クラスタと多数の Compute Engine VM を運用している。個別の VM・永続ディスク単位の費用に加えて、GKE の Namespace やラベルごとのコスト内訳を SQL で集計し Looker Studio で可視化したい。最も適切な設定はどれか。",
    choices: [
      {
        text: "Cloud Billing の標準使用量データだけを Cloud Storage へ CSV 形式で日次エクスポートして集計する。",
        note: "Cloud Storage への CSV/JSON 課金エクスポートは非推奨・廃止済みであり、標準データだけでは個別リソース単位の粒度も得られない。",
      },
      {
        text: "Cloud Billing の価格データ エクスポートのみを BigQuery へ有効化し、SKU 単価表から利用額を逆算する。",
        note: "価格データ エクスポートは SKU ごとの定価・契約単価の一覧であり、実際の利用量やリソースごとの請求額は含まれない。",
      },
      {
        text: "Cloud Billing の詳細な使用量コスト データを BigQuery へエクスポートし、GKE コスト割り当ても有効にする。",
        note: "詳細な使用量コスト データはリソース単位（VM やディスクなど）の明細を含み、GKE コスト割り当てを有効化することで Namespace・ラベル別の内訳も出力される。これが正解。",
      },
      {
        text: "Cloud Audit Logs の管理アクティビティ ログを BigQuery へシンク出力し、リソース作成履歴から課金額を集計する。",
        note: "監査ログには API の操作履歴は記録されるが、従量課金の使用量や金額データは含まれない。",
      },
    ],
    explain:
      "Cloud Billing の BigQuery エクスポートには「標準使用量コスト データ」と「詳細な使用量コスト データ」がある。標準データはプロジェクト・サービス・SKU 単位の集計だが、詳細な使用量コスト データ（Detailed usage cost）を有効にすると、個別の VM インスタンスや永続ディスクなどリソース単位（resource.name）の明細が BigQuery テーブルへ出力される。さらに GKE クラスタ側で「GKE コスト割り当て（GKE cost allocation）」を有効にすると、Namespace や Kubernetes ラベルごとの CPU・メモリ消費に基づくコスト内訳も同じ詳細テーブルから分析できるようになる。",
    points: [
      "個別リソース単位のコスト分析には BigQuery への「詳細な使用量コスト データ」エクスポートを使う。",
      "GKE の Namespace・ラベル別コストを詳細データへ反映するには「GKE コスト割り当て」を有効にする。",
      "BigQuery に蓄積した請求データは Looker Studio と直接連携してダッシュボード化できる。",
    ],
  },
  {
    source: at(9, "1.2"),
    field: S1,
    answer: [1, 3],
    text: "LI社は既存のオンプレミス 3 層システムを Google Cloud へ新規移行する際の月額予算を事前に見積もるとともに、すでに稼働中の別プロジェクトにあるアイドル VM や過剰スペックなインスタンスを継続的に見つけてコストを削減したい。活用すべき Google Cloud の機能として適切なものを2つ選べ。",
    choices: [
      {
        text: "Cloud Trace の分散トレース分析を使い、新規移行予定システムの月額費用見積もりと確約利用割引を試算する。",
        note: "Cloud Trace はアプリケーションのリクエスト遅延を分析するツールであり、料金見積もり機能は持たない。",
      },
      {
        text: "Google Cloud 料金計算ツールを使い、構成予定の VM やストレージ、ネットワーク転送料の月額を見積もる。",
        note: "Google Cloud Pricing Calculator を使えば、新規移行前に Compute・ストレージ・ネットワーク等の月額コストや割引適用後の試算を行える。これが正解。",
      },
      {
        text: "Cloud Armor のセキュリティ ポリシーを使い、既存環境で稼働率の低い VM を自動検出してマシンタイプを縮小する。",
        note: "Cloud Armor は DDoS 対策や WAF を提供するセキュリティ サービスであり、コスト最適化の推奨機能ではない。",
      },
      {
        text: "Active Assist の Recommender を使い、アイドル状態の VM や過剰なマシンタイプの最適化提案を確認する。",
        note: "Active Assist（Recommender）は稼働実績メトリクスに基づき、アイドル VM の停止やマシンタイプの適正化（サイジング）を自動提案する。これが正解。",
      },
    ],
    explain:
      "新規構築や移行前の事前見積もりには「Google Cloud 料金計算ツール（Pricing Calculator）」を利用し、想定する VM 台数・マシンタイプ・永続ディスク・ネットワーク下り転送料・確約利用割引（CUD）などを入力して月額を算出する。一方、すでに稼働している環境の無駄を洗い出すには「Active Assist（Recommender）」が有効であり、アイドル VM・未使用の静的 IP・過剰プロビジョニングされたマシンタイプ・未適用の確約利用割引などを自動で検出し、推定削減額とともに提案してくれる。",
    points: [
      "導入前の費用見積もり → Google Cloud 料金計算ツール（Pricing Calculator）。",
      "稼働中リソースのコスト最適化（アイドル VM や適正サイズ提案）→ Active Assist / Recommender。",
      "事前の見積もりと運用中の継続的なサイジングの両輪でコストを管理する。",
    ],
  },
  {
    source: at(10, "1.1"),
    field: S1,
    answer: 3,
    text: "LJ社のセキュリティ規程により、「本番」フォルダ配下で新規作成される Compute Engine VM にはパブリックな外部 IP アドレスを一切付与してはならない。ただし、「本番」フォルダ内にある特定の踏み台専用プロジェクトだけは例外として外部 IP の付与を許可したい。最も適切な実装方法はどれか。",
    choices: [
      {
        text: "「本番」フォルダ内の全 VPC ネットワークで上りファイアウォール ルールをすべて削除し、外部 IP の割り当て自体を禁止する。",
        note: "ファイアウォール ルールを削除しても外部 IP アドレスの作成・VM への割り当て自体は阻止できない。",
      },
      {
        text: "「本番」フォルダに対して roles/compute.publicIpAdmin を拒否する IAM ポリシーを設定し、外部 IP 付与を防ぐ。",
        note: "roles/compute.publicIpAdmin は BYOIP（持ち込み IP）管理用ロールであり、通常の外部 IP 付与を制御するものではない。",
      },
      {
        text: "「本番」フォルダで組織のポリシー constraints/gcp.resourceLocations を設定し、リージョン外の通信を遮断する。",
        note: "constraints/gcp.resourceLocations はリソースの作成先リージョンを制限する制約であり、外部 IP の付与有無は制御できない。",
      },
      {
        text: "「本番」フォルダで constraints/compute.vmExternalIpAccess を設定し、例外プロジェクト側だけ上書き許可する。",
        note: "組織のポリシー制約 constraints/compute.vmExternalIpAccess をフォルダで「すべて拒否」にし、例外プロジェクトだけ親の継承を上書き許可するのが標準設計である。これが正解。",
      },
    ],
    explain:
      "Compute Engine VM への外部 IP アドレス割り当てを組織・フォルダ単位で統制するには、組織のポリシー（Organization Policy）のリスト制約 constraints/compute.vmExternalIpAccess を使用する。「本番」フォルダで「すべて拒否」を設定すれば配下の全プロジェクトへ継承され、例外が必要な踏み台専用プロジェクト（あるいは特定の VM インスタンス）に対してのみポリシーを上書きして許可できる。なお、この制約は新規作成やインターフェース変更時に評価され、既存 VM の外部 IP を即座に剥奪するものではない。",
    points: [
      "VM への外部 IP 付与を統制する組織のポリシー制約は constraints/compute.vmExternalIpAccess。",
      "上位フォルダで「すべて拒否」を設定し、必要な例外プロジェクト（または特定 VM）だけを上書き許可できる。",
      "リージョン制限は constraints/gcp.resourceLocations であり、役割を混同しない。",
    ],
  },

  // ───────── セクション2 計画と実装（問11〜問25） ─────────
  {
    source: at(11, "2.1"),
    field: S2,
    answer: 1,
    text: "LK社は Docker コンテナとしてパッケージ化したステートレスな REST API を公開する。平日の昼休み時間帯だけアクセスが急増し、夜間や休日はアクセスがゼロになる。インフラの運用負荷を最小限に抑えつつ、リクエストがない時間帯のコンピューティング課金をゼロにしたい。最も適切な実行基盤はどれか。",
    choices: [
      {
        text: "Compute Engine の VM 上でコンテナを動かし、夜間は OS 側の定期処理でコンテナを停止して VM 課金をゼロにする。",
        note: "VM インスタンス自体が起動したままでは、内部のコンテナを止めても VM のコンピューティング課金は継続する。",
      },
      {
        text: "Cloud Run にコンテナ イメージをデプロイし、リクエストに応じた自動スケーリングと最小 0 インスタンス設定を使う。",
        note: "Cloud Run はフルマネージドなサーバーレス コンテナ基盤であり、HTTPS リクエストに応じて自動スケールし、無通信時は 0 台まで縮小して課金を止められる。これが正解。",
      },
      {
        text: "GKE Standard クラスタを構築し、ノード プールの自動スケーリングを使って常駐クラスタ上で API を稼働させる。",
        note: "GKE Standard はノード管理の運用負荷がかかるうえ、クラスタ管理費やシステム Pod 用ノードの課金が常時発生する。",
      },
      {
        text: "App Engine フレキシブル環境へコンテナをデプロイし、無通信時は自動で 0 インスタンスへ縮小して課金を完全に止める。",
        note: "App Engine フレキシブル環境は最小 1 インスタンスの常時稼働が必要であり、0 インスタンスへのスケールインはできない。",
      },
    ],
    explain:
      "ステートレスな HTTP コンテナを最小限の運用負荷で動かし、急増するトラフィックへの自動追従と無通信時のスケール トゥ ゼロ（課金ゼロ）を両立したい場合、Cloud Run が最も適している。Compute Engine では VM が起動している限り課金が続き、GKE Standard はクラスタとノードの運用負荷が大きい。App Engine フレキシブル環境もカスタム コンテナを動かせるが、常に 1 インスタンス以上が稼働するためゼロ スケールには対応していない。",
    points: [
      "ステートレス HTTP コンテナ + 最小運用 + スケール トゥ ゼロ → Cloud Run。",
      "App Engine フレキシブル環境は 0 インスタンスへ縮小できない（Standard 環境とは異なる）。",
      "Compute Engine は OS 内でアプリを止めても、VM 自体を停止しない限りコンピューティング課金が続く。",
    ],
  },
  {
    source: at(12, "2.1"),
    field: S2,
    answer: 0,
    text: "LL社は夜間のみ実行する動画トランスコードのバッチ処理を Compute Engine 上で動かしている。処理は 2 分ごとに Cloud Storage へチェックポイントを保存しており、途中で中断されても別インスタンスから続きを再開できる設計である。コンピューティング費用を最大限に抑えるための VM 選択として最も適切なものはどれか。",
    choices: [
      {
        text: "チェックポイントからの再開を前提に、通常のオンデマンド VM より大幅に安価な Spot VM を採用する。",
        note: "Spot VM は Google Cloud からいつプリエンプト（中断）されてもおかしくない代わりに大幅割引で提供され、フォールト トレラントなバッチ処理に最適である。これが正解。",
      },
      {
        text: "メモリ最適化マシン ファミリーの M3 を採用し、大容量メモリ上でエンコード処理を短時間に集約する。",
        note: "M3 は SAP HANA などの超大容量インメモリ DB 向けで時間単価が非常に高く、動画エンコードのコスト削減には不向きである。",
      },
      {
        text: "汎用マシン ファミリーの N2 に 3 年間のリソースベース確約利用割引を適用し、常時起動で夜間処理に備える。",
        note: "夜間しか稼働しないバッチ処理に 24 時間課金前提の 3 年確約利用割引を適用すると、昼間のアイドル分が無駄になる。",
      },
      {
        text: "共有コアの e2-micro インスタンスを単一構成で使い、動画変換を逐次実行して時間あたりの単価を抑える。",
        note: "e2-micro は軽量タスク向けの共有コアであり、負荷の高い動画トランスコードでは処理時間が極端に延びて夜間バッチに収まらない。",
      },
    ],
    explain:
      "Spot VM（旧プリエンプティブル VM の後継）は、Google Cloud の余剰キャパシティを通常のオンデマンド料金から最大 60〜91% 程度の大幅な割引で利用できる VM である。キャパシティが必要になった場合は 30 秒前の通知で中断される可能性があるが、本問のようにチェックポイント保存と再開機構を備えたフォールト トレラントなバッチ処理（動画変換、レンダリング、データ分析ジョブなど）では最も費用対効果が高い選択となる。",
    points: [
      "中断耐性のあるバッチ処理で最大限コストを抑える → Spot VM。",
      "確約利用割引（CUD）は 24 時間に近い定常稼働ワークロード向けであり、短時間の夜間バッチには合いにくい。",
      "M2/M3 は超大容量メモリが必要なインメモリ DB 向け、C2/C3 は高 CPU 性能が必要な計算集約ワークロード向け。",
    ],
  },
  {
    source: at(13, "2.1"),
    field: S2,
    answer: 2,
    text: "LM社は少人数の SRE チームで複数のマイクロサービスを Kubernetes 上に展開する予定である。ノードのプロビジョニング、OS セキュリティ パッチ適用、ノード数のスケーリングはすべて Google に任せ、実行中 Pod が要求した vCPU・メモリ・エフェメラル ストレージ分だけ課金される形にしたい。最も適切な GKE 構成はどれか。",
    choices: [
      {
        text: "GKE Standard のゾーン クラスタを作成し、ノード自動アップグレードだけを無効化して構成を固定する。",
        note: "Standard のゾーン クラスタはノード プール管理が必要であり、ノード自動アップグレードを切るとセキュリティ パッチ対応の負荷も増える。",
      },
      {
        text: "GKE Standard のリージョン クラスタを作成し、ワークロードごとに手動でノード プールを設計して管理する。",
        note: "Standard モードではノード プール単位で VM インスタンスの稼働時間課金が発生し、ノード設計・管理の責任もユーザー側に残る。",
      },
      {
        text: "GKE Autopilot クラスタを作成し、ノード管理を Google に任せて Pod のリソース要求量ベースで課金する。",
        note: "GKE Autopilot はノードのプロビジョニング・パッチ・スケーリングを Google が自動管理し、課金も Pod のリソース要求量ベースになる。これが正解。",
      },
      {
        text: "GKE Standard クラスタ上で DaemonSet を全面採用し、ノード単位の課金を Pod 単位の従量課金へ切り替える。",
        note: "DaemonSet は各ノードに Pod を 1 つずつ配置する仕組みであり、GKE の課金モデルをノード単位から Pod 単位へ変える機能ではない。",
      },
    ],
    explain:
      "GKE には「Autopilot」と「Standard」の 2 つの運用モードがある。Autopilot モードでは、Google がノードのプロビジョニング・スケーリング・OS パッチ適用・セキュリティ強化をすべて自動管理するため、運用担当者は Kubernetes マニフェスト（Pod や Deployment）の定義に専念できる。また、Standard モードのように稼働中ノード VM 全体ではなく、実行中 Pod が要求した vCPU・メモリ・エフェメラル ストレージに対して課金される点が特徴である。",
    points: [
      "ノード管理不要・Pod 要求リソース単位の課金 → GKE Autopilot。",
      "ノード OS やカーネル設定・カスタム DaemonSet など細かなノード制御が必要な場合 → GKE Standard。",
      "少人数チームで運用負荷を抑えつつ Kubernetes を使う標準解は Autopilot である。",
    ],
  },
  {
    source: at(14, "2.2"),
    field: S2,
    answer: 3,
    text: "LN社は世界各地の拠点から同時に取引を記録するグローバル金融元帳システムを構築する。ANSI SQL によるリレーショナルなトランザクション処理、複数大陸にまたがる厳密な外部強整合性、数十 TB 規模への水平スケーリング、および 99.999% の可用性 SLA が必須である。最も適切なデータベース サービスはどれか。",
    choices: [
      {
        text: "Cloud SQL for PostgreSQL をマルチリージョン構成で展開し、複数大陸からの同時書き込みを水平スケールさせる。",
        note: "Cloud SQL は単一リージョン内の HA 構成（複数ゾーン）が基本であり、複数大陸にまたがる書き込みの水平スケーリングには対応していない。",
      },
      {
        text: "Cloud Bigtable をマルチクラスタ レプリケーションで構成し、分散 ACID トランザクションと SQL 結合を実行する。",
        note: "Cloud Bigtable はワイドカラム型の NoSQL であり、複数行にまたがる分散 ACID トランザクションやリレーショナルな SQL 結合をサポートしない。",
      },
      {
        text: "Firestore をマルチリージョンで構成し、大規模な SQL 結合とリレーショナル スキーマによる元帳処理を実行する。",
        note: "Firestore はドキュメント型の NoSQL データベースであり、ANSI SQL による複雑な結合やリレーショナル スキーマを前提とする設計ではない。",
      },
      {
        text: "Cloud Spanner をマルチリージョン構成で採用し、グローバルな強整合性トランザクションと水平スケーリングを実現する。",
        note: "Cloud Spanner は ANSI SQL・外部強整合性の分散 ACID トランザクション・水平スケーリング・マルチリージョン 99.999% SLA を備える。これが正解。",
      },
    ],
    explain:
      "「グローバル規模」「ANSI SQL・リレーショナル」「外部強整合性の分散 ACID トランザクション」「書き込みを含む水平スケーリング」「マルチリージョンで 99.999% SLA」という要件をすべて満たすのは Cloud Spanner である。Cloud SQL はリージョン単位のマネージド RDBMS であり、スケールは基本的に垂直方向（スペック増強）に限られる。Firestore はドキュメント型 NoSQL、Cloud Bigtable は高スループット・低遅延な時系列・IoT 分析向けのワイドカラム型 NoSQL であり、用途が異なる。",
    points: [
      "グローバル + 強整合性 SQL + 水平スケール + 99.999% SLA → Cloud Spanner。",
      "リージョン内の標準的な RDBMS（MySQL / PostgreSQL / SQL Server）→ Cloud SQL。",
      "ワイドカラム型・大規模時系列/IoT → Bigtable、ドキュメント型・モバイル/Web → Firestore。",
    ],
    figure: {
      type: "table",
      caption: "Google Cloud 主要マネージド データベースの使い分け",
      headers: ["サービス", "データモデル", "整合性・スケール", "主な用途"],
      rows: [
        [
          "Cloud SQL",
          "リレーショナル（SQL）",
          "リージョン内 HA・主に垂直スケール",
          "一般的な業務 Web/ERP",
        ],
        [
          "Cloud Spanner",
          "リレーショナル（SQL）",
          "グローバル強整合性・水平スケール",
          "金融元帳・グローバル在庫",
        ],
        [
          "Firestore",
          "ドキュメント型 NoSQL",
          "マルチリージョン強整合性・自動スケール",
          "モバイル/Web リアルタイム同期",
        ],
        [
          "Cloud Bigtable",
          "ワイドカラム型 NoSQL",
          "単一行強整合性・超大規模水平スケール",
          "IoT センサー・時系列・広告配信",
        ],
      ],
    },
  },
  {
    source: at(15, "2.2"),
    field: S2,
    answer: [0, 3],
    text: "LO社は用途の異なる 2 つの Cloud Storage バケットを設計している。バケット A は法令対応の監査ログを 7 年間保管し、参照は年 1 回未満で保管コストを最安にしたい。バケット B は数百万件のアプリ資産を格納し、オブジェクトごとのアクセス頻度が予測不能なため、手動のライフサイクル ルールを作らず自動で最適なストレージ クラスへ切り替えたい。適切な設計を2つ選べ。",
    choices: [
      {
        text: "監査ログ用のバケットは Archive ストレージ クラスを選択し、長期保管時のストレージ単価を最も低く抑える。",
        note: "Archive クラスは年 1 回未満のアクセスを想定した最安のストレージ クラスであり、7 年間の長期監査ログ保管に最適である。これが正解。",
      },
      {
        text: "監査ログ用のバケットは Nearline ストレージ クラスを選択し、最低保存期間の課金なしで 7 年間保管する。",
        note: "Nearline クラスは月 1 回未満のアクセス向けで 30 日間の最低保存期間があり、7 年間の超長期保管では Archive より単価が高い。",
      },
      {
        text: "アプリ資産用のバケットはマルチリージョンに配置するだけで、アクセス頻度に応じたクラス変更が自動適用される。",
        note: "マルチリージョンは可用性・配置場所を決めるロケーション タイプであり、ストレージ クラスを自動移行する機能ではない。",
      },
      {
        text: "アプリ資産用のバケットは Autoclass を有効にし、アクセス頻度に応じてストレージ クラスを自動移行させる。",
        note: "Autoclass を有効にすると、各オブジェクトのアクセス履歴に応じて Standard・Nearline・Coldline・Archive 間を自動で移行してくれる。これが正解。",
      },
    ],
    explain:
      "Cloud Storage のストレージ クラスはアクセス頻度に応じて選ぶ。年 1 回未満しか参照しない 7 年保管の監査ログには、最低保存期間 365 日で保管単価が最も安い Archive クラスが適している（Nearline は 30 日、Coldline は 90 日）。一方、オブジェクトごとのアクセス頻度が予測しにくい場合はバケットで Autoclass を有効にすると、未アクセス期間に応じてより安価なクラスへ自動移行し、再び読み取られたオブジェクトは自動で Standard へ戻してくれる。なお、リージョン／デュアルリージョン／マルチリージョンは冗長化の配置（ロケーション タイプ）であり、ストレージ クラスとは独立した概念である。",
    points: [
      "年 1 回未満の長期保管で最安 → Archive（最低保存期間 365 日）。",
      "アクセス頻度が読めないバケットの自動最適化 → Autoclass。",
      "ロケーション タイプ（リージョン／デュアル／マルチ）とストレージ クラスは別の設計軸。",
    ],
  },
  {
    source: at(16, "2.2"),
    field: S2,
    answer: 0,
    text: "LP社はモバイル アプリから毎分数百万件発生するクリックストリーム イベントを受け取り、送信側と処理側を疎結合に保ったまま、リアルタイムに重複排除と時間ウィンドウ集計を行って、サーバーレスのデータ ウェアハウスへ格納し SQL で分析したい。最も適切なサービスの組み合わせはどれか。",
    choices: [
      {
        text: "イベント取り込みに Pub/Sub、ストリーム変換に Dataflow、SQL 分析基盤に BigQuery を組み合わせる。",
        note: "Pub/Sub で疎結合に取り込み、Apache Beam ベースの Dataflow でリアルタイムのウィンドウ集計・重複排除を行い、BigQuery へロードするのが定番構成である。これが正解。",
      },
      {
        text: "取り込みに Cloud Tasks、変換に Cloud Composer、SQL 分析基盤に Cloud Bigtable を組み合わせる。",
        note: "Cloud Composer はバッチ ワークフローのオーケストレーション向け、Bigtable は SQL 分析用のデータ ウェアハウスではない。",
      },
      {
        text: "取り込みに Cloud Storage、ストリーム変換に Dataproc、SQL 分析基盤に Firestore を組み合わせる。",
        note: "Cloud Storage 経由はファイル単位のバッチ寄りであり、Firestore も大規模 SQL 分析用のデータ ウェアハウスではない。",
      },
      {
        text: "取り込みに Pub/Sub、ストリーム変換に Cloud Scheduler、SQL 分析基盤に Cloud SQL を組み合わせる。",
        note: "Cloud Scheduler は定期実行の cron サービスであり、毎分数百万件のストリーム変換やウィンドウ集計は行えない。",
      },
    ],
    explain:
      "Google Cloud におけるリアルタイム ストリーミング分析の標準アーキテクチャは「Pub/Sub → Dataflow → BigQuery」である。Pub/Sub が高スループットな非同期メッセージングで送信側と後段を疎結合に保ち、フルマネージドな Apache Beam 実行基盤である Dataflow がリアルタイムの重複排除・ウィンドウ集計・スキーマ変換を担い、サーバーレスのデータ ウェアハウスである BigQuery がペタバイト規模の SQL 分析を提供する。",
    points: [
      "リアルタイム ストリーミング分析の王道構成は Pub/Sub → Dataflow → BigQuery。",
      "Dataflow はストリーミング処理とバッチ処理の双方を統一モデル（Apache Beam）で扱える。",
      "Cloud Composer（マネージド Airflow）は複数ジョブの依存関係や定期実行を制御するオーケストレーターである。",
    ],
  },
  {
    source: at(17, "2.3"),
    field: S2,
    answer: 2,
    text: "LQ社は東京のオンプレミス環境（使用中アドレス範囲 10.128.0.0/16）と Cloud VPN で接続する新しい VPC ネットワークを設計している。ワークロードは asia-northeast1 と asia-northeast2 の 2 リージョンだけに配置し、IP アドレス範囲を厳密に管理してオンプレミスとの重複を避けたい。最も適切な VPC 作成方針はどれか。",
    choices: [
      {
        text: "自動モード VPC を作成し、全リージョンへ自動生成される 10.128.0.0/9 内のサブネットをそのまま使う。",
        note: "自動モード VPC が使う 10.128.0.0/9 にはオンプレミスの 10.128.0.0/16 が含まれており、IP アドレスが衝突してルーティングできない。",
      },
      {
        text: "自動モード VPC を作成し、オンプレミスと重複する 10.128.0.0/20 だけを後から別の CIDR へ書き換える。",
        note: "既存サブネットのプライマリ IP 範囲を別の非重複 CIDR へインプレースで書き換えることはできず、不要リージョンのサブネットも残る。",
      },
      {
        text: "カスタム モード VPC を作成し、オンプレミスと重複しない RFC 1918 範囲で必要リージョンだけサブネットを切る。",
        note: "カスタム モード VPC なら必要な 2 リージョンだけに、オンプレミスと重複しない任意の RFC 1918 範囲（例: 10.200.0.0/16 内）でサブネットを設計できる。これが正解。",
      },
      {
        text: "デフォルト VPC を再利用し、オンプレミス側と同一の 10.128.0.0/16 を両リージョンのサブネットへ割り当てる。",
        note: "デフォルト VPC も自動モードであり、さらにオンプレミスと同一の CIDR を割り当てると VPN 接続時に経路が競合する。",
      },
    ],
    explain:
      "本番運用やオンプレミスとのハイブリッド接続を想定する VPC では、必ずカスタム モード VPC を使用する。自動モード VPC（およびデフォルト VPC）は Google Cloud の全リージョンに 10.128.0.0/9 範囲のサブネットを自動作成するため、本問の 10.128.0.0/16 のようにオンプレミスと重複しやすく、不要なリージョンのサブネットも生成される。カスタム モード VPC を選び、必要なリージョン（asia-northeast1 と asia-northeast2）に重複しない RFC 1918 範囲（10.0.0.0/8、172.16.0.0/12、192.168.0.0/16）から計画的にサブネットを割り当てるのがベスト プラクティスである。",
    points: [
      "本番・オンプレミス接続では自動モードではなくカスタム モード VPC を作成する。",
      "自動モード VPC は全リージョンに 10.128.0.0/9 のサブネットを自動作成するため重複しやすい。",
      "ハイブリッド接続では VPC サブネットとオンプレミス網の CIDR が重複しないように設計する。",
    ],
  },
  {
    source: at(18, "2.3"),
    field: S2,
    answer: 1,
    text: "LR社は asia-northeast1 と us-central1 の両リージョンに配置した Web アプリケーションを、世界中の利用者へ HTTPS で公開する。単一のグローバル エニーキャスト IP アドレスを使い、URL パス（/api と /static）ごとの振り分け、Google エッジでの TLS 終端、および Cloud CDN の連携を行いたい。最も適切なロードバランサはどれか。",
    choices: [
      {
        text: "リージョン外部パススルー ネットワーク ロードバランサを使い、クライアントの TLS 通信をそのままバックエンドへ転送する。",
        note: "リージョン外部パススルー ネットワーク ロードバランサは L4 の単一リージョン向けであり、URL ルーティングや TLS 終端、Cloud CDN 連携はできない。",
      },
      {
        text: "グローバル外部アプリケーション ロードバランサを使い、単一のエニーキャスト IP で HTTPS 終端と URL ベースルーティングを行う。",
        note: "グローバル外部アプリケーション ロードバランサは L7 プロキシ型で、単一エニーキャスト IP、複数リージョンへの最適ルーティング、URL マップ、TLS 終端、Cloud CDN をすべて備える。これが正解。",
      },
      {
        text: "内部パススルー ネットワーク ロードバランサを使い、VPC 内のプライベート IP 経由で全世界のインターネット利用者へ配信する。",
        note: "内部ロードバランサは VPC 内部や接続済みオンプレミスからのアクセス専用であり、インターネット利用者からの公開受付には使えない。",
      },
      {
        text: "リージョン外部プロキシ ネットワーク ロードバランサを使い、単一リージョンの TCP レベルだけでマルチリージョン配信と CDN を統合する。",
        note: "リージョン外部プロキシ ネットワーク ロードバランサは L4（TCP）かつ単一リージョン向けであり、URL パス振り分けや Cloud CDN 統合には対応しない。",
      },
    ],
    explain:
      "世界中の利用者に対して単一のグローバル エニーキャスト IP で複数リージョンの HTTP(S) バックエンドへ最寄りルーティングし、URL マップによるパスベース振り分け・Google エッジでの TLS 終端・Cloud CDN・Cloud Armor 連携まで実現できるのは「グローバル外部アプリケーション ロードバランサ（L7）」である。ネットワーク ロードバランサ（L4）は TCP/UDP レベルの負荷分散であり、HTTP パスに基づく振り分けや Cloud CDN の統合は行えない。",
    points: [
      "単一グローバル IP + HTTPS 終端 + URL ルーティング + Cloud CDN → グローバル外部アプリケーション ロードバランサ。",
      "TCP/UDP を終端せずクライアント IP を保持したまま高速転送（単一リージョン）→ リージョン外部パススルー ネットワーク ロードバランサ。",
      "VPC 内部限定の通信 → 内部アプリケーション／内部ネットワーク ロードバランサ。",
    ],
    figure: {
      type: "table",
      caption: "代表的な Google Cloud ロードバランサの選定基準",
      headers: ["ロードバランサ", "レイヤー", "スコープ", "主な用途"],
      rows: [
        [
          "グローバル外部アプリケーション LB",
          "L7（HTTP/S）",
          "グローバル",
          "多リージョン Web、URL ルーティング、Cloud CDN",
        ],
        [
          "リージョン外部パススルー ネットワーク LB",
          "L4（TCP/UDP 等）",
          "リージョン",
          "非 HTTP 通信、パケット非終端・送信元 IP 保持",
        ],
        [
          "グローバル外部プロキシ ネットワーク LB",
          "L4（TCP/SSL）",
          "グローバル",
          "非 HTTP のグローバル TCP/SSL 終端",
        ],
        [
          "内部パススルー / 内部アプリケーション LB",
          "L4 / L7",
          "リージョン",
          "VPC 内部マイクロサービス・社内向け配信",
        ],
      ],
    },
  },
  {
    source: at(19, "2.3"),
    field: S2,
    answer: 3,
    text: "LS社は東京のデータセンターと Google Cloud の VPC を、公衆インターネットを経由しないプライベートかつ低遅延な回線で接続し、20 Gbps の帯域を確保したい。LS社のネットワーク機器はすでに Google Cloud のコロケーション施設内に設置されており、Google のネットワークへ物理的に直接クロスコネクトしたい。最も適切なハイブリッド接続サービスはどれか。",
    choices: [
      {
        text: "HA VPN を 1 つのゲートウェイと 2 本のトンネルで構成し、公衆インターネット経由で 20 Gbps の専用帯域を保証する。",
        note: "HA VPN は公衆インターネット上の IPsec 暗号化トンネルであり、専用帯域の保証や 1 トンネルあたり 10 Gbps 級の帯域要件には合わない。",
      },
      {
        text: "Cloud NAT と外部 IP を組み合わせて、オンプレミスと VPC 間の通信をプライベート回線として双方向に暗号化接続する。",
        note: "Cloud NAT はプライベート VM からインターネットへの片方向（下り）NAT 機能であり、オンプレミスとの双方向プライベート接続サービスではない。",
      },
      {
        text: "Partner Interconnect を選択し、Google のコロケーション施設にある自社機器からサービス プロバイダ経由で接続する。",
        note: "Partner Interconnect は Google のコロケーション施設に自社機器がない場合や 10 Gbps 未満の帯域が必要な場合にパートナー経由で接続する選択肢である。",
      },
      {
        text: "Dedicated Interconnect を選択し、コロケーション施設内で Google のネットワークと物理的に直接接続して VLAN を張る。",
        note: "Dedicated Interconnect はコロケーション施設内で Google と 10 Gbps または 100 Gbps の物理回線を直接接続でき、20 Gbps 要件にも合致する。これが正解。",
      },
    ],
    explain:
      "Google Cloud とオンプレミスを結ぶハイブリッド接続は、帯域・物理拠点・インターネット経由可否で選定する。Google のコロケーション施設に自社ルーターがあり、10 Gbps 以上（10 Gbps または 100 Gbps 単位、20 Gbps なら 10 Gbps×2 本など）の直接物理接続が必要な場合は Dedicated Interconnect を選ぶ。コロケーション施設へ直接引き込めない場合や 50 Mbps〜の細かな帯域が必要な場合は Partner Interconnect、公衆インターネット経由で迅速・低コストに高可用（99.99% SLA）な暗号化接続を構築したい場合は HA VPN を選ぶ。",
    points: [
      "コロケーション施設で直接物理接続 + 10 Gbps / 100 Gbps 単位 → Dedicated Interconnect。",
      "コロケーション施設に自社拠点がない、または小〜中帯域をパートナー経由で接続 → Partner Interconnect。",
      "公衆インターネット経由で暗号化・99.99% SLA・迅速導入 → HA VPN。",
    ],
    figure: {
      type: "table",
      caption: "ハイブリッド接続サービスの比較",
      headers: ["サービス", "経路", "帯域単位", "導入条件"],
      rows: [
        [
          "HA VPN",
          "公衆インターネット（IPsec）",
          "トンネルあたり最大 3 Gbps",
          "既存インターネット回線で即構築可",
        ],
        [
          "Dedicated Interconnect",
          "専用プライベート回線（直接）",
          "10 Gbps / 100 Gbps 単位",
          "Google コロケーション施設に自社機器が必要",
        ],
        [
          "Partner Interconnect",
          "専用プライベート回線（プロバイダ経由）",
          "50 Mbps〜50 Gbps",
          "認定サービス プロバイダ経由で接続",
        ],
      ],
    },
  },
  {
    source: at(20, "2.4"),
    field: S2,
    answer: 0,
    text: "LT社は Compute Engine 上でステートレスな Web 層を asia-northeast1 に展開している。複数ゾーンへ自動で分散配置し、CPU 使用率に応じて台数を自動増減させるとともに、HTTP の /healthz エンドポイントが応答しなくなった VM を自動で再作成したい。最も適切な構成はどれか。",
    choices: [
      {
        text: "インスタンス テンプレートからリージョン MIG を作成し、CPU 自動スケーリングと HTTP ヘルスチェック自動修復を設定する。",
        note: "リージョン マネージド インスタンス グループ（MIG）は複数ゾーンへの分散配置、CPU ベースの自動スケーリング、アプリケーション ヘルスチェックによる自動修復をすべて標準提供する。これが正解。",
      },
      {
        text: "非マネージド インスタンス グループに複数ゾーンの VM を手動登録し、ロードバランサのヘルスチェックで異常 VM を自動再作成させる。",
        note: "非マネージド インスタンス グループは同一ゾーン内の手動管理グループであり、自動スケーリングや自動修復は提供しない。",
      },
      {
        text: "インスタンス テンプレートから単一ゾーンの MIG を作成し、ゾーン障害時も自動的に別ゾーンへ VM を再配置させる構成にする。",
        note: "ゾーン MIG は 1 つのゾーン内に限定されるため、そのゾーン全体が障害を起こした場合に別ゾーンへ自動退避できない。",
      },
      {
        text: "単一 VM にスナップショット スケジュールと起動スクリプトを設定し、/healthz の応答停止を検知したら自動で台数を増減させる。",
        note: "スナップショット スケジュールはディスクの定期バックアップ機能であり、アプリケーション ヘルスチェックによる自動スケーリング機能ではない。",
      },
    ],
    explain:
      "同一構成のステートレス VM 群を高可用かつ自動的に運用するには、インスタンス テンプレートを基にしたリージョン マネージド インスタンス グループ（リージョン MIG）を使用する。リージョン MIG は単一リージョン内の複数ゾーンへ VM を自動分散するためゾーン障害に耐えられ、CPU 使用率やロードバランシング負荷に基づく自動スケーリングと、HTTP /healthz 等のアプリケーション レベル ヘルスチェックを用いた自動修復（Autohealing）を一貫して設定できる。",
    points: [
      "複数ゾーン分散 + 自動スケーリング + 自動修復 → インスタンス テンプレート + リージョン MIG。",
      "非マネージド インスタンス グループは異なる構成の VM を束ねる用途で、自動スケーリング・自動修復は不可。",
      "ロードバランサのヘルスチェック（トラフィック振り分け制御）と MIG の自動修復ヘルスチェック（VM 再作成）は役割を分けて設定する。",
    ],
  },
  {
    source: at(21, "2.4"),
    field: S2,
    answer: 2,
    text: "LU社は同一の GKE クラスタ内にフロントエンド Deployment と決済 API Deployment を配置している。決済 API には外部インターネットや VPC のロードバランサからは一切アクセスさせず、クラスタ内部のフロントエンド Pod からのみ安定した内部 DNS 名と仮想 IP で接続させたい。決済 API に設定すべき Kubernetes Service の type はどれか。",
    choices: [
      {
        text: "type: LoadBalancer を設定し、外部ロードバランサ経由の固定グローバル IP でクラスタ内部の Pod 間通信を行う。",
        note: "type: LoadBalancer は既定で外部向けのパススルー ネットワーク ロードバランサを作成するため、クラスタ内部限定という要件に反する。",
      },
      {
        text: "type: NodePort を設定し、全ノードのパブリック IP 上に公開したポート番号でクラスタ内部の Pod から接続させる。",
        note: "type: NodePort は全ノードの指定ポートを開放して外部からの到達口を作る仕組みであり、内部限定通信には過剰である。",
      },
      {
        text: "type: ClusterIP を設定し、クラスタ内部専用の仮想 IP と内部 DNS 名でフロントエンド Pod からのみ接続させる。",
        note: "ClusterIP は Kubernetes Service の既定タイプであり、クラスタ内部からのみ到達可能な仮想 IP と kube-dns 名を提供する。これが正解。",
      },
      {
        text: "type: ExternalName を設定し、外部のパブリック DNS 名へ CNAME を向けてクラスタ内部の Pod 間通信を仲介する。",
        note: "ExternalName はクラスタ外のホスト名へ CNAME を返す仕組みであり、クラスタ内の決済 API Pod 群へ負荷分散する用途ではない。",
      },
    ],
    explain:
      "Kubernetes においてクラスタ内部の Pod 同士だけで通信したい場合、Service の type: ClusterIP（既定値）を使用する。ClusterIP はクラスタ内でのみ有効な安定した仮想 IP アドレスと、<service-name>.<namespace>.svc.cluster.local 形式の内部 DNS 名を提供し、バックエンド Pod が再作成されて IP が変わってもフロントエンドから継続して接続できる。NodePort や既定の LoadBalancer は外部公開用であり、内部限定のサービスには不要である。",
    points: [
      "クラスタ内部限定の Pod 間通信 → type: ClusterIP（既定）。",
      "GKE で外部 HTTPS 公開・URL ルーティングを行う場合は Ingress や Gateway API を組み合わせる。",
      "既定の type: LoadBalancer は外部公開されるため、VPC 内限定にしたい場合は内部 LB アノテーションや ClusterIP を使い分ける。",
    ],
  },
  {
    source: at(22, "2.4"),
    field: S2,
    answer: [1, 2],
    text: "LV社は Git リポジトリの main ブランチへコードがプッシュされたタイミングで、Docker コンテナ イメージを自動ビルドし、リージョン内のプライベート レジストリへ保管したうえで Cloud Run へ自動デプロイする CI/CD パイプラインを Google Cloud 上に構築したい。必要な設定として適切なものを2つ選べ。",
    choices: [
      {
        text: "Container Registry に新規リポジトリを作成し、今後の標準レジストリとして細粒度な IAM 権限でイメージを管理する。",
        note: "Container Registry（gcr.io）は非推奨・移行対象であり、細粒度なリポジトリ単位の IAM を備えた後継サービスは Artifact Registry である。",
      },
      {
        text: "Artifact Registry に Docker 形式のリポジトリを作成し、ビルド済みコンテナ イメージをリージョン内に保管する。",
        note: "Artifact Registry は Google Cloud の標準パッケージ・コンテナ レジストリであり、リージョン指定やリポジトリ単位の IAM 制御ができる。これが正解。",
      },
      {
        text: "Cloud Build のトリガーと cloudbuild.yaml を設定し、イメージのビルド・プッシュ後に Cloud Run へデプロイする。",
        note: "Cloud Build で main ブランチ向けトリガーを組み、cloudbuild.yaml にビルド・プッシュ・gcloud run deploy のステップを定義すれば自動化できる。これが正解。",
      },
      {
        text: "Cloud Monitoring の稼働時間チェックで Git リポジトリの更新を定期監視し、変更検知時に Cloud Run を再デプロイする。",
        note: "稼働時間チェックは Web エンドポイントの死活監視機能であり、Git プッシュをトリガーとしたビルドやデプロイは実行できない。",
      },
    ],
    explain:
      "Google Cloud でコンテナの CI/CD を組む標準構成は「Artifact Registry + Cloud Build（必要に応じて Cloud Deploy）」である。まず Artifact Registry に Docker 形式のリージョン リポジトリを作成してイメージの保管先を用意し、次に Cloud Build で Git リポジトリの main ブランチに対するトリガーを設定する。cloudbuild.yaml に Docker イメージのビルド、Artifact Registry へのプッシュ、gcloud run deploy のステップを順に記述することで、プッシュから本番反映までを自動化できる。なお、Cloud Build のサービス アカウントには Artifact Registry 書き込みと Cloud Run デプロイ用の権限が必要になる。",
    points: [
      "コンテナ イメージの保管先には Container Registry ではなく Artifact Registry を選ぶ。",
      "Git プッシュを契機とした自動ビルド・デプロイは Cloud Build トリガーと cloudbuild.yaml で実装する。",
      "Cloud Build が Cloud Run へデプロイするには roles/run.admin とランタイム SA への roles/iam.serviceAccountUser などが必要。",
    ],
  },
  {
    source: at(23, "2.4"),
    field: S2,
    answer: 1,
    text: "LW社のインフラ チーム 4 名は Terraform で Google Cloud リソースを管理しているが、現在は各エンジニアの端末に terraform.tfstate をローカル保存しているため、同時実行による競合や状態ファイルの破損が起きている。チーム全体で安全に Terraform の状態を管理する推奨方法はどれか。",
    choices: [
      {
        text: "terraform.tfstate を Git リポジトリのメイン ブランチへコミットし、プルリクエストで差分を都度マージする。",
        note: "ステート ファイルには機密値が含まれる可能性があり、Git 管理では同時実行時の状態ロックも機能しないため非推奨である。",
      },
      {
        text: "オブジェクト バージョニングを有効にした Cloud Storage バケットをリモート バックエンドに指定して状態を共有する。",
        note: "GCS バックエンドは状態の共有と自動ロック機能を提供し、オブジェクト バージョニングを有効にすれば破損時の過去世代への復元も可能になる。これが正解。",
      },
      {
        text: "変更のたびに terraform init -reconfigure を全員で実行し、ローカルのステート ファイルを毎回初期化して実行する。",
        note: "ステートを初期化しても既存リソースとの紐付けが失われるだけであり、チーム間の競合や状態破損の解決にはならない。",
      },
      {
        text: "terraform apply の代わりに常に terraform plan だけを実行し、ステート ファイルを生成せずに構成を反映する。",
        note: "terraform plan は変更予定の差分を確認するだけのコマンドであり、実際の Google Cloud リソースへ変更は反映されない。",
      },
    ],
    explain:
      '複数人で Terraform を運用する場合、ステート ファイル（terraform.tfstate）はローカル端末や Git リポジトリではなく、リモート バックエンドで一元管理する。Google Cloud 環境では backend "gcs" を指定して Cloud Storage バケットへ保存するのが標準であり、Cloud Storage バックエンドは同時実行による競合を防ぐ状態ロック（State Locking）を自動的にサポートする。さらにバケットでオブジェクト バージョニングを有効にしておけば、誤操作や破損が起きても過去の状態ファイルへ安全に復元できる。',
    points: [
      'Terraform のチーム運用では backend "gcs" で Cloud Storage にステートを置く。',
      "GCS バックエンドは状態ロックに対応し、オブジェクト バージョニングで状態ファイルの世代復元も可能になる。",
      "terraform.tfstate は機密情報を含み得るため、Git リポジトリへコミットしてはならない。",
    ],
  },
  {
    source: at(24, "2.4"),
    field: S2,
    answer: 3,
    text: "LX社は Cloud Storage バケット lx-uploads に新しい画像ファイルがアップロードされた瞬間に、Python で書かれたサムネイル生成処理をサーバーレスで自動実行したい。ポーリング処理を書かずにイベント駆動で実現するための最も適切な構成はどれか。",
    choices: [
      {
        text: "Cloud Scheduler から 1 分おきに Cloud Run functions を呼び出し、バケット内の全ファイル一覧を毎回走査して差分を探す。",
        note: "定期実行による全件走査はポーリングそのものであり、遅延や無駄な LIST 呼び出し課金が発生する。",
      },
      {
        text: "Cloud Storage バケットのライフサイクル ルールに Python スクリプトを登録し、アップロード直後に自動変換させる。",
        note: "ライフサイクル ルールはオブジェクトの削除やストレージ クラス変更を行う機能であり、任意の Python コードを実行する機能はない。",
      },
      {
        text: "Compute Engine 上で gcloud storage ls を無限ループ実行し、新しいファイルを見つけたら画像処理を呼び出す。",
        note: "常時稼働 VM でのポーリングはサーバーレスでもイベント駆動でもなく、運用負荷とコストの両面で不適切である。",
      },
      {
        text: "Cloud Run functions に Eventarc のオブジェクト作成（finalized）トリガーを設定し、アップロード時に自動起動する。",
        note: "Cloud Run functions（第 2 世代）は Eventarc 経由で Cloud Storage のオブジェクト作成イベント（finalized）を直接購読し、アップロード完了と同時に起動できる。これが正解。",
      },
    ],
    explain:
      "Cloud Storage へのファイル保存を契機として軽量な処理を自動実行したい場合は、Cloud Run functions（第 2 世代）に Eventarc トリガー（google.cloud.storage.object.v1.finalized）を設定する。オブジェクトのアップロードが完了すると Eventarc が関数を自動で呼び出すため、定期ポーリングや常時稼働の VM は不要であり、処理時間に応じた従量課金だけでイベント駆動アーキテクチャを実現できる。",
    points: [
      "Cloud Storage アップロード契機のサーバーレス処理 → Cloud Run functions（第 2 世代）+ Eventarc。",
      "新規ファイル作成・上書き完了を検知するイベント種別は finalized。",
      "定期ポーリング（Cloud Scheduler や VM ループ）は不要な待機遅延とコストを生む。",
    ],
  },
  {
    source: at(25, "2.3"),
    field: S2,
    answer: 0,
    text: "LY社は外部 IP アドレスを持たないプライベート Compute Engine VM 群を VPC サブネットで運用している。これらの VM から Cloud Storage のバケットへプライベート経路でアクセスしつつ、インターネット上の外部 Debian パッケージ リポジトリからセキュリティ更新も取得したい。インターネットからの上り接続は一切受け付けない前提で、最も適切なネットワーク設定はどれか。",
    choices: [
      {
        text: "サブネットで限定公開の Google アクセスを有効にし、あわせて Cloud NAT で外部リポジトリ向け下り通信を構成する。",
        note: "限定公開の Google アクセスにより外部 IP なしで Google API（Cloud Storage）へ通信でき、Cloud NAT により外部リポジトリへの下り通信だけを安全に許可できる。これが正解。",
      },
      {
        text: "サブネットで限定公開の Google アクセスだけを有効にし、Google API と外部パッケージ リポジトリの双方へ通信させる。",
        note: "限定公開の Google アクセスが到達できるのは Google API および Google サービスだけであり、外部の Debian リポジトリへは通信できない。",
      },
      {
        text: "各 VM にエフェメラル外部 IP を付与し、VPC の下りファイアウォール ルールをすべて拒否してインターネットへ接続させる。",
        note: "下りファイアウォールをすべて拒否すると外部リポジトリへ接続できなくなるうえ、各 VM へ外部 IP を付与しないという前提にも反する。",
      },
      {
        text: "グローバル外部アプリケーション ロードバランサを構成し、プライベート VM からの外部向け下り通信と API 接続を中継する。",
        note: "外部ロードバランサはインターネットからの上りリクエストを受け取るための仕組みであり、VM 発の下りアウトバウンド通信を中継するものではない。",
      },
    ],
    explain:
      "外部 IP アドレスを持たないプライベート VM の通信要件は「Google API 向け」と「一般のインターネット向け」に分けて考える。Cloud Storage や BigQuery などの Google API へ Google 内部ネットワーク経由で接続するには、サブネット単位で「限定公開の Google アクセス（Private Google Access）」を有効にする。一方、外部の OS パッケージ リポジトリなど一般のインターネット宛ての下り通信には、Cloud Router と連携した「Cloud NAT」を構成することで、VM に外部 IP を付与せず、インターネットからの新規上り接続も遮断したまま安全にパッチを取得できる。",
    points: [
      "外部 IP なしの VM → Google API（GCS/BQ 等）への接続は「限定公開の Google アクセス」。",
      "外部 IP なしの VM → 外部インターネットへの下り通信のみ許可は「Cloud NAT」。",
      "両方の要件がある場合は、限定公開の Google アクセスと Cloud NAT を併用する。",
    ],
  },

  // ───────── セクション3 運用（問26〜問40） ─────────
  {
    source: at(26, "3.1"),
    field: S3,
    answer: 2,
    text: "LZ社は Compute Engine 上で稼働中の本番 VM（n2-standard-4）の CPU 負荷が高いため、マシンタイプを n2-standard-8 へスケールアップしたい。Compute Engine の VM ライフサイクルとライブ マイグレーションの仕様を踏まえた正しい手順はどれか。",
    choices: [
      {
        text: "ホスト メンテナンス ポリシーを MIGRATE にしておけば、VM を稼働したまま無停止でマシンタイプを自在に変更できる。",
        note: "ライブ マイグレーションは Google 側の物理ホスト メンテナンス時に VM を無停止移動する機能であり、マシンタイプ変更を無停止で行うものではない。",
      },
      {
        text: "gcloud compute instances update-container で稼働中 VM の CPU とメモリ割り当てだけを動的に引き上げる。",
        note: "update-container はコンテナ最適化 OS 上のコンテナ設定を更新するコマンドであり、稼働中 VM のマシンタイプを動的に増設する機能ではない。",
      },
      {
        text: "VM を停止し gcloud compute instances set-machine-type を実行してから再起動する。",
        note: "Compute Engine VM のマシンタイプ変更は停止状態（TERMINATED）で行う必要があり、停止 → set-machine-type → 起動が正しい手順である。これが正解。",
      },
      {
        text: "作成済みの既存 VM は後からマシンタイプを変更できないため、必ずブート ディスクから新規 VM を毎回作り直す必要がある。",
        note: "既存 VM であっても停止すれば set-machine-type コマンドやコンソールからマシンタイプを変更できるため、作り直しは必須ではない。",
      },
    ],
    explain:
      "Compute Engine VM のマシンタイプ（vCPU 数・メモリ容量）を変更するには、対象 VM をいったん停止（gcloud compute instances stop）したうえで gcloud compute instances set-machine-type を実行し、再度起動（start）する必要がある。ホスト メンテナンス ポリシーの MIGRATE（ライブ マイグレーション）は、Google のインフラ保守時に VM を別ホストへ無停止移行するための設定であり、ユーザー操作によるマシンタイプ変更を無停止化するものではない。",
    points: [
      "VM のマシンタイプ変更は「停止 → set-machine-type → 起動」の手順で行う。",
      "ライブ マイグレーション（MIGRATE）はホスト保守時の無停止移行であり、マシンタイプ変更とは別。",
      "無停止でスペック変更したい場合は、新しいインスタンス テンプレートを使って MIG のローリング更新を行う。",
    ],
  },
  {
    source: at(27, "3.1"),
    field: S3,
    answer: 1,
    text: "MA社は稼働中の Linux VM にアタッチされたデータ用永続ディスク（pd-balanced、200 GB）の空き容量が逼迫したため、ダウンタイムを出さずに 500 GB へ拡張したい。コマンド実行後も OS 上の df -h で 500 GB として使えるようにするための正しい手順はどれか。",
    choices: [
      {
        text: "対象 VM を停止してディスクをデタッチしてから gcloud compute disks resize を実行し、再アタッチ後に自動拡張を待つ。",
        note: "永続ディスクの拡張は VM が稼働中でアタッチされたままオンライン実行できるうえ、拡張だけでは OS のファイルシステム容量は自動で増えない。",
      },
      {
        text: "VM 稼働中に gcloud compute disks resize で 500 GB へ拡張し、OS 内でパーティションとファイルシステムを広げる。",
        note: "永続ディスクの容量拡張はオンラインで実施でき、その後ゲスト OS 側で growpart や resize2fs / xfs_growfs を実行することで OS から新容量を利用できる。これが正解。",
      },
      {
        text: "gcloud compute disks resize で 500 GB へ拡張すれば、ゲスト OS 側のファイルシステムも Google Cloud が自動拡張する。",
        note: "Google Cloud 側で拡張されるのはブロック デバイスの容量までであり、ファイルシステムの拡張はゲスト OS 内で実施する必要がある（ブート ディスク再起動時の自動拡張とは異なる）。",
      },
      {
        text: "いったん 1 TB へ大きく拡張してから利用量を確認し、後から gcloud compute disks resize で 500 GB へ縮小して調整する。",
        note: "永続ディスクは容量の拡張（増加）のみサポートしており、一度増やしたディスク容量を縮小（減少）することはできない。",
      },
    ],
    explain:
      "Compute Engine の永続ディスクは、VM にアタッチして稼働させたまま gcloud compute disks resize <ディスク名> --size=500GB でオンライン拡張できる。ただし、このコマンドが拡張するのは仮想ブロック デバイスのサイズのみであるため、ゲスト OS の df -h に反映させるには OS 内でパーティション拡張（growpart 等）とファイルシステム拡張（ext4 なら resize2fs、XFS なら xfs_growfs）を実行する必要がある。なお、永続ディスクは縮小できない点にも注意する。",
    points: [
      "永続ディスクは VM 稼働中・アタッチ状態のまま gcloud compute disks resize で拡張できる。",
      "ディスク拡張だけでは df -h に反映されないため、OS 側でパーティションとファイルシステムを拡張する。",
      "永続ディスクの容量は増やすことしかできず、縮小は不可。",
    ],
  },
  {
    source: at(28, "3.1"),
    field: S3,
    answer: 3,
    text: "MB社が GKE Standard クラスタへ新しい Deployment を適用したところ、作成された Pod の STATUS が 10 分以上ずっと Pending のまま進まない。原因（CPU・メモリ不足やノード アフィニティ不一致など）を特定するために最初に実行すべき kubectl コマンドはどれか。",
    choices: [
      {
        text: "kubectl logs <pod名> --previous を実行し、直前に異常終了したコンテナの標準エラー出力から原因を調べる。",
        note: "Pending 状態の Pod はまだどのノードにもスケジュールされておらずコンテナも起動していないため、--previous のログは取得できない。",
      },
      {
        text: "kubectl exec -it <pod名> -- /bin/sh を実行し、コンテナ内部へログインしてディスク容量や環境変数を直接確認する。",
        note: "コンテナが起動していない Pending 状態の Pod に対して kubectl exec でシェルへ入ることはできない。",
      },
      {
        text: "kubectl top pods を実行し、対象 Pod が現在消費している CPU 使用率とメモリ使用量の推移から原因を調べる。",
        note: "Pending の Pod は稼働していないためメトリクスが存在せず、スケジューリング失敗の理由は kubectl top では分からない。",
      },
      {
        text: "kubectl describe pod <pod名> を実行し、末尾の Events セクションに出力されたスケジューラからの失敗理由を確認する。",
        note: "kubectl describe pod の Events 欄には Insufficient cpu や node affinity mismatch など、スケジューリングできない具体的な理由が記録される。これが正解。",
      },
    ],
    explain:
      "Kubernetes で Pod のステータスが Pending のまま動かない場合、Pod はまだどのノードにも配置（スケジュール）されておらず、コンテナは一度も起動していない。そのため kubectl logs や kubectl exec は使えず、まず kubectl describe pod <pod名> を実行して末尾の Events（FailedScheduling の詳細: Insufficient cpu、Insufficient memory、Taint/Toleration 不一致、PVC 未バインドなど）を確認するのが定石である。なお、CrashLoopBackOff のように起動直後に落ちている場合は kubectl logs <pod名> --previous が有効になる。",
    points: [
      "Pending（未スケジュール）や ImagePullBackOff の調査 → まず kubectl describe pod で Events を確認。",
      "CrashLoopBackOff（起動後に異常終了）の調査 → kubectl logs <pod名> --previous で直前ログを確認。",
      "未起動の Pod に対して kubectl exec や kubectl top は使えない。",
    ],
  },
  {
    source: at(29, "3.1"),
    field: S3,
    answer: 0,
    text: "MC社は Cloud Run サービス order-api に新しいリビジョン order-api-00015 をデプロイし、全トラフィックの 100% を向けた直後に 500 エラーが急増した。新しいコンテナ イメージの再ビルドを待たずに、直前の安定リビジョン order-api-00014 へ即座にトラフィックを戻す操作として最も適切なものはどれか。",
    choices: [
      {
        text: "gcloud run services update-traffic で order-api-00014 へ 100% 切り戻す。",
        note: "Cloud Run は過去リビジョンを不変で保持しており、update-traffic でトラフィック配分を安定リビジョン 100% へ戻せば数秒でロールバックできる。これが正解。",
      },
      {
        text: "gcloud run services delete で order-api を削除し、旧ソースを再ビルドして作り直す。",
        note: "サービス削除はエンドポイント URL や設定が失われ長いダウンタイムが発生するうえ、再ビルドを待つ必要もない。",
      },
      {
        text: "gcloud run revisions delete で order-api-00015 を消し、自動で前世代へ切り替える。",
        note: "トラフィックを受けている現行リビジョンを直接削除することはできず、まずトラフィック配分を別リビジョンへ移す必要がある。",
      },
      {
        text: "Artifact Registry の新イメージ タグを削除し、Cloud Run が旧イメージを自動で引き直すのを待つ。",
        note: "Cloud Run リビジョンはデプロイ時のイメージ ダイジェストに固定されるため、レジストリのタグを削除しても稼働リビジョンは切り戻されない。",
      },
    ],
    explain:
      "Cloud Run ではデプロイのたびに不変のリビジョン（Revision）が作成され、過去の安定リビジョンも保持されている。新リビジョンで障害が起きた場合、コードの修正やイメージ再ビルドを待たずに gcloud run services update-traffic order-api --to-revisions=order-api-00014=100 を実行するだけで、即座に旧リビジョンへ 100% ロールバックできる。また、本番投入前のカナリア リリースでも --no-traffic でデプロイし、--to-revisions=新=10,旧=90 のように段階的にトラフィックを配分できる。",
    points: [
      "Cloud Run の即時ロールバック・カナリア配分は gcloud run services update-traffic --to-revisions=... を使う。",
      "リビジョンは不変（Immutable）であり、イメージの再ビルドなしに旧リビジョンへ即座に戻せる。",
      "トラフィックを受けているリビジョンは削除できないため、先にトラフィックを別リビジョンへ移す。",
    ],
  },
  {
    source: at(30, "3.1"),
    field: S3,
    answer: [0, 1],
    text: "MD社は GKE Standard クラスタを本番運用しており、Kubernetes のセキュリティ更新を継続的に取り込みつつ、昼間のアクセス急増に合わせて Pod 数とノード数の両方を自動でスケールさせたい。GKE のアップグレードとスケーリング機能の説明として適切なものを2つ選べ。",
    choices: [
      {
        text: "クラスタをリリース チャンネル（Regular など）に登録し、コントロール プレーンとノードの自動アップグレードを計画的に適用する。",
        note: "リリース チャンネル（Rapid / Regular / Stable）に登録すると、安定度に応じたスケジュールでコントロール プレーンとノードが自動アップグレードされる。これが正解。",
      },
      {
        text: "HPA で負荷に応じて Pod のレプリカ数を増減させ、Cluster Autoscaler で Pending な Pod に応じてノード プールを自動拡張する。",
        note: "HPA（水平 Pod オートスケーラー）が Pod 数を調整し、ノード容量が足りず Pending になった Pod を検知して Cluster Autoscaler がノード数を増やす連携が基本である。これが正解。",
      },
      {
        text: "HPA を有効にしておけば、ノードの空きリソースが不足した際にも HPA が自動で Compute Engine ノード VM を追加プロビジョニングする。",
        note: "HPA が増減させるのは Deployment 等の Pod レプリカ数だけであり、ノード VM 自体の追加・削除は Cluster Autoscaler（または NAP）の役割である。",
      },
      {
        text: "Cluster Autoscaler は既存 Pod の CPU 使用率だけを監視して Pod 内のコンテナ レプリカ数を増減させる機能である。",
        note: "Pod レプリカ数の増減を担うのは HPA であり、Cluster Autoscaler はスケジュール不能な Pod の有無や低使用率ノードに基づいてノード数を調整する。",
      },
    ],
    explain:
      "GKE Standard クラスタの運用では、アップグレード管理と 2 層の自動スケーリングを正しく使い分ける。アップグレードはクラスタをリリース チャンネル（Rapid・Regular・Stable）へ登録し、必要に応じてメンテナンス ウィンドウを設定することで、セキュリティ パッチやマイナー バージョン更新を安全に自動化できる。スケーリングは、アプリ負荷に応じて Pod 数を増減する「Horizontal Pod Autoscaler（HPA）」と、未スケジュール（Pending）な Pod を収容するためにノード プール内の VM 台数を増減する「Cluster Autoscaler（CA）」を組み合わせて機能させる。",
    points: [
      "リリース チャンネル（Rapid / Regular / Stable）でコントロール プレーンとノードの自動更新を管理する。",
      "Pod 数の自動増減 → HPA、ノード VM 数の自動増減 → Cluster Autoscaler（CA）。",
      "HPA で増えた Pod がノード容量不足で Pending になると、CA がそれを検知してノードを追加する。",
    ],
  },
  {
    source: at(31, "3.2"),
    field: S3,
    answer: 2,
    text: "ME社は Cloud Storage バケットで業務帳票ファイルを保管している。誤ってファイルを上書き・削除してしまった場合に過去世代から確実に復元できるようにしつつ、過去世代オブジェクトが無制限に溜まってストレージ料金が膨らむのを自動で防ぎたい。最も適切な設定の組み合わせはどれか。",
    choices: [
      {
        text: "バケットの公開アクセス防止を有効にし、リテンション ポリシーで全オブジェクトを 30 日後に自動削除させる。",
        note: "リテンション ポリシーは最低保持期間中の削除・上書きを禁止するコンプライアンス機能であり、期限後の自動削除や過去世代の復元管理は行わない。",
      },
      {
        text: "バケットのオブジェクト バージョニングを無効のままにし、Autoclass だけで上書き前の旧バージョンを 30 日間保持する。",
        note: "Autoclass はストレージ クラスを自動移行する機能であり、上書き前の旧バージョンを世代管理する機能は持たない。",
      },
      {
        text: "オブジェクト バージョニングを有効にし、オブジェクト ライフサイクル管理で非現行バージョンを一定日数後に自動削除する。",
        note: "オブジェクト バージョニングで上書き・削除時の旧世代を保持し、ライフサイクル ルール（daysSinceNoncurrentTime や numNewerVersions）で古い非現行世代を自動削除するのが定石である。これが正解。",
      },
      {
        text: "バケットをマルチリージョンへ変更し、オブジェクトの論理削除（Soft Delete）の保持期間を 0 日に設定して容量を節約する。",
        note: "マルチリージョンは冗長化配置であり上書き世代管理ではなく、Soft Delete を 0 日にすると誤削除時の復元もできなくなる。",
      },
    ],
    explain:
      "Cloud Storage で誤上書き・誤削除の双方に備えて過去世代から復元できるようにするには「オブジェクト バージョニング（Object Versioning）」を有効にする。バージョニングを有効にすると、上書きや削除が行われた際に旧オブジェクトが「非現行（Noncurrent）バージョン」として残るが、放置すると課金対象が増え続ける。そのため「オブジェクト ライフサイクル管理」で daysSinceNoncurrentTime（非現行になってからの経過日数）や numNewerVersions（保持する最新世代数）を条件に削除ルールを設定し、復元性とコスト制御を両立させる。なお、論理削除（Soft Delete）は削除保護には有効だが、世代ごとのライフサイクル制御はバージョニングと組み合わせて設計する。",
    points: [
      "誤上書き・誤削除からの世代復元 → オブジェクト バージョニングを有効化。",
      "非現行バージョンの肥大化防止 → オブジェクト ライフサイクル管理で daysSinceNoncurrentTime / numNewerVersions 削除ルールを設定。",
      "リテンション ポリシー（Bucket Lock）は期間内の削除・上書きを禁止する機能であり、自動削除機能ではない。",
    ],
  },
  {
    source: at(32, "3.2"),
    field: S3,
    answer: 0,
    text: "MF社はオンプレミスのファイル サーバー上にある数万件の画像ディレクトリ /data/images を、Cloud Storage バケット gs://mf-assets/images へ毎日夜間同期している。変更されたファイルや新規追加ファイルだけを効率よく差分転送し、転送元から消えたファイルはバケット側からも削除したい。最も適切な CLI コマンドはどれか。",
    choices: [
      {
        text: "gcloud storage rsync /data/images gs://mf-assets/images -r --delete-unmatched-destination-objects",
        note: "gcloud storage rsync は差分のみを再帰同期でき、--delete-unmatched-destination-objects で転送元にない宛先ファイルも削除できる。これが正解。",
      },
      {
        text: "gcloud storage cp /data/images gs://mf-assets/images --recursive --preserve-posix --no-clobber",
        note: "gcloud storage cp は変更ファイルの差分判定や、転送元から削除されたファイルを宛先から自動削除する同期機能を持たない。",
      },
      {
        text: "gcloud storage mv /data/images gs://mf-assets/images --recursive --preserve-posix --all-versions",
        note: "gcloud storage mv は移動コマンドであり、コピー完了後にオンプレミス側（転送元）のファイルを削除してしまうため同期要件に反する。",
      },
      {
        text: "gcloud storage buckets update gs://mf-assets --default-storage-class=STANDARD --enable-autoclass",
        note: "バケット属性を更新するコマンドであり、ローカル ディレクトリと Cloud Storage 間のファイル同期は行わない。",
      },
    ],
    explain:
      "ローカル環境や別バケットとの間でディレクトリの内容を差分同期するには、gcloud storage rsync を使用する。-r（--recursive）でサブディレクトリを含めて比較し、サイズやチェックサムが異なるファイル・未存在ファイルだけを高速に並列転送する。さらに --delete-unmatched-destination-objects を付けることで、転送元に存在しないオブジェクトを転送先バケットから削除し、完全なミラー同期を実現できる。なお、gcloud storage コマンドは従来の gsutil の後継であり、既定でマルチスレッド並列処理が最適化されている。",
    points: [
      "差分同期には gcloud storage cp ではなく gcloud storage rsync -r を使う。",
      "転送元から消えたファイルを転送先からも消すフラグは --delete-unmatched-destination-objects。",
      "gcloud storage mv は転送元を削除してしまうため、ミラー同期には使わない。",
    ],
  },
  {
    source: at(33, "3.2"),
    field: S3,
    answer: 1,
    text: "MG社は Cloud SQL for PostgreSQL をリージョン高可用性（HA）構成で本番稼働させている。最近、経営ダッシュボード向けの重い集計クエリ（読み取り専用）が本番プライマリ インスタンスの CPU を圧迫し、通常業務のトランザクション応答が悪化している。HA フェイルオーバー構成を維持しつつ、集計クエリの負荷を分離する最も適切な方法はどれか。",
    choices: [
      {
        text: "リージョン HA 構成のスタンバイ インスタンスへ直接接続文字列を向け、集計クエリをスタンバイ側で実行させる。",
        note: "Cloud SQL の HA スタンバイ インスタンスは障害時の自動フェイルオーバー専用であり、平常時に読み取りクエリを直接受け付けることはできない。",
      },
      {
        text: "Cloud SQL のリード レプリカを作成し、経営ダッシュボード向けの読み取り専用集計クエリをレプリカへ振り向ける。",
        note: "リード レプリカはプライマリから非同期レプリケーションされた読み取り専用インスタンスであり、集計や分析クエリの負荷をプライマリから安全に分離できる。これが正解。",
      },
      {
        text: "ポイントインタイム リカバリ（PITR）を有効にし、WAL ログを毎時参照させてダッシュボードの集計クエリを処理する。",
        note: "PITR は障害や誤操作時に任意の過去時点へインスタンスを復元するための機能であり、リアルタイムの読み取り負荷分散手段ではない。",
      },
      {
        text: "自動バックアップのスケジュールを 1 時間ごとに変更し、バックアップ スナップショットへ直接 SQL クエリを発行する。",
        note: "Cloud SQL の自動バックアップはリストア用の保管データであり、バックアップに対して直接 SQL クエリを実行することはできない。",
      },
    ],
    explain:
      "Cloud SQL のリージョン HA（高可用性）構成では、同一リージョン内の別ゾーンに同期レプリケーションされたスタンバイ インスタンスが待機しているが、スタンバイは障害時の自動フェイルオーバー専用であり、平常時の読み取りクエリ処理には利用できない。読み取り専用の集計クエリやレポート処理をプライマリから分離したい場合は「リード レプリカ（Read Replica）」を作成し、ダッシュボード側の接続先をリード レプリカに向ける。なお、リード レプリカは非同期レプリケーションであり、HA の自動フェイルオーバーの代替にはならないため、HA 構成と併用するのが基本である。",
    points: [
      "Cloud SQL の HA スタンバイには直接クエリを投げられない（自動フェイルオーバー専用）。",
      "読み取り負荷（BI・集計）の分離には「リード レプリカ」を追加して接続先を分ける。",
      "誤操作によるデータ破損からの時点復元 → 自動バックアップ + ポイントインタイム リカバリ（PITR）。",
    ],
  },
  {
    source: at(34, "3.2"),
    field: S3,
    answer: 3,
    text: "MH社のデータ分析チームは BigQuery のオンデマンド料金で数 TB のイベント テーブル（列 event_time、列 customer_id）を検索している。直近 7 日間の特定顧客データだけを検索するクエリのスキャン量を大幅に削減しつつ、誤って全件スキャンする高額クエリが実行されないようにするガードレールも設けたい。最も適切な対策はどれか。",
    choices: [
      {
        text: "すべての分析クエリの末尾に LIMIT 100 と ORDER BY を必ず付与し、返す行数を絞って課金対象のスキャン量を削減する。",
        note: "BigQuery は列指向で必要な列全体を読み込むため、LIMIT 句を付けてもスキャン量やオンデマンド料金はほとんど削減されない。",
      },
      {
        text: "テーブルを Cloud Storage の CSV 外部テーブルへ置き換え、毎回 SELECT * で必要行だけをフィルタリングして課金を抑える。",
        note: "SELECT * は不要な列まで全スキャンするためオンデマンド料金が高騰し、外部 CSV はネイティブのパーティション・クラスタ最適化も活かしにくい。",
      },
      {
        text: "Cloud Logging の除外フィルタで BigQuery のジョブ ログを止め、クエリ実行時のスキャン バイト課金を発生させなくする。",
        note: "ログの除外フィルタは Cloud Logging の保存量を減らすだけであり、BigQuery のクエリ スキャン課金には一切影響しない。",
      },
      {
        text: "event_time でパーティション化・customer_id でクラスタ化し、maximum_bytes_billed を設定する。",
        note: "日時パーティションと顧客 ID クラスタ化でスキャン量を劇的に減らし、maximum_bytes_billed（および事前確認の --dry_run）で上限超過クエリを確実に遮断できる。これが正解。",
      },
    ],
    explain:
      "BigQuery のオンデマンド料金は「クエリがスキャンしたバイト数」に対して課金される。コスト削減の定石は、(1) 必要な列だけを指定する（SELECT * を避ける）、(2) 日付列（event_time）でテーブルをパーティション分割し、よく絞り込む高カーディナリティ列（customer_id）でクラスタ化する、の 2 点である。さらに、実行前の見積もりには bq query --dry_run を、高額クエリの強制防止には maximum_bytes_billed（上限を超えると課金前にエラーで停止）を設定するのが推奨される。LIMIT 句はスキャン量削減には効かない点も頻出である。",
    points: [
      "BigQuery のスキャン量削減 → 日付列でパーティション分割 + 絞り込み列でクラスタ化 + SELECT * 回避。",
      "高額クエリ防止 → 事前確認に --dry_run、強制ガードレールに maximum_bytes_billed。",
      "LIMIT を付けても BigQuery のスキャン量（料金）は基本的に減らない。",
    ],
  },
  {
    source: at(35, "3.3"),
    field: S3,
    answer: 0,
    text: "MI社の VPC には以下の 2 つの上り（INGRESS）ファイアウォール ルールが設定されている。ルール A は優先度 500・許可（ALLOW）・TCP 443・ターゲットはサービス アカウント web-sa。ルール B は優先度 1000・拒否（DENY）・TCP 443・ターゲットはネットワーク内の全インスタンス。サービス アカウント web-sa がアタッチされた VM への TCP 443 通信の挙動として正しいものはどれか。",
    choices: [
      {
        text: "優先度 500 のルール A が優先度 1000 のルール B より先に評価されるため、TCP 443 は許可される。",
        note: "VPC ファイアウォールでは優先度の数値が小さいルールほど高優先度として適用されるため、500 の ALLOW が 1000 の DENY に勝つ。これが正解。",
      },
      {
        text: "優先度 1000 のルール B のほうが数値が大きく高優先度として評価されるため、TCP 443 は常に拒否される。",
        note: "優先度の大小関係が逆である。VPC ファイアウォールは 0 が最優先、65535 が最低優先度になる。",
      },
      {
        text: "同一ポートに対する拒否ルールは優先度値に関係なく許可ルールより常に優先適用されるため、通信は拒否される。",
        note: "同じ優先度（同値）で競合した場合のみ DENY が ALLOW に勝つが、異なる優先度の場合は数値が小さいルールが優先される。",
      },
      {
        text: "暗黙の上り拒否ルール（優先度 65535）が最初に全パケットを遮断するため、ルール A もルール B も評価されない。",
        note: "暗黙の上り拒否ルールは最低優先度（65535）であり、優先度 500 や 1000 の明示ルールに一致しなかった通信だけを最後に拒否する。",
      },
    ],
    explain:
      "VPC ファイアウォール ルールは 0〜65535 の整数で優先度（Priority）を持ち、数値が小さいほど優先順位が高い。本問では優先度 500 の許可ルール A が優先度 1000 の拒否ルール B より高優先度であるため、web-sa がアタッチされた VM への TCP 443 通信は許可される。なお、まったく同じ優先度で ALLOW と DENY が競合した場合に限り DENY が優先される。また、すべての VPC には優先度 65535 の「暗黙の上り全拒否」と「暗黙の下り全許可」が存在し、どの明示ルールにも一致しないトラフィックに適用される。",
    points: [
      "VPC ファイアウォールの優先度は「数値が小さいほど強い」（0 が最優先、65535 が最低）。",
      "同一優先度で競合した場合のみ DENY が ALLOW に勝つ。",
      "ターゲット指定はネットワーク タグよりサービス アカウントを使うほうが IAM で権限管理でき安全。",
    ],
  },
  {
    source: at(36, "3.3"),
    field: S3,
    answer: 2,
    text: "MJ社はカスタム モード VPC のサブネット app-subnet（10.10.0.0/24）で多数の VM を本番稼働させているが、残りのプライベート IP アドレスが枯渇しかけている。既存 VM の再作成や通信断を発生させずに、app-subnet のプライマリ IP 範囲を /22 へ広げる操作として最も適切なものはどれか。",
    choices: [
      {
        text: "gcloud compute networks subnets delete app-subnet で削除後、10.10.0.0/22 を再作成し全 VM を付け替える。",
        note: "稼働中のリソースが属するサブネットは削除できず、再作成すると長い通信断と大規模な再構築が必要になる。",
      },
      {
        text: "gcloud compute networks subnets update app-subnet --add-secondary-ranges でプライマリ範囲を /22 へ広げる。",
        note: "セカンダリ IP 範囲は主に GKE の Pod/Service 用エイリアス IP 向けであり、通常 VM のプライマリ NIC 用 IP 枯渇を直接解消する設定ではない。",
      },
      {
        text: "重複を確認し gcloud compute networks subnets expand-ip-range app-subnet --prefix-length=22 を実行する。",
        note: "expand-ip-range コマンドを使えば、既存 VM を停止・再作成することなくインプレースでサブネットのプライマリ CIDR を /24 から /22 へ拡張できる。これが正解。",
      },
      {
        text: "gcloud compute networks subnets expand-ip-range app-subnet --prefix-length=26 を実行しホスト部を拡大する。",
        note: "プレフィックス長を 24 から 26 にするとアドレス数は逆に縮小（256 → 64）する方向になり、サブネットの縮小はそもそも実行できない。",
      },
    ],
    explain:
      "Google Cloud の VPC サブネットは、稼働中の VM や通信を止めずにプライマリ IP アドレス範囲をインプレースで拡張できる。CLI では gcloud compute networks subnets expand-ip-range <サブネット名> --region=<リージョン> --prefix-length=<新しいプレフィックス長> を実行する。拡張時はプレフィックス長を小さくする（例: /24 → /22 で 256 個から 1,024 個へ増加）点と、拡張後の範囲が同一 VPC やピアリング先・オンプレミス網の CIDR と重複しないこと、一度拡張すると元のサイズへ縮小できない点に注意が必要である。",
    points: [
      "サブネットの無停止インプレース拡張 → gcloud compute networks subnets expand-ip-range --prefix-length=<小さい値>。",
      "プレフィックス長は小さいほどアドレス空間が広い（/24 → /22 が拡張、/26 は縮小で不可）。",
      "拡張は一方向のみで、一度広げたサブネット範囲を後から縮めることはできない。",
    ],
  },
  {
    source: at(37, "3.3"),
    field: S3,
    answer: [2, 3],
    text: "MK社は中央ネットワーク チームが管理するホスト プロジェクトの Shared VPC を、複数のアプリ開発用サービス プロジェクトへ共有している。Shared VPC の適切な権限運用と、接続障害の切り分け手法として正しいものを2つ選べ。",
    choices: [
      {
        text: "サービス プロジェクトの開発者が共有サブネットへ VM を自由に配置できるよう、ホスト プロジェクト全体に roles/editor を付与する。",
        note: "ホスト プロジェクト全体の編集者ロールはファイアウォールや他チーム用サブネットの変更まで許してしまう過剰権限であり、最小権限に反する。",
      },
      {
        text: "Shared VPC を使う場合、各サービス プロジェクト側でも同じ CIDR の独自 VPC を作成して VPC ピアリングで相互接続しておく。",
        note: "Shared VPC はホスト プロジェクトの VPC を複数プロジェクトで直接共有する仕組みであり、サービス プロジェクトごとに独自 VPC を作ってピアリングする必要はない。",
      },
      {
        text: "サービス プロジェクト側には、ホスト プロジェクト内の対象サブネット限定で roles/compute.networkUser を付与する。",
        note: "サブネット単位で roles/compute.networkUser を付与することで、共有ネットワークの設定変更を防ぎつつ指定サブネットへの VM 配置だけを許可できる。これが正解。",
      },
      {
        text: "経路とファイアウォールの検証には接続テスト（Connectivity Tests）を使い、実通信の記録は VPC フロー ログで確認する。",
        note: "接続テスト（Connectivity Tests）は実パケットを送らず設定ベースで到達性を静的検証でき、VPC フロー ログはサブネット単位の実トラフィック記録を分析できる。これが正解。",
      },
    ],
    explain:
      "Shared VPC では、ネットワーク管理者がホスト プロジェクトで VPC・サブネット・ファイアウォール・Cloud Router を一元管理し、複数のサービス プロジェクトにリソースを配置させる。サービス プロジェクト側へ権限を渡す際は、ホスト プロジェクト全体ではなく「利用を許可する特定のサブネット」単位で roles/compute.networkUser を付与するのが最小権限の原則である。また、Shared VPC 環境を含むネットワーク障害の切り分けには、設定上のルートやファイアウォールを自動評価する「接続テスト（Connectivity Tests）」と、VM の送受信フローを記録する「VPC フロー ログ（サブネット単位で有効化）」の併用が非常に効果的である。",
    points: [
      "Shared VPC の最小権限運用 → ホスト プロジェクトの対象サブネット限定で roles/compute.networkUser を付与。",
      "接続テスト（Connectivity Tests）→ 実トラフィックを流さずにルート・ファイアウォールの到達性をシミュレーション。",
      "VPC フロー ログ → サブネット単位で有効化し、送受信トラフィックのサンプル記録をトラブルシューティングや監査に使う。",
    ],
  },
  {
    source: at(38, "3.4"),
    field: S3,
    answer: 1,
    text: "ML社は本番プロジェクトのログ管理を見直している。監査ログは長期分析のため BigQuery へ自動転送して 5 年間保持する一方、大量に出力される開発アプリの DEBUG レベル ログは Cloud Logging の _Default バケットへ取り込まないようにしてログ取り込み課金を削減したい。最も適切な設定はどれか。",
    choices: [
      {
        text: "ログ ルーターでプロジェクト全体の取り込みを一括停止し、監査ログだけ VM 上のエージェントから BigQuery へ直接挿入する。",
        note: "プロジェクト全体のログ取り込みを止めると必要なエラー ログまで失われ、監査ログを VM エージェント経由で送る構成も不自然である。",
      },
      {
        text: "監査ログを対象とした BigQuery 向けログ シンクを作成し、あわせて _Default シンクに DEBUG ログの除外フィルタを追加する。",
        note: "ログ ルーターのシンクで監査ログを BigQuery へルーティングしつつ、_Default バケットの除外フィルタで不要な DEBUG ログだけを除外すれば取り込み課金を抑えられる。これが正解。",
      },
      {
        text: "_Default バケットの保持期間を 1,825 日へ延長し、全ログを Cloud Logging 内に保存したうえでコンソールから手動で DEBUG を消す。",
        note: "Cloud Logging の単一バケットから特定ログだけを手動削除することはできず、DEBUG ログの取り込み課金も削減できない。",
      },
      {
        text: "Cloud Logging の _Required バケットに除外フィルタを設定し、システム監査ログと DEBUG ログの双方を破棄して課金を削減する。",
        note: "_Required バケットには管理アクティビティ監査ログ等が保存され、無料（400 日保持）かつ除外フィルタや無効化は設定できない。",
      },
    ],
    explain:
      "Cloud Logging に届いたすべてのログ エントリは「ログ ルーター（Log Router）」を通過し、設定されたシンクのフィルタに従って各宛先（_Default バケット、_Required バケット、BigQuery、Cloud Storage、Pub/Sub など）へ並列に評価・転送される。監査ログの長期 SQL 分析には BigQuery を宛先とするシンクを作成すればよい。同時に、不要な DEBUG ログの取り込み課金を削減するには、_Default シンクに除外フィルタ（Exclusion filter）を追加して _Default への保存をスキップする。なお、_Default で除外しても別のカスタム シンクへの転送には影響しない。",
    points: [
      "長期 SQL 分析用のログ転送 → ログ ルーターのシンク（宛先 BigQuery）、長期安価アーカイブなら Cloud Storage。",
      "不要な高ボリューム ログの課金削減 → _Default シンクに除外フィルタ（Exclusion filter）を設定。",
      "_Required バケット（管理アクティビティ監査ログ等）は変更・除外不可で、400 日間無料保持される。",
    ],
  },
  {
    source: at(39, "3.4"),
    field: S3,
    answer: 3,
    text: "MM社は Compute Engine の Linux VM 群について、CPU 使用率だけでなくゲスト OS 内のメモリ使用率とディスク空き容量が 85% を超えたときに Cloud Monitoring でアラート通知を出したい。しかし現在、メトリクス エクスプローラーを探してもメモリ使用率とディスク使用率の指標が見当たらない。原因と対処として最も適切なものはどれか。",
    choices: [
      {
        text: "Cloud Monitoring の稼働時間チェックが未設定である。対象 VM へ HTTP 稼働時間チェックを追加してメモリ指標を取得する。",
        note: "稼働時間チェックは外部から HTTP/TCP エンドポイントの疎通と応答時間を確認する機能であり、VM 内部のメモリやディスク使用率は取得できない。",
      },
      {
        text: "VPC フロー ログが無効になっている。サブネットで VPC フロー ログを有効化してゲスト OS のメモリ使用率を収集する。",
        note: "VPC フロー ログはネットワーク パケットのフロー情報を記録する機能であり、OS 内部のメモリやディスク指標とは無関係である。",
      },
      {
        text: "Compute Engine の既定メトリクスは 24 時間後にしか表示されない。権限をオーナーへ変更して指標の自動出現を待つ。",
        note: "ハイパーバイザ経由の既定メトリクスにはそもそもゲスト OS 内のメモリ使用率・ディスク使用率が含まれないため、待っても権限を変えても出現しない。",
      },
      {
        text: "既定ではハイパーバイザ指標しか取得できない。各 VM に Ops Agent をインストールしてメモリとディスク指標を収集する。",
        note: "Compute Engine の既定メトリクスには CPU やネットワーク I/O は含まれるが、ゲスト OS 内のメモリ・ディスク使用率の収集には Ops Agent の導入が必要である。これが正解。",
      },
    ],
    explain:
      "Compute Engine VM を作成した直後の既定状態では、Cloud Monitoring はハイパーバイザ層から観測できるメトリクス（CPU 使用率、ディスク I/O、ネットワーク送受信量など）のみを収集する。ゲスト OS 内部のメモリ使用率・ファイルシステムごとのディスク空き容量・プロセス指標や OS ログ（syslog 等）を Cloud Monitoring / Cloud Logging へ送信してアラート ポリシーを組むには、各 VM に「Ops Agent」をインストールする必要がある（VM Manager のエージェント ポリシーで複数 VM へ一括導入も可能）。",
    points: [
      "VM 既定メトリクス＝CPU・ディスク I/O・ネットワーク（ハイパーバイザ層）。",
      "ゲスト OS 内のメモリ使用率・ディスク使用率・OS ログ収集 → Ops Agent を導入。",
      "外部からの死活監視 → 稼働時間チェック（Uptime Checks）、しきい値通知 → アラート ポリシー。",
    ],
  },
  {
    source: at(40, "3.4"),
    field: S3,
    answer: 2,
    text: "MN社は GKE 上で稼働する Go 製マイクロサービスにおいて、本番トラフィック処理中にどの関数が CPU 時間とヒープ メモリを最も多く消費しているかを、本番性能へほとんど影響を与えずに継続的にフレームグラフで可視化してボトルネックを特定したい。最も適切な Cloud Observability ツールはどれか。",
    choices: [
      {
        text: "Cloud Trace を使い、マイクロサービス間のリクエスト遅延スパンから Go 関数単位のヒープ割り当て量を継続計測する。",
        note: "Cloud Trace はリクエスト単位の分散トレース（サービス間の遅延区間）を可視化するツールであり、関数単位の継続的な CPU・ヒープ プロファイリング用ではない。",
      },
      {
        text: "Error Reporting を使い、例外スタック トレースの集計画面から CPU 消費量の多い Go 関数のランキングを特定する。",
        note: "Error Reporting はアプリケーションのクラッシュや未処理例外を集約・通知するツールであり、正常稼働中の CPU・メモリ消費分析には使えない。",
      },
      {
        text: "Cloud Profiler を使い、低オーバーヘッドな統計的プロファイリングで本番コードの関数別 CPU・メモリ消費を可視化する。",
        note: "Cloud Profiler は本番環境でも低オーバーヘッドで常時稼働でき、関数単位の CPU 時間やヒープ メモリ消費をフレームグラフで分析できる。これが正解。",
      },
      {
        text: "Cloud Monitoring の稼働時間チェックを使い、エンドポイントの HTTP 応答コードからメモリ消費の大きい関数を特定する。",
        note: "稼働時間チェックは外部からのエンドポイント死活・応答時間監視であり、コード内部の関数別プロファイリングは行えない。",
      },
    ],
    explain:
      "Google Cloud の可観測性（Cloud Observability）ツールは、分析したい対象に応じて明確に使い分ける。本番稼働中のアプリケーション内部で「どの関数が CPU やメモリをどれだけ消費しているか」を低負荷で継続的に調べるには「Cloud Profiler」を使用する。複数マイクロサービスをまたぐ 1 リクエストのレイテンシ内訳を追うには「Cloud Trace」、アプリケーションの例外やクラッシュを自動集約・通知するには「Error Reporting」を選ぶ。",
    points: [
      "本番コードの関数別 CPU・ヒープ メモリ消費を継続分析 → Cloud Profiler。",
      "マイクロサービス間のリクエスト遅延（レイテンシ）ボトルネック追跡 → Cloud Trace。",
      "例外・クラッシュの自動集約と新規エラー通知 → Error Reporting。",
    ],
    figure: {
      type: "table",
      caption: "Cloud Observability における分析ツールの使い分け",
      headers: ["ツール", "主な分析対象", "代表的な利用場面"],
      rows: [
        [
          "Cloud Monitoring",
          "インフラ・アプリの時系列メトリクス",
          "CPU/メモリ監視、稼働時間チェック、アラート通知",
        ],
        [
          "Cloud Trace",
          "リクエスト単位の分散トレース",
          "マイクロサービス間の遅延箇所（RPC/DB 待ち）特定",
        ],
        [
          "Cloud Profiler",
          "関数単位の CPU・メモリ消費",
          "本番環境での低負荷な継続的プロファイリング",
        ],
        [
          "Error Reporting",
          "ログ中の例外・スタック トレース",
          "アプリ障害の自動グルーピングと即時通知",
        ],
      ],
    },
  },

  // ───────── セクション4 アクセスとセキュリティ（問41〜問50） ─────────
  {
    source: at(41, "4.1"),
    field: S4,
    answer: 0,
    text: "MO社の本番プロジェクトでは、監査対応のため最小権限の原則を徹底したい。現在、運用チームのメンバーが Cloud Storage オブジェクトの閲覧と Compute Engine VM の起動・停止だけを行えればよい場面で、基本ロールの編集者（roles/editor）が付与されている。Google Cloud が推奨するロール選定の進め方として最も適切なものはどれか。",
    choices: [
      {
        text: "基本ロールを外し、要件を満たす事前定義ロールを優先して選び、適切なものがない場合だけカスタム ロールを作成する。",
        note: "Google Cloud の推奨順序は「事前定義ロールを優先 → 要件に合う最小の事前定義ロールがなければカスタム ロール」であり、本番での基本ロール利用は避ける。これが正解。",
      },
      {
        text: "管理の簡潔さを優先して基本ロールの編集者（roles/editor）を残しつつ、不要な権限だけを編集者ロール定義から削除する。",
        note: "基本ロール（オーナー・編集者・閲覧者）や事前定義ロールの権限一覧は Google が管理しており、ユーザーが中身を編集することはできない。",
      },
      {
        text: "事前定義ロールは今後の更新で権限が増える可能性があるため一切使わず、すべての職務を最初からカスタム ロールだけで構築する。",
        note: "カスタム ロールは新機能追加や権限変更の保守責任がユーザー側に発生するため、まずは Google が保守する事前定義ロールを優先すべきである。",
      },
      {
        text: "編集者ロールの代わりに基本ロールの閲覧者（roles/viewer）を付与し、VM の起動・停止操作だけを例外的に実行させる。",
        note: "基本ロールの閲覧者（roles/viewer）は読み取り専用であり、Compute Engine VM の起動・停止といった変更操作は実行できない。",
      },
    ],
    explain:
      "Google Cloud IAM における最小権限のベスト プラクティスは、まず本番環境での基本ロール（roles/owner、roles/editor、roles/viewer）の使用を避けることである。ロールを選ぶ順序は、(1) Google がサービス単位・職務単位で提供し自動保守される「事前定義ロール（Predefined roles）」を最優先で検討し（例: roles/storage.objectViewer や roles/compute.instanceAdmin.v1 等）、(2) 既存の事前定義ロールではどうしても権限が広すぎる場合に限って「カスタム ロール（Custom roles）」を作成する、というのが標準方針である。",
    points: [
      "ロール選定の優先順位: 事前定義ロール →（合わない場合のみ）カスタム ロール。基本ロールは本番で避ける。",
      "基本ロールと事前定義ロールの中身はユーザーが編集できない。",
      "カスタム ロールは柔軟だが、Google Cloud 側の権限追加・変更への追従を自社で保守する必要がある。",
    ],
  },
  {
    source: at(42, "4.1"),
    field: S4,
    answer: 3,
    text: "MP社は組織配下の本番フォルダに属するすべてのプロジェクトについて、たとえプロジェクトのオーナー権限を持つユーザーであっても、BigQuery データセットの削除操作（bigquery.datasets.delete）だけは絶対に実行できないようにしたい。IAM の継承と評価ルールを踏まえた最も適切な対策はどれか。",
    choices: [
      {
        text: "本番プロジェクト側の IAM 許可ポリシーを編集し、上位フォルダから継承されたオーナーの削除権限だけを取り消す。",
        note: "IAM の許可ポリシーは下位階層へ加算継承されるため、プロジェクト側で上位から継承された許可を取り消すことはできない。",
      },
      {
        text: "本番プロジェクトで roles/bigquery.dataViewer を追加付与し、より狭い閲覧ロールで既存のオーナー権限を上書きする。",
        note: "許可ポリシーは常に和集合（合算）で評価されるため、狭いロールを追加しても既存の広い権限（オーナー）が狭まることはない。",
      },
      {
        text: "本番フォルダの Cloud Audit Logs でデータ アクセス ログを有効にし、削除 API が呼ばれたら自動でキャンセルさせる。",
        note: "Cloud Audit Logs は操作の記録・監査を行う仕組みであり、API 実行自体を事前にブロック・キャンセルする機能は持たない。",
      },
      {
        text: "本番フォルダに IAM 拒否ポリシーを設定し、bigquery.datasets.delete を明示的に拒否する。",
        note: "IAM 拒否ポリシーは許可ポリシーより常に優先評価されるため、上位または対象フォルダで設定すればプロジェクト オーナーであっても対象操作を確実に阻止できる。これが正解。",
      },
    ],
    explain:
      "IAM の許可ポリシー（Allow Policy）は組織 → フォルダ → プロジェクト → リソースの順に継承され、常に和集合（より広い権限が有効）として評価されるため、下位階層で上位の許可を打ち消すことはできない。一方で、IAM 拒否ポリシー（Deny Policy）はすべての許可ポリシーよりも常に優先して評価される。本番フォルダに bigquery.datasets.delete を拒否する IAM 拒否ポリシーをアタッチすれば、配下プロジェクトのオーナーを含む対象プリンシパルによるデータセット削除を確実にブロックできる。",
    points: [
      "IAM 許可ポリシーは和集合で継承されるため、下位で上位の許可を打ち消せない。",
      "IAM 拒否ポリシー（Deny Policy）は常に許可ポリシーより優先される（Deny overrides Allow）。",
      "プロジェクト オーナーでも実行させたくない危険操作のガードレールには IAM 拒否ポリシーを使う。",
    ],
  },
  {
    source: at(43, "4.1"),
    field: S4,
    answer: 1,
    text: "MQ社は外部ベンダーのエンジニアに対し、障害調査のため本番プロジェクトのログ閲覧ロール（roles/logging.viewer）を付与したいが、アクセスできるのは 2026 年 12 月 31 日 18:00 UTC までの期限付きに厳密制限し、期限切れ後は手動での剥奪作業なしに自動で失効させたい。最も適切な IAM 機能はどれか。",
    choices: [
      {
        text: "基本ロールの閲覧者（roles/viewer）を付与し、Cloud Scheduler で期限日時にメール通知を出して手動削除を促す。",
        note: "基本ロールは権限が過大であり、手動削除の運用では作業漏れによる権限残存リスクを排除できない。",
      },
      {
        text: "roles/logging.viewer に request.time 条件の IAM Conditions を付けて自動失効させる。",
        note: "IAM Conditions で request.time < timestamp(...) の条件式をバインディングへ付ければ、指定時刻を過ぎた瞬間に自動で権限が無効化される。これが正解。",
      },
      {
        text: "外部ベンダー専用の新規プロジェクトを別途作成して権限を付与し、期限日時を過ぎたらプロジェクトごと削除して失効させる。",
        note: "本番プロジェクトのログを閲覧させる要件に対して別プロジェクトを作ってもログが見えず、目的と手法がかみ合っていない。",
      },
      {
        text: "組織のポリシー constraints/iam.allowedPolicyMemberDomains で外部ベンダーを期限後に自動ブロックする。",
        note: "allowedPolicyMemberDomains は許可するドメインを制限する組織のポリシーであり、特定ユーザーの時限付きロール失効を自動制御する機能ではない。",
      },
    ],
    explain:
      'IAM Conditions（条件付き IAM バインディング）を使うと、日時（request.time）やリソース名プレフィックス（resource.name.startsWith(...)）などの条件を満たす場合だけロールを適用できる。一時的な障害対応や外部ベンダーへの期限付きアクセスでは、roles/logging.viewer のバインディングに request.time < timestamp("2026-12-31T18:00:00Z") のような条件を設定しておくことで、期限到来と同時に自動でアクセスが遮断され、権限の剥奪漏れを防げる。',
    points: [
      "期限付きアクセスや特定プレフィックス限定アクセス → IAM Conditions を設定する。",
      "日時条件には CEL 式で request.time < timestamp(...) を指定し、手動剥奪漏れを防ぐ。",
      "IAM Conditions は Cloud Storage バケット内の特定オブジェクト プレフィックス制御にも活用できる。",
    ],
  },
  {
    source: at(44, "4.1"),
    field: S4,
    answer: [0, 2],
    text: "MR社のセキュリティ監査チームは、本番プロジェクトにおける「IAM ポリシーやリソース設定を変更した管理操作」と「Cloud Storage バケット内の機密オブジェクトを誰がいつ読み取ったかというデータ参照操作」の双方を追跡したい。Cloud Audit Logs の仕様として正しいものを2つ選べ。",
    choices: [
      {
        text: "IAM やリソース構成の変更を記録する管理アクティビティ監査ログは既定で常に有効であり、無効化することはできない。",
        note: "管理アクティビティ（Admin Activity）監査ログはすべてのプロジェクトで既定有効・無効化不可であり、_Required バケットに無料で 400 日間保持される。これが正解。",
      },
      {
        text: "Cloud Storage オブジェクトの読み取りを記録するデータ アクセス監査ログも既定で全サービス有効になっており追加設定は不要である。",
        note: "データ アクセス（Data Access）監査ログは出力件数が膨大になり得るため、BigQuery を除き既定では無効であり、サービスごとに明示的に有効化する必要がある。",
      },
      {
        text: "Cloud Storage のデータ アクセス監査ログは既定で無効なため、対象サービスで DATA_READ 等を明示的に有効化する必要がある。",
        note: "Cloud Storage で誰がどのオブジェクトを読み書きしたかを記録するには、IAM の監査ログ設定で DATA_READ / DATA_WRITE を明示的に有効化する必要がある（ログ取り込み課金対象）。これが正解。",
      },
      {
        text: "システム イベント監査ログはユーザーによる API 呼び出しの失敗や IAM 拒否イベントをすべて記録するために手動で有効化する。",
        note: "システム イベント監査ログはライブ マイグレーションなど Google システム側の操作を記録するもので既定有効である。IAM 拒否はポリシー拒否監査ログの役割である。",
      },
    ],
    explain:
      "Cloud Audit Logs には 4 種類のログがある。(1) 管理アクティビティ（Admin Activity）: リソースやメタデータの作成・変更・削除を記録。常に有効・無効化不可・無料。(2) システム イベント（System Event）: Google システムによる設定変更（VM のライブ マイグレーション等）を記録。常に有効・無料。(3) データ アクセス（Data Access）: ユーザーデータの読み取り・書き込みやメタデータ読み取りを記録。ログ量が膨大になり得るため BigQuery 以外は既定で無効であり、Cloud Storage 等のデータ参照を監査するには明示的な有効化が必要（Cloud Logging の取り込み課金対象）。(4) ポリシー拒否（Policy Denied）: セキュリティ ポリシー違反によるアクセス拒否を記録。",
    points: [
      "管理アクティビティ・システム イベント監査ログ → 既定で常に有効、無効化不可、無料。",
      "データ アクセス監査ログ（ADMIN_READ / DATA_READ / DATA_WRITE）→ BigQuery 以外は既定で無効。必要サービスだけ明示的に有効化する。",
      "データ アクセス ログは大量出力になり得るため、対象サービスを絞って課金影響を確認する。",
    ],
  },
  {
    source: at(45, "4.2"),
    field: S4,
    answer: 2,
    text: "MS社は Compute Engine VM 上で動作するバッチ アプリケーションから、同じプロジェクト内の Cloud Storage バケットへファイルを書き込む構成を構築している。認証情報の漏えいリスクと鍵のローテーション運用負荷を最小限に抑えるための最も適切な認証方式はどれか。",
    choices: [
      {
        text: "プロジェクトのオーナー権限を持つ静的 JSON 鍵を発行し、バッチ アプリのコンテナ イメージ内へ直接組み込んで配備する。",
        note: "静的 JSON 鍵をコードやイメージへ埋め込むと漏えい時の被害が大きく、オーナー権限の付与も最小権限に反する最悪のアンチパターンである。",
      },
      {
        text: "既定の Compute Engine サービス アカウントをそのまま利用し、開発者個人の Google アカウントの認証トークンも併用する。",
        note: "既定の Compute Engine サービス アカウントは既定で広範な編集者ロールを持つことが多く、個人アカウントの併用も本番運用として不適切である。",
      },
      {
        text: "最小権限のユーザー管理サービス アカウントを作成して VM へアタッチし、メタデータ サーバー経由の ADC で自動認証させる。",
        note: "専用サービス アカウントに roles/storage.objectCreator 等の最小権限だけを付与して VM へアタッチすれば、鍵ファイル不要で短命トークンを自動取得できる。これが正解。",
      },
      {
        text: "サービス アカウントの JSON 秘密鍵を一般公開の Cloud Storage バケットへ配置し、VM 起動時に毎回ダウンロードして読み込む。",
        note: "静的 JSON 鍵の作成自体を避けるべきであり、さらに公開バケットへ秘密鍵を置くのは重大なセキュリティ インシデントにつながる。",
      },
    ],
    explain:
      "Google Cloud 上のワークロード（Compute Engine、Cloud Run、Cloud Run functions 等）から他の Google Cloud API へアクセスする場合、静的 JSON 秘密鍵を発行してはならない。代わりに、そのワークロード専用のユーザー管理サービス アカウントを作成し、必要な最小限のロール（例: 特定バケットに対する roles/storage.objectCreator）だけを付与して VM へアタッチする。アプリケーションは Google Cloud クライアント ライブラリのアプリケーションのデフォルト認証情報（ADC）を使うだけで、VM のメタデータ サーバーから自動的に短命な OAuth 2.0 アクセストークンを取得できる。",
    points: [
      "GCE / Cloud Run 等からの認証は「専用の最小権限サービス アカウントをアタッチ + メタデータ サーバー（ADC）」。",
      "静的 JSON 秘密鍵の作成・ダウンロード・イメージ埋め込みは原則避ける。",
      "既定の Compute Engine サービス アカウントは権限が広すぎるため、本番では専用のユーザー管理 SA を使う。",
    ],
  },
  {
    source: at(46, "4.2"),
    field: S4,
    answer: 0,
    text: "MT社は複数チームが共用する GKE クラスタで、ある特定 Namespace 内の決済用 Pod だけに Cloud KMS と Cloud SQL へのアクセス権限を与えたい。同じノード上で動く他チームの Pod へは一切権限を共有せず、かつサービス アカウントの JSON 鍵を Kubernetes Secret に保存しない最も安全な方法はどれか。",
    choices: [
      {
        text: "Workload Identity Federation for GKE で決済用 KSA へ最小権限の IAM を紐付ける。",
        note: "Workload Identity Federation for GKE を使えば、Pod 単位（KSA 単位）で Google Cloud の IAM 権限を安全に割り当てられ、ノード共用や JSON 鍵保存を避けられる。これが正解。",
      },
      {
        text: "GKE ノード プールにアタッチされた Compute Engine サービス アカウントへ管理者ロールを付与する。",
        note: "ノードのサービス アカウントへ権限を付与すると、同じノード上で動作する他チームのすべての Pod がその権限を悪用できてしまう。",
      },
      {
        text: "決済用 Google サービス アカウントの JSON 鍵を発行し、Kubernetes Secret 経由で Pod へマウントする。",
        note: "JSON 鍵の静的配置は鍵の漏えいリスクとローテーション負荷を生むため、要件に反する非推奨パターンである。",
      },
      {
        text: "決済用 Pod の環境変数にプロジェクト オーナーの API キーを登録し、全サービス呼び出しで使い回す。",
        note: "API キーは Cloud KMS や Cloud SQL の IAM 認証には使えず、オーナー権限の使い回しもセキュリティ上きわめて危険である。",
      },
    ],
    explain:
      "GKE クラスタ上で動く Pod に対して最小権限の Google Cloud IAM 権限を付与する標準方式は「Workload Identity Federation for GKE」である。ノード プール単位のサービス アカウントに権限を付けると同一ノード上の別 Pod からも悪用されるリスクがあり、JSON 秘密鍵を Secret に積むと鍵管理リスクが残る。Workload Identity Federation for GKE を有効化し、決済用の Kubernetes Service Account（KSA）に対して直接 IAM ロールを付与する（または Google Service Account と紐付ける）ことで、GKE メタデータ サーバーが Pod 単位の短命トークンを安全に払い出す。",
    points: [
      "GKE の Pod 単位で安全に Google Cloud API へ認証する標準手法 → Workload Identity Federation for GKE。",
      "ノード SA への権限付与は同居する他 Pod へ権限が漏れるため避ける。",
      "JSON 鍵を Kubernetes Secret に保存する必要がなくなり、鍵のローテーション負担もゼロになる。",
    ],
  },
  {
    source: at(47, "4.2"),
    field: S4,
    answer: 3,
    text: "MU社の SRE エンジニアは、普段は閲覧権限しかない自分の個人アカウントで作業しつつ、本番メンテナンス作業のときだけ特権を持つデプロイ用サービス アカウント deploy-sa@mu-prod.iam.gserviceaccount.com の権限を一時的に借りて gcloud コマンドを実行したい。JSON 鍵を発行せず、監査ログにも実行者個人を記録できる最も適切な方法はどれか。",
    choices: [
      {
        text: "deploy-sa の JSON 秘密鍵を共有フォルダへ置き、gcloud auth activate-service-account で使い回す。",
        note: "秘密鍵の共有は漏えいリスクが高く、誰が操作を実行したのかを監査ログ上で個人特定することもできなくなる。",
      },
      {
        text: "SRE の個人アカウントに本番プロジェクトの roles/owner を常時付与し、gcloud config set account で運用する。",
        note: "日常業務から常時特権（常設権限）を持たせると、誤操作やアカウント侵害時の被害が最大化してしまう。",
      },
      {
        text: "deploy-sa 上で SRE に roles/iam.serviceAccountKeyAdmin を付与し、毎回新しい鍵を作って削除する。",
        note: "serviceAccountKeyAdmin は長命の秘密鍵を作成する権限であり、鍵を発行しないという要件に反する。",
      },
      {
        text: "SRE へ roles/iam.serviceAccountTokenCreator を付与し --impersonate-service-account で実行する。",
        note: "サービス アカウント権限借用を使えば JSON 鍵なしで短命トークンを取得でき、監査ログにも元の個人アカウントと借用先 SA の両方が記録される。これが正解。",
      },
    ],
    explain:
      "サービス アカウントの権限借用（Service Account Impersonation）は、静的 JSON 鍵を使わずに一時的にサービス アカウントの権限で操作を行うベスト プラクティスである。対象のサービス アカウント（deploy-sa）に対してユーザーへ roles/iam.serviceAccountTokenCreator（サービス アカウント トークン作成者）を付与し、コマンド実行時に gcloud ... --impersonate-service-account=deploy-sa@mu-prod.iam.gserviceaccount.com を指定する。これにより短命なトークンだけが内部で発行され、Cloud Audit Logs には「誰が（個人アカウント）どのサービス アカウントを借用して何をしたか」が明確に残る。",
    points: [
      "鍵ファイルなしで SA 権限を一時借用するコマンド フラグ → --impersonate-service-account。",
      "権限借用を行うためにターゲット SA 上で必要なロール → roles/iam.serviceAccountTokenCreator。",
      "権限借用なら常設特権や鍵共有を避けつつ、監査ログで実行者個人を追跡できる。",
    ],
  },
  {
    source: at(48, "4.2"),
    field: S4,
    answer: [1, 3],
    text: "MV社は外部の GitHub Actions ワークフローから Google Cloud の Artifact Registry へのプッシュと Cloud Run へのデプロイを自動化している。GitHub Secrets にサービス アカウントの静的 JSON 鍵を一切保存せず、許可された特定リポジトリのワークフローからだけ短命認証でアクセスさせたい。適切な設計を2つ選べ。",
    choices: [
      {
        text: "サービス アカウントの静的 JSON 鍵を 90 日ごとに手動で作り直し、GitHub Secrets の環境変数へ毎回貼り替えて運用する。",
        note: "静的 JSON 鍵を GitHub Secrets に保存する方式は要件に反し、漏えいリスクと定期的な鍵ローテーションの手間が残る。",
      },
      {
        text: "Workload Identity プールと OIDC プロバイダを構成し、OIDC トークンを短命認証情報へ交換する。",
        note: "Workload Identity Federation を使えば、GitHub Actions が発行する OIDC JWT を Security Token Service 経由で短命な Google Cloud アクセストークンへ交換できる。これが正解。",
      },
      {
        text: "GitHub Actions が利用する外部 IP アドレス帯をすべて VPC ファイアウォールで許可し、IAM 認証なしでデプロイする。",
        note: "VPC ファイアウォールはネットワーク層の制御であり、Artifact Registry や Cloud Run の API に対する IAM 認証の代わりにはならない。",
      },
      {
        text: "OIDC プロバイダの属性条件で許可対象の GitHub リポジトリを明示制限し、他リポジトリからの悪用を防ぐ。",
        note: '属性条件（例: assertion.repository == "mv-org/app-repo"）を設定しないと、同じプロバイダ経由で意図しない外部リポジトリから認証トークン交換を試みられるリスクがある。これが正解。',
      },
    ],
    explain:
      "GitHub Actions・AWS・Azure・オンプレミスなど Google Cloud 外部のワークロードから Google Cloud へ認証する場合、静的 JSON 秘密鍵の代わりに「Workload Identity Federation」を使用するのが推奨である。Google Cloud 側に Workload Identity プールと OIDC プロバイダ（GitHub の場合は https://token.actions.githubusercontent.com）を作成し、さらに属性条件（Attribute Condition）で許可する組織・リポジトリ・ブランチを厳密に絞ることで、鍵レスかつ短命トークンベースの安全な CI/CD 連携を実現できる。",
    points: [
      "外部 CI/CD（GitHub Actions 等）や他社クラウドからの鍵レス認証 → Workload Identity Federation。",
      "外部の OIDC トークンを Google Cloud の短命トークンへ交換するため、静的 JSON 鍵の保管が不要になる。",
      "OIDC プロバイダの属性条件（Attribute Condition）で、認証を許すリポジトリやブランチを必ず制限する。",
    ],
  },
  {
    source: at(49, "4.1"),
    field: S4,
    answer: 1,
    text: "MW社は Cloud Run で稼働する Web API から外部決済ゲートウェイの API キーと Cloud SQL のデータベース パスワードを利用している。機密情報をソースコードやコンテナ イメージに含めず、バージョン管理・最小権限の IAM 制御・監査ログ記録・定期ローテーションに対応した管理方法として最も適切なものはどれか。",
    choices: [
      {
        text: "Dockerfile 内の ENV 命令にパスワードを記述してイメージへ焼き込み、Artifact Registry の非公開設定だけで保護する。",
        note: "コンテナ イメージ内へ機密値を埋め込むとイメージ閲覧権限を持つ全員から平文で読めてしまい、ローテーションのたびに再ビルドも必要になる。",
      },
      {
        text: "Secret Manager へ登録し、Cloud Run の実行 SA へ対象シークレットの secretAccessor を付与する。",
        note: "Secret Manager は機密情報の暗号化保存・バージョン管理・細粒度 IAM・監査ログ・Pub/Sub 連携ローテーションを提供し、Cloud Run とネイティブ連携できる。これが正解。",
      },
      {
        text: "Compute Engine プロジェクト メタデータのカスタム項目へ平文で登録し、Cloud Run からメタデータ API で毎回取得する。",
        note: "プロジェクト メタデータは閲覧権限を持つ広範なユーザーや VM から参照可能であり、機密情報の保管・ローテーション用途には不適切である。",
      },
      {
        text: "Git リポジトリ内の設定 YAML ファイルを Base64 エンコードしてコミットし、起動時に Cloud Run 側でデコードして読み込む。",
        note: "Base64 は単なる文字表現の変換であって暗号化ではないため、リポジトリ閲覧者なら誰でも即座に平文のパスワードを復元できてしまう。",
      },
    ],
    explain:
      "API キー・データベース パスワード・TLS 秘密鍵などの機密情報（シークレット）を一元管理するには「Secret Manager」を使用する。Secret Manager は保管時の暗号化、不変のバージョン管理、シークレット単位の最小権限 IAM（roles/secretmanager.secretAccessor）、アクセス監査ログ、さらにローテーション スケジュール（Pub/Sub 通知）を標準で備えている。Cloud Run では Secret Manager のシークレットを環境変数またはマウント ボリュームとして安全に注入できるため、コードやイメージへ機密値を残す必要がない。",
    points: [
      "パスワード・API キー・証明書の標準保管先 → Secret Manager。",
      "アプリ側のサービス アカウントにはシークレット単位で roles/secretmanager.secretAccessor を付与する。",
      "Dockerfile の ENV・Git への Base64 コミット・プロジェクト メタデータは機密保管に使わない。",
    ],
  },
  {
    source: at(50, "4.2"),
    field: S4,
    answer: 2,
    text: "MX社は金融規制への準拠のため、Cloud Storage バケットと BigQuery データセットの保管時暗号化に自社管理の鍵を使用し、鍵の自動ローテーション周期を自社で制御するとともに、緊急時には鍵バージョンを無効化・破棄してデータへアクセス不能にできるようにしたい。ただし、鍵管理サーバー自体は自前で運用したくない。最も適切な暗号化方式と権限設定はどれか。",
    choices: [
      {
        text: "Google 管理の暗号鍵（GMEK）のまま運用し、Cloud KMS コンソールから Google 側マスター鍵の破棄スケジュールを設定する。",
        note: "Google 管理の暗号鍵は全自動で便利だが、ユーザーが鍵のローテーション周期を変更したり鍵を破棄したりすることはできない。",
      },
      {
        text: "顧客提供の暗号鍵（CSEK）を採用し、Cloud KMS で鍵のローテーションを自動管理しながら BigQuery テーブルへ毎回鍵を送信する。",
        note: "CSEK は自社で鍵マテリアルを保管して API リクエストごとに渡す方式であり、Cloud KMS による管理ではなく BigQuery も非対応である。",
      },
      {
        text: "Cloud KMS で CMEK を作成し、対象サービス エージェントへ cryptoKeyEncrypterDecrypter を付与する。",
        note: "CMEK を使えば鍵基盤の運用を Cloud KMS へ任せつつ自社でローテーションや鍵の無効化・破棄を制御でき、利用には対象サービス エージェントへの権限付与が必要である。これが正解。",
      },
      {
        text: "Cloud Storage バケットのオブジェクト バージョニングと公開アクセス防止を有効化し、暗号鍵ライフサイクルの自社制御を代替する。",
        note: "オブジェクト バージョニングや公開アクセス防止はデータ保護・アクセス制御の機能であり、暗号鍵のライフサイクル管理要件を満たさない。",
      },
    ],
    explain:
      "Google Cloud のデータは既定で「Google 管理の暗号鍵（GMEK）」によって自動暗号化されるが、鍵のローテーション周期制御や鍵の無効化・破棄による暗号学的消去を自社で管理したい場合は「Cloud KMS」を用いた「顧客管理の暗号鍵（CMEK）」を採用する。CMEK を Cloud Storage や BigQuery で利用する際は、それぞれのサービスの Google 管理サービス エージェント（Service Agent）に対して、対象 Cloud KMS 鍵の roles/cloudkms.cryptoKeyEncrypterDecrypter ロールを付与する必要がある。なお、顧客提供の暗号鍵（CSEK）は自社で鍵本体を管理し API 呼び出しごとに渡す方式で、運用負荷が高く対応サービスも限られる（Compute Engine・Cloud Storage のみ）。",
    points: [
      "鍵のライフサイクル（ローテーション・無効化・破棄）を自社制御し、鍵基盤はマネージドに任せる → Cloud KMS（CMEK）。",
      "CMEK 利用時は対象サービスの「サービス エージェント」へ roles/cloudkms.cryptoKeyEncrypterDecrypter を付与する。",
      "CSEK は鍵自体を自社保管してリクエストごとに渡す方式で、BigQuery 等では利用できない。",
    ],
    figure: {
      type: "table",
      caption: "Google Cloud における保管時暗号鍵の 3 方式",
      headers: ["方式", "鍵の保管場所", "ローテーション・破棄制御", "主な特徴"],
      rows: [
        [
          "GMEK（Google 管理）",
          "Google 内部",
          "Google が全自動管理",
          "既定方式・追加設定や追加課金なし",
        ],
        [
          "CMEK（顧客管理）",
          "Cloud KMS / Cloud HSM",
          "顧客が周期・無効化・破棄を制御",
          "GCS・BigQuery・GCE 等で幅広く対応",
        ],
        [
          "CSEK（顧客提供）",
          "顧客のオンプレミス等",
          "顧客が完全に自前管理",
          "API 呼び出し毎に鍵を送信・対応サービス限定",
        ],
      ],
    },
  },
];
