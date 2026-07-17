import { useEffect, useRef, useState } from 'react'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Crosshair,
  DoorOpen,
  Expand,
  Play,
  RotateCcw,
  Square,
} from 'lucide-react'

const RUNTIME_URL = '/js-dos/js-dos.js'
const STYLESHEET_URL = '/js-dos/js-dos.css'
const BUNDLE_URL = '/games/doom-shareware.jsdos'

const DOS_KEYS = {
  left: 263,
  right: 262,
  up: 265,
  down: 264,
  fire: 341,
  use: 32,
}

let runtimePromise

function loadDosRuntime() {
  if (window.Dos) return Promise.resolve(window.Dos)
  if (runtimePromise) return runtimePromise

  const stylesheetPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`link[href="${STYLESHEET_URL}"]`)
    if (existing?.sheet) {
      resolve()
      return
    }

    const link = existing || document.createElement('link')
    link.addEventListener('load', resolve, { once: true })
    link.addEventListener('error', () => reject(new Error('DOS styles could not be loaded.')), { once: true })
    if (!existing) {
      link.rel = 'stylesheet'
      link.href = STYLESHEET_URL
      document.head.appendChild(link)
    }
  })

  const scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${RUNTIME_URL}"]`)
    const script = existing || document.createElement('script')

    script.addEventListener('load', () => {
      if (window.Dos) resolve(window.Dos)
      else reject(new Error('DOS runtime did not initialize.'))
    }, { once: true })
    script.addEventListener('error', () => reject(new Error('DOS runtime could not be loaded.')), { once: true })

    if (!existing) {
      script.src = RUNTIME_URL
      script.async = true
      document.head.appendChild(script)
    }
  })

  runtimePromise = Promise.all([stylesheetPromise, scriptPromise]).then(([, Dos]) => Dos)

  return runtimePromise
}

