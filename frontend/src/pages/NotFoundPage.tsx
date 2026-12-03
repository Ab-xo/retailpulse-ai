import { Link } from 'react-router-dom'
import { HomeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary-50 px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-secondary-200">404</h1>
        <p className="text-2xl font-semibold text-secondary-900 mt-4">Page not found</p>
        <p className="text-secondary-500 mt-2">The page you're looking for doesn't exist or has been moved.</p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            to="/"
            className="btn-primary flex items-center gap-2"
          >
            <HomeIcon className="w-5 h-5" />
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}