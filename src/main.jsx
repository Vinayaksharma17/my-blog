import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'

import Home from './pages/Home'
import PostList from './pages/PostList'
import PostDetail from './pages/PostDetail'
import NotFound from './pages/NotFound'
import ContactPage from './pages/ContactPage'

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/posts', element: <PostList /> },
  { path: '/posts/:id', element: <PostDetail /> },
  { path: '*', element: <NotFound /> },
  { path: '/contact-page', element: <ContactPage /> },

])

ReactDOM.createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />,
)
