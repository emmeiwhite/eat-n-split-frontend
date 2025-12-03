import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'

import RegisterPage from '../pages/auth/RegisterPage'

const router = createBrowserRouter([
  {
    path: '/register',
    element: <RegisterPage />
  }
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}