export default function HeroGame() {
  const mountRef = useRef(null)
  const playerRef = useRef(null)
  const commandRef = useRef(null)
  const installerTimersRef = useRef([])
  const [status, setStatus] = useState('ready')

  function clearInstallerTimers() {
    installerTimersRef.current.forEach(window.clearTimeout)
    installerTimersRef.current = []
  }

  useEffect(() => () => {
    clearInstallerTimers()
    commandRef.current = null
    playerRef.current?.stop?.()
    playerRef.current = null
  }, [])

  async function startGame() {
    if (!mountRef.current || status === 'loading' || status === 'running') return

    setStatus('loading')
    try {
      const Dos = await loadDosRuntime()
      if (!mountRef.current) return

      mountRef.current.replaceChildren()
      playerRef.current = Dos(mountRef.current, {
        url: BUNDLE_URL,
        pathPrefix: '/js-dos/emulators/',
        theme: 'dark',
        backend: 'dosbox',
        backendLocked: true,
        autoStart: true,
        autoSave: false,
        fsChanges: { local: false },
        kiosk: true,
        noCursor: false,
        mouseCapture: false,
        imageRendering: 'pixelated',
        renderAspect: '4/3',
        volume: 0.55,
        onEvent: (event, commandInterface) => {
          if (event === 'ci-ready') {
            commandRef.current = commandInterface
            setStatus('running')
            installerTimersRef.current = [
              window.setTimeout(() => commandInterface.simulateKeyPress(67), 1200),
              window.setTimeout(() => commandInterface.simulateKeyPress(257), 2400),
              window.setTimeout(() => commandInterface.simulateKeyPress(89), 3600),
            ]
          }
        },
      })
      playerRef.current.setNoCloud?.(true)
    } catch (error) {
      console.error('Shareware DOOM failed to start:', error)
      setStatus('error')
    }
  }

  async function stopGame() {
    clearInstallerTimers()
    commandRef.current = null
    await playerRef.current?.stop?.()
    playerRef.current = null
    mountRef.current?.replaceChildren()
    setStatus('ready')
  }

  function pressKey(key) {
    commandRef.current?.simulateKeyPress(DOS_KEYS[key])
  }

  function holdKey(key, pressed) {
    commandRef.current?.sendKeyEvent(DOS_KEYS[key], pressed)
  }

  const isRunning = status === 'running'

  return (
    <section className={`hero-game status-${status}`} aria-label="DOOM Shareware 1.9 플레이어">
      <div className="game-toolbar">
        <div>
          <span>DOOM SHAREWARE</span>
          <strong>EPISODE 1 · 1995</strong>
        </div>
        {isRunning && (
          <div className="game-toolbar-actions">
            <button
              type="button"
              onClick={() => playerRef.current?.setFullScreen?.(true)}
              aria-label="전체 화면으로 전환"
              title="전체 화면"
            >
              <Expand size={17} aria-hidden="true" />
            </button>
            <button type="button" onClick={stopGame} aria-label="게임 종료" title="게임 종료">
              <Square size={15} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div className="doom-player" ref={mountRef} />

      {isRunning && (
        <div className="game-controls" aria-label="터치 게임 조작">
          <div className="game-dpad">
            <button
              type="button"
              className="up"
              aria-label="앞으로 이동"
              title="앞으로"
              onPointerDown={() => holdKey('up', true)}
              onPointerUp={() => holdKey('up', false)}
              onPointerCancel={() => holdKey('up', false)}
              onPointerLeave={() => holdKey('up', false)}
            >
              <ChevronUp aria-hidden="true" />
            </button>
            <button
              type="button"
              className="left"
              aria-label="왼쪽 회전"
              title="왼쪽"
              onPointerDown={() => holdKey('left', true)}
              onPointerUp={() => holdKey('left', false)}
              onPointerCancel={() => holdKey('left', false)}
              onPointerLeave={() => holdKey('left', false)}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="down"
              aria-label="뒤로 이동"
              title="뒤로"
              onPointerDown={() => holdKey('down', true)}
              onPointerUp={() => holdKey('down', false)}
              onPointerCancel={() => holdKey('down', false)}
              onPointerLeave={() => holdKey('down', false)}
            >
              <ChevronDown aria-hidden="true" />
            </button>
            <button
              type="button"
              className="right"
              aria-label="오른쪽 회전"
              title="오른쪽"
              onPointerDown={() => holdKey('right', true)}
              onPointerUp={() => holdKey('right', false)}
              onPointerCancel={() => holdKey('right', false)}
              onPointerLeave={() => holdKey('right', false)}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
          <div className="game-actions">
            <button type="button" onClick={() => pressKey('use')} aria-label="문 열기" title="문 열기">
              <DoorOpen aria-hidden="true" />
            </button>
            <button
              type="button"
              className="game-fire"
              aria-label="무기 발사"
              title="발사"
              onPointerDown={() => holdKey('fire', true)}
              onPointerUp={() => holdKey('fire', false)}
              onPointerCancel={() => holdKey('fire', false)}
              onPointerLeave={() => holdKey('fire', false)}
            >
              <Crosshair aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {status !== 'running' && (
        <div className="game-overlay" role="status" aria-live="polite">
          <p>KNEE-DEEP IN THE DEAD</p>
          <h2>{status === 'error' ? 'LOAD FAILED' : 'E1M1'}</h2>
          <button type="button" onClick={startGame} disabled={status === 'loading'}>
            {status === 'error' ? <RotateCcw size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            {status === 'loading' ? '불러오는 중' : status === 'error' ? '다시 시도' : 'DOOM 실행'}
          </button>
          <span>
            id Software Shareware 1.9 · 약 2.4 MB ·{' '}
            <a href="/games/doom-shareware-NOTICE.txt" target="_blank" rel="noreferrer noopener">
              배포 고지
            </a>
          </span>
        </div>
      )}
    </section>
  )
}
