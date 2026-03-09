// src/components/Navbar.jsx
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-indigo-600 tracking-tight"
        >
          📝 MyBlog
        </Link>

        {/* Nav Links */}
        <div className="flex gap-6 text-sm font-medium text-gray-600">
          <Link
            to="/"
            className="hover:text-indigo-600 transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            to="/posts"
            className="hover:text-indigo-600 transition-colors duration-200"
          >
            Blog
          </Link>
          <Link
            to="/contact-page"
            className="hover:text-indigo-600 transition-colors duration-200"
          >
            Contact me
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
