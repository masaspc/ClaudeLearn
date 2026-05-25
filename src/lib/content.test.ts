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
