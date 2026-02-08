/**
 * 自分の職務経歴を記述するファイルです。
 * cv.md.tsファイルを作成して、変数名をcvExampleMarkdown→cvMarkdownにします。
 */
export const cvExampleMarkdown = `
# 職務経歴書

## Sidebar
### プロファイル
- 氏名: 山田 太郎
- カナ: やまだ たろう
- 英語: Taro Yamada

## Main
### 職務要約
10年以上のバックエンド開発経験を持ち、主にGoとTypeScriptを用いたマイクロサービスアーキテクチャの設計・実装を得意としています。

### 職務経歴詳細
#### [2020年1月 〜 現在] グローバル・テクノロジー株式会社 | ECサイト基盤のマイクロサービス移行
既存のモノリスなECサイトをマイクロサービスアーキテクチャへ段階的に移行するプロジェクト。

- GoとgRPCを採用し、決済・在庫管理サービスを切り出し。
- KubernetesをベースにCI/CDパイプラインを構築。

#### [2018年4月 〜 2019年12月] グローバル・テクノロジー株式会社 | リアルタイム分析基盤
Apache Kafkaを用いたストリーミングパイプラインの設計を担当。

---

### 資格・テクニカルスキル
- **資格**: 応用情報技術者, AWS SAP, TOEIC 850
- **Backend**: Go, Node.js, Spring Boot
- **Infrastructure**: AWS, Kubernetes, Terraform
- **Database**: PostgreSQL, Redis, BigQuery

### その他・特記事項
- 2022年: TechConf Japan 登壇「Goによる分散トレーシング」
- 2021年: OSSライブラリ「CoolCache」作成
`;
