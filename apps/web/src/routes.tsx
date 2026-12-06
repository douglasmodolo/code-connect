import { Navigate, type RouteObject } from 'react-router'
import { LoginPage } from './pages/LoginPage/LoginPage'
import { RegisterPage } from './pages/RegisterPage/RegisterPage'

export const routes: RouteObject[] = [
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  // "/" e rotas ainda não implementadas caem no login.
  { path: '*', element: <Navigate to="/login" replace /> },
]
