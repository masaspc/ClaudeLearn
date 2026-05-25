# Claude Learn サイト 実装計画

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Claude Code の全機能を日本語で学べる静的チュートリアルサイトを Next.js + GitHub Pages で構築する。

**Architecture:** Next.js 14 App Router を `output: 'export'` で静的生成。コンテンツは MDX ファイルとしてリポジトリ内で管理し、next-mdx-remote でレンダリング。GitHub Actions で main push 時に `gh-pages` ブランチへ自動デプロイ。

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS v3, @tailwindcss/typography, next-mdx-remote v5, gray-matter, Jest, React Testing Library

---

## ファイルマップ

| ファイル | 役割 |
|---------|------|
| `next.config.js` | static export・basePath・trailingSlash 設定 |
| `tailwind.config.ts` | Tailwind コンテンツパス・typography プラグイン |
| `jest.config.js` | Jest + Next.js preset 設定 |
| `jest.setup.js` | @testing-library/jest-dom のセットアップ |
| `src/lib/content.ts` | MDX 読み込み・カリキュラムメタデータ生成 |
| `src/lib/content.test.ts` | content.ts のユニットテスト |
| `src/lib/__fixtures__/chapters/01-intro/_meta.json` | テスト用フィクスチャ |
| `src/lib/__fixtures__/chapters/01-intro/01-test.mdx` | テスト用フィクスチャ |
| `src/lib/__fixtures__/chapters/01-intro/02-test.mdx` | テスト用フィクスチャ |
| `src/app/layout.tsx` | 共通レイアウト（ヘッダー） |
| `src/app/globals.css` | グローバル CSS |
| `src/app/page.tsx` | ホームページ（ヒーロー） |
| `src/app/learn/[chapter]/[lesson]/page.tsx` | レッスンページ |
| `src/components/Sidebar.tsx` | サイドバー（チャプター・レッスン一覧） |
| `src/components/Sidebar.test.tsx` | Sidebar のコンポーネントテスト |
| `src/components/OSTab.tsx` | Windows/macOS タブ切り替えコンポーネント |
| `src/components/OSTab.test.tsx` | OSTab のコンポーネントテスト |
| `src/components/LessonContent.tsx` | MDX レンダリングラッパー |
| `content/chapters/01-intro/_meta.json` | Chapter 1 メタデータ |
| `content/chapters/01-intro/01-what-is-claude-code.mdx` | 1-1: Claude Code とは |
| `content/chapters/01-intro/02-install.mdx` | 1-2: インストール |
| `content/chapters/01-intro/03-setup.mdx` | 1-3: セットアップ |
| `content/chapters/01-intro/04-first-command.mdx` | 1-4: はじめてのコマンド |
| `.github/workflows/deploy.yml` | GitHub Actions 自動デプロイ |

---

### Task 1: プロジェクトの初期化

**Files:**
- Create: `package.json`, `next.config.js`, `tailwind.config.ts`, `tsconfig.json`
- Create: `jest.config.js`, `jest.setup.js`
- Modify: `.gitignore`

- [ ] **Step 1: Next.js プロジェクトを作成する**

```bash
cd C:/VSCode/ClaudeLearn
npx create-next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*" --no-eslint
```

質問が出た場合はすべて Enter（デフォルト）で進める。

- [ ] **Step 2: 追加の依存パッケージをインストールする**

```bash
npm install next-mdx-remote gray-matter
npm install --save-dev @tailwindcss/typography @testing-library/react @testing-library/jest-dom jest jest-environment-jsdom
```

- [ ] **Step 3: `next.config.js` を静的エクスポート設定に書き換える**

```js
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
```

- [ ] **Step 4: `tailwind.config.ts` を typography プラグイン付きに更新する**

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config
```

- [ ] **Step 5: `jest.config.js` を作成する**

```js
// jest.config.js
const nextJest = require('next/jest')

const createJestConfig = nextJest({ dir: './' })

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
}

module.exports = createJestConfig(customJestConfig)
```

- [ ] **Step 6: `jest.setup.js` を作成する**

```js
// jest.setup.js
import '@testing-library/jest-dom'
```

- [ ] **Step 7: `package.json` の scripts に test を追加する**

`package.json` の "scripts" セクションに `"test": "jest"` が含まれていない場合は追加する：

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "test": "jest"
  }
}
```

