import { Box, Button, TextField, Typography, Link } from '@mui/material'
import { useCallback, useState } from 'react'
import { signIn } from '../../../lib/cognito'
import { setToken } from '../../../providers/auth'
import { useNavigate } from 'react-router'

const Login = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = useCallback(async () => {
    if (email === '') {
      setError('メールアドレスを入力してください')
      return
    }
    if (password === '') {
      setError('パスワードを入力してください')
      return
    }
    try {
      const token = await signIn(email, password)
      setToken(token)
      navigate('/')
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'UserNotConfirmedException') {
        navigate('/signup', { state: { email } })
        return
      }
      setError('メールアドレス もしくは パスワード が異なっています')
    }
  }, [email, password, setError, navigate])

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        marginTop: '30vh',
        marginX: 'auto',
        width: '40%',
        gap: 1,
      }}
    >
      <Typography variant='h1' align='center'>
        Todo List
      </Typography>
      <Typography variant='h5'>ログイン</Typography>
      <TextField
        type='email'
        placeholder='メールアドレス'
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
        }}
        fullWidth
      />
      <TextField
        type='password'
        placeholder='パスワードを入力'
        value={password}
        onChange={(e) => {
          setPassword(e.target.value)
        }}
        fullWidth
      />
      <Link href='/signup'>アカウントをお持ちでない方はこちら</Link>
      <Link href='/forgot-password'>パスワードを忘れた方はこちら</Link>
      <Box>
        {error !== '' && <Typography color='error'>{error}</Typography>}
        <Button onClick={handleLogin}>ログイン</Button>
      </Box>
    </Box>
  )
}

export default Login
