'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body className="bg-slate-50 min-h-screen flex items-center justify-center p-8 font-sans">
        <div className="bg-white p-12 rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full text-center">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">A critical error occurred!</h2>
          <p className="text-slate-500 mb-8 max-h-40 overflow-auto">
            {error.message || "The application encountered an unrecoverable error."}
          </p>
          <button
            onClick={() => reset()}
            className="bg-[#FFBC36] hover:bg-[#e5a930] text-white px-10 h-14 rounded-full font-bold transition-all shadow-lg active:scale-95"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
