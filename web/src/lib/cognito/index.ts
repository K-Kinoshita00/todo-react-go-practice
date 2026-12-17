import {
  CognitoUserPool,
  CognitoUser,
  AuthenticationDetails,
  CognitoUserAttribute,
  type ISignUpResult,
} from 'amazon-cognito-identity-js'

export const signIn = (email: string, password: string): Promise<string> => {
  const userPoolId: string = import.meta.env.VITE_COGNITO_USER_POOL_ID ?? ''
  const clientId: string = import.meta.env.VITE_COGNITO_CLIENT_ID ?? ''
  if (userPoolId === '')
    throw new Error('signIn: VITE_COGNITO_USER_POOL_ID is missing')
  if (clientId === '')
    throw new Error('signIn: VITE_COGNITO_CLIENT_ID is missing')

  // 接続先の情報をまとめる、このアプリ用のユーザー台帳を指す
  const userPool = new CognitoUserPool({
    UserPoolId: userPoolId,
    ClientId: clientId,
  })
  // 台帳内のどのユーザーかを指す
  const cognitoUser = new CognitoUser({
    Username: email,
    Pool: userPool,
  })
  // そのユーザーである証明情報
  const details = new AuthenticationDetails({
    Username: email,
    Password: password,
  })
  // CognitoUser が details を Cognito に渡して検証
  return new Promise((resolve, reject) => {
    cognitoUser.authenticateUser(details, {
      onSuccess: (session) => resolve(session.getIdToken().getJwtToken()),
      onFailure: (err) => reject(err),
    })
  })
}

export const signUp = (
  email: string,
  password: string,
): Promise<ISignUpResult> => {
  const userPoolId: string = import.meta.env.VITE_COGNITO_USER_POOL_ID ?? ''
  const clientId: string = import.meta.env.VITE_COGNITO_CLIENT_ID ?? ''
  if (userPoolId === '')
    throw new Error('signUp: VITE_COGNITO_USER_POOL_ID is missing')
  if (clientId === '')
    throw new Error('signUp: VITE_COGNITO_CLIENT_ID is missing')

  // 接続先の情報をまとめる、このアプリ用のユーザー台帳を指す
  const userPool = new CognitoUserPool({
    UserPoolId: userPoolId,
    ClientId: clientId,
  })

  const userAttributeList = [
    new CognitoUserAttribute({
      Name: 'email',
      Value: email,
    }),
  ]

  return new Promise((resolve, reject) => {
    userPool.signUp(email, password, userAttributeList, [], (err, result) => {
      if (err != null) {
        reject(err)
        return
      }
      if (result == null) {
        reject(new Error('signUp: result is null'))
        return
      }
      resolve(result)
    })
  })
}

export const confirmSignUp = (email: string, code: string): Promise<void> => {
  const userPoolId: string = import.meta.env.VITE_COGNITO_USER_POOL_ID ?? ''
  const clientId: string = import.meta.env.VITE_COGNITO_CLIENT_ID ?? ''
  if (userPoolId === '')
    throw new Error('confirmSignUp: VITE_COGNITO_USER_POOL_ID is missing')
  if (clientId === '')
    throw new Error('confirmSignUp: VITE_COGNITO_CLIENT_ID is missing')

  // 接続先の情報をまとめる、このアプリ用のユーザー台帳を指す
  const userPool = new CognitoUserPool({
    UserPoolId: userPoolId,
    ClientId: clientId,
  })
  // 台帳内のどのユーザーかを指す
  const cognitoUser = new CognitoUser({
    Username: email,
    Pool: userPool,
  })

  return new Promise((resolve, reject) => {
    cognitoUser.confirmRegistration(code, false, (err) => {
      if (err != null) {
        reject(err)
        return
      }
      resolve()
    })
  })
}

export const forgotPassword = (email: string): Promise<void> => {
  const userPoolId: string = import.meta.env.VITE_COGNITO_USER_POOL_ID ?? ''
  const clientId: string = import.meta.env.VITE_COGNITO_CLIENT_ID ?? ''
  if (userPoolId === '')
    throw new Error('forgotPassword: VITE_COGNITO_USER_POOL_ID is missing')
  if (clientId === '')
    throw new Error('forgotPassword: VITE_COGNITO_CLIENT_ID is missing')

  // 接続先の情報をまとめる、このアプリ用のユーザー台帳を指す
  const userPool = new CognitoUserPool({
    UserPoolId: userPoolId,
    ClientId: clientId,
  })
  // 台帳内のどのユーザーかを指す
  const cognitoUser = new CognitoUser({
    Username: email,
    Pool: userPool,
  })

  return new Promise((resolve, reject) => {
    cognitoUser.forgotPassword({
      onSuccess: () => resolve(),
      onFailure: (err) => reject(err),
    })
  })
}

export const confirmForgotPassword = (
  email: string,
  code: string,
  newPassword: string,
): Promise<void> => {
  const userPoolId: string = import.meta.env.VITE_COGNITO_USER_POOL_ID ?? ''
  const clientId: string = import.meta.env.VITE_COGNITO_CLIENT_ID ?? ''
  if (userPoolId === '')
    throw new Error(
      'confirmForgotPassword: VITE_COGNITO_USER_POOL_ID is missing',
    )
  if (clientId === '')
    throw new Error('confirmForgotPassword: VITE_COGNITO_CLIENT_ID is missing')

  // 接続先の情報をまとめる、このアプリ用のユーザー台帳を指す
  const userPool = new CognitoUserPool({
    UserPoolId: userPoolId,
    ClientId: clientId,
  })
  // 台帳内のどのユーザーかを指す
  const cognitoUser = new CognitoUser({
    Username: email,
    Pool: userPool,
  })

  return new Promise((resolve, reject) => {
    cognitoUser.confirmPassword(code, newPassword, {
      onSuccess: () => resolve(),
      onFailure: (err) => reject(err),
    })
  })
}
