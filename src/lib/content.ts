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