- [ ] **Step 8: `.gitignore` に除外設定を追記する**

`.gitignore` の末尾に追記：

```
# Next.js static export output
out/

# Superpowers brainstorm files
.superpowers/
```

- [ ] **Step 9: コミットする**

```bash
git add -A
git commit -m "feat: initialize Next.js project with Tailwind, MDX, and test setup"
```

---

### Task 2: コンテンツライブラリ（src/lib/content.ts）

**Files:**
- Create: `src/lib/content.ts`
- Create: `src/lib/content.test.ts`
- Create: `src/lib/__fixtures__/chapters/01-intro/_meta.json`
- Create: `src/lib/__fixtures__/chapters/01-intro/01-test.mdx`
- Create: `src/lib/__fixtures__/chapters/01-intro/02-test.mdx`

- [ ] **Step 1: テスト用フィクスチャを作成する**

Windows PowerShell:
```powershell
New-Item -ItemType Directory -Force "src/lib/__fixtures__/chapters/01-intro"
```

`src/lib/__fixtures__/chapters/01-intro/_meta.json`:
```json
{
  "title": "テストチャプター"
}
```

`src/lib/__fixtures__/chapters/01-intro/01-test.mdx`:
```mdx
---
title: "テストレッスン1"
order: 1
---

# テストレッスン1

これはテスト用のレッスンです。
```

`src/lib/__fixtures__/chapters/01-intro/02-test.mdx`:
```mdx
---
title: "テストレッスン2"
order: 2
---

# テストレッスン2

これはテスト用のレッスン2です。
```

- [ ] **Step 2: テストを書く**

`src/lib/content.test.ts`:
```typescript
import path from 'path'
import { getAllChapters, getLesson } from './content'

const FIXTURE_DIR = path.join(__dirname, '__fixtures__', 'chapters')

describe('getAllChapters', () => {
  it('フィクスチャからチャプター一覧を返す', () => {
    const chapters = getAllChapters(FIXTURE_DIR)
    expect(chapters).toHaveLength(1)
    expect(chapters[0].slug).toBe('01-intro')
    expect(chapters[0].title).toBe('テストチャプター')
    expect(chapters[0].lessons).toHaveLength(2)
    expect(chapters[0].lessons[0].slug).toBe('01-test')
    expect(chapters[0].lessons[0].title).toBe('テストレッスン1')
  })

  it('レッスンが order で昇順にソートされている', () => {
    const chapters = getAllChapters(FIXTURE_DIR)
    const lessons = chapters[0].lessons
    expect(lessons[0].order).toBeLessThan(lessons[1].order)
  })
})

describe('getLesson', () => {
  it('指定したレッスンのコンテンツとメタを返す', () => {
    const result = getLesson('01-intro', '01-test', FIXTURE_DIR)
    expect(result.meta.title).toBe('テストレッスン1')
    expect(result.content).toContain('テストレッスン1')
  })

  it('最初のレッスンは prev が null、next が次のレッスン', () => {
    const result = getLesson('01-intro', '01-test', FIXTURE_DIR)
    expect(result.prev).toBeNull()
    expect(result.next?.slug).toBe('02-test')
  })

  it('最後のレッスンは next が null、prev が前のレッスン', () => {
    const result = getLesson('01-intro', '02-test', FIXTURE_DIR)
    expect(result.next).toBeNull()
    expect(result.prev?.slug).toBe('01-test')
  })
})
```

- [ ] **Step 3: テストを実行して失敗することを確認する**

```bash
npm test -- content.test
```

期待出力: `Cannot find module './content'`

- [ ] **Step 4: `src/lib/content.ts` を実装する**

