import { useEffect, useState } from 'react'
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { auth } from './firebase.js'

const googleProvider = new GoogleAuthProvider()

googleProvider.setCustomParameters({ prompt: 'select_account' })

function loginErrorMessage(error) {
  if (error?.code === 'auth/network-request-failed') return '네트워크 연결을 확인해 주세요.'
  return 'Google 로그인에 실패했습니다.'
}

export default function GoogleSignIn() {
  const [user, setUser] = useState(auth.currentUser)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    return onAuthStateChanged(auth, setUser)
  }, [])

  const isGoogleUser = user?.providerData.some((provider) => provider.providerId === 'google.com')

  async function handleAuth() {
    setBusy(true)
    setMessage('')

    try {
      if (isGoogleUser) {
        await signOut(auth)
      } else {
        await signInWithPopup(auth, googleProvider)
      }
    } catch (error) {
      setMessage(loginErrorMessage(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="nav-auth">
      <button type="button" onClick={handleAuth} disabled={busy} aria-label={isGoogleUser ? 'Google 로그아웃' : 'Google 로그인'}>
        <span className="google-mark" aria-hidden="true">G</span>
        <span>{busy ? '확인 중…' : isGoogleUser ? '로그아웃' : 'Google 로그인'}</span>
      </button>
      {message && <p role="status">{message}</p>}
    </div>
  )
}
