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
