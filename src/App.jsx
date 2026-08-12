import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layer from './component/layer/Layer'
import Blog from './component/blog/Blog'
import BlogDetails from './component/blogDetails/BlogDetails' // 👈 1. استدعاء صفحة التفاصيل هنا
import Home from './component/home/Home' 
import About from './component/about/About'
import NotFound from './component/notFound/NotFound'

const router = createBrowserRouter([
  {
    path: "",
    element: <Layer />,
    children: [
      { index: true, element: <Home /> }, 
      { path: "blog", element: <Blog /> },
      { path: "blog/:slug", element: <BlogDetails /> }, 
      { path: "about", element: <About /> },
      { path: "*", element: <NotFound /> }
    ]
  }
])

export default function App() {
  return (
    <RouterProvider router={router} />
  )
}