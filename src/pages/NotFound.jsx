// src/pages/NotFound.jsx
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="flex flex-col items-center justify-center text-center px-6 py-32">
        <p className="text-8xl font-extrabold text-indigo-200 mb-4">404</p>
        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Page Not Found
        </h1>
        <p className="text-gray-500 max-w-sm mb-8">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-block bg-indigo-600 text-white font-semibold px-8 py-3 rounded-full shadow hover:bg-indigo-700 transition-colors duration-200"
        >
          ← Go Back Home
        </Link>
      </main>
    </div>
  )
}

export default NotFound
