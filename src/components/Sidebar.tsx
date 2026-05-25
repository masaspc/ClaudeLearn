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
