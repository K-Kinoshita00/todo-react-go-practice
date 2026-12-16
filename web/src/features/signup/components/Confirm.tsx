import { Box, Button, TextField, Typography } from '@mui/material'
import { useCallback, useState } from 'react'
import { confirmSignUp } from '../../../lib/cognito'
import { useNavigate } from 'react-router'

type ConfirmProps = {
  email: string
}

const Confirm = ({ email }: ConfirmProps) => {
  const navigate = useNavigate()

  const [code, setCode] = useState('')
  const [message, setMessage] = useState('')

  const handleConfirm = useCallback(async () => {
    if (code === '') {
      setMessage('コードを入力してください')
      return
    }
    try {
      await confirmSignUp(email, code)
      setCode('')
      setMessage('')
      navigate('/login')
    } catch {
      setMessage('コードが一致しません')
    }
  }, [email, code, setMessage, navigate])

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
      <Typography variant='h5'>コードを入力</Typography>
      <Box>
        <TextField
          type='text'
          placeholder='コードを入力'
          value={code}
          onChange={(e) => {
            setCode(e.target.value)
          }}
          fullWidth
        />
      </Box>
      <Box>
        {message !== '' && <Typography color='error'>{message}</Typography>}
        <Button onClick={handleConfirm}>コードを入力確認</Button>
      </Box>
    </Box>
  )
}

export default Confirm
