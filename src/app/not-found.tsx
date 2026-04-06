import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
      <h2 className="text-4xl font-bold text-[#0097B2] mb-4">404 - Page Not Found</h2>
      <p className="text-gray-600 mb-8 max-w-md text-center">
        Oops! The page you're looking for doesn't exist or has been moved. 
        Head back to our homepage to find your way.
      </p>
      <Link
        href="/"
        className="px-8 py-3 bg-[#FFBC36] text-white rounded-full font-bold hover:shadow-lg transition-all"
      >
        Go Back Home
      </Link>
    </div>
  )
}
