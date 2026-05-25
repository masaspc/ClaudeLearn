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
