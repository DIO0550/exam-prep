import type { Question, Source } from "../types";

/** ACE 総合問題 7。標準試験ガイドの4分野を横断する独自問題。 */
const at = (no: number, section: string): Source => ({
  kind: "original",
  deck: "ace-comprehensive-7",
  label: "ACE 総合7",
  no,
  reference: `Google Cloud「Associate Cloud Engineer 認定試験ガイド」 ${section}`,
});

const S1 = "セクション1 環境の設定";
const S2 = "セクション2 計画と実装";
const S3 = "セクション3 運用";
const S4 = "セクション4 アクセスとセキュリティ";

export const ACE_COMPREHENSIVE_7: [Question, ...Question[]] = [
  {
    source: at(1, "3.4"),
    field: S3,
    answer: 0,
    text: "ログ エクスプローラで ERROR 以上の重大度のログを探します。CRITICAL なども含めて表示する条件はどれですか。",
    choices: [
      { text: "severity >= ERROR", note: "指定した重大度とそれ以上を含みます。これが正解。" },
      { text: "severity <= ERROR", note: "より低い重大度も含み、より高いものを除きます。" },
      { text: "severity > ERROR", note: "ERROR 自体を除外します。" },
      { text: "severity = ERROR", note: "ERROR に限定されます。" },
    ],
    explain: "重大度は順序を持つ値です。以上の条件には等号も必要です。",
    points: ["比較記号を選ぶ前に境界の値を含めるか確認します。"],
    learnMore: {
      label: "Logging のクエリ言語",
      url: "https://docs.cloud.google.com/logging/docs/view/logging-query-language",
    },
  },
  {
    source: at(2, "2.4"),
    field: S2,
    answer: 3,
    text: "Terraform の設定を編集しました。実際のリソースを変更する前に、どの VM が作り直されるか確認するコマンドはどれですか。",
    choices: [
      { text: "terraform import", note: "既存リソースを管理対象に取り込みます。" },
      { text: "terraform validate", note: "構文や設定の整合性を調べます。" },
      { text: "terraform fmt", note: "ファイルの書式を整えます。" },
      { text: "terraform plan", note: "予定される変更を表示します。これが正解。" },
    ],
    explain:
      "plan は現在の状態と設定を比較します。置き換えの表示があれば、停止の影響を先に検討できます。",
    points: ["validate に成功しても、置き換えがないとは限りません。"],
    learnMore: {
      label: "Terraform の実行計画",
      url: "https://developer.hashicorp.com/terraform/cli/commands/plan",
    },
  },
  {
    source: at(3, "4.2"),
    field: S4,
    answer: [0, 2],
    text: "運用担当者は自分のアカウントで gcloud にログイン済みです。検証用サービス アカウントの権限でコマンドを 1 回だけ実行します。鍵ファイルを発行せずに実行するために、管理者と担当者がそれぞれ行う操作はどれですか。 2 つ選択してください。",
    choices: [
      {
        text: "担当者に対象のトークン作成者ロールを付ける",
        note: "短期トークンの発行を許可します。これが正解。",
      },
      { text: "担当者を対象アカウントの鍵管理者にする", note: "鍵を管理する必要はありません。" },
      {
        text: "実行時に対象アカウントを指定して権限を借用する",
        note: "その操作で使う主体を切り替えます。これが正解。",
      },
      {
        text: "担当者のパスワードを実行用 VM に保存する",
        note: "個人の秘密情報を置く必要はありません。",
      },
      { text: "対象アカウントに担当者と同じロールを付ける", note: "借用の向きが逆です。" },
    ],
    explain:
      "担当者は自分の認証情報で短期トークンを取得します。gcloud では --impersonate-service-account を使えます。",
    points: ["権限借用で可能な作業は借用先の権限に依存します。"],
    learnMore: {
      label: "サービス アカウントの権限借用",
      url: "https://docs.cloud.google.com/iam/docs/service-account-impersonation",
    },
  },
  {
    source: at(4, "2.1"),
    field: S2,
    answer: 3,
    text: "動画処理のうち、Spot VM に載せても業務への影響が最も小さいのはどれですか。",
    choices: [
      { text: "中断を許さない生放送の映像配信", note: "配信停止が視聴者に影響します。" },
      { text: "再実行できない期限直前の集計処理", note: "回収されると締め切りを守れません。" },
      { text: "予備機のない決済用の常駐サーバー", note: "停止時に代替の処理先がありません。" },
      {
        text: "途中から再開できる字幕の一括生成",
        note: "中断された分を再実行できます。これが正解。",
      },
    ],
    explain:
      "Spot VM は Google 側の都合で停止することがあります。字幕を短い区間に分け、完了済みの結果を保存しておくと再開しやすくなります。",
    points: ["失ってよい作業量と再実行の余裕を確認します。"],
    learnMore: {
      label: "Spot VM",
      url: "https://docs.cloud.google.com/compute/docs/instances/spot",
    },
  },
  {
    source: at(5, "3.4"),
    field: S3,
    answer: 1,
    text: "Compute Engine の画面で VM の CPU 使用率は確認できます。同じ VM のゲスト OS からメモリ使用率も継続的に収集し、Cloud Monitoring で確認するには、VM に何を導入しますか。",
    choices: [
      { text: "OS Login の認証機能", note: "ログイン権限を管理します。" },
      { text: "Ops エージェント", note: "OS 内のメモリ指標を収集します。これが正解。" },
      { text: "Cloud SQL Auth Proxy", note: "データベースに接続します。" },
      { text: "Google Cloud CLI", note: "管理コマンドの実行に使います。" },
    ],
    explain: "ホストから分かる CPU 負荷と違い、OS 内部のメモリ使用状況はゲスト側から報告します。",
    points: ["エージェントに指標を書き込む権限も必要です。"],
    learnMore: {
      label: "Ops エージェント",
      url: "https://docs.cloud.google.com/monitoring/agent/ops-agent",
    },
  },
  {
    source: at(6, "2.3"),
    field: S2,
    answer: [3, 4],
    text: "帳票用 VM の印刷サービスに接続できるのは、社内の印刷サーバー 1 台だけにします。印刷に必要な通信だけを許可するには、帳票用 VM の受信ルールでどの設定を組み合わせますか。 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "印刷サーバーの内部 IP は 10.1.2.8",
          "帳票用 VM は TCP 8443 で待ち受ける",
          "両者は同じ VPC にあり、他の受信許可はない",
        ],
      },
    },
    choices: [
      { text: "許可ポートを TCP 443 に限定する", note: "実際の待ち受けポートと異なります。" },
      { text: "送信元を 10.1.2.0/24 に広げる", note: "印刷サーバー以外も許可されます。" },
      { text: "送信元を帳票用 VM の内部 IP にする", note: "送信元と宛先が逆です。" },
      {
        text: "送信元を 10.1.2.8/32 にする",
        note: "接続を開始する 1 台に限定します。これが正解。",
      },
      { text: "許可ポートを TCP 8443 にする", note: "宛先の待ち受けポートです。これが正解。" },
    ],
    explain:
      "帳票用 VM に届く最初のパケットを考えます。送信元は印刷サーバーで、宛先ポートは 8443 です。",
    points: ["IPv4 の /32 は一つのアドレスだけを表します。"],
    learnMore: {
      label: "VPC ファイアウォール",
      url: "https://docs.cloud.google.com/firewall/docs/firewalls",
    },
  },
  {
    source: at(7, "3.3"),
    field: S3,
    answer: 1,
    text: "開発チームの VPC からだけ dev.example.com の名前を解決できるようにします。インターネットや他の VPC には公開しません。Cloud DNS で何を作成しますか。",
    choices: [
      { text: "インターネット用の公開ゾーン", note: "開発用の名前が公開されます。" },
      {
        text: "対象 VPC に限定した限定公開ゾーン",
        note: "選んだネットワークでレコードを参照できます。これが正解。",
      },
      {
        text: "開発 VM に対する外部 IP の予約",
        note: "アドレスを確保しても名前は登録されません。",
      },
      {
        text: "社外の DNS に問い合わせる転送ゾーン",
        note: "自分でレコードを登録するゾーンではありません。",
      },
    ],
    explain: "限定公開ゾーンに開発用のレコードを作成し、利用する VPC を関連付けます。",
    points: ["名前解決できても、実際の通信には経路と許可が必要です。"],
    learnMore: {
      label: "Cloud DNS ゾーン",
      url: "https://docs.cloud.google.com/dns/docs/zones/zones-overview",
    },
  },
  {
    source: at(8, "3.1"),
    field: S3,
    answer: 2,
    text: "GKE のノードには十分な空きがあります。平均 CPU 使用率に合わせて Web アプリの Pod 数を増減させるには何を設定しますか。",
    choices: [
      { text: "ノードの自動修復機能", note: "異常なノードを修復します。" },
      { text: "垂直 Pod 自動スケーリング", note: "各 Pod の要求量を調整します。" },
      { text: "水平 Pod 自動スケーリング", note: "レプリカ数を調整します。これが正解。" },
      { text: "クラスタ オートスケーラー", note: "ノード数を調整します。" },
    ],
    explain: "同じアプリを並列で動かすため、Deployment を対象に HPA を構成します。",
    points: ["CPU 使用率を目標値にするならコンテナの CPU 要求量も確認します。"],
    learnMore: {
      label: "水平 Pod 自動スケーリング",
      url: "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/horizontalpodautoscaler",
    },
  },
  {
    source: at(9, "1.2"),
    field: S1,
    answer: [0, 1],
    text: "プロジェクトの支払いを別の部署に移します。新しい請求先アカウントにリンクし直すと、どのような結果になりますか。 2 つ選択してください。",
    choices: [
      {
        text: "プロジェクトの ID は変更前のまま維持される",
        note: "既存プロジェクトの関連付けを変えます。これが正解。",
      },
      {
        text: "変更後の利用分は新しい請求先に計上される",
        note: "今後の費用の負担先が変わります。これが正解。",
      },
      {
        text: "以前の部署に付与したプロジェクトの権限が解除される",
        note: "プロジェクトの IAM は独立しています。",
      },
      {
        text: "すべての VM が新しい部署のプロジェクトに複製される",
        note: "リソースのコピーは発生しません。",
      },
      {
        text: "過去に発行された請求書も新しい部署の名義に変わる",
        note: "確定した以前の請求は移りません。",
      },
    ],
    explain:
      "支払い先とリソースの所属は別々に管理されます。移す対象が費用だけなら既存のプロジェクトを継続して使えます。",
    points: ["部署変更時には IAM の見直しが必要かも確認します。"],
    learnMore: {
      label: "請求先の変更",
      url: "https://docs.cloud.google.com/billing/docs/how-to/modify-project",
    },
  },
  {
    source: at(10, "2.2"),
    field: S2,
    answer: 1,
    text: "監査用の映像を 7 年間保管します。読み出すのは数年に一度です。単一リージョンで保存単価を最も低く抑えられるクラスはどれですか。",
    choices: [
      { text: "Standard", note: "日常的に読み出す場合に向きます。" },
      { text: "Archive", note: "長期保管で読み出しがごく少ない場合に適します。これが正解。" },
      { text: "Nearline", note: "月に一度程度の読み出しにも向きます。" },
      { text: "Coldline", note: "低頻度向けですが Archive より保存単価が高くなります。" },
    ],
    explain: "長く保管し、取り出す機会がほとんどないので、保存単価の低い Archive を選べます。",
    points: ["短期間で削除する場合は最低保存期間に伴う費用も考慮します。"],
    learnMore: {
      label: "ストレージ クラス",
      url: "https://docs.cloud.google.com/storage/docs/storage-classes",
    },
  },
  {
    source: at(11, "2.1"),
    field: S2,
    answer: 3,
    text: "現在、3 つのゾーンで Web サーバーを 2 台ずつ稼働させています。どの 1 ゾーンが停止しても、代替機の起動を待たずに 6 台以上で処理を続けたいと考えています。各ゾーンに同じ台数を配置する場合、平常時に必要な最小台数は合計何台ですか。",
    choices: [
      { text: "18 台", note: "停止後も 12 台残る構成です。" },
      { text: "12 台", note: "8 台残るため必要な最小台数を超えます。" },
      { text: "6 台", note: "2 ゾーンに計 4 台しか残りません。" },
      { text: "9 台", note: "各ゾーンに 3 台ずつ置くと 6 台残ります。これが正解。" },
    ],
    explain:
      "残る 2 ゾーンで 6 台を確保するには、各ゾーンに 3 台が必要です。平常時は 3 台ずつ 3 ゾーンに配置します。",
    points: ["停止直後の台数を問う場合、後から起動する代替 VM は数えません。"],
    learnMore: {
      label: "リージョン MIG",
      url: "https://docs.cloud.google.com/compute/docs/instance-groups/regional-migs",
    },
  },
  {
    source: at(12, "4.1"),
    field: S4,
    answer: 3,
    text: "同じ組織の 4 つのプロジェクトで、運用チームに同じ権限を付与します。必要な権限を過不足なくまとめた既存のロールはありません。権限の定義を 1 か所で管理し、チームがその権限を使える範囲をこの 4 プロジェクトだけに限定するには、どこでロールを作成し、どこで付与しますか。",
    choices: [
      {
        text: "組織でカスタムロールを定義して組織全体で付与する",
        note: "他のプロジェクトにも継承されます。",
      },
      {
        text: "プロジェクトごとに同名のカスタムロールを作って付与する",
        note: "定義の更新が 4 回必要です。",
      },
      {
        text: "最初のプロジェクトで定義したロールを他の 3 件にも付与する",
        note: "プロジェクト単位の定義は他では使えません。",
      },
      {
        text: "組織でロールを定義し、対象の各プロジェクトで付与する",
        note: "定義は共有しつつ適用範囲を限定できます。これが正解。",
      },
    ],
    explain:
      "ロールをどこで定義するかは再利用できる範囲を決めます。アクセスできる範囲は付与する場所で絞れます。",
    points: ["組織で定義しても自動的に全員に権限が付くわけではありません。"],
    learnMore: {
      label: "カスタムロール",
      url: "https://docs.cloud.google.com/iam/docs/creating-custom-roles",
    },
  },
  {
    source: at(13, "4.1"),
    field: S4,
    answer: 1,
    text: "利用者から「昨日まで読めたファイルが読めない」と連絡がありました。権限はまだ変更しません。利用者、対象のファイル、読み取り権限を指定して、現在の IAM ポリシーがアクセスを許可するかどうかとその理由を調べるには、何を使いますか。",
    choices: [
      { text: "IAM のロール推奨機能", note: "利用状況に基づいて過剰な権限を見直します。" },
      {
        text: "Policy Troubleshooter",
        note: "対象のアクセス可否と関連ポリシーを調べられます。これが正解。",
      },
      { text: "Cloud Billing レポート", note: "費用を確認します。" },
      { text: "Cloud Monitoring の稼働時間チェック", note: "接続先の応答を監視します。" },
    ],
    explain:
      "対象者とファイルと storage.objects.get を指定すると、どのポリシーが判定に影響したかを追えます。",
    points: ["調査のために一時的に管理者権限を付ける必要はありません。"],
    learnMore: {
      label: "Policy Troubleshooter",
      url: "https://docs.cloud.google.com/policy-intelligence/docs/troubleshoot-access",
    },
  },
  {
    source: at(14, "1.1"),
    field: S1,
    answer: [1, 2],
    text: "プロジェクトを別の部署へ引き継ぎます。作成後に管理者でも値を変更できない項目はどれですか。 2 つ選択してください。",
    choices: [
      { text: "所属する親フォルダ", note: "権限があれば組織内で移動できます。" },
      { text: "プロジェクト ID", note: "作成後に変更できない文字列です。これが正解。" },
      { text: "プロジェクト番号", note: "Google が割り当てる数値です。これが正解。" },
      { text: "費用分類用のラベル", note: "ラベルは編集できます。" },
      { text: "プロジェクトの表示名", note: "管理者は名称を変えられます。" },
    ],
    explain:
      "表示名を営業部から法人営業部に変更しても、ID と番号を使っている既存の設定はそのまま使えます。",
    points: ["表示名は複数のプロジェクトで同じ値にできます。"],
    learnMore: {
      label: "プロジェクトの識別子",
      url: "https://docs.cloud.google.com/resource-manager/docs/creating-managing-projects",
    },
  },
  {
    source: at(15, "2.1"),
    field: S2,
    answer: 3,
    text: "Kubernetes のマニフェストを使ってアプリをデプロイします。チームはアプリの設定を引き続き管理し、ノードの台数やマシンタイプの管理は Google に任せたいと考えています。どの実行環境を選びますか。",
    choices: [
      { text: "GKE Standard の固定ノードプール", note: "利用者がノードの種類と規模を管理します。" },
      { text: "Cloud Run サービス", note: "Deployment などを Kubernetes API で管理できません。" },
      { text: "Compute Engine の VM 群", note: "Kubernetes 自体の運用も必要です。" },
      {
        text: "GKE Autopilot",
        note: "Pod の要求に合わせて Google がノードを管理します。これが正解。",
      },
    ],
    explain:
      "Autopilot ではチームは主にワークロードを定義し、ノードの調達や管理を Google に任せられます。",
    points: ["Pod の CPU やメモリの要求量は引き続き重要です。"],
    learnMore: {
      label: "GKE Autopilot",
      url: "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-overview",
    },
  },
  {
    source: at(16, "3.1"),
    field: S3,
    answer: 2,
    text: "データディスクのバックアップを毎日自動で取得し、古いものを順に削除します。Compute Engine のどの機能をディスクに設定しますか。",
    choices: [
      { text: "インスタンス テンプレート", note: "新しい VM の構成を定義します。" },
      { text: "マネージド インスタンス グループ", note: "同じ構成の VM 群を維持します。" },
      {
        text: "スナップショット スケジュール",
        note: "取得周期と保持日数を指定できます。これが正解。",
      },
      { text: "インスタンス スケジュール", note: "VM の起動と停止を予約します。" },
    ],
    explain:
      "ディスク用のスケジュールに毎日の取得時刻と保持期間を設定し、対象ディスクに関連付けます。",
    points: ["設定後は最初の取得結果と復元の手順も確認します。"],
    learnMore: {
      label: "スナップショットのスケジュール",
      url: "https://docs.cloud.google.com/compute/docs/disks/about-snapshot-schedules",
    },
  },
  {
    source: at(17, "2.3"),
    field: S2,
    answer: 2,
    text: "東京と大阪だけにサブネットを作ります。他のリージョンにサブネットを自動作成させないために、VPC の作成時にどのモードを選びますか。",
    choices: [
      { text: "共有 VPC", note: "プロジェクト間でネットワークを共有する仕組みです。" },
      { text: "VPC ピアリング", note: "別の VPC 同士を接続します。" },
      { text: "カスタムモード", note: "利用するリージョンと範囲を自分で選びます。これが正解。" },
      { text: "自動モード", note: "各リージョンにサブネットが作られます。" },
    ],
    explain: "カスタムモードでは、VPC を作った後に必要なリージョンだけにサブネットを追加できます。",
    points: ["VPC はグローバル、サブネットはリージョン単位です。"],
    learnMore: { label: "VPC のモード", url: "https://docs.cloud.google.com/vpc/docs/vpc" },
  },
  {
    source: at(18, "3.1"),
    field: S3,
    answer: 1,
    text: "現在の名前空間にある Pod の名前と状態を一覧表示し、どれが実行中かを確認したいと考えています。どのコマンドを使いますか。",
    choices: [
      { text: "kubectl get namespaces", note: "名前空間を列挙します。" },
      { text: "kubectl get pods", note: "Pod ごとに状態が表示されます。これが正解。" },
      { text: "kubectl get nodes", note: "クラスタのマシンを表示します。" },
      { text: "kubectl get services", note: "通信の入口を表示します。" },
    ],
    explain:
      "STATUS 列で Running や Pending を確認します。READY 列を見ると何個のコンテナが準備できたかも分かります。",
    points: ["詳細なイベントを読むときは対象を指定して describe を使います。"],
    learnMore: {
      label: "kubectl の基本操作",
      url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/",
    },
  },
  {
    source: at(19, "1.1"),
    field: S1,
    answer: 3,
    text: "あるリージョンで、既存の VM を動かしたまま 1 台あたり 4 vCPU の VM を増設します。対象の割り当ては上限 32 vCPU のうち 24 vCPU を使用中です。この枠であと何台起動できますか。",
    choices: [
      { text: "6 台", note: "使用中の 24 を 4 で割った数です。" },
      { text: "4 台", note: "16 vCPU 分の空きが必要です。" },
      { text: "8 台", note: "既存の使用量を差し引いていません。" },
      { text: "2 台", note: "残りの 8 vCPU を 4 ずつ使えます。これが正解。" },
    ],
    explain: "32 から 24 を引くと残りは 8 vCPU です。1 台に 4 vCPU を使うため、8 ÷ 4 で 2 台です。",
    points: ["ここで計算したのは割り当て上の台数です。ゾーンの在庫も別途必要です。"],
    learnMore: {
      label: "割り当ての確認",
      url: "https://docs.cloud.google.com/docs/quotas/view-manage",
    },
  },
  {
    source: at(20, "2.2"),
    field: S2,
    answer: 3,
    text: "複数の Linux VM が同じディレクトリを NFS でマウントします。ファイルサーバーを自社で保守せずに済むサービスはどれですか。",
    choices: [
      { text: "Cloud Storage", note: "オブジェクトをバケットに保存します。" },
      { text: "Persistent Disk", note: "VM に接続するブロックストレージです。" },
      { text: "Local SSD", note: "物理ホストに接続された一時ディスクです。" },
      { text: "Filestore", note: "マネージドの NFS ファイル共有です。これが正解。" },
    ],
    explain: "Filestore の共有を各 VM からマウントすれば、各 VM が同じファイルを参照できます。",
    points: ["ファイルパスを使う場合でも、NFS が必須か確認します。"],
    learnMore: {
      label: "Filestore の概要",
      url: "https://docs.cloud.google.com/filestore/docs/overview",
    },
  },
  {
    source: at(21, "4.1"),
    field: S4,
    answer: 2,
    text: "外部監査人に、監査用バケット内のファイルを 12 月末まで閲覧させます。期限が来たら管理者が操作しなくても閲覧できなくするには、どのように権限を付与しますか。",
    stem: {
      list: {
        items: [
          "バケットでは均一なバケットレベルのアクセスが有効になっている",
          "監査人は他の経路ではファイルを閲覧できない",
        ],
      },
    },
    choices: [
      {
        text: "監査人の所属するグループの説明欄に契約終了日を記録する",
        note: "記録しただけでは許可は変わりません。",
      },
      {
        text: "監査資料のオブジェクト保持期限を 12 月末にする",
        note: "削除の制限は閲覧期限になりません。",
      },
      {
        text: "閲覧ロールの付与にリクエスト時刻の条件を付ける",
        note: "期限を過ぎると許可条件が成立しません。これが正解。",
      },
      {
        text: "バケットのライフサイクルで保存クラスを切り替える",
        note: "保存クラスが変わっても読めます。",
      },
    ],
    explain:
      "条件付きのロール付与ではアクセスのたびに時刻を評価します。年明けの瞬間を排他的な上限として指定します。",
    points: ["期限はタイムゾーンを明示して決めます。"],
    learnMore: {
      label: "IAM Conditions",
      url: "https://docs.cloud.google.com/iam/docs/conditions-attribute-reference",
    },
  },
  {
    source: at(22, "1.1"),
    field: S1,
    answer: 3,
    text: "会社全体で使っている VM の一覧を作ります。組織を検索範囲に指定して、複数のプロジェクトをまとめて調べられるサービスはどれですか。",
    choices: [
      {
        text: "Cloud Logging のログ エクスプローラ",
        note: "作成履歴が残っていても現在の存在は保証されません。",
      },
      { text: "Cloud Billing Reports", note: "課金額を分析するためのレポートです。" },
      { text: "Cloud Monitoring のアラート", note: "条件を満たした指標などを通知します。" },
      {
        text: "Cloud Asset Inventory",
        note: "組織を起点にリソースの種類を指定して検索できます。これが正解。",
      },
    ],
    explain:
      "組織を対象にリソースを検索し、種類を Compute Engine のインスタンスに絞れば、プロジェクトを一つずつ開かずに済みます。",
    points: ["停止中の VM も棚卸しに含めるなら、稼働中の指標だけでは足りません。"],
    learnMore: {
      label: "Cloud Asset Inventory",
      url: "https://docs.cloud.google.com/asset-inventory/docs/overview",
    },
  },
  {
    source: at(23, "3.1"),
    field: S3,
    answer: 1,
    text: "GKE Standard で、新しい Pod が Pending のままです。既存の Pod を停止せず、新しい Pod の CPU 要求量も変えずに、自動で配置できるようにするには、どの設定を変更しますか。",
    stem: {
      list: {
        items: [
          "各ノードで追加の Pod に割り当てられる CPU は 500m。新しい Pod の要求量は 800m",
          "同じ構成のノードを 1 台追加すれば、そのノードに 800m を確保できる",
          "ノードプールは自動スケーリングの上限に達しているが、プロジェクトの割り当てには余裕がある",
        ],
      },
    },
    choices: [
      { text: "各ノードの最大 Pod 数を増やす", note: "不足しているのは CPU の空きです。" },
      {
        text: "ノードプールの最大ノード数を増やす",
        note: "新しいノードを追加できるようになります。これが正解。",
      },
      { text: "新しい Pod の CPU 制限値だけを増やす", note: "配置に使う要求量は変わりません。" },
      { text: "HPA の最大レプリカ数を増やす", note: "Pod の上限が増えても配置先は増えません。" },
    ],
    explain:
      "Pod は一つのノードに載る必要があります。各ノードの 500m を合算できないため、自動拡張で新しいノードを用意できるようにします。",
    points: ["Pending の原因と、自動拡張が止まった理由を順に確認します。"],
    learnMore: {
      label: "クラスタの自動スケーリング",
      url: "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/cluster-autoscaler",
    },
  },
  {
    source: at(24, "1.1"),
    field: S1,
    answer: 2,
    text: "営業部が管理する三つのプロジェクトを、組織の中でひとまとめにしたい。プロジェクトの親として何を作成しますか。",
    choices: [
      { text: "グループ", note: "所属するユーザーをまとめます。" },
      { text: "請求先アカウント", note: "費用の支払い先を決めます。" },
      { text: "フォルダ", note: "複数のプロジェクトをまとめられる。これが正解。" },
      { text: "ラベル", note: "検索や集計に使う属性です。" },
    ],
    explain: "組織の下に営業部のフォルダを置き、その下に各プロジェクトを配置できます。",
    points: ["親に付与した許可は配下のプロジェクトにも継承されます。"],
    learnMore: {
      label: "リソース階層",
      url: "https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy",
    },
  },
  {
    source: at(25, "3.1"),
    field: S3,
    answer: 3,
    text: "Cloud Run のサービス URL に届くリクエストを新版に 10%、旧版に 90% 振り分けています。新版だけで障害が発生しました。調査用に新版を残しつつ、利用者からの新しいリクエストが新版に届かないようにするには、どうしますか。",
    choices: [
      { text: "サービス全体の最大インスタンス数を減らす", note: "振り分けの割合は変わりません。" },
      { text: "新版の最小インスタンス数を 0 に変更する", note: "リクエストが来れば起動できます。" },
      {
        text: "新版と同じイメージをもう一度デプロイする",
        note: "不具合のあるコードを再び使います。",
      },
      {
        text: "旧版へのトラフィックを 100% に戻す",
        note: "通常のアクセスをすべて旧版に戻せます。これが正解。",
      },
    ],
    explain:
      "リビジョンを削除せずに配分を変更できます。調査と利用者向けの復旧を分けて進められます。",
    points: ["この操作で切り替わるのはサービス URL に届く新しいリクエストです。"],
    learnMore: {
      label: "Cloud Run のトラフィック管理",
      url: "https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration",
    },
  },
  {
    source: at(26, "3.2"),
    field: S3,
    answer: [2, 4],
    text: "一時ファイル専用の Cloud Storage バケットがあります。作成から 30 日以上経過したファイルを自動削除するには、ライフサイクル ルールでどの条件と処理を組み合わせますか。 2 つ選択してください。",
    choices: [
      {
        text: "バケットの作成日を基準にする",
        note: "後で追加されたファイルの年齢を判定できません。",
      },
      { text: "処理に SetStorageClass を指定する", note: "保存クラスを変えてもデータは残ります。" },
      {
        text: "作成後の日数が 30 日以上という条件を選ぶ",
        note: "オブジェクトごとに経過日数を評価します。これが正解。",
      },
      { text: "新しい世代が 30 個あることを条件にする", note: "更新回数と経過日数は異なります。" },
      {
        text: "実行する処理に Delete を指定する",
        note: "条件に合ったものを削除します。これが正解。",
      },
    ],
    explain:
      "Age と Delete を同じルールで組み合わせます。ファイルごとに登録日が違っても一つのルールで管理できます。",
    points: ["条件を満たしてから処理されるまでに時間がかかることがあります。"],
    learnMore: {
      label: "オブジェクトのライフサイクル",
      url: "https://docs.cloud.google.com/storage/docs/lifecycle",
    },
  },
  {
    source: at(27, "2.2"),
    field: S2,
    answer: 1,
    text: "新しい受注データベースの構成を選びます。次の要件をすべて満たすのはどれですか。",
    stem: {
      list: {
        items: [
          "既存の MySQL アプリを使い続ける",
          "一つのゾーンが停止しても自動で書き込みを再開できる",
          "データベースの OS は自社で管理しない",
        ],
      },
    },
    choices: [
      {
        text: "単一ゾーンの Cloud SQL for MySQL で毎日バックアップする",
        note: "復元作業が必要です。",
      },
      {
        text: "Cloud SQL for MySQL で高可用性を有効にする",
        note: "別ゾーンの待機系に自動で切り替わります。これが正解。",
      },
      {
        text: "Cloud SQL for MySQL に通常の読み取りレプリカを追加する",
        note: "通常の読み取りレプリカは自動で書き込み先になりません。",
      },
      {
        text: "別々のゾーンの VM に MySQL を入れて自動切り替えを組む",
        note: "OS の管理が自社に残ります。",
      },
    ],
    explain:
      "高可用性構成では同じリージョンの別ゾーンに待機系を用意します。切り替え後にアプリが再接続できるようにします。",
    points: ["読み取り負荷の分散、障害時の切り替え、過去の状態への復元を区別します。"],
    learnMore: {
      label: "Cloud SQL の高可用性",
      url: "https://docs.cloud.google.com/sql/docs/mysql/high-availability",
    },
  },
  {
    source: at(28, "2.1"),
    field: S2,
    answer: 3,
    text: "コンテナ化した変換処理を毎晩 1 回起動し、完了したら終了させます。HTTP サーバーを実装せずに使える Cloud Run の実行方式はどれですか。",
    choices: [
      { text: "ワーカープール", note: "継続的なバックグラウンド処理向けです。" },
      { text: "リビジョン", note: "サービスなどの構成の版を表します。" },
      { text: "サービス", note: "リクエストを待ち受けます。" },
      { text: "ジョブ", note: "実行ごとに処理を完了させます。これが正解。" },
    ],
    explain:
      "ジョブは処理の完了を終了コードで伝えます。夜間の起動には Cloud Scheduler を組み合わせられます。",
    points: ["一回の実行がいつ終わるかを考えます。"],
    learnMore: {
      label: "Cloud Run の実行方式",
      url: "https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run",
    },
  },
  {
    source: at(29, "4.1"),
    field: S4,
    answer: 2,
    text: "広報部に写真専用バケットのファイル一覧とダウンロードだけを許可します。バケットに付与する最小限のロールはどれですか。",
    choices: [
      { text: "ストレージ オブジェクト管理者", note: "更新や削除も可能になります。" },
      { text: "ストレージ管理者", note: "バケットの管理まで可能になります。" },
      {
        text: "ストレージ オブジェクト閲覧者",
        note: "一覧表示と内容の取得を許可します。これが正解。",
      },
      { text: "ストレージ オブジェクト作成者", note: "新規保存が主な用途です。" },
    ],
    explain:
      "バケットの設定変更も写真の追加も不要です。対象バケットでオブジェクトを読む権限を与えます。",
    points: ["ロールの名前と、付与するリソースの両方を確認します。"],
    learnMore: {
      label: "Cloud Storage の IAM ロール",
      url: "https://docs.cloud.google.com/storage/docs/access-control/iam-roles",
    },
  },
  {
    source: at(30, "3.4"),
    field: S3,
    answer: [1, 3],
    text: "アプリのエラーログだけを BigQuery の専用データセットに自動で転送します。転送するログの選別と、転送先への書き込みに必要な設定はどれですか。 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "アプリはすでに Cloud Logging にログを出力している",
          "ログシンクを作成し、転送先への権限は手動で設定する",
          "他のログの保存方法は変更しない",
        ],
      },
    },
    choices: [
      {
        text: "ログを読む担当者の閲覧権限をプロジェクト全体に広げる",
        note: "読者の権限では転送できません。",
      },
      {
        text: "シンクのフィルタで対象ログを絞る",
        note: "転送するエントリを決めます。これが正解。",
      },
      {
        text: "エラーログ以外をプロジェクトの全保存先から除外する",
        note: "他の保存先の記録まで失います。",
      },
      {
        text: "シンクの書き込み ID に書き込み権限を付ける",
        note: "転送先でデータを作成できるようにします。これが正解。",
      },
      {
        text: "アプリの実行 ID にデータセットの管理権限を付ける",
        note: "転送を行う主体が違います。",
      },
    ],
    explain:
      "ログルーターはシンクの条件に一致したログを選び、シンクの書き込み ID で送ります。権限の付与先は宛先のデータセットです。",
    points: ["誰がログを出し、誰が転送するかを分けます。"],
    learnMore: {
      label: "ログシンクの設定",
      url: "https://docs.cloud.google.com/logging/docs/export/configure_export_v2",
    },
  },
  {
    source: at(31, "4.2"),
    field: S4,
    answer: 0,
    text: "開発者が VM を作成するときに、指定のサービス アカウントを VM に関連付けられるようにします。開発者には VM の作成権限があり、足りないのは対象アカウントの actAs 権限だけです。対象アカウントで開発者にどのロールを付与しますか。",
    choices: [
      { text: "サービス アカウント ユーザー", note: "actAs を含みます。これが正解。" },
      { text: "サービス アカウント トークン作成者", note: "短期認証情報の発行に使います。" },
      { text: "サービス アカウント キー管理者", note: "鍵の作成や削除を管理します。" },
      { text: "サービス アカウント閲覧者", note: "アカウントの情報を参照します。" },
    ],
    explain:
      "VM を作る開発者と VM が使う実行主体は別です。開発者には対象の実行主体を割り当てる権限が必要です。",
    points: ["実行時にデータを読む権限は VM に関連付けた側で確認します。"],
    learnMore: {
      label: "サービス アカウントのロール",
      url: "https://docs.cloud.google.com/iam/docs/service-account-permissions",
    },
  },
  {
    source: at(32, "4.2"),
    field: S4,
    answer: [1, 4],
    text: "同じ GKE クラスタで集計アプリと配信アプリが動いています。集計アプリの Pod だけに、指定したバケットのファイルを読ませたいと考えています。Pod の設定とバケットの IAM 設定をどう組み合わせますか。 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "Workload Identity 連携は有効になっている",
          "鍵ファイルは使わず、集計アプリに直接権限を付与する",
          "配信アプリにはバケットの読み取り権限を与えない",
        ],
      },
    },
    choices: [
      {
        text: "集計アプリ用のアカウントにクラスタ内の管理ロールだけを付ける",
        note: "Kubernetes の権限ではバケットを読めません。",
      },
      {
        text: "バケットで集計アプリの主体にオブジェクト閲覧者を付与する",
        note: "必要なデータへの許可を限定できます。これが正解。",
      },
      {
        text: "両アプリに同一の Kubernetes サービス アカウントを指定する",
        note: "アプリを区別できません。",
      },
      {
        text: "共有ノードのサービス アカウントにプロジェクト全体の閲覧権限を付与する",
        note: "対象が広すぎます。",
      },
      {
        text: "集計 Pod に専用の Kubernetes サービス アカウントを指定する",
        note: "他のアプリと実行主体を分けます。これが正解。",
      },
    ],
    explain:
      "集計 Pod が使う Kubernetes サービス アカウントを IAM の主体として指定し、バケット単位で許可します。",
    points: ["クラスタ内の操作権限と Google Cloud のデータ権限を分けます。"],
    learnMore: {
      label: "GKE の Workload Identity 連携",
      url: "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/workload-identity",
    },
  },
  {
    source: at(33, "1.2"),
    field: S1,
    answer: 2,
    text: "研修用プロジェクトの今月の利用額が予算の 80% に達したら、担当者にメールで知らせます。VM の稼働や新規作成は制限しません。どの通知を設定しますか。",
    choices: [
      { text: "予測費用に基づく予算アラート", note: "月末の見込みで判定します。" },
      { text: "リージョンごとの割り当て上限", note: "資源の利用量を制限します。" },
      {
        text: "実際の費用に基づく予算アラート",
        note: "すでに発生した費用を基準にします。これが正解。",
      },
      { text: "CPU 使用率に基づくアラート", note: "負荷と料金は比例するとは限りません。" },
    ],
    explain: "予算の対象を研修用プロジェクトに絞り、実際の費用のしきい値に 80% を指定します。",
    points: ["予算通知には集計の遅れがあり、通知だけで課金は止まりません。"],
    learnMore: {
      label: "予算とアラート",
      url: "https://docs.cloud.google.com/billing/docs/how-to/budgets",
    },
  },
  {
    source: at(34, "2.3"),
    field: S2,
    answer: 3,
    text: "10.6.0.0/24 を四つの /26 に分けます。10.6.0.150 を含むサブネットはどれですか。",
    choices: [
      { text: "10.6.0.64/26", note: "64 から 127 までです。" },
      { text: "10.6.0.192/26", note: "192 から 255 までです。" },
      { text: "10.6.0.0/26", note: "0 から 63 までです。" },
      { text: "10.6.0.128/26", note: "128 から 191 までの範囲です。これが正解。" },
    ],
    explain:
      "/26 では下位 6 ビットが変化するため、ひと区画は 64 アドレスです。150 以下で最大の 64 の倍数は 128 です。",
    points: ["範囲に含まれるかと、VM に割り当て可能かは別の問いです。"],
    learnMore: { label: "サブネットの範囲", url: "https://docs.cloud.google.com/vpc/docs/subnets" },
  },
  {
    source: at(35, "1.1"),
    field: S1,
    answer: 0,
    text: "開発用プロジェクトで初めて Cloud Run を使います。デプロイ時に「このプロジェクトで run.googleapis.com が無効」と表示されました。最初に何をしますか。",
    choices: [
      {
        text: "開発用プロジェクトで Cloud Run API を有効にする",
        note: "エラーが示すサービスを利用可能にします。これが正解。",
      },
      {
        text: "開発用プロジェクトで実行用のアカウントを作成する",
        note: "実行主体を用意しても API は無効のままです。",
      },
      {
        text: "開発用プロジェクトで Cloud Run の上限緩和を申請する",
        note: "上限に達したというエラーではありません。",
      },
      {
        text: "管理用プロジェクトで Cloud Run API を有効にする",
        note: "利用先のプロジェクトが違います。",
      },
    ],
    explain:
      "API の有効化はプロジェクトごとに行います。メッセージに出たプロジェクトとサービス名を確認します。",
    points: ["デプロイする人の権限と API の有効化は別々に確認します。"],
    learnMore: {
      label: "API の有効化",
      url: "https://docs.cloud.google.com/service-usage/docs/enable-disable",
    },
  },
  {
    source: at(36, "4.2"),
    field: S4,
    answer: 0,
    text: "VM 上の集計アプリが毎晩 Google API を呼び出します。担当者がログアウトしても処理が続くように、アプリ専用の権限を持つアカウントを VM に設定します。どの種類のアカウントを使いますか。",
    choices: [
      {
        text: "サービス アカウント",
        note: "アプリに人とは独立した権限を与えられます。これが正解。",
      },
      { text: "開発チームの Google グループ", note: "メンバーへの権限付与をまとめる単位です。" },
      { text: "担当者のユーザー アカウント", note: "個人の異動や退職に依存します。" },
      { text: "プロジェクトの API キー", note: "アプリ専用の IAM 主体にはなりません。" },
    ],
    explain:
      "専用のサービス アカウントを VM に関連付けると、VM のアプリがその主体として認証できます。",
    points: ["本人の資格情報を定期処理に埋め込まずに済みます。"],
    learnMore: {
      label: "サービス アカウント",
      url: "https://docs.cloud.google.com/iam/docs/service-account-overview",
    },
  },
  {
    source: at(37, "2.2"),
    field: S2,
    answer: [0, 3],
    text: "注文システムは、注文ごとに 1 件のメッセージを Pub/Sub に送信します。在庫管理とメール配信の両方がすべての注文を受け取り、片方が遅れてももう片方は処理を続けられるようにします。新たに何を作成しますか。 2 つ選択してください。",
    choices: [
      {
        text: "処理ごとにサブスクリプションを作る",
        note: "受信と確認応答を別々に管理できます。これが正解。",
      },
      { text: "未処理分を別のトピックへ退避する", note: "失敗時の退避だけでは両方に届きません。" },
      {
        text: "両方の処理で一つの受信キューを共有する",
        note: "メッセージが二つの処理に分配されます。",
      },
      {
        text: "注文用のトピックを一つ作る",
        note: "イベントの共通の送信先になります。これが正解。",
      },
      {
        text: "受信するメッセージの順序を指定する",
        note: "処理先ごとの配信は順序指定では実現しません。",
      },
    ],
    explain:
      "一つのトピックに二つのサブスクリプションを作ると、在庫側が処理を終えてもメール側は自分の分を受信できます。",
    points: ["同じ処理を並列化するときは一つのサブスクリプションを複数のワーカーで共有できます。"],
    learnMore: {
      label: "Pub/Sub の仕組み",
      url: "https://docs.cloud.google.com/pubsub/docs/pubsub-basics",
    },
  },
  {
    source: at(38, "2.3"),
    field: S2,
    answer: 1,
    text: "ネットワーク部のプロジェクトで VPC とサブネットを一元管理します。開発部は自分のプロジェクトに VM を作成し、そのサブネットを使います。共有 VPC で各プロジェクトにどの役割を割り当てますか。",
    choices: [
      {
        text: "両方を別々のホストとして同じサブネットを作る",
        note: "同名でも別々のネットワークです。",
      },
      {
        text: "ネットワーク部をホスト、開発部をサービスにする",
        note: "ネットワークを所有する側がホストです。これが正解。",
      },
      { text: "開発部をホスト、ネットワーク部をサービスにする", note: "所有者が逆になります。" },
      {
        text: "両方をサービスとして開発部の VPC を共有する",
        note: "共有元になるホストが必要です。",
      },
    ],
    explain:
      "ホストが VPC とサブネットを持ちます。サービスプロジェクトの VM は許可されたサブネットを使用します。",
    points: ["VM の所属先とネットワークの管理元を分けられます。"],
    learnMore: { label: "共有 VPC", url: "https://docs.cloud.google.com/vpc/docs/shared-vpc" },
  },
  {
    source: at(39, "4.1"),
    field: S4,
    answer: 1,
    text: "Google がサービスごとに用意し、必要な権限をまとめて保守しているロールを何と呼びますか。",
    choices: [
      { text: "サービス アカウント", note: "ロールを付与できる主体です。" },
      { text: "事前定義ロール", note: "サービスや作業別に Google が管理します。これが正解。" },
      { text: "カスタムロール", note: "組織やプロジェクトの管理者が権限を選びます。" },
      { text: "基本ロール", note: "複数サービスに広く適用されます。" },
    ],
    explain:
      "例えばストレージのオブジェクト閲覧者は、特定の作業に必要な権限をまとめた事前定義ロールです。",
    points: ["要件に合う既存ロールがあれば権限を自分で保守せずに済みます。"],
    learnMore: {
      label: "IAM ロールの種類",
      url: "https://docs.cloud.google.com/iam/docs/roles-overview",
    },
  },
  {
    source: at(40, "1.1"),
    field: S1,
    answer: 0,
    text: "同じ端末で gcloud を使い、二つの案件を担当しています。案件ごとにアカウントと既定のプロジェクトを保存し、両方をまとめて切り替えるには何を使いますか。",
    choices: [
      { text: "gcloud の名前付き構成", note: "複数の設定値をまとめて保存できます。これが正解。" },
      { text: "プロジェクトのラベル", note: "端末の設定は変わりません。" },
      { text: "gcloud の出力形式の設定", note: "コマンドの結果の見せ方を変えます。" },
      { text: "サービス アカウントの鍵", note: "一組の認証情報で、案件ごとの設定は持ちません。" },
    ],
    explain:
      "案件ごとに構成を作り、account と project を設定します。切り替えには gcloud config configurations activate を使います。",
    points: ["作業前に gcloud config list で有効な設定を確認できます。"],
    learnMore: {
      label: "gcloud の構成",
      url: "https://docs.cloud.google.com/sdk/docs/configurations",
    },
  },
  {
    source: at(41, "3.2"),
    field: S3,
    answer: 2,
    text: "BigQuery の注文表は order_date 列で日ごとに分割されています。昨日の売上合計を出す際、読み取るパーティションを昨日の分だけに絞る方法はどれですか。",
    choices: [
      { text: "GROUP BY で order_date ごとに集計する", note: "全日付の区画を読み取ります。" },
      {
        text: "ORDER BY で order_date の降順に並べる",
        note: "並べ替えだけでは日付を限定しません。",
      },
      {
        text: "WHERE で order_date を昨日に限定する",
        note: "対象の区画を読み取り前に決められます。これが正解。",
      },
      { text: "LIMIT で結果を 1 行に制限する", note: "集計後の行数を減らすだけです。" },
    ],
    explain: "分割に使った列を直接、特定の日付と比較すると対象外の区画を読み飛ばせます。",
    points: ["結果の行数と読み取るデータ量は別の指標です。"],
    learnMore: {
      label: "パーティションの絞り込み",
      url: "https://docs.cloud.google.com/bigquery/docs/querying-partitioned-tables",
    },
  },
  {
    source: at(42, "4.1"),
    field: S4,
    answer: 0,
    text: "田中さんには、プロジェクトとその親フォルダの両方で閲覧者ロールが直接付与されています。プロジェクトでの付与だけを削除し、親フォルダの設定を残しました。他にアクセスに影響するポリシーがない場合、田中さんは引き続きこのプロジェクトを閲覧できますか。",
    choices: [
      { text: "親からの権限で引き続き閲覧できる", note: "親の許可は子でも有効です。これが正解。" },
      { text: "既存の VM だけ引き続き閲覧できる", note: "作成時刻による制限はありません。" },
      { text: "次回ログイン時から閲覧できなくなる", note: "再認証しても親の付与は残っています。" },
      {
        text: "プロジェクトでの解除が優先されて閲覧できなくなる",
        note: "直接の許可を消しても拒否にはなりません。",
      },
    ],
    explain:
      "子に直接付けた許可と親から継承した許可は独立しています。閲覧を止めるなら、残った付与の影響範囲を確認します。",
    points: ["親で変更すると兄弟プロジェクトにも影響します。"],
    learnMore: {
      label: "アクセス権の継承",
      url: "https://docs.cloud.google.com/iam/docs/resource-hierarchy-access-control",
    },
  },
  {
    source: at(43, "1.1"),
    field: S1,
    answer: 1,
    text: "開発部では新しいプロジェクトを毎週作ります。次の条件で VM の外部 IP を制限するには、どこに何を設定しますか。",
    stem: {
      list: {
        items: [
          "開発部の全プロジェクトは開発フォルダの直下に作る",
          "今後作る VM への外部 IP の割り当てを禁止する",
          "営業部には制限を適用しない",
        ],
      },
    },
    choices: [
      {
        text: "開発フォルダにある各 VPC で外部からの受信をすべて拒否する",
        note: "通信を拒否してもアドレスを付けられます。",
      },
      {
        text: "開発フォルダに外部 IP を制限する組織ポリシーを適用する",
        note: "対象範囲と制限内容の両方が合います。これが正解。",
      },
      {
        text: "現在ある開発プロジェクトすべてで外部 IP の割り当てを禁止する",
        note: "将来作るプロジェクトが漏れます。",
      },
      {
        text: "組織のルートで全プロジェクトの外部 IP を一律に禁止する",
        note: "営業部も対象になります。",
      },
    ],
    explain:
      "開発フォルダで VM の外部 IP を制限すれば、その配下に置く新規プロジェクトも既定で制限を継承します。",
    points: ["制限したいのはリソースの構成か、通信の可否かを区別します。"],
    learnMore: {
      label: "組織のポリシー",
      url: "https://docs.cloud.google.com/resource-manager/docs/organization-policy/overview",
    },
  },
  {
    source: at(44, "2.2"),
    field: S2,
    answer: 2,
    text: "毎日届く売上明細を数年分まとめて SQL で集計します。分析基盤のサーバーを管理せず、数 TB の表を一括で読み取る用途に適したサービスはどれですか。",
    choices: [
      { text: "Cloud SQL", note: "日々の取引を行単位で更新する用途に適します。" },
      { text: "Firestore", note: "ドキュメントを取得、更新する用途に適します。" },
      { text: "BigQuery", note: "大量の行をまとめて分析できます。これが正解。" },
      { text: "Memorystore", note: "頻繁に使う値をメモリに保持します。" },
    ],
    explain:
      "全店の明細から月ごとの合計を出す処理では、多くの行から一部の列を読みます。列指向の BigQuery が適しています。",
    points: ["同じ SQL でも一件の注文更新と全店の集計では選ぶ製品が変わります。"],
    learnMore: {
      label: "BigQuery の概要",
      url: "https://docs.cloud.google.com/bigquery/docs/introduction",
    },
  },
  {
    source: at(45, "1.2"),
    field: S1,
    answer: 0,
    text: "経理部は来月から、実際に発生した費用をサービス別に SQL で毎週集計します。担当者が毎回ファイルをダウンロードせずに、分析用のデータを継続的に取り込むには何を設定しますか。",
    choices: [
      {
        text: "課金データの BigQuery エクスポート",
        note: "明細が定期的に追加されます。これが正解。",
      },
      {
        text: "請求先アカウントでの予算通知のメール配信",
        note: "しきい値の通知で、明細は蓄積されません。",
      },
      {
        text: "料金計算ツールでの見積もりの定期的な作成",
        note: "想定した利用量に基づく試算です。",
      },
      {
        text: "Cloud Logging から BigQuery へのログシンク",
        note: "操作記録には請求明細が含まれません。",
      },
    ],
    explain:
      "請求先アカウントでデータセットを指定しておくと、課金データが BigQuery のテーブルに届きます。",
    points: ["定期的な分析に備えて必要な期間より早めに設定します。"],
    learnMore: {
      label: "課金データのエクスポート",
      url: "https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery",
    },
  },
  {
    source: at(46, "3.4"),
    field: S3,
    answer: 0,
    text: "昨夜、同僚が誤って VM を削除した可能性があります。削除操作を行ったアカウントを調べるには何を確認しますか。",
    choices: [
      {
        text: "管理アクティビティ監査ログ",
        note: "リソース構成を変更した操作が残ります。これが正解。",
      },
      { text: "ロードバランサのアクセスログ", note: "アプリへのリクエストを確認できます。" },
      { text: "ゲスト OS の起動ログ", note: "VM 内の起動処理を追えます。" },
      { text: "VPC フローログ", note: "通信元と宛先などを記録します。" },
    ],
    explain: "削除対象と時刻で絞り込み、該当操作の認証情報にある principalEmail を確認します。",
    points: ["誰が管理操作をしたかと、その VM が何と通信したかを区別します。"],
    learnMore: { label: "監査ログの種類", url: "https://docs.cloud.google.com/logging/docs/audit" },
  },
  {
    source: at(47, "3.3"),
    field: S3,
    answer: 2,
    text: "外部 IP を持たない VM から、インターネット上の取引先の API に HTTPS で注文を送信します。VM に外部 IP を割り当てずに通信するには何を使いますか。",
    stem: {
      list: {
        items: [
          "必要なルートと送信許可は設定済み",
          "取引先から VM に新しい接続を開始する必要はない",
        ],
      },
    },
    choices: [
      { text: "内部ロードバランサ", note: "内部のクライアントからの接続を受けます。" },
      { text: "限定公開の Google アクセス", note: "取引先独自の公開 API は対象外です。" },
      { text: "Public NAT", note: "送信元を外部アドレスに変換します。これが正解。" },
      { text: "Private NAT", note: "プライベートなネットワーク間の変換に使います。" },
    ],
    explain:
      "取引先から見える送信元は NAT の外部 IP になります。応答は対応する元の VM に戻ります。",
    points: ["通信を始めるのは VM です。取引先から新規接続を受ける構成ではありません。"],
    learnMore: {
      label: "Cloud NAT の概要",
      url: "https://docs.cloud.google.com/nat/docs/overview",
    },
  },
  {
    source: at(48, "2.3"),
    field: S2,
    answer: 0,
    text: "社外向けの注文サイトで、同じドメインの /images と /orders を別のバックエンドに振り分けます。どれを使いますか。",
    choices: [
      {
        text: "外部アプリケーション ロードバランサ",
        note: "HTTP のパスを調べて振り分けられます。これが正解。",
      },
      { text: "外部パススルー ネットワーク ロードバランサ", note: "URL のパスを解釈しません。" },
      {
        text: "外部プロキシ ネットワーク ロードバランサ",
        note: "TCP 接続を中継しても URL ごとには分けません。",
      },
      {
        text: "内部アプリケーション ロードバランサ",
        note: "インターネットから直接利用する入口になりません。",
      },
    ],
    explain:
      "公開サイトなので外部向けの入口が必要です。さらに URL マップでリクエストのパスに応じた転送先を定義します。",
    points: ["同じ IP とポートでも URL で送り先を変えるなら HTTP 層の処理が必要です。"],
    learnMore: {
      label: "ロードバランサの選択",
      url: "https://docs.cloud.google.com/load-balancing/docs/choosing-load-balancer",
    },
  },
  {
    source: at(49, "3.3"),
    field: S3,
    answer: 1,
    text: "10.8.4.0/24 のサブネットを、既存 VM の IP を維持したまま /23 に広げます。拡張により新たに含まれる範囲はどれですか。",
    choices: [
      { text: "10.8.3.0/24", note: "2 と 3 の組に属します。" },
      { text: "10.8.5.0/24", note: "第 3 オクテットが 4 と 5 の区画が一組です。これが正解。" },
      { text: "10.8.0.0/24", note: "0 と 1 の組に属します。" },
      { text: "10.8.6.0/24", note: "次の /23 の先頭です。" },
    ],
    explain: "/23 は連続する二つの /24 を含みます。10.8.4.0/23 の末尾は 10.8.5.255 です。",
    points: ["隣接する範囲が別のサブネットで使用されていないかも確認します。"],
    learnMore: { label: "サブネットの拡張", url: "https://docs.cloud.google.com/vpc/docs/subnets" },
  },
  {
    source: at(50, "3.2"),
    field: S3,
    answer: 0,
    text: "朝に実行した BigQuery クエリのジョブ ID が分かっています。終了時刻と失敗理由を確認するには何を開きますか。",
    choices: [
      { text: "ジョブ履歴の該当ジョブ", note: "実行単位で結果を確認できます。これが正解。" },
      { text: "データセットのアクセス権", note: "権限の付与状況を確認できます。" },
      { text: "プロジェクトの請求レポート", note: "費用を確認できます。" },
      { text: "入力テーブルのスキーマ", note: "列名や型を確認できます。" },
    ],
    explain: "同じ SQL でも実行ごとにジョブが作られます。ID を照合すると対象の実行を特定できます。",
    points: ["処理の終了と処理の成功は区別して確認します。"],
    learnMore: {
      label: "BigQuery ジョブの管理",
      url: "https://docs.cloud.google.com/bigquery/docs/managing-jobs",
    },
  },
];
