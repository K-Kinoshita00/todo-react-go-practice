import { Box, Button, TextField, Typography, Link } from '@mui/material'
import { useCallback, useState } from 'react'
import { signUp } from '../../../lib/cognito'

type InputInfoProps = {
  email: string
  setEmail: (email: string) => void
  setIsInput: (isInput: boolean) => void
}

const InputInfo = ({ email, setEmail, setIsInput }: InputInfoProps) => {
  const [emailAgain, setEmailAgain] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSignup = useCallback(async () => {
    if (email === '') {
      setMessage('メールアドレスを入力してください')
      return
    }
    if (email !== emailAgain) {
      setMessage('メールアドレスが一致しません')
      return
    }
    if (password === '') {
      setMessage('パスワードを入力してください')
      return
    }
    try {
      await signUp(email, password)
      setMessage('')
      setIsInput(true)
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'UsernameExistsException') {
        setMessage('')
        setIsInput(true)
        return
      }
      setIsInput(false)
      setMessage('メールアドレス もしくは パスワード が使用できません')
    }
  }, [email, emailAgain, password, setMessage, setIsInput])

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
      <Typography variant='h5'>アカウント作成</Typography>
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
        type='email'
        placeholder='メールアドレスを再入力'
        value={emailAgain}
        onChange={(e) => {
          setEmailAgain(e.target.value)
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
      <Link href='/login'>アカウントをお持ちの方はこちら</Link>
      <Box>
        {message !== '' && <Typography color='error'>{message}</Typography>}
        <Button onClick={handleSignup}>サインアップ</Button>
      </Box>
    </Box>
  )
}

export default InputInfo
