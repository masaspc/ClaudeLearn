import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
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
      <MDXRemote
        source={source}
        components={components}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
      />
    </div>
  )
}