```typescript
// src/lib/content.ts
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export interface LessonMeta {
  title: string
  order: number
  slug: string
  chapterSlug: string
}

export interface Chapter {
  slug: string
  title: string
  lessons: LessonMeta[]
}

export interface LessonData {
  meta: LessonMeta
  content: string
  prev: LessonMeta | null
  next: LessonMeta | null
}

const DEFAULT_CONTENT_DIR = path.join(process.cwd(), 'content', 'chapters')

export function getAllChapters(contentDir = DEFAULT_CONTENT_DIR): Chapter[] {
  const chapterDirs = fs
    .readdirSync(contentDir)
    .filter((name) => fs.statSync(path.join(contentDir, name)).isDirectory())
    .sort()

  return chapterDirs.map((chapterSlug) => {
    const chapterDir = path.join(contentDir, chapterSlug)
    const metaPath = path.join(chapterDir, '_meta.json')
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8')) as { title: string }

    const lessons: LessonMeta[] = fs
      .readdirSync(chapterDir)
      .filter((f) => f.endsWith('.mdx'))
      .map((filename) => {
        const lessonSlug = filename.replace('.mdx', '')
        const filePath = path.join(chapterDir, filename)
        const { data } = matter(fs.readFileSync(filePath, 'utf-8'))
        return {
          title: data.title as string,
          order: data.order as number,
          slug: lessonSlug,
          chapterSlug,
        }
      })
      .sort((a, b) => a.order - b.order)

    return { slug: chapterSlug, title: meta.title, lessons }
  })
}

export function getLesson(
  chapterSlug: string,
  lessonSlug: string,
  contentDir = DEFAULT_CONTENT_DIR
): LessonData {
  const filePath = path.join(contentDir, chapterSlug, `${lessonSlug}.mdx`)
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)

  const chapters = getAllChapters(contentDir)
  const allLessons = chapters.flatMap((c) => c.lessons)
  const idx = allLessons.findIndex(
    (l) => l.chapterSlug === chapterSlug && l.slug === lessonSlug
  )

  return {
    meta: {
      title: data.title as string,
      order: data.order as number,
      slug: lessonSlug,
      chapterSlug,
    },
    content,
    prev: idx > 0 ? allLessons[idx - 1] : null,
    next: idx < allLessons.length - 1 ? allLessons[idx + 1] : null,
  }
}
```

- [ ] **Step 5: テストを実行して通ることを確認する**

```bash
npm test -- content.test
```

期待出力: 全テスト PASS

- [ ] **Step 6: コミットする**

```bash
git add src/lib/
git commit -m "feat: add content library with getAllChapters and getLesson"
```

---

### Task 3: サンプルコンテンツ（Chapter 1）

**Files:**
- Create: `content/chapters/01-intro/_meta.json`
- Create: `content/chapters/01-intro/01-what-is-claude-code.mdx`
- Create: `content/chapters/01-intro/02-install.mdx`
- Create: `content/chapters/01-intro/03-setup.mdx`
- Create: `content/chapters/01-intro/04-first-command.mdx`

- [ ] **Step 1: Chapter 1 のディレクトリとメタデータを作成する**

```powershell
New-Item -ItemType Directory -Force "content/chapters/01-intro"
```

`content/chapters/01-intro/_meta.json`:
```json
{
  "title": "Claude Code とは"
}
```

- [ ] **Step 2: Lesson 1-1 を作成する**

`content/chapters/01-intro/01-what-is-claude-code.mdx`:
```mdx
---
title: "Claude Code とは？"
order: 1
---

# Claude Code とは？

Claude Code は、Anthropic が開発した AI を使ったコマンドラインツール（CLI）です。ターミナルから自然言語でコードの生成・編集・デバッグ・説明などをリクエストできます。

## 特徴

- **自然言語でコードを操作** — 「この関数をリファクタリングして」「テストを書いて」など日本語で指示できます
- **ファイルシステムへの直接アクセス** — プロジェクト内のファイルを読み書きできます
- **ターミナルコマンドの実行** — `git` や `npm` などのコマンドも代わりに実行できます
- **コンテキストを保持した対話** — 会話の流れを保ちながら複数のタスクをこなせます

## 何ができるか

| できること | 例 |
|-----------|-----|
| コード生成 | 「ログイン画面のコンポーネントを作って」 |
| バグ修正 | 「このエラーを直して」 |
| コード説明 | 「この関数が何をしているか説明して」 |
| リファクタリング | 「このコードをより読みやすくして」 |
| テスト作成 | 「この関数のテストを書いて」 |
| Git 操作 | 「変更をコミットして」 |

次のレッスンでは Claude Code のインストール方法を学びます。
```

- [ ] **Step 3: Lesson 1-2 を作成する**

