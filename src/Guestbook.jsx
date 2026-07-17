import { useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth'
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore'
import { auth, firestore } from './firebase.js'

const EMPTY_FORM = { name: '', message: '' }
const ADMIN_EMAIL = 'nsj050524@gmail.com'

function formatDate(timestamp) {
  if (!timestamp) return '방금 전'
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp))
}

function errorMessage(error) {
  if (error?.code === 'auth/operation-not-allowed') return '익명 방명록 인증이 아직 활성화되지 않았습니다.'
  if (error?.code === 'auth/network-request-failed') return '네트워크 연결을 확인해 주세요.'
  if (
    error?.code === 'permission-denied' ||
    error?.code === 'firestore/permission-denied' ||
    error?.code === 'PERMISSION_DENIED'
  ) {
    return '방명록 저장 권한을 확인해 주세요.'
  }
  return '잠시 후 다시 시도해 주세요.'
}

function isAdministrator(user) {
  return Boolean(
    user?.email === ADMIN_EMAIL &&
      user.emailVerified &&
      user.providerData.some((provider) => provider.providerId === 'google.com'),
  )
}

export default function Guestbook() {
  const [entries, setEntries] = useState([])
  const [visitor, setVisitor] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [loadingEntries, setLoadingEntries] = useState(true)

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        setVisitor(user)
        return
      }
      signInAnonymously(auth).catch((error) => {
        setStatus({ type: 'error', message: errorMessage(error) })
      })
    })

    const entriesQuery = query(collection(firestore, 'guestbook'), orderBy('createdAt', 'desc'), limit(30))
    const unsubscribeEntries = onSnapshot(
      entriesQuery,
      (snapshot) => {
        setEntries(snapshot.docs.map((entryDoc) => {
          const entry = entryDoc.data()
          return {
            id: entryDoc.id,
            ...entry,
            createdAt: entry.createdAt?.toMillis?.() ?? null,
          }
        }))
        setLoadingEntries(false)
      },
      () => {
        setLoadingEntries(false)
        setStatus({ type: 'error', message: '방명록을 불러오지 못했습니다.' })
      },
    )

    return () => {
      unsubscribeAuth()
      unsubscribeEntries()
    }
  }, [])

  const myEntry = useMemo(
    () => entries.find((entry) => entry.id === visitor?.uid),
    [entries, visitor?.uid],
  )
  const isAdmin = isAdministrator(visitor)
  const busy = status.type === 'loading' || status.type === 'deleting'

  async function submit(event) {
    event.preventDefault()
    const name = form.name.trim()
    const message = form.message.trim()
    if (name.length < 2 || message.length < 2) {
      setStatus({ type: 'error', message: '이름과 메시지를 2자 이상 입력해 주세요.' })
      return
    }
    if (!visitor) {
      setStatus({ type: 'error', message: '방명록 연결을 준비 중입니다. 잠시 후 다시 눌러 주세요.' })
      return
    }

    setStatus({ type: 'loading', message: '메시지를 남기고 있습니다.' })
    try {
      await setDoc(doc(firestore, 'guestbook', visitor.uid), {
        authorId: visitor.uid,
        name,
        message,
        createdAt: serverTimestamp(),
      })
      setForm(EMPTY_FORM)
      setStatus({ type: 'success', message: myEntry ? '방명록을 새 내용으로 수정했습니다.' : '방명록을 남겼습니다. 고맙습니다.' })
    } catch (error) {
      setStatus({ type: 'error', message: errorMessage(error) })
    }
  }

  async function deleteEntry(entry) {
    if (!isAdmin) {
      setStatus({ type: 'error', message: '삭제 권한을 확인할 수 없습니다.' })
      return
    }
    if (!window.confirm(`${entry.name}님의 방명록 댓글을 삭제할까요?`)) return

    setStatus({ type: 'deleting', message: '댓글을 삭제하고 있습니다.' })
    try {
      await deleteDoc(doc(firestore, 'guestbook', entry.id))
      setStatus({ type: 'success', message: '방명록 댓글을 삭제했습니다.' })
    } catch (error) {
      setStatus({ type: 'error', message: errorMessage(error) })
    }
  }

  return (
    <section className="guestbook" id="guestbook" aria-labelledby="guestbook-title">
      <div className="guestbook-heading">
        <p className="section-label">GUESTBOOK</p>
        <h2 id="guestbook-title">짧은 인사를 남겨 주세요.</h2>
        <p className="guestbook-description">
          한 브라우저에서 하나의 메시지를 남길 수 있고, 다시 작성하면 이전 메시지가 수정됩니다.
        </p>
      </div>

      <div className="guestbook-layout">
        <form className="guestbook-form" onSubmit={submit}>
          <label htmlFor="guest-name">이름</label>
          <input
            id="guest-name"
            type="text"
            minLength="2"
            maxLength="30"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            autoComplete="name"
            required
          />

          <div className="guestbook-label-row">
            <label htmlFor="guest-message">메시지</label>
            <span aria-hidden="true">{form.message.length}/300</span>
          </div>
          <textarea
            id="guest-message"
            rows="5"
            minLength="2"
            maxLength="300"
            value={form.message}
            onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
            required
          />

          <button type="submit" disabled={!visitor || busy}>
            {status.type === 'loading' ? '남기는 중…' : myEntry ? '내 메시지 수정' : '메시지 남기기'}
          </button>
          <p className={`guestbook-status ${status.type}`} role="status" aria-live="polite">
            {status.message}
          </p>
        </form>

        <div className="guestbook-entries" aria-live="polite" aria-busy={loadingEntries}>
          {loadingEntries && <p className="guestbook-empty">방명록을 불러오는 중입니다.</p>}
          {!loadingEntries && entries.length === 0 && (
            <p className="guestbook-empty">아직 남겨진 인사가 없습니다. 첫 메시지를 남겨 주세요.</p>
          )}
          {entries.map((entry) => (
            <article className={entry.id === visitor?.uid ? 'mine' : ''} key={entry.id}>
              <header>
                <strong>{entry.name}</strong>
                <time dateTime={entry.createdAt ? new Date(entry.createdAt).toISOString() : undefined}>
                  {formatDate(entry.createdAt)}
                </time>
              </header>
              <p>{entry.message}</p>
              {isAdmin && (
                <button
                  className="guestbook-delete"
                  type="button"
                  onClick={() => deleteEntry(entry)}
                  disabled={busy}
                  aria-label={`${entry.name}님의 댓글 삭제`}
                >
                  댓글 삭제
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
