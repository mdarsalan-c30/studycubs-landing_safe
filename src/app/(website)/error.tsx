'use client';

import { useEffect } from 'react';
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Website Error:', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60rem] p-8 text-center bg-slate-50">
      <div className="bg-white p-12 rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Something went wrong!</h2>
        <p className="text-slate-500 mb-8 max-h-40 overflow-auto">
          {error.message || "An unexpected error occurred while rendering this page."}
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="bg-[#FFBC36] hover:bg-[#e5a930] text-white px-8 h-12 rounded-full font-bold transition-all shadow-md"
          >
            Try again
          </button>
          <button
            onClick={() => window.location.href = '/'}
            className="border border-slate-200 hover:bg-slate-50 text-slate-600 px-8 h-12 rounded-full font-bold transition-all"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
