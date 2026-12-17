import { Box, Button, TextField, Typography } from '@mui/material'
import { useState, useCallback } from 'react'
import { confirmForgotPassword } from '../../../lib/cognito'
import { useNavigate } from 'react-router'

type ConfirmCodePassProps = {
  email: string
}

const ConfirmCodePass = ({ email }: ConfirmCodePassProps) => {
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleConfirmForgotPassword = useCallback(async () => {
    if (code === '') {
      setMessage('コードを入力してください')
      return
    }
    if (password === '') {
      setMessage('パスワードを入力してください')
      return
    }
    try {
      await confirmForgotPassword(email, code, password)
      navigate('/login')
    } catch (err: unknown) {
      if (err instanceof Error) {
        if (err.name === 'ExpiredCodeException') {
          setMessage('コードが期限切れです')
        } else if (err.name === 'CodeMismatchException') {
          setMessage('コードが間違っています')
        } else {
          setMessage('エラーが発生しました')
        }
      } else {
        setMessage('エラーが発生しました')
      }
    }
  }, [code, password, email, setMessage, navigate])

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
      <Typography variant='h5'>パスワードを再設定</Typography>
      <TextField
        type='text'
        placeholder='コード'
        value={code}
        onChange={(e) => {
          setCode(e.target.value)
        }}
        fullWidth
      />
      <TextField
        type='password'
        placeholder='新しいパスワード'
        value={password}
        onChange={(e) => {
          setPassword(e.target.value)
        }}
        fullWidth
      />
      {message !== '' && <Typography color='error'>{message}</Typography>}
      <Box>
        <Button onClick={handleConfirmForgotPassword}>
          パスワードを再設定
        </Button>
      </Box>
    </Box>
  )
}

export default ConfirmCodePass
