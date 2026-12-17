import { Route, Routes } from 'react-router'
import TodoPage from './pages/TodoPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import RequireAuth from './providers/auth/RequireAuth'

function App() {
  return (
    <Routes>
      <Route element={<RequireAuth />}>
        <Route path='/' element={<TodoPage />} />
      </Route>
      <Route path='/login' element={<LoginPage />} />
      <Route path='/signup' element={<SignupPage />} />
      <Route path='/forgot-password' element={<ForgotPasswordPage />} />
    </Routes>
  )
}

export default App
