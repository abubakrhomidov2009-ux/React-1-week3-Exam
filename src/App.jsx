import React, { Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Apartments, Blog, Contact, Homepage, Layout } from './components/router'

export const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: '/',
          element: (
            <Suspense fallback={<div>Loading home...</div>}>
              <Homepage />
            </Suspense>
          ),
        },
        { 
          path: '/BLOG', 
          element: (
            <Suspense fallback={<div>Loading blog...</div>}>
              <Blog />
            </Suspense>
          ) 
        },
        {
          path:'/Contact',
          element: (
            <Suspense fallback={<div>Loading contact...</div>}>
              <Contact/>
            </Suspense>
          )
        },
        {
          path:'/Apartments',
          element: (
            <Suspense fallback={<div>Loading contact...</div>}>
              <Apartments/>
            </Suspense>
          )
        },
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App