`content/chapters/01-intro/02-install.mdx`:
```mdx
---
title: "インストール方法"
order: 2
---

# インストール方法

Claude Code は npm を使ってインストールします。

## 前提条件

- Node.js 18 以上
- npm（Node.js に同梱）

Node.js のバージョンを確認：

<OSTab
  windows={`node --version\n# v20.0.0 以上であればOK`}
  mac={`node --version\n# v20.0.0 以上であればOK`}
/>

## インストール

<OSTab
  windows={`npm install -g @anthropic-ai/claude-code`}
  mac={`npm install -g @anthropic-ai/claude-code`}
/>

インストール確認：

<OSTab
  windows={`claude --version`}
  mac={`claude --version`}
/>

## よくあるエラー

**権限エラー（Windows）**

PowerShell を管理者として実行してから再度インストールしてください。

**権限エラー（macOS）**

```bash
sudo npm install -g @anthropic-ai/claude-code
```

または `nvm` を使って Node.js を管理することをお勧めします。
```

- [ ] **Step 4: Lesson 1-3 を作成する**

`content/chapters/01-intro/03-setup.mdx`:
```mdx
---
title: "初回セットアップ"
order: 3
---

# 初回セットアップ

インストール後、API キーを設定します。

## Anthropic API キーの取得

1. Anthropic Console（https://console.anthropic.com）にアクセス
2. アカウントを作成またはログイン
3. **API Keys** ページで新しいキーを作成
4. キーをコピーして安全な場所に保存

## Claude Code の起動

プロジェクトのディレクトリで `claude` を実行します。

<OSTab
  windows={`cd C:\Users\あなたのユーザー名\projects\my-project\nclaude`}
  mac={`cd ~/projects/my-project\nclaude`}
/>

初回起動時に API キーの入力を求められます。先ほどコピーしたキーを貼り付けてください。

## セットアップ確認

API キーが正しく設定されると、対話型プロンプトが表示されます：

```
✓ Connected to Claude
>
```

この画面が表示されれば準備完了です。`Ctrl+C` で終了できます。
```

- [ ] **Step 5: Lesson 1-4 を作成する**

`content/chapters/01-intro/04-first-command.mdx`:
```mdx
---
title: "はじめてのコマンド"
order: 4
---

# はじめてのコマンド

Claude Code を起動して、最初の指示を出してみましょう。

## 練習用プロジェクトを準備する

<OSTab
  windows={`mkdir C:\Users\あなたのユーザー名\projects\claude-practice\ncd C:\Users\あなたのユーザー名\projects\claude-practice\nclaude`}
  mac={`mkdir ~/projects/claude-practice\ncd ~/projects/claude-practice\nclaude`}
/>

## はじめての指示を出す

Claude Code が起動したら、日本語で話しかけてみましょう：

```
> hello.txt というファイルを作って、「はじめての Claude Code」と書いてください
```

Claude Code がファイルを作成する様子が表示されます。完了したら確認してみましょう：

<OSTab
  windows={`type hello.txt`}
  mac={`cat hello.txt`}
/>

**おめでとうございます！** 初めての Claude Code 操作ができました。

## 次のステップ

Chapter 2 では、プロンプトの効果的な書き方や、さまざまなファイル操作の方法を学びます。
```

- [ ] **Step 6: コミットする**

```bash
git add content/
git commit -m "feat: add Chapter 1 sample content (4 lessons)"
```

---

### Task 4: Sidebar コンポーネント

**Files:**
- Create: `src/components/Sidebar.tsx`
- Create: `src/components/Sidebar.test.tsx`

- [ ] **Step 1: テストを書く**

`src/components/Sidebar.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { Sidebar } from './Sidebar'
import type { Chapter } from '@/lib/content'

const mockChapters: Chapter[] = [
  {
    slug: '01-intro',
    title: 'Claude Code とは',
    lessons: [
      { title: 'Claude Code とは？', order: 1, slug: '01-what-is-claude-code', chapterSlug: '01-intro' },
      { title: 'インストール方法', order: 2, slug: '02-install', chapterSlug: '01-intro' },
    ],
  },
]

