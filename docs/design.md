# 設計書: Engineer Resume & CV Template

## 1. システム構成
- **Frontend**: React (ESM module via index.tsx)
- **Styling**: Tailwind CSS
- **Data Source**: Markdown Strings (`content/*.md.ts`)

## 2. コンポーネント設計
- **App.tsx**: メインエントリー。状態管理。
- **ResumeView.tsx**: 履歴書コンポーネント。サイドバー固定とテーブルレイアウトによるマルチページ制御を実装。
- **CVView.tsx**: 職務経歴書コンポーネント。プロジェクト単位のブロック構造を採用。

## 3. 印刷制御の仕組み
- **CSS Media Queries (`@media print`)**:
  - `position: fixed` をサイドバーに適用することで、各ページに同じサイドバーを表示。
  - **上部余白の動的確保 (Table Hack)**: 
    - メインコンテンツを `table` 構造にし、`thead` に 25mm の高さを設定した透明なセルを配置する。
    - CSSで `display: table-header-group` を指定することで、ブラウザが改ページを検知するたびに各ページの冒頭にこの `thead`（余白）を自動的に挿入する。
  - **階層的な改ページ制御 (Avoid Break)**:
    - `.block-section`（履歴書のセクション）および `.project-block`（職務経歴書の各プロジェクト）に `break-inside: avoid` を指定し、内容の途中でページが切れるのを防止。
    - 見出しタグ（h2, h3等）に `break-after: avoid` を指定し、見出しだけがページ末尾に残る現象を防止。
  - **空白ページおよびスクロールバー対策**:
    - 印刷時に `html, body` の `height: auto !important` および `min-height: 0 !important` を設定し、コンテンツ量に応じた正確な高さでドキュメントを終了させる。
    - `@media print` 下で `overflow: hidden` を適用し、スクロールバーの映り込みを物理的に遮断。

## 4. マルチページ化の工夫
- 履歴書の日付列には `w-[210px]` を指定。フォントサイズ `13px` と組み合わせることで、日本語での長期間表記が改行されたり他のコンテンツと重なったりすることを防いでいる。
- サイドバーの「作成日」を `mt-auto` に配置し、印刷時に最終ページのページ下部に収まるように調整。