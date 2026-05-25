# Claude Learn サイト Chapter 2〜8 設計ドキュメント

**作成日:** 2026-05-25  
**ステータス:** 承認済み

---

## 概要

既存の Chapter 1（4レッスン）に続き、Chapter 2〜8 の計30レッスンを MDX ファイルとして追加する。インフラ（Next.js・コンポーネント・デプロイ）は実装済みのため、コンテンツ作成のみが対象。

---

## 方針

| 章タイプ | 対象章 | コンテンツスタイル |
|---------|--------|-----------------|
| 入門〜中級 | Chapter 2・3・4・5 | 概念説明＋コマンド例（Chapter 1 と同レベル） |
| 上級 | Chapter 6・7・8 | より実践的・ハンズオン形式 |

---

## チャプター・レッスン一覧

### Chapter 2: 基本的な使い方（4レッスン）

ディレクトリ: `content/chapters/02-basics/`

| ファイル名 | タイトル | order |
|-----------|--------|-------|
| `01-prompts.mdx` | 効果的なプロンプトの書き方 | 1 |
| `02-file-operations.mdx` | ファイルを読む・書く・編集する | 2 |
| `03-code-generation.mdx` | コードを生成する | 3 |
| `04-error-fixing.mdx` | エラーを修正する | 4 |

`_meta.json`: `{"title": "基本的な使い方"}`

### Chapter 3: ツール活用（5レッスン）

ディレクトリ: `content/chapters/03-tools/`

| ファイル名 | タイトル | order |
|-----------|--------|-------|
| `01-bash.mdx` | Bash コマンドを実行する | 1 |
| `02-glob-grep.mdx` | ファイルを検索する（Glob・Grep） | 2 |
| `03-read-edit.mdx` | ファイルを読み書きする（Read・Edit） | 3 |
| `04-web.mdx` | Web 情報を取得する（WebSearch・WebFetch） | 4 |
| `05-permissions.mdx` | ツール許可設定とセキュリティ | 5 |

`_meta.json`: `{"title": "ツール活用"}`

### Chapter 4: Git・プロジェクト管理（4レッスン）

ディレクトリ: `content/chapters/04-git/`

| ファイル名 | タイトル | order |
|-----------|--------|-------|
| `01-git-basics.mdx` | Git 操作を自動化する | 1 |
| `02-commit-pr.mdx` | コミットと PR を作成する | 2 |
| `03-claude-md.mdx` | CLAUDE.md でプロジェクトを設定する | 3 |
| `04-best-practices.mdx` | プロジェクト設定のベストプラクティス | 4 |

`_meta.json`: `{"title": "Git・プロジェクト管理"}`

### Chapter 5: スキル・カスタマイズ（4レッスン）

ディレクトリ: `content/chapters/05-customization/`

| ファイル名 | タイトル | order |
|-----------|--------|-------|
| `01-slash-commands.mdx` | スラッシュコマンドを使う | 1 |
| `02-custom-skills.mdx` | カスタムスキルを作る | 2 |
| `03-hooks.mdx` | Hooks で自動化する | 3 |
| `04-mcp.mdx` | MCP サーバーを連携する | 4 |

`_meta.json`: `{"title": "スキル・カスタマイズ"}`

### Chapter 6: Agent・並列処理（4レッスン）

ディレクトリ: `content/chapters/06-agents/`

| ファイル名 | タイトル | order |
|-----------|--------|-------|
| `01-agent-concept.mdx` | サブエージェントの概念と仕組み | 1 |
| `02-agent-tool.mdx` | Agent ツールを使う | 2 |
| `03-parallel.mdx` | 並列タスクを実行する | 3 |
| `04-patterns.mdx` | エージェント連携パターン | 4 |

`_meta.json`: `{"title": "Agent・並列処理"}`

### Chapter 7: 実践・ユースケース（5レッスン）

ディレクトリ: `content/chapters/07-usecases/`

| ファイル名 | タイトル | order |
|-----------|--------|-------|
| `01-webapp.mdx` | Web アプリを一緒に作る | 1 |
| `02-testing.mdx` | テストを自動化する | 2 |
| `03-docs.mdx` | ドキュメントを自動生成する | 3 |
| `04-code-review.mdx` | コードレビューを自動化する | 4 |
| `05-workflow.mdx` | 実践ワークフローの設計 | 5 |

`_meta.json`: `{"title": "実践・ユースケース"}`

### Chapter 8: 上級設定・最適化（4レッスン）

ディレクトリ: `content/chapters/08-advanced/`

| ファイル名 | タイトル | order |
|-----------|--------|-------|
| `01-context.mdx` | コンテキストを効率的に管理する | 1 |
| `02-cost.mdx` | コストを最適化する | 2 |
| `03-team.mdx` | チームで Claude Code を活用する | 3 |
| `04-troubleshooting.mdx` | トラブルシューティング | 4 |

`_meta.json`: `{"title": "上級設定・最適化"}`

---

## MDX ファイル仕様

### フロントマター

```yaml
---
title: "レッスンタイトル"
order: 1
---
```

### OSTab の使用方法

OS差異がある場合のみ使用。文字列属性（template literal 禁止）：

```mdx
<OSTab
  windows="windows-specific-command"
  mac="mac-specific-command"
/>
```

複数行は `\n` を使用（OSTab が自動変換）：

```mdx
<OSTab
  windows="line1\nline2"
  mac="line1\nline2"
/>
```

### コンテンツ品質基準

- 各レッスンは 300〜800 字程度
- 見出し（## H2）で論理的にセクション分割
- 具体的なコマンド例・コードブロックを含む
- 入門〜中級（Ch.2〜5）：概念説明 → コマンド例 → ポイントまとめ
- 上級（Ch.6〜8）：シナリオ → ステップバイステップ手順 → 応用例

---

## 実装方針

- 各チャプターは独立したコンテンツなのでサブエージェントで並列作成可能
- インフラ変更不要（`getAllChapters` は `content/chapters/` を自動スキャン）
- 全チャプター追加後に `npm run build` で動作確認、コミット・デプロイ
