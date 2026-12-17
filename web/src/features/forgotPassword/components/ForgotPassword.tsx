import { useState } from 'react'
import InputEmail from './InputEmail'
import ConfirmCodePass from './ConfirmCodePass'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')

  if (email === '') {
    return <InputEmail setEmail={setEmail} />
  }
  return <ConfirmCodePass email={email} />
}

export default ForgotPassword