describe('Sidebar', () => {
  it('チャプタータイトルを表示する', () => {
    render(
      <Sidebar
        chapters={mockChapters}
        currentChapter="01-intro"
        currentLesson="01-what-is-claude-code"
      />
    )
    expect(screen.getByText('Claude Code とは')).toBeInTheDocument()
  })

  it('レッスン一覧を表示する', () => {
    render(
      <Sidebar
        chapters={mockChapters}
        currentChapter="01-intro"
        currentLesson="01-what-is-claude-code"
      />
    )
    expect(screen.getByText('Claude Code とは？')).toBeInTheDocument()
    expect(screen.getByText('インストール方法')).toBeInTheDocument()
  })

  it('現在のレッスンリンクにアクティブクラスが付く', () => {
    render(
      <Sidebar
        chapters={mockChapters}
        currentChapter="01-intro"
        currentLesson="01-what-is-claude-code"
      />
    )
    const activeLink = screen.getByText('Claude Code とは？').closest('a')
    expect(activeLink).toHaveClass('bg-indigo-100')
  })
})
```

- [ ] **Step 2: テストを実行して失敗することを確認する**

```bash
npm test -- Sidebar.test
```

期待出力: `Cannot find module './Sidebar'`

- [ ] **Step 3: `src/components/Sidebar.tsx` を実装する**

```tsx
// src/components/Sidebar.tsx
import Link from 'next/link'
import type { Chapter } from '@/lib/content'

interface SidebarProps {
  chapters: Chapter[]
  currentChapter: string
  currentLesson: string
}

