import './App.css'
import Guestbook from './Guestbook.jsx'
import GoogleSignIn from './GoogleSignIn.jsx'
import HeroGame from './HeroGame.jsx'

const githubUrl = 'https://github.com/nsjjjjjj'

const nowItems = [
  {
    label: 'WEB',
    title: '웹 프로젝트',
    text: 'React와 Spring Boot로 만든 화면과 API를 실제 사용 흐름에 맞게 다듬고 있습니다.',
    flow: '동작 → 사용 → 개선',
  },
  {
    label: 'OPS',
    title: '서비스 운영',
    text: 'Docker로 배포 과정을 재현하고, 운영하며 확인한 내용을 기록하고 있습니다.',
    flow: '배포 → 확인 → 기록',
  },
  {
    label: 'STUDY',
    title: '투자 공부',
    text: '장기 투자를 위해 숫자와 근거를 비교하고, 판단 기준을 제 말로 정리합니다.',
    flow: '수치 → 비교 → 기준',
  },
  {
    label: 'LIFE',
    title: '여행과 수집',
    text: '일본 여행의 일정과 이동 후보, 좋아하는 굿즈를 제 기준으로 정리하고 있습니다.',
    flow: '후보 → 비교 → 선택',
  },
]

const styleItems = [
  {
    title: '작게 동작시키기',
    text: '화면이나 기능 하나부터 구현해 실제로 실행합니다.',
  },
  {
    title: '구조를 설명하기',
    text: 'API와 배포 과정처럼 복잡한 구조를 다시 따라갈 수 있게 정리합니다.',
  },
  {
    title: '사용하며 고치기',
    text: '직접 사용하고 모바일 화면까지 확인하며 불편한 부분을 고칩니다.',
  },
  {
    title: '판단 근거 남기기',
    text: '선택지와 결과를 기록해 다음 수정과 선택의 기준으로 씁니다.',
  },
]

const rhythmSteps = [
  ['질문', '생활이나 개발 중 불편하거나 궁금한 점을 발견합니다.'],
  ['비교', '필요한 자료와 여러 선택지를 찾아 조건과 차이를 살핍니다.'],
  ['메모', '핵심 내용과 제약 조건을 짧게 기록합니다.'],
  ['구현', '작은 기능이나 화면부터 직접 구현합니다.'],
  ['확인', '실제 화면, 모바일 환경, 사용 흐름에서 확인합니다.'],
  ['개선', '발견한 문제를 수정하고 더 단순하고 안정적인 형태로 다듬습니다.'],
]

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        본문으로 바로가기
      </a>
      <main className="site-shell" id="main-content">
        <nav className="site-nav" aria-label="페이지 섹션">
          <a className="nav-mark" href="#hero-title" aria-label="페이지 처음으로 이동">
            NSJ
          </a>
          <div className="nav-links">
            <a href="#now">Now</a>
            <a href="#style">Style</a>
            <a href="#rhythm">Rhythm</a>
            <a href="#guestbook">방명록</a>
            <a href="#contact">Contact</a>
          </div>
          <GoogleSignIn />
        </nav>
      <header className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">NO SEONGJUN · 수도권에서 웹 서비스를 만드는 컴퓨터공학도</p>
          <h1 id="hero-title">노성준</h1>
          <p className="hero-lead">
            React와 Spring Boot로 웹 서비스를 만들고, Docker로 배포와 운영을 익히며 확인한
            문제를 기록합니다.
          </p>
          <p className="hero-support">
            작게 동작하는 화면부터 시작해 모바일에서 확인하고, 비교한 내용과 결과를 다음
            수정의 기준으로 삼습니다.
          </p>
          <a
            className="primary-link"
            href={githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="노성준의 GitHub 프로필을 새 탭에서 열기"
          >
            GitHub 보기
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <HeroGame />
      </header>

      <section className="about section-grid" aria-labelledby="about-title">
        <p className="section-label">ABOUT</p>
        <div>
          <h2 id="about-title">코드, 투자 기록, 여행 계획을 같은 방식으로 다룹니다.</h2>
          <p className="about-copy">
            새로운 기술은 설명만 읽고 넘어가지 않고 작은 기능으로 실행해 봅니다. React와
            Spring Boot로 먼저 동작하는 흐름을 만들고, Docker로 배포 과정을 재현하며 확인한
            문제를 메모한 뒤 구조와 화면을 고칩니다. 투자 공부와 일본 여행 계획, 굿즈
            수집에서도 후보와 조건을 비교하고 선택한 이유를 기록합니다.
          </p>
          <p className="about-principle">
            궁금증을 실행 가능한 크기로 줄이고, 결과를 기록한 뒤 다시 비교합니다.
          </p>
        </div>
      </section>

      <section className="now" id="now" aria-labelledby="now-title">
        <div className="section-heading">
          <p className="section-label">NOW</p>
          <h2 id="now-title">요즘 집중하는 것</h2>
        </div>
        <ol className="now-list">
          {nowItems.map((item, index) => (
            <li key={item.title}>
              <span className="now-index">{String(index + 1).padStart(2, '0')}</span>
              <div className="now-copy">
                <span className="now-label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <p className="now-flow">{item.flow}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="style section-grid" id="style" aria-labelledby="style-title">
        <div>
          <p className="section-label">STYLE</p>
          <h2 id="style-title">작게 동작시키고, 실제 화면에서 확인한 뒤 고칩니다.</h2>
        </div>
        <div className="style-list">
          {styleItems.map((item, index) => (
            <article key={item.title}>
              <span className="style-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rhythm" id="rhythm" aria-labelledby="rhythm-title">
        <div className="section-heading">
          <p className="section-label">RHYTHM</p>
          <h2 id="rhythm-title">궁금증이 화면이 되기까지</h2>
        </div>
        <ol className="rhythm-list">
          {rhythmSteps.map(([title, text], index) => (
            <li key={title}>
              <span className="step-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="step-dot" aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Guestbook />

      <footer className="contact" id="contact" aria-labelledby="contact-title">
        <div>
          <p className="section-label">CONTACT</p>
          <h2 id="contact-title">작업 과정과 결과물은 GitHub에 기록합니다.</h2>
        </div>
        <a
          className="secondary-link"
          href={githubUrl}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="노성준의 GitHub 프로필을 새 탭에서 열기"
        >
          github.com/nsjjjjjj
          <span aria-hidden="true">↗</span>
        </a>
      </footer>
      </main>
    </>
  )
}

export default App
