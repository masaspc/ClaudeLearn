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