export function Sidebar({ chapters, currentChapter, currentLesson }: SidebarProps) {
  return (
    <nav className="w-64 flex-shrink-0 border-r border-gray-200 bg-gray-50 overflow-y-auto">
      <div className="p-4">
        {chapters.map((chapter) => (
          <div key={chapter.slug} className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2 px-3">
              {chapter.title}
            </p>
            <ul className="space-y-1">
              {chapter.lessons.map((lesson) => {
                const isActive =
                  chapter.slug === currentChapter && lesson.slug === currentLesson
                return (
                  <li key={lesson.slug}>
                    <Link
                      href={`/learn/${chapter.slug}/${lesson.slug}`}
                      className={`block rounded px-3 py-1.5 text-sm ${
                        isActive
                          ? 'bg-indigo-100 text-indigo-700 font-semibold'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {lesson.title}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  )
}
```

- [ ] **Step 4: テストを実行して通ることを確認する**

```bash
npm test -- Sidebar.test
```

期待出力: 全テスト PASS

- [ ] **Step 5: コミットする**

```bash
git add src/components/Sidebar.tsx src/components/Sidebar.test.tsx
git commit -m "feat: add Sidebar component"
```

---

### Task 5: OSTab コンポーネント

**Files:**
- Create: `src/components/OSTab.tsx`
- Create: `src/components/OSTab.test.tsx`

- [ ] **Step 1: テストを書く**

`src/components/OSTab.test.tsx`:
```tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { OSTab } from './OSTab'

describe('OSTab', () => {
  it('デフォルトで Windows の内容を表示する', () => {
    render(<OSTab windows="windows-content" mac="mac-content" />)
    expect(screen.getByText('windows-content')).toBeInTheDocument()
    expect(screen.queryByText('mac-content')).not.toBeInTheDocument()
  })

  it('macOS タブをクリックすると mac の内容を表示する', () => {
    render(<OSTab windows="windows-content" mac="mac-content" />)
    fireEvent.click(screen.getByText('macOS'))
    expect(screen.getByText('mac-content')).toBeInTheDocument()
    expect(screen.queryByText('windows-content')).not.toBeInTheDocument()
  })

  it('Windows タブに戻ると windows の内容を表示する', () => {
    render(<OSTab windows="windows-content" mac="mac-content" />)
    fireEvent.click(screen.getByText('macOS'))
    fireEvent.click(screen.getByText('Windows'))
    expect(screen.getByText('windows-content')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: テストを実行して失敗することを確認する**

```bash
npm test -- OSTab.test
```

期待出力: `Cannot find module './OSTab'`

- [ ] **Step 3: `src/components/OSTab.tsx` を実装する**

```tsx
// src/components/OSTab.tsx
'use client'

import { useState } from 'react'

interface OSTabProps {
  windows: string
  mac: string
}

export function OSTab({ windows, mac }: OSTabProps) {
  const [os, setOs] = useState<'windows' | 'mac'>('windows')

  return (
    <div className="my-4 rounded-lg border border-gray-200 overflow-hidden not-prose">
      <div className="flex border-b border-gray-200 bg-gray-50">
        <button
          onClick={() => setOs('windows')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            os === 'windows'
              ? 'border-b-2 border-indigo-600 text-indigo-600 bg-white'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Windows
        </button>
        <button
          onClick={() => setOs('mac')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            os === 'mac'
              ? 'border-b-2 border-indigo-600 text-indigo-600 bg-white'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          macOS
        </button>
      </div>
      <pre className="bg-gray-900 text-gray-100 p-4 overflow-x-auto text-sm m-0">
        <code>{os === 'windows' ? windows : mac}</code>
      </pre>
    </div>
  )
}
```

- [ ] **Step 4: テストを実行して通ることを確認する**

```bash
npm test -- OSTab.test
```

期待出力: 全テスト PASS

- [ ] **Step 5: コミットする**

```bash
git add src/components/OSTab.tsx src/components/OSTab.test.tsx
git commit -m "feat: add OSTab component for Windows/macOS code switching"
```

---

### Task 6: 共通レイアウトとホームページ

**Files:**
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: `src/app/globals.css` をシンプルな内容に置き換える**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- [ ] **Step 2: `src/app/layout.tsx` を更新する**

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Claude Code マスターガイド',
  description: 'Claude Code の全機能をゼロから学べる日本語チュートリアル',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className={inter.className}>
        <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-4 h-14 flex items-center">
            <Link href="/" className="font-bold text-indigo-700 text-lg">
              Claude Code マスターガイド
            </Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  )
}
```

- [ ] **Step 3: `src/app/page.tsx` をホームページに書き換える**

```tsx
// src/app/page.tsx
import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[calc(100vh-56px)] px-4 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-4">
        Claude Code 完全ガイド
      </p>
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
        AI と一緒に開発する<br />はじめの一歩
      </h1>
      <p className="text-lg text-gray-500 mb-8">
        ゼロから学べる日本語チュートリアル
      </p>
      <Link
        href="/learn/01-intro/01-what-is-claude-code"
        className="inline-block bg-indigo-600 text-white font-bold px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
      >
        学習を始める →
      </Link>
    </main>
  )
}
```

- [ ] **Step 4: 開発サーバーでホームページを確認する**

```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開いてホームページが正しく表示されることを確認する：
- ヘッダーにサイト名が表示される
- ヒーローのキャッチコピーが表示される
- 「学習を始める」ボタンが表示される

確認後 `Ctrl+C` でサーバーを停止する。

- [ ] **Step 5: コミットする**

```bash
git add src/app/layout.tsx src/app/globals.css src/app/page.tsx
git commit -m "feat: add app layout and homepage"
```

---

### Task 7: レッスンページ

**Files:**
- Create: `src/components/LessonContent.tsx`
- Create: `src/app/learn/[chapter]/[lesson]/page.tsx`

- [ ] **Step 1: `src/components/LessonContent.tsx` を作成する**

```tsx
// src/components/LessonContent.tsx
import { MDXRemote } from 'next-mdx-remote/rsc'
import { OSTab } from './OSTab'

const components = {
  OSTab,
}

interface LessonContentProps {
  source: string
}

export function LessonContent({ source }: LessonContentProps) {
  return (
    <div className="prose prose-indigo max-w-none">
      <MDXRemote source={source} components={components} />
    </div>
  )
}
```

- [ ] **Step 2: レッスンページのディレクトリを作成する**

Windows PowerShell（ブラケット付きディレクトリは引用符が必要）:
```powershell
New-Item -ItemType Directory -Force "src/app/learn/[chapter]/[lesson]"
```

macOS / Linux:
```bash
mkdir -p "src/app/learn/[chapter]/[lesson]"
```

- [ ] **Step 3: `src/app/learn/[chapter]/[lesson]/page.tsx` を作成する**

```tsx
// src/app/learn/[chapter]/[lesson]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllChapters, getLesson, type LessonData } from '@/lib/content'
import { Sidebar } from '@/components/Sidebar'
import { LessonContent } from '@/components/LessonContent'

interface PageProps {
  params: {
    chapter: string
    lesson: string
  }
}

export function generateStaticParams() {
  const chapters = getAllChapters()
  return chapters.flatMap((chapter) =>
    chapter.lessons.map((lesson) => ({
      chapter: chapter.slug,
      lesson: lesson.slug,
    }))
  )
}

export function generateMetadata({ params }: PageProps) {
  try {
    const { meta } = getLesson(params.chapter, params.lesson)
    return { title: `${meta.title} | Claude Code マスターガイド` }
  } catch {
    return { title: 'Claude Code マスターガイド' }
  }
}

export default function LessonPage({ params }: PageProps) {
  let lessonData: LessonData

  try {
    lessonData = getLesson(params.chapter, params.lesson)
  } catch {
    return notFound()
  }

  const { meta, content, prev, next } = lessonData
  const chapters = getAllChapters()
  const chapterTitle = chapters.find((c) => c.slug === params.chapter)?.title ?? ''

  return (
    <div className="flex min-h-[calc(100vh-56px)]">
      <Sidebar
        chapters={chapters}
        currentChapter={params.chapter}
        currentLesson={params.lesson}
      />
      <main className="flex-1 overflow-y-auto p-8 max-w-3xl">
        <p className="text-xs text-indigo-500 uppercase tracking-wider mb-2">
          {chapterTitle}
        </p>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">{meta.title}</h1>
        <LessonContent source={content} />
        <div className="flex justify-between mt-12 pt-6 border-t border-gray-200">
          {prev ? (
            <Link
              href={`/learn/${prev.chapterSlug}/${prev.slug}`}
              className="text-sm text-indigo-600 hover:underline"
            >
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/learn/${next.chapterSlug}/${next.slug}`}
              className="text-sm text-indigo-600 hover:underline"
            >
              {next.title} →
            </Link>
          ) : (
            <span />
          )}
        </div>
      </main>
    </div>
  )
}
```

- [ ] **Step 4: 開発サーバーでレッスンページを確認する**

```bash
npm run dev
```

ブラウザで `http://localhost:3000/learn/01-intro/01-what-is-claude-code` にアクセスして確認：
- サイドバーにチャプター・レッスン一覧が表示される
- 現在のレッスンがハイライトされている
- 本文テキストが表示される
- 「次へ →」リンクが表示される

`Ctrl+C` でサーバーを停止する。

- [ ] **Step 5: ビルドが通ることを確認する**

```bash
npm run build
```

期待出力: `out/` ディレクトリが生成され、エラーなく完了

- [ ] **Step 6: コミットする**

```bash
git add src/components/LessonContent.tsx src/app/learn/
git commit -m "feat: add lesson page with MDX rendering, sidebar, and navigation"
```

---

### Task 8: GitHub Actions デプロイ設定

**Files:**
- Create: `.github/workflows/deploy.yml`

- [ ] **Step 1: `.github/workflows/` ディレクトリを作成する**

```powershell
New-Item -ItemType Directory -Force ".github/workflows"
```

- [ ] **Step 2: `deploy.yml` を作成する**

`.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test -- --passWithNoTests

      - name: Build
        run: npm run build
        env:
          NEXT_PUBLIC_BASE_PATH: /${{ github.event.repository.name }}

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out
```

**注:** `basePath` はリポジトリ名から自動取得します。リポジトリ名が `ClaudeLearn` であれば `basePath` は `/ClaudeLearn` になります。カスタムドメインを使う場合は `NEXT_PUBLIC_BASE_PATH: ''` に変更してください。

- [ ] **Step 3: コミットして GitHub にプッシュする**

```bash
git add .github/
git commit -m "feat: add GitHub Actions workflow for automated deployment"
```

GitHub にリポジトリを作成してプッシュ（`<あなたのユーザー名>` を実際のユーザー名に置き換える）：

```bash
git remote add origin https://github.com/<あなたのユーザー名>/ClaudeLearn.git
git branch -M main
git push -u origin main
```

- [ ] **Step 4: GitHub Pages の設定を有効化する**

1. GitHub のリポジトリページで **Settings → Pages** を開く
2. **Source** を `Deploy from a branch` → ブランチ: `gh-pages` / フォルダ: `/ (root)` に設定して Save
3. **Actions** タブで Deploy ワークフローが成功していることを確認する（初回 push から数分かかる）
4. `https://<あなたのユーザー名>.github.io/ClaudeLearn/` にアクセスしてサイトを確認する
