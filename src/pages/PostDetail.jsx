// src/pages/PostDetail.jsx
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true)

    // Fetch both the post and its comments at the same time
    Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}`).then((r) =>
        r.json(),
      ),
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`).then(
        (r) => r.json(),
      ),
    ]).then(([postData, commentsData]) => {
      setPost(postData)
      setComments(commentsData)
      setLoading(false)
    })
  }, [id]) // Re-fetches every time the post ID changes in the URL

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 py-12 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-6" />
          <div className="h-10 bg-gray-200 rounded w-3/4 mb-4" />
          <div className="h-4 bg-gray-200 rounded w-full mb-2" />
          <div className="h-4 bg-gray-200 rounded w-5/6 mb-2" />
          <div className="h-4 bg-gray-200 rounded w-4/6" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-12">
        {/* Back Button */}
        <Link
          to="/posts"
          className="inline-flex items-center gap-2 text-sm text-indigo-600 font-medium hover:underline mb-8"
        >
          ← Back to all posts
        </Link>

        {/* Post Card */}
        <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-10">
          <span className="inline-block text-xs font-semibold text-indigo-500 bg-indigo-50 px-2 py-1 rounded-full mb-4">
            Post #{post.id}
          </span>

          <h1 className="text-3xl font-extrabold text-gray-900 capitalize leading-snug mb-6">
            {post.title}
          </h1>

          <p className="text-gray-600 leading-relaxed text-base">{post.body}</p>
        </article>

        {/* Comments Section */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-5">
            💬 Comments ({comments.length})
          </h2>

          <div className="flex flex-col gap-4">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
              >
                {/* Commenter Info */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                    {comment.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800 capitalize line-clamp-1">
                      {comment.name}
                    </p>
                    <p className="text-xs text-gray-400">{comment.email}</p>
                  </div>
                </div>

                {/* Comment Body */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {comment.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default PostDetail
