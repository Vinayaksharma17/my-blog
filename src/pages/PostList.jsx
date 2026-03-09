// src/pages/PostList.jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

function PostList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900">All Posts</h1>
          <p className="text-gray-500 mt-2">
            {loading ? 'Loading...' : `${posts.length} articles available`}
          </p>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-sm animate-pulse"
              >
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-4" />
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3" />
                <div className="h-4 bg-gray-200 rounded w-full mb-2" />
                <div className="h-4 bg-gray-200 rounded w-5/6" />
              </div>
            ))}
          </div>
        )}

        {/* Posts Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/posts/${post.id}`}
                className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-200 transition-all duration-200"
              >
                {/* Post ID Badge */}
                <span className="inline-block text-xs font-semibold text-indigo-500 bg-indigo-50 px-2 py-1 rounded-full mb-3">
                  Post #{post.id}
                </span>

                {/* Title */}
                <h2 className="text-lg font-bold text-gray-800 capitalize mb-2 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-2">
                  {post.title}
                </h2>

                {/* Body Preview */}
                <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed">
                  {post.body}
                </p>

                {/* Read More */}
                <div className="mt-4 text-sm font-semibold text-indigo-500 group-hover:text-indigo-700">
                  Read more →
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default PostList
