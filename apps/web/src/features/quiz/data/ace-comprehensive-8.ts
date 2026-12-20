import type { Question, Source } from "../types";

/** ACE 総合問題 8。標準試験ガイドの4分野を横断する独自問題。 */
const at = (no: number, section: string): Source => ({
  kind: "original",
  deck: "ace-comprehensive-8",
  label: "ACE 総合8",
  no,
  reference: `Google Cloud「Associate Cloud Engineer 認定試験ガイド」 ${section}`,
});

const S1 = "セクション1 環境の設定";
const S2 = "セクション2 計画と実装";
const S3 = "セクション3 運用";
const S4 = "セクション4 アクセスとセキュリティ";

export const ACE_COMPREHENSIVE_8: [Question, ...Question[]] = [
  {
    source: at(1, "2.1"),
    field: S2,
    answer: 1,
    text: "数十台の Compute Engine VM に OS の更新を一括適用し、失敗した VM を一覧で確認したい。どの機能を使いますか。",
    choices: [
      { text: "VM のライブ マイグレーション", note: "ホスト保守時に VM を移します。" },
      { text: "VM Manager のパッチ管理", note: "更新の実行と結果の確認ができます。これが正解。" },
      { text: "ディスクの自動スナップショット", note: "データを保存しますが更新は行いません。" },
      { text: "OS Login のユーザー管理", note: "ログインできる人を管理します。" },
    ],
    explain:
      "パッチジョブで対象 VM をまとめて指定します。実行結果から更新に失敗した VM を特定できます。",
    points: ["ゲスト OS の保守と物理ホストの保守は担当が異なります。"],
    learnMore: {
      label: "VM Manager パッチ",
      url: "https://docs.cloud.google.com/compute/vm-manager/docs/patch",
    },
  },
  {
    source: at(2, "3.2"),
    field: S3,
    answer: 1,
    text: "Cloud SQL の読み取りレプリカを使う集計アプリで、注文直後には新しい行が表示されず、少し待つと表示されます。注文がアプリから見えるまでに時間がかかる原因を調べるには、どの指標を最初に確認しますか。",
    stem: {
      list: {
        items: [
          "プライマリでは注文が確定済みで、すぐに参照できる",
          "アプリで結果をキャッシュしていない",
        ],
      },
    },
    choices: [
      { text: "集計アプリの HTTP エラー率", note: "正常に取得した結果の古さは分かりません。" },
      {
        text: "レプリカへの複製の遅れ",
        note: "書き込みが反映されるまでの時間を確認できます。これが正解。",
      },
      { text: "データベースのバックアップ所要時間", note: "更新の伝達時間は分かりません。" },
      { text: "プライマリのディスク空き容量", note: "レプリカの反映時刻は分かりません。" },
    ],
    explain:
      "Cloud SQL の通常の読み取りレプリカは非同期で更新されます。表示が遅れた時間帯と複製遅延の増加が重なるかを確認します。",
    points: ["書き込み先での確定と読み取り先への反映には時間差があり得ます。"],
    learnMore: {
      label: "Cloud SQL の読み取りレプリカ",
      url: "https://docs.cloud.google.com/sql/docs/postgres/replication",
    },
  },
  {
    source: at(3, "3.4"),
    field: S3,
    answer: 3,
    text: "利用中のリージョンでエラーが増えました。Google 側で公表された障害のうち、自分のプロジェクトに関係するものを確認する画面はどれですか。",
    choices: [
      {
        text: "Google Cloud の公開ステータス ダッシュボード",
        note: "広範囲の障害を全体向けに掲載します。",
      },
      { text: "Cloud Logging のログ エクスプローラ", note: "取り込んだログを調べる画面です。" },
      { text: "Cloud Monitoring の指標エクスプローラ", note: "自分の指標を調べる画面です。" },
      {
        text: "Personalized Service Health",
        note: "関連するサービス障害を確認できます。これが正解。",
      },
    ],
    explain:
      "プロジェクトを選んでサービスの健全性イベントを確認し、発生時刻と影響地域をアプリのエラーと突き合わせます。",
    points: ["アプリの異常と基盤の障害を切り分ける材料になります。"],
    learnMore: {
      label: "Personalized Service Health",
      url: "https://docs.cloud.google.com/service-health/docs",
    },
  },
  {
    source: at(4, "2.4"),
    field: S2,
    answer: [0, 4],
    text: "複数の担当者が別々の端末から同じ Terraform 環境を更新します。全員が最新の state を共有し、誤って上書きしても以前の state を取り出せるようにするには、どの設定を組み合わせますか。 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "state の保存用に Cloud Storage バケットを作成済み",
          "過去の state も同じバケット内に保持する",
        ],
      },
    },
    choices: [
      {
        text: "GCS バックエンドに同じ保存先を設定する",
        note: "全員が同じ state を参照できます。これが正解。",
      },
      {
        text: "各自のパソコンで別々のローカル state を管理する",
        note: "他の人の変更が反映されません。",
      },
      {
        text: "同時実行できるように state のロックを無効にする",
        note: "同時書き込みで不整合が生じかねません。",
      },
      {
        text: "プロバイダのロックファイルだけをバケットに保存する",
        note: "プロバイダの版は管理できても state は共有できません。",
      },
      {
        text: "バケットのオブジェクト バージョニングを有効にする",
        note: "上書き前の世代を残せます。これが正解。",
      },
    ],
    explain:
      "GCS バックエンドは共通の state とロックを利用できます。世代管理を追加すると、誤った更新より前の内容も取り出せます。",
    points: ["ロックは同時更新の防止、バージョニングは更新後の復旧に役立ちます。"],
    learnMore: {
      label: "Terraform の GCS バックエンド",
      url: "https://developer.hashicorp.com/terraform/language/backend/gcs",
    },
  },
  {
    source: at(5, "1.1"),
    field: S1,
    answer: 2,
    text: "監査のため、project-a で有効な API の一覧を保存します。すでに project-a が既定の操作先です。どのコマンドの出力を使いますか。",
    choices: [
      { text: "gcloud projects list --format=json", note: "参照可能なプロジェクトを列挙します。" },
      { text: "gcloud iam service-accounts list", note: "サービス アカウントの一覧です。" },
      {
        text: "gcloud services list --enabled",
        note: "利用が有効なサービスを列挙します。これが正解。",
      },
      { text: "gcloud services list --available", note: "有効化できる候補も含みます。" },
    ],
    explain:
      "サービス一覧で有効なものに限定します。提供されている API の一覧と、使えるように設定した API の一覧には差があります。",
    points: ["この一覧で分かるのは有効化の状態です。利用履歴は別途調べます。"],
    learnMore: {
      label: "有効なサービスの一覧",
      url: "https://docs.cloud.google.com/sdk/gcloud/reference/services/list",
    },
  },
  {
    source: at(6, "2.3"),
    field: S2,
    answer: 0,
    text: "VPC A と B、B と C がそれぞれピアリングされています。A の VM が C の VM に内部 IP で接続するには何を追加しますか。",
    stem: {
      list: {
        items: [
          "各 VPC のサブネットは重複していない",
          "ファイアウォールは通信を許可済み",
          "別の中継機器は使わない",
        ],
      },
    },
    choices: [
      {
        text: "A と C の間に直接ピアリングを設定する",
        note: "両者が互いのサブネット経路を交換できます。これが正解。",
      },
      {
        text: "B の動的ルーティング モードをグローバルにする",
        note: "ピアリングで受け取った経路の再配布はできません。",
      },
      {
        text: "B で A と C のサブネット経路を再エクスポートする",
        note: "ピアリングで学んだ経路を別のピアに中継できません。",
      },
      {
        text: "VPC B で Google API への限定公開アクセスを設定する",
        note: "Google API への到達性を変える機能です。",
      },
    ],
    explain:
      "VPC ピアリングは推移的に接続されません。B が両方と通信できても、A と C が相互に通信できるとは限りません。",
    points: ["VPC を三つ描き、直接つながっている組を確認します。"],
    learnMore: {
      label: "VPC ピアリング",
      url: "https://docs.cloud.google.com/vpc/docs/vpc-peering",
    },
  },
  {
    source: at(7, "2.1"),
    field: S2,
    answer: 2,
    text: "GKE Standard の各 Linux ノードでログ収集用 Pod を一つずつ動かします。ノードを増やしたときも自動で配置するには何を使いますか。",
    choices: [
      { text: "CronJob", note: "スケジュールに沿ってジョブを起動します。" },
      { text: "StatefulSet", note: "各レプリカの識別子を維持します。" },
      { text: "DaemonSet", note: "条件を満たす各ノードに配置します。これが正解。" },
      { text: "Deployment", note: "レプリカ数を管理しますが各ノード 1 個とは限りません。" },
    ],
    explain:
      "配置したい数がノードの増減に連動する場合は DaemonSet が適します。対象 OS はノードのラベルで指定できます。",
    points: ["全体で何個か、各ノードに何個かを読み分けます。"],
    learnMore: {
      label: "DaemonSet",
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/",
    },
  },
  {
    source: at(8, "1.2"),
    field: S1,
    answer: 0,
    text: "経理担当者が新しいプロジェクトを既存の請求先アカウントにリンクします。リンクに必要な権限だけを追加するには、請求先アカウントで経理担当者にどのロールを付与しますか。",
    stem: {
      list: {
        items: [
          "プロジェクト側の権限は付与済み",
          "費用の閲覧、支払い設定の編集、請求先アカウントの IAM の変更は業務に含まれない",
        ],
      },
    },
    choices: [
      { text: "請求先アカウント ユーザー", note: "リンクを作成する権限が含まれます。これが正解。" },
      { text: "請求先アカウント管理者", note: "支払い設定や権限の管理まで可能です。" },
      { text: "プロジェクト請求管理者", note: "リンク元のプロジェクト側で使うロールです。" },
      { text: "請求先アカウント閲覧者", note: "費用を参照できますがリンクは作れません。" },
    ],
    explain:
      "リンクを作る操作には請求先を利用する許可と、プロジェクトの課金設定を変える許可が要ります。今回は前者が不足しています。",
    points: ["ロールを付与するリソースを先に特定します。"],
    learnMore: {
      label: "請求先アカウントの権限",
      url: "https://docs.cloud.google.com/billing/docs/how-to/billing-access",
    },
  },
  {
    source: at(9, "4.1"),
    field: S4,
    answer: 3,
    text: "複数のプロジェクトで同じロールを使う 20 人の担当者が毎月入れ替わります。今後は担当者の名簿を 1 か所で更新するだけで、対象の全プロジェクトに権限の変更が反映されるようにします。誰にロールを付与しますか。",
    choices: [
      {
        text: "全員で同じユーザー アカウントを共有する",
        note: "実際の操作担当者を区別できません。",
      },
      {
        text: "担当者の人数分のカスタムロールを作成する",
        note: "権限が同じなら別々の定義は不要です。",
      },
      {
        text: "担当者一人ずつに同じロールを付与する",
        note: "入れ替えのたびに付与と削除が必要です。",
      },
      {
        text: "担当者のグループにロールを付与する",
        note: "メンバーの入れ替えだけで済みます。これが正解。",
      },
    ],
    explain:
      "各プロジェクトでは同じグループに必要なロールを付け、日々の異動はグループのメンバー変更で管理します。",
    points: ["権限の内容が変わるのか、人が変わるのかを確認します。"],
    learnMore: { label: "IAM の概要", url: "https://docs.cloud.google.com/iam/docs/overview" },
  },
  {
    source: at(10, "3.1"),
    field: S3,
    answer: 0,
    text: "GKE で負荷が上がりました。HPA が次に目標とする Pod の総数と、今のノードで同時に実行できる Pod の総数はそれぞれいくつですか。どちらも稼働中の Pod を含めて数えます。",
    stem: {
      list: {
        items: [
          "現在は 4 個の Pod が稼働中。各 Pod の CPU 使用率は 100% で、HPA の目標使用率は 50%",
          "HPA の上限は 10 個。指標の欠測や増加速度の制限はない",
          "ノード数は固定で、今の空きにはあと 2 個の Pod を配置できる",
        ],
      },
    },
    choices: [
      {
        text: "目標 8、実行可能 6",
        note: "目標まで 4 個増やしたくても空きは 2 個分です。これが正解。",
      },
      { text: "目標 10、実行可能 6", note: "上限が常に目標になるわけではありません。" },
      { text: "目標 8、実行可能 8", note: "配置できる空きを超えています。" },
      { text: "目標 6、実行可能 6", note: "HPA の計算自体は空きに制限されません。" },
    ],
    explain:
      "4 × 100 ÷ 50 で HPA の目標は 8 です。4 個の追加分のうち 2 個だけが配置でき、残りの 2 個は Pending になります。",
    points: ["希望する数を決める処理と、実際に配置する処理は別です。"],
    learnMore: {
      label: "HPA の仕組み",
      url: "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/horizontalpodautoscaler",
    },
  },
  {
    source: at(11, "3.1"),
    field: S3,
    answer: 1,
    text: "Linux VM でデータディスクを 100 GB から 200 GB に拡張しました。既存のファイルを残したまま、追加した容量も使えるようにするには何をしますか。",
    stem: {
      list: {
        items: [
          "OS はディスクを 200 GB と認識している",
          "ディスクにパーティションはなく、マウント先の ext4 はまだ 100 GB のまま",
        ],
      },
    },
    choices: [
      {
        text: "同じディスクをさらに 100 GB 拡張する",
        note: "ファイルシステムの容量はそのままです。",
      },
      {
        text: "対象のファイルシステムを拡張する",
        note: "増えた領域を ext4 が利用できるようにします。これが正解。",
      },
      { text: "ディスクを新しい ext4 で初期化する", note: "既存のデータを失います。" },
      { text: "別の VM に同じディスクを付け替える", note: "容量の差は解消しません。" },
    ],
    explain:
      "OS のブロックデバイスとファイルシステムは別の層です。今回はデバイス全体を使う ext4 を resize2fs で拡張します。",
    points: ["lsblk と df は見ている層が異なります。"],
    learnMore: {
      label: "永続ディスクの拡張",
      url: "https://docs.cloud.google.com/compute/docs/disks/resize-persistent-disk",
    },
  },
  {
    source: at(12, "1.1"),
    field: S1,
    answer: 1,
    text: "学習用 VM を作る前に、希望する GPU モデルを提供しているゾーンを調べます。提供場所の確認に使うコマンドはどれですか。",
    choices: [
      { text: "gcloud compute machine-types list", note: "VM のマシンタイプを調べます。" },
      {
        text: "gcloud compute accelerator-types list",
        note: "GPU の種類とゾーンを対応付けて確認できます。これが正解。",
      },
      { text: "gcloud compute instance-templates list", note: "保存した VM の構成を表示します。" },
      { text: "gcloud compute reservations list", note: "確保したリソースを調べます。" },
    ],
    explain:
      "アクセラレータの一覧で GPU の型名に対応するゾーンを探します。プロジェクトで使える数量は別途確認します。",
    points: ["そのゾーンで提供されていても、今すぐ確保できる保証はありません。"],
    learnMore: {
      label: "アクセラレータの一覧",
      url: "https://docs.cloud.google.com/sdk/gcloud/reference/compute/accelerator-types/list",
    },
  },
  {
    source: at(13, "1.1"),
    field: S1,
    answer: [1, 2],
    text: "東京リージョンで VM の増設が vCPU の割り当て超過で失敗しました。プロジェクトとリージョンを変えずに、増設に必要な枠を確保する方法はどれですか。それぞれ単独で有効な方法を 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "リージョン単位の割り当てが上限に達しており、増設にはあと 4 vCPU が必要",
          "東京には、同じ割り当てを 4 vCPU 分使っている不要な VM が 1 台あり、削除してよい",
          "割り当ての増加を申請する場合は、承認を待つことができる",
        ],
      },
    },
    choices: [
      { text: "東京のディスク上限を引き上げる", note: "不足している資源が違います。" },
      { text: "東京の不要な VM を削除する", note: "対象の CPU の使用量を減らせます。これが正解。" },
      { text: "東京の CPU 枠の増加を申請する", note: "承認後は利用枠が増えます。これが正解。" },
      { text: "大阪の CPU 上限を引き上げる", note: "東京の枠は増えません。" },
      { text: "東京の別ゾーンで同じ VM の増設を試す", note: "同じリージョンの上限を共有します。" },
    ],
    explain:
      "対象と同じ CPU 枠を使う VM を整理するか、その枠の上限緩和を申請します。上限の種類と地域をそろえるのがポイントです。",
    points: ["在庫不足と割り当て超過では対処が異なります。"],
    learnMore: {
      label: "割り当ての評価",
      url: "https://docs.cloud.google.com/docs/quotas/view-manage",
    },
  },
  {
    source: at(14, "3.4"),
    field: S3,
    answer: 0,
    text: "公開サイトの /health が社外から正常に応答するかを、利用者がいない深夜も複数地域から定期確認します。どの機能を使いますか。",
    choices: [
      { text: "公開稼働時間チェック", note: "外部から定期的にリクエストを送ります。これが正解。" },
      { text: "ログベースのカウンタ", note: "実際に届いたログだけを数えます。" },
      { text: "VM の CPU 使用率グラフ", note: "サイトの応答は確認できません。" },
      { text: "監査ログのデータ読み取り記録", note: "管理対象へのアクセスを記録します。" },
    ],
    explain:
      "確認先に HTTPS のホストとパスを指定し、期待する応答を設定します。利用者からのアクセスを待つ必要がありません。",
    points: ["失敗時に通知するにはアラート ポリシーも設定します。"],
    learnMore: {
      label: "稼働時間チェック",
      url: "https://docs.cloud.google.com/monitoring/uptime-checks",
    },
  },
  {
    source: at(15, "3.2"),
    field: S3,
    answer: 0,
    text: "オブジェクト バージョニングが有効なバケットで、昨日の価格表を今日のファイルで上書きしました。現在の価格表はそのまま残し、昨日の内容を別の名前で同じバケットに保存するにはどうしますか。",
    choices: [
      {
        text: "以前の世代を指定して別の名前にコピーする",
        note: "世代番号で旧版を特定できます。これが正解。",
      },
      { text: "最新の価格表を同じバケット内で名前変更する", note: "新版の内容が移動します。" },
      { text: "バケットのデフォルト保存クラスを元に戻す", note: "内容の変更は取り消せません。" },
      {
        text: "新しい価格表のメタデータだけを昨日の値に戻す",
        note: "本体のデータは変わりません。",
      },
    ],
    explain:
      "保持されている旧世代を一覧で確認し、その世代をコピー元にします。現行の価格表を維持したまま比較できます。",
    points: ["同じオブジェクト名でも世代番号で内容を区別できます。"],
    learnMore: {
      label: "オブジェクトのバージョニング",
      url: "https://docs.cloud.google.com/storage/docs/object-versioning",
    },
  },
  {
    source: at(16, "1.2"),
    field: S1,
    answer: [0, 1],
    text: "今月の Cloud Storage の利用料を、営業と開発の 2 プロジェクト分だけ合算して監視します。一つの月次予算で、集計対象をどのように絞り込みますか。 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "営業、開発、研修の各プロジェクトは同じ請求先アカウントを使っている",
          "研修の利用料と Cloud Storage 以外のサービスの利用料は含めない",
        ],
      },
    },
    choices: [
      {
        text: "対象を営業と開発の 2 プロジェクトに絞る",
        note: "研修を集計から外せます。これが正解。",
      },
      {
        text: "Cloud Storage だけを対象にする",
        note: "他のサービスの利用料を除けます。これが正解。",
      },
      { text: "すべてのサービスの利用料を予算の対象にする", note: "計算資源の費用も含みます。" },
      { text: "対象期間を今年度の開始日から年度末にする", note: "月ごとの予算になりません。" },
      {
        text: "請求先に紐づく全プロジェクトを対象にする",
        note: "研修で使った容量も合算されます。",
      },
    ],
    explain:
      "プロジェクトの条件で利用部門を、サービスの条件で費用の種類を絞ります。両方の条件を満たす分が合算されます。",
    points: ["予算ごとに何を集計するかを指定できます。"],
    learnMore: {
      label: "予算の対象範囲",
      url: "https://docs.cloud.google.com/billing/docs/how-to/budgets",
    },
  },
  {
    source: at(17, "3.4"),
    field: S3,
    answer: [1, 3],
    text: "決済アプリは失敗するたびに Cloud Logging にログを 1 件出します。直近 5 分間の失敗が合計 10 件以上になったときに運用担当者へ通知します。通知先は登録済みです。件数の集計と通知の判定に必要な設定はどれですか。 2 つ選択してください。",
    choices: [
      { text: "ログの保持期間を 5 分間に短縮する", note: "保持期間で通知の集計窓は決まりません。" },
      {
        text: "失敗ログを数えるカウンタ指標を作成する",
        note: "該当するログの件数を数値にできます。これが正解。",
      },
      {
        text: "稼働時間チェックでサイトの応答コードだけを確認する",
        note: "実際の決済失敗件数は分かりません。",
      },
      {
        text: "5 分間の合計が 10 以上なら通知する条件を作る",
        note: "回数と時間幅を指定できます。これが正解。",
      },
      { text: "失敗ログを 1 件検出するたびに直接通知する", note: "単発でも通知されてしまいます。" },
    ],
    explain:
      "決済失敗を識別する条件でログベースの指標を作り、期間内の合計に対してアラートを設定します。",
    points: ["複数のインスタンスがある場合は全体の合計を使います。"],
    learnMore: {
      label: "ログベースのカウンタ",
      url: "https://docs.cloud.google.com/logging/docs/logs-based-metrics/counter-metrics",
    },
  },
  {
    source: at(18, "1.1"),
    field: S1,
    answer: 2,
    text: "操作ミスを防ぐため、gcloud の現在の構成で既定になっているプロジェクト ID を確認します。設定を変えずに値だけを表示するコマンドはどれですか。",
    choices: [
      { text: "gcloud projects describe demo", note: "指定したプロジェクトの詳細を調べます。" },
      { text: "gcloud config set project demo", note: "既定値を書き換えます。" },
      {
        text: "gcloud config get-value project",
        note: "現在の設定から project の値を読みます。これが正解。",
      },
      { text: "gcloud auth list --format=json", note: "認証済みのアカウントを表示します。" },
    ],
    explain: "get-value の後ろに設定項目の名前を指定します。出力された ID が作業対象か確認します。",
    points: ["コマンドに --project を付けた場合は、その値が優先されます。"],
    learnMore: {
      label: "gcloud の構成",
      url: "https://docs.cloud.google.com/sdk/docs/configurations",
    },
  },
  {
    source: at(19, "1.2"),
    field: S1,
    answer: 1,
    text: "新しいプロジェクトで有料サービスを使おうとすると「課金が無効」と表示されます。会社の有効な請求先アカウントでこのプロジェクトの利用料を支払えるようにするには、何を設定しますか。",
    choices: [
      {
        text: "プロジェクトのオーナーを変更する",
        note: "管理者を変えても課金は有効になりません。",
      },
      {
        text: "プロジェクトを請求先にリンクする",
        note: "利用料の請求先を指定します。これが正解。",
      },
      { text: "請求先のデータを外部に出力する", note: "費用の分析に使う設定です。" },
      { text: "プロジェクトに予算を設定する", note: "予算は費用の監視に使います。" },
    ],
    explain:
      "請求先アカウントが存在しても、対象プロジェクトに関連付けられていなければその利用料は請求できません。",
    points: ["リンク先のアカウントが有効であることも確認します。"],
    learnMore: {
      label: "請求先とのリンク",
      url: "https://docs.cloud.google.com/billing/docs/how-to/modify-project",
    },
  },
  {
    source: at(20, "2.2"),
    field: S2,
    answer: 3,
    text: "商品一覧を表示するたびに同じ SQL が実行されます。元のデータベースは維持し、よく使う結果をメモリに一時保存するには何を追加しますか。",
    choices: [
      { text: "Cloud SQL for PostgreSQL", note: "別のリレーショナル DB が増えます。" },
      { text: "Cloud Storage のバケット", note: "オブジェクトの永続保存に使います。" },
      { text: "BigQuery のデータセット", note: "分析用のテーブルを管理します。" },
      {
        text: "Memorystore for Redis",
        note: "キーを指定して結果を高速に参照できます。これが正解。",
      },
    ],
    explain:
      "同じ条件の問い合わせが来たら、まずキャッシュを参照します。値がなければデータベースを読み、結果を保存します。",
    points: ["価格などの更新を反映するため、有効期限や削除の方針を決めます。"],
    learnMore: {
      label: "Memorystore for Redis",
      url: "https://docs.cloud.google.com/memorystore/docs/redis/memorystore-for-redis-overview",
    },
  },
  {
    source: at(21, "2.1"),
    field: S2,
    answer: 3,
    text: "マネージド インスタンス グループ（MIG）内の VM は稼働中ですが、アプリが応答しなくなることがあります。今後、アプリの応答が戻らない VM を MIG が自動で作り直すようにするには、何を設定しますか。",
    choices: [
      {
        text: "ロードバランサだけで使うヘルスチェック",
        note: "転送先から外せても VM は作り直しません。",
      },
      { text: "インスタンス テンプレートへの新しいラベル", note: "動作確認も再作成も行いません。" },
      { text: "平均 CPU 使用率を基準にした自動スケーリング", note: "台数を変えるための設定です。" },
      {
        text: "アプリの応答を調べる自動修復ポリシー",
        note: "継続して異常なら VM を再作成します。これが正解。",
      },
    ],
    explain:
      "MIG の自動修復にアプリのヘルスチェックを関連付けます。プロセスだけが停止しても異常を検出できます。",
    points: ["起動直後を誤判定しないよう初期遅延も設定します。"],
    learnMore: {
      label: "MIG の自動修復",
      url: "https://docs.cloud.google.com/compute/docs/instance-groups/autohealing-instances-in-migs",
    },
  },
  {
    source: at(22, "4.2"),
    field: S4,
    answer: 1,
    text: "Cloud Run の受付サービスから、認証が必要な Cloud Run の配送サービスを HTTPS で呼び出します。受付サービスの実行用サービス アカウントには呼び出し権限を付与済みです。受付アプリが配送サービスに送るリクエストには、どのトークンを付けますか。",
    choices: [
      {
        text: "デプロイ担当者の個人用リフレッシュ トークン",
        note: "受付アプリの実行主体を証明できません。",
      },
      {
        text: "配送サービスの URL を対象にした ID トークン",
        note: "配送側が自分宛てかを検証できます。これが正解。",
      },
      {
        text: "受付サービスの URL を対象にした ID トークン",
        note: "宛先が呼び出し元になっています。",
      },
      {
        text: "Google API 操作用の OAuth アクセス トークン",
        note: "Cloud Run のサービス URL への認証用ではありません。",
      },
    ],
    explain:
      "受信側の標準 URL を audience にした ID トークンを取得して送ります。配送側は身元を確認し、呼び出し権限を判定します。",
    points: ["誰が呼ぶかは実行主体、誰に送るかは audience で確認できます。"],
    learnMore: {
      label: "Cloud Run 間の認証",
      url: "https://docs.cloud.google.com/run/docs/authenticating/service-to-service",
    },
  },
  {
    source: at(23, "3.3"),
    field: S3,
    answer: 3,
    text: "本社と VPC を HA VPN で接続しています。Cloud Router の設定を変更したところ、本社のルーターが VPC のサブネットへの経路を学習しなくなりました。追加した経路を残し、以前のサブネットへの経路も本社に知らせるには、Cloud Router で何を設定しますか。",
    stem: {
      list: {
        items: [
          "変更前は既定の設定で VPC のサブネットを広報していた",
          "現在はカスタム広報に切り替え、追加の IP 範囲だけを指定している",
          "各 BGP セッションはルーターの広報設定を継承している",
        ],
      },
    },
    choices: [
      {
        text: "追加の範囲だけを残し、BGP の経路優先度を変更する",
        note: "候補にない範囲は広報されません。",
      },
      { text: "本社から VPC に向けて、VPC のサブネットを広報する", note: "知らせる向きが逆です。" },
      {
        text: "ルーターを既定の広報に戻し、追加の範囲を削除する",
        note: "追加範囲を維持できません。",
      },
      {
        text: "追加の範囲と ALL_SUBNETS を広報する",
        note: "対象のサブネットも広報します。これが正解。",
      },
    ],
    explain:
      "カスタム広報の対象は自分で選びます。追加分だけを登録すると既存のサブネットが対象から外れるため、両方を指定します。",
    points: ["本社で受け取りたい宛先は Google Cloud 側から広報します。"],
    learnMore: {
      label: "Cloud Router のカスタム広報",
      url: "https://docs.cloud.google.com/network-connectivity/docs/router/how-to/advertising-custom-ip",
    },
  },
  {
    source: at(24, "3.4"),
    field: S3,
    answer: 0,
    text: "注文 API が遅く、1 件のリクエストがどのサービスの処理で時間を使ったかを図で追いたい。各サービスから必要なトレースデータは送信済みです。どれを開きますか。",
    choices: [
      { text: "Cloud Trace", note: "区間ごとの所要時間を追えます。これが正解。" },
      { text: "Cloud Asset Inventory", note: "利用中の資産を検索します。" },
      { text: "Cloud Profiler", note: "関数ごとの資源消費を集計します。" },
      { text: "Cloud Billing Reports", note: "サービス別の費用を調べます。" },
    ],
    explain:
      "トレースには一つのリクエストで発生した処理がスパンとして表示されます。遅い区間を見つけて調査先を絞れます。",
    points: ["全体の平均値では見えない一件の処理経路を追えます。"],
    learnMore: { label: "Cloud Trace", url: "https://docs.cloud.google.com/trace/docs/overview" },
  },
  {
    source: at(25, "4.2"),
    field: S4,
    answer: 3,
    text: "VM 上のアプリが Cloud Storage への書き込みに失敗します。現在のサービス アカウントと IAM の設定を維持したまま、アプリがファイルを保存できるようにするには、VM のどの設定を変更しますか。",
    stem: {
      list: {
        items: [
          "VM のサービス アカウントには対象バケットへの書き込み権限を付与済み",
          "アプリは VM のメタデータ サーバーからトークンを取得する",
          "VM のアクセス スコープは Cloud Storage の読み取り専用。設定変更のための一時停止は可能",
        ],
      },
    },
    choices: [
      {
        text: "VM の送信ルールで Cloud Storage 宛ての HTTPS を追加する",
        note: "トークンによる権限制限は変わりません。",
      },
      {
        text: "VM の実行用アカウントにプロジェクトのオーナーを付与する",
        note: "スコープによる制限が残ります。",
      },
      {
        text: "担当者のアカウントで Cloud Storage の書き込み権限を取得する",
        note: "アプリは担当者の認証情報を使いません。",
      },
      {
        text: "VM を停止し、スコープを cloud-platform に変更して起動する",
        note: "IAM にある書き込み権限を利用できます。これが正解。",
      },
    ],
    explain:
      "この経路での API 呼び出しは IAM とアクセス スコープの両方の制約を受けます。スコープを広くし、IAM で必要な操作だけを許可します。",
    points: ["cloud-platform スコープを設定しても IAM の許可は追加されません。"],
    learnMore: {
      label: "VM のサービス アカウント",
      url: "https://docs.cloud.google.com/compute/docs/access/service-accounts",
    },
  },
  {
    source: at(26, "3.1"),
    field: S3,
    answer: 0,
    text: "GKE の Pod でコンテナが再起動しました。Pod 名は api で、コンテナは一つです。直前に終了したコンテナの標準出力を見るにはどのコマンドを使いますか。",
    choices: [
      {
        text: "kubectl logs api --previous",
        note: "直前のコンテナのログを指定します。これが正解。",
      },
      { text: "kubectl describe pod api", note: "状態やイベントを表示します。" },
      { text: "kubectl get pod api -o yaml", note: "リソースの定義と状態を取得します。" },
      { text: "kubectl logs api --follow", note: "現在の出力を追い続けます。" },
    ],
    explain: "Pod 名が api の場合、--previous を付けると再起動前のログを確認できます。",
    points: ["通常の logs で起動直後の行しか見えないときに役立ちます。"],
    learnMore: {
      label: "kubectl logs",
      url: "https://kubernetes.io/docs/reference/kubectl/generated/kubectl_logs/",
    },
  },
  {
    source: at(27, "1.2"),
    field: S1,
    answer: 0,
    text: "一つのプロジェクトに複数の研究チームの VM があります。今後の VM 費用をチーム別に集計するため、各 VM に何を設定しますか。",
    choices: [
      { text: "チーム名を値にしたラベル", note: "課金データの分類に利用できます。これが正解。" },
      { text: "チーム名を含む DNS レコード", note: "名前解決のための設定です。" },
      { text: "チーム専用のインスタンス記述欄", note: "請求明細を分類する項目になりません。" },
      { text: "チームごとのネットワーク タグ", note: "通信ルールの対象を絞る用途です。" },
    ],
    explain: "すべての VM に team という同じキーを使い、値だけを変えると比較しやすくなります。",
    points: ["設定前の利用分に後からラベルが付くわけではありません。"],
    learnMore: {
      label: "ラベルによる分類",
      url: "https://docs.cloud.google.com/resource-manager/docs/labels-overview",
    },
  },
  {
    source: at(28, "1.1"),
    field: S1,
    answer: 2,
    text: "試験用プロジェクトを開発フォルダから運用フォルダに移します。プロジェクトに直接付与したロールは変更しません。移動後、親フォルダから継承する IAM の許可はどう変わりますか。",
    choices: [
      {
        text: "すべての許可が移動時点のまま固定される",
        note: "祖先の変更が有効な権限に影響します。",
      },
      { text: "古い親からの許可も無期限に残る", note: "旧フォルダは祖先から外れます。" },
      {
        text: "新しい親からの許可が適用される",
        note: "親子関係に従って継承元が変わります。これが正解。",
      },
      {
        text: "プロジェクトに直接付けた許可が消える",
        note: "直接の付与はプロジェクトに残ります。",
      },
    ],
    explain:
      "旧フォルダ経由でアクセスしていた担当者が権限を失い、新フォルダ側の担当者がアクセスを得ることがあります。",
    points: ["移動前に新旧両方の祖先のポリシーを比較します。"],
    learnMore: {
      label: "プロジェクトの移動",
      url: "https://docs.cloud.google.com/resource-manager/docs/moving-projects-folders",
    },
  },
  {
    source: at(29, "2.1"),
    field: S2,
    answer: [2, 4],
    text: "新しい端末から kubectl で既存の GKE クラスタを操作できるようにします。端末にコマンドを用意し、操作先のクラスタに接続するために、残っている作業はどれですか。 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "gcloud と認証プラグインはインストール済み。ログインと権限の設定も完了している",
          "端末に kubectl と kubeconfig はまだない",
          "クラスタの API にはネットワーク経由で到達できる",
        ],
      },
    },
    choices: [
      { text: "クラスタの全ノードに SSH 鍵を登録する", note: "ノードへのログインは不要です。" },
      { text: "端末に新しいサービス アカウントの鍵を置く", note: "既存の認証情報を利用できます。" },
      {
        text: "kubectl を端末にインストールする",
        note: "Kubernetes API を操作する CLI です。これが正解。",
      },
      {
        text: "クラスタと同じリージョンに別のクラスタを作る",
        note: "既存クラスタへの接続には不要です。",
      },
      {
        text: "get-credentials で接続先を登録する",
        note: "kubeconfig が更新されます。これが正解。",
      },
    ],
    explain:
      "gcloud container clusters get-credentials で接続先を取得し、kubectl で操作します。CLI 本体と接続先情報が必要です。",
    points: ["複数の接続先があるときは current-context も確認します。"],
    learnMore: {
      label: "クラスタへの接続",
      url: "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/cluster-access-for-kubectl",
    },
  },
  {
    source: at(30, "4.2"),
    field: S4,
    answer: 1,
    text: "ある API の有効化後に、Google がそのサービスの処理に使うアカウントが作られました。この Google 管理の主体を何と呼びますか。",
    choices: [
      { text: "プロジェクトのオーナー", note: "管理権限の広い基本ロールです。" },
      {
        text: "サービス エージェント",
        note: "サービスが利用者に代わって操作するときに使います。これが正解。",
      },
      { text: "Workforce プール", note: "外部の人の ID を連携する仕組みです。" },
      { text: "カスタムロール", note: "複数の権限をまとめた定義です。" },
    ],
    explain:
      "サービス エージェントは Google が管理するサービス アカウントです。自分のアプリ用に作ったアカウントと区別します。",
    points: ["役割を確認せずに権限を外すとサービスが動かなくなることがあります。"],
    learnMore: {
      label: "サービス エージェント",
      url: "https://docs.cloud.google.com/iam/docs/service-agents",
    },
  },
  {
    source: at(31, "2.3"),
    field: S2,
    answer: 0,
    text: "オンプレミスの VPN 装置 2 台を使って VPC に接続します。次のいずれか 1 か所だけに障害が発生しても通信を続けられるようにするには、HA VPN のトンネルをどのように接続しますか。",
    stem: {
      list: {
        items: [
          "想定する障害は、オンプレミスの装置 1 台の停止、または Google 側のインターフェース 1 つの停止",
          "オンプレミスの装置にはそれぞれ異なる外部 IP がある",
          "各トンネルで BGP を使用し、同じ宛先への経路を交換する",
        ],
      },
    },
    choices: [
      {
        text: "HA VPN の各インターフェースを別々の装置に接続する",
        note: "片方が停止しても独立した経路が残ります。これが正解。",
      },
      {
        text: "HA VPN の一方のインターフェースから両方の装置に接続する",
        note: "一方のインターフェースに依存します。",
      },
      {
        text: "HA VPN の両インターフェースから同じ装置に接続する",
        note: "接続先が単一障害点になります。",
      },
      {
        text: "一つのトンネルに二つの BGP セッションだけを設定する",
        note: "トンネルそのものの障害に対応できません。",
      },
    ],
    explain:
      "一方のインターフェースと装置を組にし、もう一方を別の組にします。どちらの経路でも必要な宛先を広報しておきます。",
    points: ["片方を図から消しても通信経路が残るかで判断できます。"],
    learnMore: {
      label: "HA VPN のトポロジ",
      url: "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies",
    },
  },
  {
    source: at(32, "1.1"),
    field: S1,
    answer: 1,
    text: "協力会社の社員が、協力会社の認証基盤でログインして Google Cloud コンソールを操作します。一人ずつ Google アカウントを作成せずに、社員本人の認証情報を使ってもらうには何を設定しますか。",
    choices: [
      { text: "サービス アカウントの鍵の共有", note: "個人ごとに認証できません。" },
      {
        text: "Workforce Identity 連携",
        note: "外部の利用者を組織の認証基盤で認証できます。これが正解。",
      },
      { text: "Workload Identity 連携", note: "外部で動くアプリなどの認証に使います。" },
      {
        text: "Cloud Identity での個別ユーザー登録",
        note: "社員ごとに Google 側のアカウントが必要です。",
      },
    ],
    explain:
      "操作するのは人です。外部の ID プロバイダで本人を確認し、連携した主体に IAM で必要な権限を与えます。",
    points: ["Workforce は従業員、Workload はプログラムの実行主体と考えます。"],
    learnMore: {
      label: "Workforce Identity 連携",
      url: "https://docs.cloud.google.com/iam/docs/workforce-identity-federation",
    },
  },
  {
    source: at(33, "3.1"),
    field: S3,
    answer: 3,
    text: "GKE Autopilot に Pod を作成した際、マニフェストでは CPU 要求量を 100m と指定しました。作成後に Pod の設定を確認すると、要求量は 500m に調整されていました。Pod の要求量に基づく料金体系では、どの値を CPU 料金の計算に使いますか。",
    choices: [
      { text: "実測した平均使用量 80m", note: "要求量ベースの課金とは異なります。" },
      { text: "送信前の要求量 100m", note: "作成時の補正が反映されていません。" },
      { text: "ノードの全容量 4 CPU", note: "今回はノード単位の課金ではありません。" },
      { text: "作成後の要求量 500m", note: "調整後の値が適用されます。これが正解。" },
    ],
    explain:
      "要求量が許容範囲から外れると Autopilot が調整する場合があります。この例では 500m として稼働した時間が計算の基準です。",
    points: ["500m はこの例の作成結果です。全クラスタ共通の下限ではありません。"],
    learnMore: {
      label: "Autopilot のリソース要求",
      url: "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-resource-requests",
    },
  },
  {
    source: at(34, "2.3"),
    field: S2,
    answer: 3,
    text: "自社拠点は Google の接続施設から離れていて、直接接続できません。通信事業者の回線を使い、公共インターネットを通らずに VPC と接続するには何を選びますか。",
    choices: [
      { text: "VPC ネットワーク ピアリング", note: "VPC 同士の接続に使います。" },
      { text: "Dedicated Interconnect", note: "自社で Google の接続拠点まで接続を用意します。" },
      {
        text: "インターネット経由の HA VPN",
        note: "通信を暗号化しても指定の経路条件に合いません。",
      },
      { text: "Partner Interconnect", note: "対応する事業者経由で接続します。これが正解。" },
    ],
    explain:
      "対応するサービスプロバイダを通じて接続できるため、Google の施設に自社で直接接続する必要がありません。",
    points: ["閉域接続の要件と暗号化の要件は分けて確認します。"],
    learnMore: {
      label: "Partner Interconnect",
      url: "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/partner-overview",
    },
  },
  {
    source: at(35, "2.3"),
    field: S2,
    answer: 1,
    text: "同じ VPC の工場端末から届く UDP パケットを複数の VM に振り分けます。内部 IP で受信し、送信元 IP も維持するには何を使いますか。",
    choices: [
      {
        text: "リージョン内部アプリケーション ロードバランサ",
        note: "HTTP 系のリクエスト用です。",
      },
      {
        text: "内部パススルー ネットワーク ロードバランサ",
        note: "UDP をそのままバックエンドに渡せます。これが正解。",
      },
      { text: "外部パススルー ネットワーク ロードバランサ", note: "入口が外部向けになります。" },
      {
        text: "リージョン内部プロキシ ネットワーク ロードバランサ",
        note: "TCP 接続用のため UDP に使えません。",
      },
    ],
    explain:
      "まず内部 IP を使うので内部向けに絞ります。次に UDP と送信元の維持という条件からパススルー型を選びます。",
    points: ["プロキシ型はバックエンドに別の接続を作ります。"],
    learnMore: {
      label: "内部パススルー ネットワーク ロードバランサ",
      url: "https://docs.cloud.google.com/load-balancing/docs/internal",
    },
  },
  {
    source: at(36, "4.2"),
    field: S4,
    answer: [2, 3],
    text: "社外の CI システムから、Google Cloud のデプロイ専用サービス アカウントの権限でデプロイします。CI が発行する OIDC トークンを利用し、サービス アカウントの鍵を CI に保存せずに済むようにするには、どの設定を組み合わせますか。 2 つ選択してください。",
    choices: [
      {
        text: "CI 用のユーザーを作成してパスワードを環境変数に保存する",
        note: "長期の認証情報が残ります。",
      },
      {
        text: "全員が利用できるようにデプロイ先への匿名アクセスを許可する",
        note: "デプロイの実行権限を安全に委任できません。",
      },
      {
        text: "対象の CI 主体にサービス アカウントの借用を許可する",
        note: "連携した主体を指定して実行権限を委任できます。これが正解。",
      },
      {
        text: "CI の発行元を信頼するプールとプロバイダを設定する",
        note: "外部のトークンを検証できます。これが正解。",
      },
      {
        text: "サービス アカウントの JSON 鍵を CI の保管庫に登録する",
        note: "保管庫を使っても長期鍵は残ります。",
      },
    ],
    explain:
      "外部 ID を検証した後、対象サービス アカウントで Workload Identity ユーザーを許可します。CI は短期の認証情報で作業できます。",
    points: ["リポジトリやブランチの属性条件で信頼範囲を絞ります。"],
    learnMore: {
      label: "Workload Identity 連携",
      url: "https://docs.cloud.google.com/iam/docs/workload-identity-federation",
    },
  },
  {
    source: at(37, "2.2"),
    field: S2,
    answer: 2,
    text: "別のクラウドの Amazon S3 に毎日増える画像を、毎晩 Cloud Storage にコピーします。転送用 VM を管理せず、定期実行を設定できるのはどれですか。",
    choices: [
      { text: "Database Migration Service", note: "データベースの移行に使います。" },
      { text: "BigQuery Data Transfer Service", note: "主な転送先は分析用の BigQuery です。" },
      { text: "Storage Transfer Service", note: "S3 からの定期転送に対応します。これが正解。" },
      { text: "Transfer Appliance", note: "物理機器で大量のデータを移す用途です。" },
    ],
    explain: "転送ジョブに S3 のバケットと宛先のバケットを設定し、スケジュールを指定します。",
    points: ["同じ転送でも宛先がバケットかテーブルかを先に確認します。"],
    learnMore: {
      label: "Storage Transfer Service",
      url: "https://docs.cloud.google.com/storage-transfer/docs/overview",
    },
  },
  {
    source: at(38, "4.1"),
    field: S4,
    answer: 3,
    text: "監査担当者はログ閲覧者ロールで通常のアプリログを読めます。さらに _Default バケット内のデータアクセス監査ログも読めるようにするには、監査担当者にどのロールを追加すれば最小限の権限で済みますか。",
    choices: [
      { text: "roles/logging.logWriter", note: "ログを送信する権限です。" },
      { text: "roles/logging.bucketWriter", note: "ログバケットへの書き込みに使います。" },
      { text: "roles/logging.configWriter", note: "ログの設定を管理する権限です。" },
      {
        text: "roles/logging.privateLogViewer",
        note: "非公開扱いの監査ログを閲覧できます。これが正解。",
      },
    ],
    explain:
      "データアクセス監査ログにはアクセス対象などの情報が含まれます。標準の保存先でこれを読むには roles/logging.privateLogViewer が適しています。",
    points: ["ログが記録されているかと、その人に表示されるかは別です。"],
    learnMore: {
      label: "Cloud Logging のアクセス制御",
      url: "https://docs.cloud.google.com/logging/docs/access-control",
    },
  },
  {
    source: at(39, "4.2"),
    field: S4,
    answer: 2,
    text: "GKE Standard で新しい Pod が ImagePullBackOff になりました。イメージは別のプロジェクトにあり、ノードのサービス アカウントに読み取り権限がありません。イメージを取得できるようにするには、保存先のリポジトリで誰にどの権限を与えますか。",
    choices: [
      {
        text: "開発者に Artifact Registry 書き込みを付与する",
        note: "開発者が公開できてもノードは取得できません。",
      },
      {
        text: "Pod の実行主体に Artifact Registry 読み取りを付与する",
        note: "コンテナの起動より前に取得が必要です。",
      },
      {
        text: "ノードの実行主体に Artifact Registry 読み取りを付与する",
        note: "起動に必要なイメージを取得できます。これが正解。",
      },
      {
        text: "ノードの実行主体に Cloud Storage の閲覧権限を付与する",
        note: "対象のリポジトリを読めるようになりません。",
      },
    ],
    explain:
      "標準のイメージ取得ではノード上の kubelet がノードの認証情報を使います。対象リポジトリに読み取りロールを付与します。",
    points: ["イメージの取得と、起動したアプリの API 呼び出しでは主体が異なります。"],
    learnMore: {
      label: "GKE と Artifact Registry",
      url: "https://docs.cloud.google.com/artifact-registry/docs/integrate-gke",
    },
  },
  {
    source: at(40, "3.2"),
    field: S3,
    answer: 0,
    text: "オンデマンド料金の BigQuery で、請求対象のバイト数が設定値を超えるクエリは実行前に拒否したい。どの設定を使いますか。",
    choices: [
      { text: "最大課金バイト数", note: "見積もりが指定値を超えるクエリを止めます。これが正解。" },
      { text: "クエリ結果の行数制限", note: "結果が少なくても大量のデータを読めます。" },
      { text: "予算の通知しきい値", note: "支出を通知しても実行は阻止しません。" },
      { text: "テーブルの有効期限", note: "保存する期間を決めます。" },
    ],
    explain:
      "クエリジョブに maximumBytesBilled を設定します。見積もりが上限を超えた場合は失敗し、クエリの料金は発生しません。",
    points: ["試算だけならドライラン、上限の強制なら最大課金バイト数です。"],
    learnMore: {
      label: "BigQuery の費用管理",
      url: "https://docs.cloud.google.com/bigquery/docs/best-practices-costs",
    },
  },
  {
    source: at(41, "2.4"),
    field: S2,
    answer: 0,
    text: "同僚の Terraform プロジェクトを初めて自分の端末に取得しました。必要なプロバイダを作業ディレクトリに準備するコマンドはどれですか。",
    choices: [
      { text: "terraform init", note: "バックエンドやプロバイダを初期化します。これが正解。" },
      { text: "terraform show", note: "状態や計画の内容を表示します。" },
      { text: "terraform destroy", note: "管理中のリソースを削除します。" },
      { text: "terraform output", note: "公開した出力値を表示します。" },
    ],
    explain:
      "新しい作業場所では最初に init を実行して依存するコンポーネントを準備し、その後に計画を確認できます。",
    points: ["初期化だけで定義した VM が作成されることはありません。"],
    learnMore: {
      label: "terraform init",
      url: "https://developer.hashicorp.com/terraform/cli/commands/init",
    },
  },
  {
    source: at(42, "2.1"),
    field: S2,
    answer: 2,
    text: "画像がバケットに保存されるたびに Cloud Run の変換サービスへイベントを届けたい。定期的にバケットを調べずに済む方法はどれですか。",
    choices: [
      { text: "Cloud Scheduler で毎分オブジェクト一覧を取得する", note: "定期確認が発生します。" },
      {
        text: "Cloud Monitoring でバケットの使用量を監視する",
        note: "一つずつの保存完了を通知できません。",
      },
      {
        text: "Eventarc でオブジェクトの作成完了を受け取る",
        note: "保存が完了するたびにイベントが発生します。これが正解。",
      },
      {
        text: "Cloud Run の最小インスタンス数を 1 に設定する",
        note: "起動していても保存イベントは届きません。",
      },
    ],
    explain: "Eventarc に対象バケットと finalized イベントを指定し、宛先を変換サービスにします。",
    points: ["イベントが再配信されても同じ結果になるように処理を設計します。"],
    learnMore: {
      label: "Cloud Storage のイベント",
      url: "https://docs.cloud.google.com/run/docs/triggering/storage-triggers",
    },
  },
  {
    source: at(43, "4.1"),
    field: S4,
    answer: [3, 4],
    text: "BigQuery の顧客表から氏名を除いたデータを分析担当者に公開します。分析担当者がビューを通じて結果を取得でき、元の顧客表は直接読めないようにするには、どの設定を組み合わせますか。 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "氏名を含まないビューは、元の表とは別の専用データセットに作成済み",
          "分析担当者はクエリを実行できるが、表やビューの読み取り権限はまだない",
        ],
      },
    },
    choices: [
      { text: "分析担当者に元の表全体のデータ閲覧者を付与する", note: "氏名も直接読めます。" },
      { text: "元の表を含むプロジェクト全体の編集権限を付与する", note: "必要な範囲を超えます。" },
      {
        text: "分析担当者にビューの SQL を自由に編集させる",
        note: "公開対象の列を変更できてしまいます。",
      },
      {
        text: "元の表があるデータセットで、対象のビューを承認する",
        note: "ビュー経由の参照を許可します。これが正解。",
      },
      {
        text: "分析担当者にビューのデータ閲覧者を付与する",
        note: "公開した列を参照できます。これが正解。",
      },
    ],
    explain:
      "元のデータセットにはビューからの参照を認め、人にはビューの読み取りだけを許します。列を制限した結果を共有できます。",
    points: ["参照元の表に対する許可を誰に付けるかが重要です。"],
    learnMore: {
      label: "BigQuery の承認済みビュー",
      url: "https://docs.cloud.google.com/bigquery/docs/authorized-views",
    },
  },
  {
    source: at(44, "4.1"),
    field: S4,
    answer: 2,
    text: "書類回収アプリは、毎回新しい名前でファイルをバケットに保存します。アプリには新規保存だけを許可し、保存済みの書類の読み取りや削除は許可しません。バケットでアプリの実行用サービス アカウントにどのロールを付与しますか。",
    choices: [
      { text: "ストレージ オブジェクト管理者", note: "読み取りと削除も許可します。" },
      { text: "ストレージ オブジェクト閲覧者", note: "書類を保存できません。" },
      { text: "ストレージ オブジェクト作成者", note: "新規作成だけを許可できます。これが正解。" },
      { text: "ストレージ オブジェクト ユーザー", note: "既存の書類も変更できます。" },
    ],
    explain:
      "対象バケットでアプリに roles/storage.objectCreator を付与します。既存オブジェクトの上書きには削除権限も必要です。",
    points: ["同名で上書きしたい要件が加わると判断が変わります。"],
    learnMore: {
      label: "オブジェクト作成者",
      url: "https://docs.cloud.google.com/storage/docs/access-control/iam-roles",
    },
  },
  {
    source: at(45, "2.2"),
    field: S2,
    answer: 1,
    text: "Bigtable に多数の機器から毎秒 1 件ずつ測定値が届きます。機器ごとに指定した期間の測定値をまとめて読み取り、書き込みが特定の範囲に集中しにくくするには、行キーをどう設計しますか。",
    choices: [
      { text: "全機器共通の連番を先頭に付ける", note: "連番の末尾に書き込みが偏ります。" },
      {
        text: "機器 ID の後に固定長の時刻を付ける",
        note: "機器ごとの時系列が連続します。これが正解。",
      },
      { text: "現在時刻の後に機器 ID を付ける", note: "書き込みが最新時刻付近に集中します。" },
      { text: "測定ごとにランダムな UUID だけを付ける", note: "機器単位の範囲検索に使えません。" },
    ],
    explain:
      "行はキー順に並びます。分散した機器 ID を先に置くと、同じ機器の測定値を範囲で読めるうえ、同時書き込みも分かれます。",
    points: ["よく使う検索条件がキーの先頭から一致するかを考えます。"],
    learnMore: {
      label: "Bigtable の行キー",
      url: "https://docs.cloud.google.com/bigtable/docs/schema-design",
    },
  },
  {
    source: at(46, "3.1"),
    field: S3,
    answer: 2,
    text: "GKE の運用担当者が、あるコンテナの VPA の推奨値を確認しました。CPU 要求量を現在の値から推奨値（target）に変更すると、コンテナ 1 個あたりの要求量はどう変わりますか。",
    stem: {
      list: {
        items: [
          "現在の CPU 要求量は 500m",
          "VPA の lowerBound は 200m、target は 350m、upperBound は 700m",
        ],
      },
    },
    choices: [
      { text: "300m 少なくなる", note: "下限の 200m との差です。" },
      { text: "350m 少なくなる", note: "350m は差ではなく変更後の値です。" },
      { text: "150m 少なくなる", note: "500m から目標の 350m に減ります。これが正解。" },
      { text: "200m 多くなる", note: "上限の 700m との差です。" },
    ],
    explain: "推奨される目標値は target です。今の 500m から 350m を引くと、減らす量は 150m です。",
    points: ["lowerBound と upperBound は推奨範囲の両端です。Pod 数はこの計算に使いません。"],
    learnMore: {
      label: "VPA の推奨値",
      url: "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/vertical-pod-autoscaling",
    },
  },
  {
    source: at(47, "3.3"),
    field: S3,
    answer: [0, 2],
    text: "複数の VM が Public NAT 経由で取引先の API に接続します。取引先から見える送信元 IPv4 アドレスを全 VM で 1 個に固定するには、どの設定を組み合わせますか。 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "取引先の許可リストに登録できるアドレスは 1 個だけ",
          "外部 IP アドレス 1 個で必要な数のポートを確保できる",
        ],
      },
    },
    choices: [
      {
        text: "NAT 用に静的外部 IP を一つ予約する",
        note: "取引先に伝える値を固定できます。これが正解。",
      },
      {
        text: "各 VM に別々の静的外部 IP を割り当てる",
        note: "取引先から複数の送信元に見えます。",
      },
      {
        text: "手動割り当てでその IP だけを指定する",
        note: "送信元の候補を一つに固定します。これが正解。",
      },
      { text: "NAT の外部 IP を自動割り当てに任せる", note: "指定した 1 個に限定できません。" },
      { text: "取引先の公開 IP を VM の内部 IP に設定する", note: "取引先は通信の宛先です。" },
    ],
    explain:
      "NAT が属するリージョンで外部 IP を予約し、ゲートウェイが使うアドレスを手動で指定します。",
    points: ["固定すべき値は取引先から見える送信元です。"],
    learnMore: {
      label: "Cloud NAT の IP とポート",
      url: "https://docs.cloud.google.com/nat/docs/ports-and-addresses",
    },
  },
  {
    source: at(48, "4.1"),
    field: S4,
    answer: 2,
    text: "担当者はプロジェクトでバケットの削除権限を持っています。親の組織には同じ担当者によるバケット削除を禁止する有効な拒否ポリシーがあり、例外はありません。削除はどうなりますか。",
    choices: [
      { text: "許可される。直接付けたロールがあるため", note: "直接の付与でも拒否は有効です。" },
      {
        text: "拒否される。削除には必ず組織管理者が必要なため",
        note: "組織管理者が必須という条件はありません。",
      },
      {
        text: "拒否される。親の拒否が適用されるため",
        note: "明示的な拒否は許可より優先されます。これが正解。",
      },
      { text: "許可される。付与場所のほうが近いため", note: "近い許可で拒否を上書きできません。" },
    ],
    explain:
      "まず対象の主体と操作に拒否が適用されるかを確認します。適用されると、許可ロールを追加しても削除はできません。",
    points: ["明示的な拒否と、許可がまだない状態を混同しないようにします。"],
    learnMore: {
      label: "IAM 拒否ポリシー",
      url: "https://docs.cloud.google.com/iam/docs/deny-overview",
    },
  },
  {
    source: at(49, "3.3"),
    field: S3,
    answer: 3,
    text: "取引先が VM の現在の外部 IP を登録済みです。この一時的な IP を、VM を停止しても手放さずに使うにはどうしますか。",
    choices: [
      {
        text: "現在の VM の内部 IP だけを予約する",
        note: "取引先が見る外部 IP は維持できません。",
      },
      {
        text: "新しい静的外部 IP を取得して付け替える",
        note: "取引先の登録と一致しなくなります。",
      },
      {
        text: "一時的な外部 IP のまま VM を再作成する",
        note: "同じ値が再割り当てされる保証はありません。",
      },
      { text: "現在の IP を静的外部 IP に昇格する", note: "同じ値を予約できます。これが正解。" },
    ],
    explain: "割り当て済みの一時外部 IP を使用中に昇格すれば、今のアドレスを変えずに予約できます。",
    points: ["停止と再起動の前に、外部 IP の種類を確認します。"],
    learnMore: {
      label: "外部 IP の予約",
      url: "https://docs.cloud.google.com/vpc/docs/reserve-static-external-ip-address",
    },
  },
  {
    source: at(50, "2.2"),
    field: S2,
    answer: 3,
    text: "タブレットの点検アプリで、圏外でも以前開いた点検票を編集し、復帰時に同期します。クライアント SDK にこの機能があるデータベースはどれですか。",
    choices: [
      { text: "Bigtable", note: "大量の行をキーで扱うデータベースです。" },
      { text: "Spanner", note: "分散 SQL の可用性は端末の圏外対策とは異なります。" },
      { text: "Cloud SQL", note: "端末のオフライン同期は別に実装します。" },
      { text: "Firestore", note: "端末のキャッシュと再接続時の同期に対応します。これが正解。" },
    ],
    explain:
      "Firestore のオフライン永続化を利用すると、端末上の変更が接続回復後にサーバーへ同期されます。",
    points: ["事前に取得していないデータを圏外で新たに取得することはできません。"],
    learnMore: {
      label: "Firestore のオフライン利用",
      url: "https://firebase.google.com/docs/firestore/manage-data/enable-offline",
    },
  },
];
