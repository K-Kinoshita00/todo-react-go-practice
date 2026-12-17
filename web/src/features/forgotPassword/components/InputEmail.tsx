import { Box, Button, TextField, Typography } from '@mui/material'
import { useCallback, useState } from 'react'
import { forgotPassword } from '../../../lib/cognito'

type InputEmailProps = {
  setEmail: (email: string) => void
}

const InputEmail = ({ setEmail }: InputEmailProps) => {
  const [inputEmail, setInputEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleForgotPassword = useCallback(async () => {
    if (inputEmail === '') {
      setMessage('メールアドレスを入力してください')
      return
    }

    try {
      await forgotPassword(inputEmail)
      setEmail(inputEmail)
    } catch (err: unknown) {
      if (err instanceof Error) {
        if (err.name === 'UserNotFoundException') {
          // ユーザーが存在しない場合でもセキュリティのため認証に飛ぶ
          setEmail(inputEmail)
          return
        } else if (err.name === 'LimitExceededException') {
          setMessage('時間をおいて再度お試しください')
          return
        } else if (err.name === 'InvalidParameterException') {
          setMessage('入力内容に誤りがあります')
          return
        } else {
          setMessage('エラーが発生しました')
        }
      } else {
        setMessage('エラーが発生しました')
      }
    }
  }, [inputEmail, setEmail, setMessage])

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
        type='email'
        placeholder='メールアドレス'
        value={inputEmail}
        onChange={(e) => {
          setInputEmail(e.target.value)
        }}
        fullWidth
      />
      {message !== '' && <Typography color='error'>{message}</Typography>}
      <Box>
        <Button onClick={handleForgotPassword}>認証コード送信</Button>
      </Box>
    </Box>
  )
}

export default InputEmail
