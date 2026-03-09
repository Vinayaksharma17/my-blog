// src/pages/Home.jsx
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white">
      <Navbar />

      {/* Hero Section */}
      <main className="max-w-5xl mx-auto px-6 py-24 text-center">
        <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-semibold px-4 py-1 rounded-full mb-6">
          Welcome to MyBlog
        </span>

        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          Stories, Ideas &amp; <br />
          <span className="text-indigo-600">Insights Worth Reading</span>
        </h1>

        <p className="text-lg text-gray-500 max-w-xl mx-auto mb-10">
          Explore a collection of articles on technology, design, and everything
          in between. New posts added regularly.
        </p>

        <Link
          to="/posts"
          className="inline-block bg-indigo-600 text-white text-base font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-indigo-700 transition-colors duration-200"
        >
          Browse All Posts →
        </Link>
      </main>

      {/* Feature Cards */}
      <section className="max-w-5xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: '📖',
            title: 'In-Depth Articles',
            desc: 'Well-researched posts on topics that matter.',
          },
          {
            icon: '⚡',
            title: 'Fast & Lightweight',
            desc: 'Instant navigation with no page reloads.',
          },
          {
            icon: '🌐',
            title: 'Real-Time Data',
            desc: 'Content fetched live from a real API.',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-md transition-shadow duration-200"
          >
            <div className="text-4xl mb-3">{card.icon}</div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">
              {card.title}
            </h3>
            <p className="text-sm text-gray-500">{card.desc}</p>
          </div>
        ))}
      </section>
    </div>
  )
}

export default Home
