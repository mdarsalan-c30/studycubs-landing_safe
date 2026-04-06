'use client'

import React from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html>
      <body>
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Something went wrong!</h2>
          <p className="text-gray-600 mb-6">{error.message}</p>
          <button
            onClick={() => reset()}
            className="px-6 py-2 bg-[#0097B2] text-white rounded-full hover:bg-[#007a90] transition-all"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  )
}
