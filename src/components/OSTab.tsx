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
        <code>{(os === 'windows' ? windows : mac).replace(/\\n/g, '\n')}</code>
      </pre>
    </div>
  )
}
