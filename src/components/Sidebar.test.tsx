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
