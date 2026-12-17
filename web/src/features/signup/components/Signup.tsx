import { useState } from 'react'
import InputInfo from './InputInfo'
import Confirm from './Confirm'
import { useLocation } from 'react-router'

const Signup = () => {
  const location = useLocation()
  const state: unknown = location.state
  const emailFromLogin =
    typeof state === 'object' &&
    state !== null &&
    'email' in state &&
    typeof state.email === 'string'
      ? state.email
      : ''
  const [email, setEmail] = useState(emailFromLogin)
  const [isInput, setIsInput] = useState(emailFromLogin !== '')

  return (
    <>
      {isInput ? (
        <Confirm email={email} />
      ) : (
        <InputInfo email={email} setEmail={setEmail} setIsInput={setIsInput} />
      )}
    </>
  )
}

export default Signup
