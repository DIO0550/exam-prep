import type { Question, Source } from "../types";

/** ACE 総合問題 9。標準試験ガイドの4分野を横断する独自問題。 */
const at = (no: number, section: string): Source => ({
  kind: "original",
  deck: "ace-comprehensive-9",
  label: "ACE 総合9",
  no,
  reference: `Google Cloud「Associate Cloud Engineer 認定試験ガイド」 ${section}`,
});

const S1 = "セクション1 環境の設定";
const S2 = "セクション2 計画と実装";
const S3 = "セクション3 運用";
const S4 = "セクション4 アクセスとセキュリティ";

export const ACE_COMPREHENSIVE_9: [Question, ...Question[]] = [
  {
    source: at(1, "3.4"),
    field: S3,
    answer: 0,
    text: "特定の VPC ファイアウォール ルールが SSH 接続を拒否したか、次の接続試験で確認します。対象ルールで何を有効にしますか。",
    choices: [
      { text: "ルールのロギング", note: "一致した接続の判定を記録します。これが正解。" },
      { text: "HTTP アクセスログ", note: "SSH は HTTP リクエストではありません。" },
      { text: "DNS クエリのロギング", note: "名前解決の記録です。" },
      { text: "VM のシリアルポート出力", note: "VM に届く前の拒否は分かりません。" },
    ],
    explain:
      "疑っているルールでログを有効にしてから再試行し、送信元と宛先、ポート、適用されたルールと判定を照合します。",
    points: ["過去に記録していない接続が後から追加されるわけではありません。"],
    learnMore: {
      label: "ファイアウォール ルールのロギング",
      url: "https://docs.cloud.google.com/firewall/docs/vpc-firewall-rules-logging-overview",
    },
  },
  {
    source: at(2, "3.2"),
    field: S3,
    answer: 2,
    text: "Cloud Storage で昨日削除したファイルを復元します。削除した時点で、保持期間 7 日間のソフトデリートが有効でした。オブジェクト バージョニングは無効です。元の名前で再び使うにはどうしますか。",
    choices: [
      {
        text: "今からオブジェクトのバージョニングを有効にして旧世代を探す",
        note: "過去の削除に遡って世代は作られません。",
      },
      {
        text: "削除を実行したユーザーの権限を取り消してから一覧を更新する",
        note: "権限変更で削除は取り消されません。",
      },
      {
        text: "削除済みオブジェクトを表示して該当する世代を復元する",
        note: "保持期間中のデータが残っています。これが正解。",
      },
      {
        text: "同じオブジェクト名の空ファイルをアップロードして置き換える",
        note: "元の内容は復元されません。",
      },
    ],
    explain:
      "ソフトデリートでは通常の一覧から消えた後も、一定期間は復元用のデータが保持されます。対象と削除時刻を確認して戻します。",
    points: ["保持期間の終了前に復元を行います。"],
    learnMore: {
      label: "Cloud Storage のソフトデリート",
      url: "https://docs.cloud.google.com/storage/docs/soft-delete",
    },
  },
  {
    source: at(3, "2.2"),
    field: S2,
    answer: 1,
    text: "既存の PostgreSQL データベースを Google Cloud に移行します。アプリが使う SQL と PostgreSQL の接続ドライバを変えずに、データベース サーバーの OS の保守を Google に任せるには、どのサービスを選びますか。",
    choices: [
      { text: "Firestore のドキュメント データベース", note: "データモデルが異なります。" },
      {
        text: "Cloud SQL for PostgreSQL",
        note: "マネージド環境で同じエンジンを使えます。これが正解。",
      },
      { text: "BigQuery の分析用データセット", note: "既存の接続方式を維持できません。" },
      { text: "Compute Engine 上の PostgreSQL", note: "ゲスト OS を自分で管理します。" },
    ],
    explain:
      "今のデータベースエンジンを保つと変更箇所を減らせます。Cloud SQL は OS などの基盤の管理を引き受けます。",
    points: ["移行時には使っている拡張機能やバージョンの対応も確認します。"],
    learnMore: {
      label: "Cloud SQL の機能",
      url: "https://docs.cloud.google.com/sql/docs/postgres/features",
    },
  },
  {
    source: at(4, "2.1"),
    field: S2,
    answer: 0,
    text: "GKE のアプリに、秘密情報を含まない表示言語と画面タイトルをファイルで渡します。コンテナイメージと設定を分けるには、どのリソースをマウントしますか。",
    choices: [
      { text: "ConfigMap", note: "設定値をファイルとして提供できます。これが正解。" },
      { text: "ReplicaSet", note: "Pod の数を維持します。" },
      { text: "NetworkPolicy", note: "Pod 間の通信を制御します。" },
      { text: "ServiceAccount", note: "Pod の実行主体を指定します。" },
    ],
    explain:
      "ConfigMap にキーと値を登録してボリュームにすると、アプリはファイルとして読み取れます。",
    points: ["パスワードなどの秘密情報は平文の設定と分けて管理します。"],
    learnMore: {
      label: "Kubernetes の ConfigMap",
      url: "https://kubernetes.io/docs/concepts/configuration/configmap/",
    },
  },
  {
    source: at(5, "4.2"),
    field: S4,
    answer: 3,
    text: "Cloud Run へのデプロイは成功しましたが、起動したアプリが Cloud Storage のファイルを読み取ると権限エラーになります。読み取り権限を確認すべきアカウントを特定するには、Cloud Run のどの情報を調べますか。",
    stem: {
      list: {
        items: ["アプリは実行環境が提供する認証情報を使う", "デプロイ担当者の権限は変更しない"],
      },
    },
    choices: [
      {
        text: "イメージをビルドしたサービス アカウント",
        note: "ビルド時とアプリ実行時の主体は異なります。",
      },
      { text: "担当者が端末で選択したログイン アカウント", note: "デプロイに使った人の情報です。" },
      {
        text: "サービスの URL に接続した利用者のアカウント",
        note: "アプリ自身の API 認証には使いません。",
      },
      {
        text: "稼働するリビジョンのサービス アカウント",
        note: "実際にバケットを読む主体が分かります。これが正解。",
      },
    ],
    explain:
      "処理が失敗したのは起動後です。そのリビジョンがどのサービス アカウントで動いているか調べ、対象バケットでの読み取り権限を確認します。",
    points: ["デプロイ、ビルド、アプリ実行のどこで失敗したかを切り分けます。"],
    learnMore: {
      label: "サービス アカウントの権限",
      url: "https://docs.cloud.google.com/iam/docs/service-account-permissions",
    },
  },
  {
    source: at(6, "4.1"),
    field: S4,
    answer: 1,
    text: "認証が必要な Cloud Run の社内サービスを、営業グループのメンバーが呼び出します。アプリの設定変更は許しません。対象サービスで付与する最小限のロールはどれですか。",
    choices: [
      { text: "Cloud Run 閲覧者", note: "構成を確認するロールです。" },
      { text: "Cloud Run 起動元", note: "サービスの呼び出しを許可します。これが正解。" },
      { text: "Cloud Run デベロッパー", note: "アプリを変更する権限が含まれます。" },
      { text: "Cloud Run 管理者", note: "サービスとアクセスの管理まで許可します。" },
    ],
    explain:
      "営業グループはリクエストを送る側です。対象サービスに限定して roles/run.invoker を付与します。",
    points: ["呼び出し側の認証とネットワークからの到達性も必要です。"],
    learnMore: {
      label: "Cloud Run のアクセス管理",
      url: "https://docs.cloud.google.com/run/docs/securing/managing-access",
    },
  },
  {
    source: at(7, "2.1"),
    field: S2,
    answer: [0, 2],
    text: "VM 上のアプリがデータディスクに書き込んでいます。ゾーン障害に備え、書き込んだデータを別ゾーンに同期複製し、障害時はそのデータを使って待機 VM で処理を再開します。平常時のディスク構成と障害時の操作はどれですか。 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "待機 VM は同じリージョンの別ゾーンに用意済み",
          "データに書き込む VM は常に 1 台。切り替え前に元の VM からの書き込みを止められる",
        ],
      },
    },
    choices: [
      {
        text: "リージョン永続ディスクにデータを置く",
        note: "二つのゾーンに同期複製できます。これが正解。",
      },
      { text: "各 VM のローカル SSD にデータを任せる", note: "自動でゾーン間複製されません。" },
      {
        text: "障害時に待機 VM にディスクを接続する",
        note: "複製先ゾーンからデータを使えます。これが正解。",
      },
      {
        text: "ゾーン永続ディスクだけにデータを置く",
        note: "そのゾーンが使えないと接続できません。",
      },
      { text: "元の VM の復旧まで起動を必ず延期する", note: "別ゾーンでの復旧を生かせません。" },
    ],
    explain:
      "データはリージョン永続ディスクで保護し、障害時は待機 VM に接続してマウントし、アプリを起動します。必要に応じて強制接続を使います。",
    points: ["ディスクの同期複製だけではアプリの自動切り替えは完了しません。"],
    learnMore: {
      label: "リージョン永続ディスク",
      url: "https://docs.cloud.google.com/compute/docs/disks/regional-persistent-disk",
    },
  },
  {
    source: at(8, "4.2"),
    field: S4,
    answer: 2,
    text: "退職予定の担当者は、動作確認のためにアプリのサービス アカウントを借用しています。退職後もアプリを動かしたまま、この担当者が新たにトークンを発行できないようにするには、どの設定を変更しますか。",
    stem: {
      list: {
        items: [
          "担当者は対象アカウント上でトークン作成者を直接付与されている",
          "ほかに借用を許可する設定はない",
          "アプリは同じサービス アカウントで引き続きデータを読む",
        ],
      },
    },
    choices: [
      {
        text: "対象のサービス アカウントを無効化して全員の利用を止める",
        note: "アプリも同じ実行主体を使っています。",
      },
      {
        text: "対象のサービス アカウントにあるユーザー管理の鍵を削除する",
        note: "権限借用にはダウンロードした鍵を使用しません。",
      },
      {
        text: "対象アカウントで退職者のトークン作成者ロールを外す",
        note: "本人が新たに借用する経路を閉じられます。これが正解。",
      },
      {
        text: "データの保存先からアプリ用アカウントの閲覧者ロールを外す",
        note: "アプリがデータを読めなくなります。",
      },
    ],
    explain:
      "誰が借用できるかはサービス アカウントのポリシーで決まります。データ側の付与を変えずに、退職者への付与だけを外します。",
    points: ["すでに発行された短期トークンは、有効期限まで使える可能性があります。"],
    learnMore: {
      label: "サービス アカウントの権限借用",
      url: "https://docs.cloud.google.com/iam/docs/service-account-impersonation",
    },
  },
  {
    source: at(9, "2.3"),
    field: S2,
    answer: 2,
    text: "下記の受信ルールが共に適用される VM があります。10.2.3.4 から TCP 443 への新しい接続はどうなりますか。",
    stem: {
      list: {
        items: [
          "優先度 900 で 10.0.0.0/8 からの TCP 443 を拒否",
          "優先度 1000 で 10.2.3.4/32 からの TCP 443 を許可",
          "他に一致するルールはない",
        ],
      },
    },
    choices: [
      {
        text: "許可。送信元の範囲が狭いほうが優先されるため",
        note: "ルート選択と違い範囲の狭さで逆転しません。",
      },
      {
        text: "拒否。拒否ルールが常に優先されるため",
        note: "優先度が異なる場合には常に拒否とは限りません。",
      },
      {
        text: "拒否。優先度の数値が小さいため",
        note: "900 の拒否ルールが先に適用されます。これが正解。",
      },
      { text: "許可。優先度の数値が大きいため", note: "数値の大小の解釈が逆です。" },
    ],
    explain:
      "送信元は両方の範囲に含まれます。VPC ファイアウォールでは数値の小さい 900 が 1000 より優先されます。",
    points: ["許可と拒否が同じ優先度で競合するときは拒否が優先されます。"],
    learnMore: {
      label: "ファイアウォールの優先度",
      url: "https://docs.cloud.google.com/firewall/docs/firewalls",
    },
  },
  {
    source: at(10, "3.1"),
    field: S3,
    answer: 1,
    text: "運用担当者は、保守のために VM を停止してから再起動する必要があります。停止と再起動は引き続き許可し、誤って VM 自体を削除する操作を防ぐには、単独の VM にどの設定を追加しますか。",
    choices: [
      { text: "自動再起動を有効にする", note: "削除された VM は再作成されません。" },
      { text: "対象 VM の削除保護を有効にする", note: "解除するまで削除を防げます。これが正解。" },
      { text: "スナップショットを定期取得する", note: "復旧には役立ちますが削除は防ぎません。" },
      {
        text: "ブートディスクの自動削除を無効にする",
        note: "ディスクは残せても VM は削除できます。",
      },
    ],
    explain:
      "削除保護を有効にしても通常の停止や起動はできます。誤って削除操作をしても保護を外す工程が必要になります。",
    points: ["VM の保護と、内部のファイルの誤削除対策は別です。"],
    learnMore: {
      label: "VM の削除保護",
      url: "https://docs.cloud.google.com/compute/docs/instances/preventing-accidental-vm-deletion",
    },
  },
  {
    source: at(11, "3.2"),
    field: S3,
    answer: 1,
    text: "Cloud SQL for PostgreSQL の復元訓練を行います。確定した注文を残し、その後の誤操作による変更は含めずに復元したいと考えています。次のうち、どの時点に復元すれば両方の要件を満たせますか。",
    stem: {
      list: {
        items: [
          "ポイントインタイム リカバリ（PITR）で復元できる範囲は今日の 09:00 から 15:00 まで",
          "残したい注文が確定したのは今日の 13:10",
          "誤操作が始まったのは今日の 13:20。時刻はすべて日本時間",
        ],
      },
    },
    choices: [
      { text: "今日の 08:55", note: "復元可能期間より前です。" },
      { text: "今日の 13:15", note: "注文確定後で誤操作が始まる前です。これが正解。" },
      { text: "今日の 13:05", note: "必要な注文がまだ確定していません。" },
      { text: "今日の 13:25", note: "誤操作がすでに始まっています。" },
    ],
    explain:
      "まず復元可能期間内に絞ります。次に残したい更新と除外したい操作の間を選びます。13:15 ならこの二つを満たします。",
    points: ["復元した環境で注文の有無と内容を照合してから復旧手順を確定します。"],
    learnMore: {
      label: "Cloud SQL のポイントインタイム リカバリ",
      url: "https://docs.cloud.google.com/sql/docs/postgres/backup-recovery/pitr",
    },
  },
  {
    source: at(12, "1.2"),
    field: S1,
    answer: 2,
    text: "今月の利用額が予算の 100% に達し、担当者にメールが届きました。予算には通知だけを設定しており、自動処理はありません。担当者が何もしなければ、稼働中の有料 VM とその利用料はどうなりますか。",
    choices: [
      { text: "次の課金期間まで VM が自動停止する", note: "VM を停止する操作は行われません。" },
      { text: "VM は動き続けるが、超過分は無料になる", note: "予算が料金の上限にはなりません。" },
      {
        text: "VM は動き続け、利用料も発生する",
        note: "予算通知だけでは利用を止めません。これが正解。",
      },
      { text: "VM の台数が予算に合わせて自動で減る", note: "予算には台数調整の機能がありません。" },
    ],
    explain:
      "予算は支出に気づくための機能です。超過後の対応は担当者が行うか、通知に連動する処理を別途用意します。",
    points: ["通知の受信者と受信後の対応を事前に決めます。"],
    learnMore: {
      label: "予算アラート",
      url: "https://docs.cloud.google.com/billing/docs/how-to/budgets",
    },
  },
  {
    source: at(13, "1.2"),
    field: S1,
    answer: 3,
    text: "同じプロジェクトで複数の Compute Engine VM を運用しています。今後、どの VM にいくらかかったかを BigQuery で毎月分析したいと考えています。VM にラベルは付けていません。請求先アカウントでどのエクスポートを有効にしますか。",
    choices: [
      {
        text: "標準の使用料金データを BigQuery に出力する",
        note: "プロジェクトやサービスごとに費用を集計できますが、個々の VM を識別する情報は含まれません。",
      },
      {
        text: "サービスの料金表を BigQuery に出力する",
        note: "各サービスの単価がわかります。どの VM をどれだけ使ったかはわかりません。",
      },
      {
        text: "確約利用割引のメタデータを BigQuery に出力する",
        note: "割引の契約を調べるための情報です。VM ごとの使用料金は含まれません。",
      },
      {
        text: "詳細な使用料金データを BigQuery に出力する",
        note: "Compute Engine の料金を個々の VM にひも付けて分析できます。これが正解。",
      },
    ],
    explain:
      "今回は同じプロジェクト内の VM 同士で費用を比べます。詳細な使用料金データには、標準の項目に加えて、料金が発生した VM を特定する情報も含まれます。",
    points: ["集計したい単位がプロジェクト全体か、個別のリソースかに注目します。"],
    learnMore: {
      label: "Cloud Billing データのエクスポートの種類",
      url: "https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery",
    },
  },
  {
    source: at(14, "2.2"),
    field: S2,
    answer: 3,
    text: "Cloud Storage の Parquet ファイルを一度だけ BigQuery の通常のテーブルへコピーします。コピー後に元ファイルを削除しても SQL で分析できる方法はどれですか。",
    choices: [
      {
        text: "外部テーブルを参照する論理ビューだけを作成する",
        note: "ビュー自体はデータを保存しません。",
      },
      {
        text: "ファイルの URI だけを新しいテーブルに書き込む",
        note: "データ本体を移していません。",
      },
      {
        text: "元のファイルを指す外部テーブルだけを定義する",
        note: "元ファイルを削除すると参照できません。",
      },
      {
        text: "Parquet を指定して読み込みジョブを実行する",
        note: "データが BigQuery のテーブルに保存されます。これが正解。",
      },
    ],
    explain:
      "バケットとデータセットのロケーションに互換性があることを確認し、形式と保存先を指定して読み込みます。",
    points: ["元データを消す前にジョブの結果と件数を確認します。"],
    learnMore: {
      label: "BigQuery への読み込み",
      url: "https://docs.cloud.google.com/bigquery/docs/samples/bigquery-load-table-gcs-parquet",
    },
  },
  {
    source: at(15, "2.1"),
    field: S2,
    answer: 2,
    text: "Linux VM が起動するたびに設定ファイルを生成するスクリプトを実行します。Google のゲスト環境が入ったイメージです。どこにスクリプトを設定しますか。",
    choices: [
      { text: "ブートディスクの説明欄", note: "説明文は実行されません。" },
      { text: "プロジェクトの費用分類用ラベル", note: "費用などの分類に使います。" },
      { text: "対象の VM のメタデータ", note: "ゲスト環境が起動時に実行します。これが正解。" },
      { text: "VM のネットワーク タグ", note: "通信ルールの適用先などを指定します。" },
    ],
    explain:
      "対象 VM の startup-script キーにスクリプトを設定します。再起動しても問題が起きないよう繰り返し実行できる処理にします。",
    points: ["毎回設定を追記して内容が重複しないようにします。"],
    learnMore: {
      label: "起動スクリプト",
      url: "https://docs.cloud.google.com/compute/docs/instances/startup-scripts/linux",
    },
  },
  {
    source: at(16, "3.1"),
    field: S3,
    answer: 2,
    text: "GKE で複数の名前空間を使っています。クラスタ全体の Service を一度に表示するにはどのコマンドを実行しますか。",
    choices: [
      { text: "kubectl get pods -A", note: "表示するリソースが Pod です。" },
      { text: "kubectl get services -n default", note: "default だけが対象です。" },
      { text: "kubectl get services -A", note: "すべての名前空間を対象にします。これが正解。" },
      { text: "kubectl get deployments -A", note: "Deployment を表示します。" },
    ],
    explain: "get の直後に見たいリソースを指定し、-A で全名前空間を選びます。",
    points: ["-A は --all-namespaces の省略形です。"],
    learnMore: {
      label: "kubectl の一覧表示",
      url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/",
    },
  },
  {
    source: at(17, "2.3"),
    field: S2,
    answer: 3,
    text: "データベース用 VM への接続を、Web 用 VM からの TCP 5432 に限定します。同じサブネットにある管理用 VM からは接続できないようにするには、どの受信ルールを設定しますか。",
    stem: {
      list: {
        items: [
          "Web 用、管理用、データベース用の VM はそれぞれ専用のサービス アカウントを使用する",
          "すべて同じ VPC 内の内部 IP で通信する",
          "データベース用 VM への接続を許可する他のルールはない",
        ],
      },
    },
    choices: [
      {
        text: "送信元をサブネット全体、対象をデータベース用のアカウントにし、TCP 5432 を許可する",
        note: "管理用 VM も接続できます。",
      },
      {
        text: "送信元を Web 用、対象をデータベース用のアカウントにし、すべての TCP ポートを許可する",
        note: "他のポートまで開きます。",
      },
      {
        text: "送信元をデータベース用、対象を Web 用のアカウントにし、TCP 5432 を許可する",
        note: "接続の向きが逆です。",
      },
      {
        text: "送信元を Web 用、対象をデータベース用のアカウントにし、TCP 5432 を許可する",
        note: "接続元と受信先の両方を限定します。これが正解。",
      },
    ],
    explain:
      "受信ルールの対象はパケットが届くデータベース用 VM です。送信元に Web 用のサービス アカウントを指定すると、同じサブネットの管理用 VM を除外できます。",
    points: ["ルールの対象を決めてから、許可する相手とポートを絞ります。"],
    learnMore: {
      label: "ファイアウォールの対象",
      url: "https://docs.cloud.google.com/firewall/docs/firewalls",
    },
  },
  {
    source: at(18, "3.4"),
    field: S3,
    answer: 0,
    text: "Cloud Storage のオブジェクトを誰が取得したかを今後調べられるようにします。対象プロジェクトでデータアクセス監査ログは無効です。どの設定を選びますか。",
    choices: [
      {
        text: "Cloud Storage のデータ読み取りを有効にする",
        note: "オブジェクトの内容を取得する操作を記録できます。これが正解。",
      },
      {
        text: "管理アクティビティ監査ログだけを参照する",
        note: "バケットの設定変更とデータ取得は異なります。",
      },
      {
        text: "VPC フローログで通信量だけを集計する",
        note: "どのユーザーが何を取得したかは特定できません。",
      },
      {
        text: "Cloud Storage のデータ書き込みだけを有効にする",
        note: "アップロードだけを調べても取得者は分かりません。",
      },
    ],
    explain:
      "認証済みユーザーによるファイルのダウンロードを調べたいので、対象サービスで DATA_READ を記録します。",
    points: ["必要なサービスと操作を絞るとログ量を管理しやすくなります。"],
    learnMore: {
      label: "データアクセス監査ログ",
      url: "https://docs.cloud.google.com/logging/docs/audit",
    },
  },
  {
    source: at(19, "4.2"),
    field: S4,
    answer: 0,
    text: "Cloud Run 上のアプリから Google API を呼び出します。実行用サービス アカウントには必要な権限を付与済みです。鍵ファイルを配布せずに、公式クライアント ライブラリがこのアカウントの認証情報を取得するには何を使いますか。",
    choices: [
      {
        text: "アプリケーションのデフォルト認証情報",
        note: "実行環境にある認証情報を取得できます。これが正解。",
      },
      {
        text: "デプロイした担当者のログイン用パスワード",
        note: "アプリが個人の情報を持つ必要はありません。",
      },
      {
        text: "開発者が手作業で発行した固定の API キー",
        note: "実行用サービス アカウントの認証になりません。",
      },
      {
        text: "環境変数に保存したサービス アカウントの秘密鍵",
        note: "鍵を保管する運用が残ります。",
      },
    ],
    explain:
      "ほかの認証情報を指定していなければ、ADC が実行環境に関連付けたサービス アカウントの認証情報を利用します。",
    points: ["ライブラリに秘密鍵を直接渡す必要はありません。"],
    learnMore: {
      label: "アプリケーションのデフォルト認証情報",
      url: "https://docs.cloud.google.com/docs/authentication/application-default-credentials",
    },
  },
  {
    source: at(20, "2.3"),
    field: S2,
    answer: 3,
    text: "VPC 内の VM から Cloud SQL for PostgreSQL に内部 IP で接続します。プライベート サービス アクセスを使うため、VPC で接続用の IP 範囲を予約しました。Cloud SQL インスタンスを作成する前に、VPC 側で次に何を設定しますか。",
    choices: [
      {
        text: "Public NAT に予約した内部アドレスの範囲を割り当てる",
        note: "公開宛ての送信元変換とは目的が違います。",
      },
      {
        text: "サブネットの限定公開の Google アクセスだけを有効にする",
        note: "データベースの内部 IP への接続は作れません。",
      },
      {
        text: "VM のホスト名を Cloud DNS の公開ゾーンに登録する",
        note: "データベースとの経路を作る操作ではありません。",
      },
      {
        text: "Service Networking で提供元とのプライベート接続を作る",
        note: "予約範囲を提供元が使えるようにします。これが正解。",
      },
    ],
    explain:
      "予約した範囲はサービス提供元のネットワークで使われます。接続を作り、対象の VPC を指定して Cloud SQL を構成します。",
    points: ["データベースへの接続と、管理用 Google API の呼び出しを区別します。"],
    learnMore: {
      label: "Cloud SQL のプライベート接続",
      url: "https://docs.cloud.google.com/sql/docs/postgres/configure-private-services-access",
    },
  },
  {
    source: at(21, "4.2"),
    field: S4,
    answer: 1,
    text: "運用担当者が自分のアカウントで、登録済みシークレットの名前と各バージョンの状態だけを調べます。値の読み取りも設定変更も許可しません。対象のシークレットで付与するロールはどれですか。",
    choices: [
      { text: "Secret Manager のシークレット アクセサー", note: "値を取得できる権限があります。" },
      {
        text: "Secret Manager 閲覧者",
        note: "メタデータを確認でき、値を取得する権限は含みません。これが正解。",
      },
      { text: "Secret Manager 管理者", note: "値の取得やシークレットの管理が可能です。" },
      {
        text: "Secret Manager のシークレット バージョン追加者",
        note: "新しい値を登録するための権限です。",
      },
    ],
    explain:
      "閲覧したいのはバージョンが有効かどうかで、保存された文字列は不要です。メタデータの参照に限定します。",
    points: ["ロール名に閲覧とあっても、秘密の値まで読めるとは限りません。"],
    learnMore: {
      label: "Secret Manager のアクセス制御",
      url: "https://docs.cloud.google.com/secret-manager/docs/access-control",
    },
  },
  {
    source: at(22, "2.2"),
    field: S2,
    answer: 2,
    text: "北米と欧州に拠点を持つ販売会社が、一つのリレーショナル データベースを使います。複数リージョンで同期複製し、強い整合性を保って書き込みを水平に拡張できる構成はどれですか。",
    choices: [
      { text: "Firestore のマルチリージョン構成", note: "ドキュメント型のデータベースです。" },
      { text: "Bigtable の複数クラスタ構成", note: "リレーショナルな取引処理の要件に合いません。" },
      {
        text: "Spanner のマルチリージョン構成",
        note: "分散トランザクションと同期複製に対応します。これが正解。",
      },
      {
        text: "Cloud SQL のリージョン間読み取りレプリカ",
        note: "非同期の複製先は書き込みの分散先になりません。",
      },
    ],
    explain:
      "複数の表にまたがる更新と水平分割を両立できる Spanner で、リージョンをまたぐ構成を選びます。",
    points: ["読み取りだけを分散したいのか、書き込みも増やしたいのかを確認します。"],
    learnMore: {
      label: "Spanner の概要",
      url: "https://docs.cloud.google.com/spanner/docs/overview",
    },
  },
  {
    source: at(23, "1.1"),
    field: S1,
    answer: 0,
    text: "運用プロジェクトの Cloud Monitoring で、開発と本番の VM を監視しています。テスト用プロジェクトの VM も CPU 指標を送信しています。運用担当者が同じ画面で 3 プロジェクト分の指標を確認できるようにするには、何を変更しますか。",
    choices: [
      {
        text: "運用側の指標スコープにテスト用プロジェクトを追加する",
        note: "既存の指標を運用側から参照できます。これが正解。",
      },
      {
        text: "テスト側の指標スコープに運用プロジェクトを追加する",
        note: "参照する方向が逆です。",
      },
      {
        text: "運用側のログシンクにテスト用のログバケットを指定する",
        note: "指標の参照対象は変わりません。",
      },
      {
        text: "テスト側で全 VM の指標を運用側に二重送信する",
        note: "既存の指標を利用できるので余分な処理です。",
      },
    ],
    explain:
      "ダッシュボードを開く運用プロジェクトがスコープを持ちます。そこに監視対象を加えればデータの移動は不要です。",
    points: ["どこから見るかと、何を見るかを分けます。"],
    learnMore: { label: "指標スコープ", url: "https://docs.cloud.google.com/monitoring/settings" },
  },
  {
    source: at(24, "2.1"),
    field: S2,
    answer: [2, 4],
    text: "GKE Standard で、どの 1 ゾーンが停止しても、利用者がアプリを使い続けられ、運用担当者もクラスタを操作できるようにします。クラスタの構成とアプリの配置をどう組み合わせますか。 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "アプリはステートレスで、複数のゾーンにレプリカを配置できる",
          "残りのゾーンだけで処理を続けるのに十分なノードとレプリカを確保できる",
        ],
      },
    },
    choices: [
      {
        text: "すべてのノードプールを同じゾーンだけに配置する",
        note: "そのゾーンが停止すると実行先がなくなります。",
      },
      {
        text: "単一ゾーンのクラスタにノードを集中する",
        note: "制御機能も処理先も同時に失い得ます。",
      },
      {
        text: "GKE のリージョン クラスタを作成する",
        note: "コントロール プレーンが複数ゾーンに分散します。これが正解。",
      },
      { text: "すべての Pod を一つのノードに配置する", note: "障害が全レプリカに及びます。" },
      {
        text: "ノードと Pod を複数のゾーンに分散配置する",
        note: "一つのゾーンを失っても処理先が残ります。これが正解。",
      },
    ],
    explain:
      "リージョン構成は制御機能を保護します。ワークロード側にも複数ゾーンにまたがるノードと Pod の配置が必要です。",
    points: ["クラスタの可用性とアプリの可用性を別々に検討します。"],
    learnMore: {
      label: "リージョン GKE クラスタ",
      url: "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/regional-clusters",
    },
  },
  {
    source: at(25, "2.3"),
    field: S2,
    answer: 2,
    text: "一つの外部アプリケーション ロードバランサで shop.example.com と help.example.com を受け付けています。ホスト名ごとに転送先を変えるには何を編集しますか。",
    choices: [
      { text: "VPC の静的ルートの優先度", note: "宛先 IP に基づく経路選択に使います。" },
      { text: "フロントエンドの TLS 証明書", note: "ドメインの認証に使います。" },
      {
        text: "URL マップのホストルール",
        note: "ホスト名と転送ルールを対応付けます。これが正解。",
      },
      { text: "バックエンドのヘルスチェック", note: "応答可能かどうかを調べます。" },
    ],
    explain:
      "同じ IP で受けたリクエストでも HTTP の Host によって転送先を選べます。URL マップで各ホストに対応するバックエンドを設定します。",
    points: ["名前解決の後で、ロードバランサがどこへ送るかを決めます。"],
    learnMore: {
      label: "URL マップ",
      url: "https://docs.cloud.google.com/load-balancing/docs/url-map-concepts",
    },
  },
  {
    source: at(26, "3.3"),
    field: S3,
    answer: 3,
    text: "VPC 内の VM から、社内ドメイン corp.example.com 配下のホスト名を検索できるようにします。このドメインへの問い合わせだけを本社の DNS サーバーに送り、他のドメインの名前解決は今のままにします。Cloud DNS に何を設定しますか。",
    stem: {
      list: {
        items: [
          "社内の DNS レコードは本社で管理し、Google Cloud には複製しない",
          "本社の DNS サーバーとは VPN 経由で問い合わせと応答をやり取りできる",
        ],
      },
    },
    choices: [
      {
        text: "VPC にインバウンド サーバー ポリシーだけを設定する",
        note: "本社側から VPC に問い合わせる設定です。",
      },
      {
        text: "同じドメインで空の限定公開ゾーンを作成する",
        note: "本社にあるレコードを取得できません。",
      },
      {
        text: "本社 DNS のアドレスを公開ゾーンの A レコードにする",
        note: "ドメイン全体の問い合わせは転送されません。",
      },
      {
        text: "本社 DNS を宛先とする転送ゾーンを作る",
        note: "指定ドメインの問い合わせを本社に届けます。これが正解。",
      },
    ],
    explain:
      "問い合わせを始めるのは VPC の VM です。対象のドメインだけを転送し、それ以外の名前解決を維持します。",
    points: ["名前の管理元と問い合わせの出発点を確認します。"],
    learnMore: {
      label: "Cloud DNS の転送ゾーン",
      url: "https://docs.cloud.google.com/dns/docs/zones/forwarding-zones",
    },
  },
  {
    source: at(27, "4.1"),
    field: S4,
    answer: 3,
    text: "営業部と開発部は、別々のプロジェクトで VM を運用しています。運用グループに営業部の現在と今後のすべての VM を閲覧させ、開発部の VM は閲覧させないようにします。Compute 閲覧者ロールをどこで付与しますか。",
    choices: [
      { text: "組織のルート", note: "開発側にも継承されます。" },
      { text: "現在の営業 VM のうち一台", note: "残りの VM を網羅できません。" },
      { text: "共通の親フォルダ", note: "両プロジェクトが含まれます。" },
      { text: "営業部のプロジェクト", note: "現在と将来の営業 VM に範囲を絞れます。これが正解。" },
    ],
    explain:
      "権限を与えたい VM がすべて営業プロジェクト内にあるため、プロジェクト単位で付与すると新しい VM も対象になります。",
    points: ["プロジェクトの外にある VM はこの付与だけでは見えません。"],
    learnMore: {
      label: "IAM の継承",
      url: "https://docs.cloud.google.com/iam/docs/resource-hierarchy-access-control",
    },
  },
  {
    source: at(28, "3.1"),
    field: S3,
    answer: [0, 4],
    text: "GKE で api という名前の Pod が Pending のままです。まだ設定を変えずに、配置できなかった理由と、各ノードで既存の Pod が要求しているリソースの合計を確認します。それぞれの情報を調べるコマンドはどれですか。 2 つ選択してください。",
    choices: [
      {
        text: "kubectl describe pod api",
        note: "Events で配置できない理由を確認できます。これが正解。",
      },
      { text: "kubectl logs api --previous", note: "まだコンテナが起動していません。" },
      { text: "kubectl get namespaces", note: "名前空間の一覧でノードの空きは分かりません。" },
      { text: "kubectl get services -o wide", note: "Service の接続情報には要求量がありません。" },
      {
        text: "kubectl describe nodes",
        note: "各ノードの割り当て済みリソースを確認できます。これが正解。",
      },
    ],
    explain:
      "まず FailedScheduling イベントを確認します。CPU 不足ならノードごとの割り当て可能量と、すでに予約された要求量を比べます。",
    points: ["現在の実測使用率が低くても要求量の合計で配置できないことがあります。"],
    learnMore: {
      label: "kubectl の調査コマンド",
      url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/",
    },
  },
  {
    source: at(29, "2.4"),
    field: S2,
    answer: 2,
    text: "Terraform で検証環境と本番環境に同じ構造のネットワークを作ります。サブネットの IP 範囲だけを環境ごとに変え、共通の定義を 1 か所で保守するにはどうしますか。",
    choices: [
      {
        text: "環境ごとに全設定をコピーして別々に修正する",
        note: "共通部分の修正も複数回必要です。",
      },
      {
        text: "両方の環境で同じ state と同じアドレスを使い回す",
        note: "一つの管理対象を交互に変更することになります。",
      },
      {
        text: "共通のモジュールに範囲を入力変数として渡す",
        note: "同じ定義を異なる値で再利用できます。これが正解。",
      },
      {
        text: "各環境のサブネット範囲を出力値だけで指定する",
        note: "出力値は呼び出し側に結果を渡します。",
      },
    ],
    explain:
      "VPC とサブネットの共通部分を一つのモジュールにします。環境別の呼び出しで CIDR などの入力を変えます。",
    points: ["設定を共有しても管理するリソースは分けられます。"],
    learnMore: {
      label: "Terraform モジュール",
      url: "https://developer.hashicorp.com/terraform/language/modules/develop",
    },
  },
  {
    source: at(30, "4.1"),
    field: S4,
    answer: 0,
    text: "IAM の権限一覧にある storage.objects.get は何を表していますか。",
    choices: [
      { text: "一つの操作を許可する権限", note: "オブジェクトの取得に必要です。これが正解。" },
      { text: "権限の付与先となるバケットの名前", note: "特定のバケットを識別していません。" },
      { text: "認証を受けるユーザーの名前", note: "操作する主体の識別子とは違います。" },
      { text: "複数の権限をまとめたロール", note: "ロールは権限の集合です。" },
    ],
    explain:
      "IAM では操作に対応する権限を含むロールを主体に付与します。storage.objects.get はその中の一つです。",
    points: ["取得を意味する get と一覧を意味する list は別の操作です。"],
    learnMore: {
      label: "IAM のロール",
      url: "https://docs.cloud.google.com/iam/docs/roles-overview",
    },
  },
  {
    source: at(31, "1.2"),
    field: S1,
    answer: 3,
    text: "今月の費用をサービス別にグラフで見ます。Cloud Billing のレポートでグループ化の項目に何を選びますか。",
    choices: [
      { text: "ロケーション", note: "どの地域で費用が発生したかを見ます。" },
      { text: "プロジェクト", note: "案件ごとの費用を比較します。" },
      { text: "SKU", note: "個別の課金項目で分けます。" },
      { text: "サービス", note: "製品別に利用料を比較できます。これが正解。" },
    ],
    explain:
      "期間を今月にしてサービスでグループ化すると、Compute Engine や Cloud Storage ごとの金額が分かります。",
    points: ["対象を限定するのがフィルタ、比較する内訳を決めるのがグループ化です。"],
    learnMore: {
      label: "課金レポート",
      url: "https://docs.cloud.google.com/billing/docs/how-to/reports",
    },
  },
  {
    source: at(32, "4.1"),
    field: S4,
    answer: [1, 2],
    text: "開発グループは現在、テスト用と本番用の両方のバケットからファイルを読めます。テスト用のファイルは引き続き読めるようにし、本番用のファイルは読めなくするには、どの変更を組み合わせますか。 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "二つのバケットは同じプロジェクトにある",
          "グループにはプロジェクト単位でストレージ オブジェクト閲覧者ロールが付与されている",
          "他に読み取りを許可する設定はない",
        ],
      },
    },
    choices: [
      {
        text: "本番用バケットでグループに閲覧ロールを直接付ける",
        note: "本番へのアクセスが残ります。",
      },
      {
        text: "テスト用バケットでグループに同じロールを付ける",
        note: "プロジェクトの付与を外しても対象の許可を残せます。これが正解。",
      },
      {
        text: "プロジェクトでグループへの閲覧ロールを外す",
        note: "本番用にも及んでいる許可を取り除きます。これが正解。",
      },
      {
        text: "両バケットでグループにオブジェクト管理者を付ける",
        note: "操作と範囲の両方が広がります。",
      },
      {
        text: "プロジェクトの付与を残してテスト用のみにラベルを付ける",
        note: "ラベルだけでは継承した許可を絞れません。",
      },
    ],
    explain:
      "先にテスト用の直接付与が反映されたことを確認し、その後にプロジェクトから広い付与を外します。",
    points: ["狭い許可を追加しても、すでにある広い許可は消えません。"],
    learnMore: {
      label: "リソース階層とアクセス制御",
      url: "https://docs.cloud.google.com/iam/docs/resource-hierarchy-access-control",
    },
  },
  {
    source: at(33, "4.1"),
    field: S4,
    answer: 0,
    text: "社内専用のバケットで、将来ほかの担当者が誤って allUsers に権限を付けることも防ぎたい。バケットで何を有効にしますか。",
    choices: [
      { text: "公開アクセスの防止", note: "公開用の主体によるアクセスを防ぎます。これが正解。" },
      { text: "保持ポリシーのロック", note: "保存期間の短縮などを制限します。" },
      { text: "アクセスログの記録", note: "発生した操作を調べる機能です。" },
      { text: "オブジェクトの世代管理", note: "過去の世代を保持します。" },
    ],
    explain:
      "公開アクセスの防止を適用すると allUsers や allAuthenticatedUsers を使った公開を防げます。",
    points: ["社内の特定グループには引き続き必要な権限を付与できます。"],
    learnMore: {
      label: "公開アクセスの防止",
      url: "https://docs.cloud.google.com/storage/docs/public-access-prevention",
    },
  },
  {
    source: at(34, "1.1"),
    field: S1,
    answer: 2,
    text: "今後この端末で実行する gcloud コマンドの既定の操作先を dev-a から dev-b に変更します。どのコマンドを一度実行しますか。",
    choices: [
      { text: "gcloud projects describe dev-b", note: "プロジェクトの情報を表示します。" },
      { text: "gcloud projects list --filter=dev-b", note: "表示する一覧を絞ります。" },
      {
        text: "gcloud config set project dev-b",
        note: "現在の構成の既定値を更新します。これが正解。",
      },
      { text: "gcloud config set account dev-b", note: "変更する設定がアカウントになっています。" },
    ],
    explain:
      "既定のプロジェクトは構成の project プロパティで決まります。以後は別の指定がない限り dev-b が使われます。",
    points: ["1 回限りの変更ならコマンドに --project を指定できます。"],
    learnMore: {
      label: "gcloud config set",
      url: "https://docs.cloud.google.com/sdk/gcloud/reference/config/set",
    },
  },
  {
    source: at(35, "2.3"),
    field: S2,
    answer: 0,
    text: "海外の利用者にコンテンツを配信します。通信をできるだけ長く Google のグローバル ネットワークに載せたい。どのネットワーク サービス ティアを選びますか。",
    choices: [
      { text: "Premium ティア", note: "Google のバックボーンを広く使います。これが正解。" },
      { text: "Nearline クラス", note: "低頻度のデータ保存向けです。" },
      { text: "Regional クラスタ", note: "クラスタの配置範囲を表します。" },
      { text: "Standard ティア", note: "公共インターネットをより長い区間で利用します。" },
    ],
    explain:
      "Premium ティアの送信トラフィックは、利用者に近い地点まで Google のネットワークを通ります。",
    points: ["価格を優先する場合には Standard も比較します。"],
    learnMore: {
      label: "ネットワーク サービス ティア",
      url: "https://docs.cloud.google.com/network-tiers/docs/overview",
    },
  },
  {
    source: at(36, "3.4"),
    field: S3,
    answer: 1,
    text: "夜間の監視プログラムは、正常時に毎分一つの値を送ります。プログラム停止時には 0 も送られません。10 分間データが届かなかったら通知するには何を設定しますか。",
    choices: [
      {
        text: "停止時のエラーログが 10 件届いた場合の条件",
        note: "ログが出るという前提がありません。",
      },
      {
        text: "10 分間の指標の欠落を検知する条件",
        note: "データそのものが来ない状態を判定します。これが正解。",
      },
      { text: "値が 10 分間連続で 0 になる条件", note: "0 という値は届きません。" },
      { text: "直近 10 分間の最大値が 1 未満になる条件", note: "比較対象のサンプルがありません。" },
    ],
    explain:
      "通常届いていた時系列が途切れることを監視します。過去にデータがあった指標に対して欠落の期間を設定します。",
    points: ["値が 0 なのか、値を一つも受け取っていないのかを区別します。"],
    learnMore: {
      label: "指標の欠落アラート",
      url: "https://docs.cloud.google.com/monitoring/alerts/metric-absence",
    },
  },
  {
    source: at(37, "3.4"),
    field: S3,
    answer: 2,
    text: "セキュリティ部が、あるフォルダ配下の全プロジェクトの管理アクティビティ監査ログを一括で保管します。各プロジェクトでの保存も続けながら、同じログをセキュリティ部にも送るには、どこにどの種類のシンクを作成しますか。",
    stem: {
      list: {
        items: [
          "今後このフォルダに追加されるプロジェクトも自動的に対象にする",
          "転送先はセキュリティ部のログバケットで、書き込み権限は設定できる",
        ],
      },
    },
    choices: [
      {
        text: "各プロジェクトに個別のシンクを手作業で一つずつ作る",
        note: "新規プロジェクトへの対応が自動になりません。",
      },
      {
        text: "フォルダに子を含めない通常のログシンクだけを作る",
        note: "子プロジェクトのログが対象になりません。",
      },
      {
        text: "フォルダに子を含む非インターセプトの集約シンクを作る",
        note: "子の保存を妨げずに追加転送できます。これが正解。",
      },
      {
        text: "セキュリティ部の保存先プロジェクトにだけシンクを作る",
        note: "配下の送信元を対象にできません。",
      },
    ],
    explain:
      "フォルダで子のログを含める設定を有効にし、管理アクティビティをフィルタで選びます。非インターセプト型なら子の通常のルーティングも続きます。",
    points: ["収集範囲はシンクを置く階層、保存場所はシンクの宛先で決まります。"],
    learnMore: {
      label: "集約シンク",
      url: "https://docs.cloud.google.com/logging/docs/export/aggregated_sinks",
    },
  },
  {
    source: at(38, "1.1"),
    field: S1,
    answer: [1, 3],
    text: "端末には gcloud の名前付き構成 work と lab が保存されています。まず現在どの構成が有効か確認し、その後は lab を使いたいと考えています。確認と切り替えに使うサブコマンドはどれですか。 2 つ選択してください。",
    choices: [
      {
        text: "config set project lab でプロジェクト名だけを変更する",
        note: "構成全体は切り替わりません。",
      },
      {
        text: "config configurations activate lab で切り替える",
        note: "保存した構成を有効にします。これが正解。",
      },
      {
        text: "config configurations delete work で元の構成を削除する",
        note: "既存の構成を失う必要はありません。",
      },
      {
        text: "config configurations list で有効な構成を調べる",
        note: "IS_ACTIVE が現在の構成を示します。これが正解。",
      },
      {
        text: "config configurations create lab で同名の構成を作成する",
        note: "lab はすでに存在します。",
      },
    ],
    explain:
      "いずれも gcloud に続けて実行します。構成を切り替えると、保存済みのアカウントや既定のプロジェクトが一緒に切り替わります。",
    points: ["構成の名前とプロジェクト ID が同じとは限りません。"],
    learnMore: {
      label: "gcloud の構成の管理",
      url: "https://docs.cloud.google.com/sdk/docs/configurations",
    },
  },
  {
    source: at(39, "4.2"),
    field: S4,
    answer: [0, 3],
    text: "外部システムが認証に使っているサービス アカウントの鍵を定期交換します。鍵の漏えいはありません。認証を途切れさせずに新しい鍵へ移行し、古い鍵では認証できない状態にするには、どの作業が必要ですか。 2 つ選択してください。",
    choices: [
      {
        text: "新しい鍵を作って外部システムの設定を切り替える",
        note: "利用中の鍵を残して移行できます。これが正解。",
      },
      {
        text: "サービス アカウント本体を削除して同じ名前で作る",
        note: "既存の主体と権限をそのまま引き継げません。",
      },
      {
        text: "既存の秘密鍵をもう一度ダウンロードして再配布する",
        note: "同じ秘密鍵を再取得できません。",
      },
      {
        text: "新しい鍵の動作を確認してから旧鍵を無効にする",
        note: "新しい認証経路を確認してから旧鍵を止めます。これが正解。",
      },
      {
        text: "最初に古い鍵を削除してから新しい鍵を発行する",
        note: "利用可能な鍵がない時間が生じます。",
      },
    ],
    explain:
      "二つの鍵を使える移行期間を短く設けます。旧鍵を無効にした後、影響がないことを確認して削除します。",
    points: ["漏えいが疑われる場合は通常の計画交換とは緊急度が違います。"],
    learnMore: {
      label: "サービス アカウント キーの管理",
      url: "https://docs.cloud.google.com/iam/docs/keys-create-delete",
    },
  },
  {
    source: at(40, "3.1"),
    field: S3,
    answer: [1, 4],
    text: "マネージド インスタンス グループ（MIG）にあるすべての VM を、新しい起動イメージを使う VM に順次置き換えます。新しいイメージは作成済みです。既存の VM にも変更を反映するには、どの作業を組み合わせますか。 2 つ選択してください。",
    choices: [
      {
        text: "MIG の自動スケーリングの目標 CPU 使用率だけを下げる",
        note: "新しい版を指定できません。",
      },
      {
        text: "MIG で新しいテンプレートへのローリング更新を開始する",
        note: "既存の VM も順に置き換えられます。これが正解。",
      },
      {
        text: "古いテンプレートの起動イメージだけをその場で書き換える",
        note: "テンプレートは作成後に内容を変更できません。",
      },
      {
        text: "他の VM はそのままで稼働中の一台だけを手作業で更新する",
        note: "すべての VM に適用されません。",
      },
      {
        text: "新版のイメージを指定したテンプレートを新しく作成する",
        note: "既存のテンプレートは直接編集できません。これが正解。",
      },
    ],
    explain: "まず新しい構成をテンプレートとして保存し、次に更新ポリシーで既存の VM に反映します。",
    points: ["同時に停止できる台数と追加できる台数を決めてから更新します。"],
    learnMore: {
      label: "MIG の更新",
      url: "https://docs.cloud.google.com/compute/docs/instance-groups/rolling-out-updates-to-managed-instance-groups",
    },
  },
  {
    source: at(41, "3.3"),
    field: S3,
    answer: 1,
    text: "同じ VM に次の二つの静的ルートが適用されます。10.24.1.8 への通信はどうなりますか。",
    stem: {
      list: {
        items: [
          "宛先はどちらも 10.24.0.0/16 で、他に一致する経路はない",
          "経路 A は優先度 800、経路 B は優先度 1000",
          "異なる二つの次ホップは同じ種類で、どちらも利用可能",
        ],
      },
    },
    choices: [
      { text: "両方の経路を破棄する", note: "優先度の違いで一つに絞れます。" },
      {
        text: "経路 A だけを使う",
        note: "宛先が同じ場合は小さい優先度の値が優先されます。これが正解。",
      },
      { text: "経路 A と B に等しく分散する", note: "優先度がそろっていません。" },
      { text: "経路 B だけを使う", note: "1000 より 800 が優先されます。" },
    ],
    explain:
      "どちらも /16 で宛先の具体性は同じです。次に優先度の数値を比較して 800 の経路を選びます。",
    points: ["異なる範囲の静的経路であれば先に宛先の一致長を比べます。"],
    learnMore: { label: "VPC の経路選択", url: "https://docs.cloud.google.com/vpc/docs/routes" },
  },
  {
    source: at(42, "1.1"),
    field: S1,
    answer: 1,
    text: "検証フォルダのプロジェクトで VM を作成すると、外部 IP の指定だけが組織ポリシーで拒否されます。制限を維持したまま担当者が VM を作れるようにするにはどうしますか。",
    stem: {
      list: {
        items: [
          "担当者は VM の作成に必要な IAM 権限を持つ",
          "アプリは同じ VPC のデータベースとしか通信しない",
          "外部から VM への接続は不要",
        ],
      },
    },
    choices: [
      {
        text: "担当者にオーナーを付与して外部 IP 付きで作成する",
        note: "広い IAM 権限でも構成制限は残ります。",
      },
      {
        text: "外部 IP を指定せずに内部 IP だけで作成する",
        note: "通信要件を満たしたまま制約に従えます。これが正解。",
      },
      {
        text: "静的外部 IP を先に予約して VM に関連付ける",
        note: "予約済みでも外部 IP の割り当てです。",
      },
      {
        text: "受信をすべて拒否してから外部 IP 付きで作成する",
        note: "通信を拒否しても構成制限に違反します。",
      },
    ],
    explain:
      "組織ポリシーの対象は VM に外部 IP を付ける操作です。内部の通信先に到達できれば十分なので、外部 IP 自体を省けます。",
    points: ["拒否理由が構成制限なら、まず制限を満たす設計を探します。"],
    learnMore: {
      label: "Compute Engine の組織ポリシー",
      url: "https://docs.cloud.google.com/compute/docs/access/organization-policies",
    },
  },
  {
    source: at(43, "2.1"),
    field: S2,
    answer: 3,
    text: "GKE で 3 台構成のデータベースを運用します。Pod を作り直した後も各メンバーが以前と同じ名前と専用の永続ボリュームを使うには何を選びますか。",
    choices: [
      { text: "Deployment", note: "置き換え時に同じ Pod 名を維持しません。" },
      { text: "DaemonSet", note: "各ノードへの配置が目的です。" },
      { text: "ReplicaSet", note: "レプリカごとに固定の名前を与えません。" },
      { text: "StatefulSet", note: "各 Pod を番号付きの名前で管理できます。これが正解。" },
    ],
    explain:
      "StatefulSet にボリュームの要求テンプレートを設定すると、再作成したメンバーを元のボリュームに対応付けられます。",
    points: ["Pod の IP アドレスまで固定されるわけではありません。"],
    learnMore: {
      label: "StatefulSet",
      url: "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/statefulset",
    },
  },
  {
    source: at(44, "1.1"),
    field: S1,
    answer: 0,
    text: "組織内で新しい VM が作成されるたびに資産管理システムへ通知します。Cloud Asset Inventory で継続的に変更情報を Pub/Sub に送るには何を作りますか。",
    choices: [
      { text: "アセットのフィード", note: "対象の資産に関する変更を配信します。これが正解。" },
      { text: "課金の予算アラート", note: "利用料のしきい値で通知します。" },
      { text: "保存したリソース検索条件", note: "検索条件だけでは継続配信されません。" },
      { text: "一度限りの資産エクスポート", note: "指定時点の情報しか取れません。" },
    ],
    explain:
      "組織にフィードを作り、対象のリソースタイプと通知先のトピックを設定します。受信側では作成イベントを識別します。",
    points: ["現在の一覧と、これから起きる変更の通知を区別します。"],
    learnMore: {
      label: "アセットの変更通知",
      url: "https://docs.cloud.google.com/asset-inventory/docs/monitor-asset-changes",
    },
  },
  {
    source: at(45, "3.1"),
    field: S3,
    answer: 0,
    text: "Cloud Run のサービスでは、リクエストが届かない間も 2 インスタンスが起動しています。今後は時間帯を問わず、アクセスがない状態が続いたら自動で 0 台まで減らせるようにします。どの設定を変更しますか。",
    stem: {
      list: {
        items: [
          "サービスの最小インスタンス数は 2。リビジョンごとの最小値は未設定",
          "次のリクエストへの初回応答が遅くなってもよい",
        ],
      },
    },
    choices: [
      {
        text: "サービスの最小インスタンス数を 0 にする",
        note: "無通信時に 0 台まで減らせます。これが正解。",
      },
      { text: "コンテナの同時リクエスト数を 1 にする", note: "起動を維持する下限は変わりません。" },
      { text: "サービスの最大インスタンス数を 2 にする", note: "最小値が 2 のままです。" },
      { text: "新しいリビジョンの配分を 0% にする", note: "サービス全体の最小値は残ります。" },
    ],
    explain:
      "最小値が 0 なら必要に応じて起動できます。リクエストが途絶えた瞬間に必ず終了するわけではありません。",
    points: ["上限は増える台数、下限は維持する台数に影響します。"],
    learnMore: {
      label: "Cloud Run の最小インスタンス数",
      url: "https://docs.cloud.google.com/run/docs/configuring/min-instances",
    },
  },
  {
    source: at(46, "3.4"),
    field: S3,
    answer: 1,
    text: "監査用のユーザー定義ログバケットに、ログを 180 日間残したい。ログはすでにこのバケットへ送られています。どの設定を変更しますか。",
    choices: [
      { text: "ログ エクスプローラの検索期間", note: "検索範囲を変えても保存期間は変わりません。" },
      {
        text: "ログバケットの保持期間",
        note: "保存先でログを保持する日数を設定します。これが正解。",
      },
      { text: "ログシンクの転送先", note: "保存場所を変える設定です。" },
      { text: "ログビューのフィルタ", note: "閲覧できる範囲を絞ります。" },
    ],
    explain:
      "対象のログバケットに 180 日を設定します。シンクは届け先を選び、バケットが保存期間を管理します。",
    points: ["期間を延ばしてもすでに消えたログは復元できません。"],
    learnMore: { label: "ログバケット", url: "https://docs.cloud.google.com/logging/docs/buckets" },
  },
  {
    source: at(47, "1.1"),
    field: S1,
    answer: 1,
    text: "会社の Google Cloud 環境で、複数の部門フォルダを束ねる最上位のリソースはどれですか。",
    choices: [
      { text: "プロジェクト", note: "実際のサービスを使う単位です。" },
      { text: "組織リソース", note: "会社のリソース階層の根になります。これが正解。" },
      { text: "請求先アカウント", note: "費用をまとめて支払う単位です。" },
      { text: "リージョン", note: "リソースを配置する地理的な場所です。" },
    ],
    explain: "会社の組織の下に部門フォルダを置き、その下にプロジェクトを配置できます。",
    points: ["会社全体に共通する制限の適用先を決めるときに階層が役立ちます。"],
    learnMore: {
      label: "リソース階層",
      url: "https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy",
    },
  },
  {
    source: at(48, "2.2"),
    field: S2,
    answer: 3,
    text: "Pub/Sub から注文を受け取り、注文ごとに請求を 1 件登録します。同じ注文が再配信されることがあります。請求の登録漏れと二重登録の両方を防ぐには、受信アプリで保存と確認応答をどう行いますか。",
    choices: [
      {
        text: "受信のたびに新しい請求番号を発行してすべて保存する",
        note: "再配信が別の請求になります。",
      },
      {
        text: "先に確認応答してから毎回新しい ID で請求を保存する",
        note: "保存に失敗すると注文を失い、重複も検知できません。",
      },
      {
        text: "確認応答の期限を延ばし、注文 ID を照合せずに保存する",
        note: "期限の延長では重複の可能性が残ります。",
      },
      {
        text: "注文 ID に一意制約を付け、保存成功後に確認応答する",
        note: "再配信があっても同じ注文を追加できません。これが正解。",
      },
    ],
    explain:
      "同じ注文が再度届いても同じ結果になるようにします。すでに保存済みと確認できた再配信にも確認応答を返します。",
    points: ["配信の回数と、業務上の処理を確定する回数を分けます。"],
    learnMore: {
      label: "Pub/Sub のサブスクリプション",
      url: "https://docs.cloud.google.com/pubsub/docs/subscription-overview",
    },
  },
  {
    source: at(49, "3.2"),
    field: S3,
    answer: 0,
    text: "Cloud SQL で特定の時間帯だけ負荷が上がります。どの SQL 文が負荷に大きく影響したかを確認する機能はどれですか。",
    choices: [
      { text: "Query Insights", note: "クエリごとの負荷を調べられます。これが正解。" },
      { text: "Cloud Asset Inventory", note: "資産と設定の情報を検索します。" },
      { text: "Network Intelligence Center", note: "ネットワークの構成や疎通を調べます。" },
      { text: "Cloud Billing レポート", note: "費用の推移を調べます。" },
    ],
    explain:
      "Query Insights で負荷が上がった時間帯に絞り、負荷の大きいクエリから実行計画などを調べます。",
    points: ["短い処理でも繰り返し実行されると全体の負荷が増えます。"],
    learnMore: {
      label: "Cloud SQL の Query Insights",
      url: "https://docs.cloud.google.com/sql/docs/postgres/using-query-insights",
    },
  },
  {
    source: at(50, "1.1"),
    field: S1,
    answer: [3, 4],
    text: "調査グループに IAM ロールを直接付与したリソースを、Cloud Asset Inventory で一覧にします。どこまでを検索範囲とし、何を検索すればよいですか。 2 つ選択してください。",
    stem: {
      list: {
        items: [
          "組織内のすべてのフォルダとプロジェクトを調査する",
          "グループのメンバー個人への付与や、親から継承しただけの権限は含めない",
        ],
      },
    },
    choices: [
      {
        text: "リソース名にグループ名を含むものだけを調べる",
        note: "付与された主体と資産名は独立しています。",
      },
      {
        text: "個人のメールアドレスで監査ログの操作履歴を調べる",
        note: "権限が付いても未使用なら記録がありません。",
      },
      {
        text: "組織内の代表プロジェクトだけを検索対象にする",
        note: "他のプロジェクトや親が漏れます。",
      },
      {
        text: "許可ポリシーをグループのアドレスで検索する",
        note: "バインディングのメンバーを調べられます。これが正解。",
      },
      {
        text: "調査対象の組織全体を検索範囲に指定する",
        note: "配下のフォルダも含めて探せます。これが正解。",
      },
    ],
    explain:
      "組織で許可ポリシーを検索し、グループが明記された付与を抽出します。継承される範囲は付与先の階層から確認します。",
    points: ["ポリシーの検索は特定の操作が実際に成功するかの判定とは異なります。"],
    learnMore: {
      label: "IAM ポリシーの検索",
      url: "https://docs.cloud.google.com/asset-inventory/docs/search-allow-policies",
    },
  },
];
