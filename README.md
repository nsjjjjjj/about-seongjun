# about-seongjun

궁금한 것을 직접 만들고 기록하며, 더 나은 방식으로 다듬어 가는 컴퓨터공학도 노성준의 개인 웹사이트입니다.

React로 작업 방식과 관심사를 소개하고, Firebase 실시간 방명록과 브라우저에서 실행되는 DOOM Shareware 체험을 한 페이지에 구성했습니다. 기술 대표 프로젝트보다는 GitHub 프로필에서 연결하는 개인 홈페이지 역할의 저장소입니다.

## 주요 기능

- 반응형 개인 소개, 현재 관심사와 작업 원칙
- Firebase 익명 인증을 이용한 방문자별 방명록 작성·수정
- Google 로그인 상태에 따른 방명록 관리 UI
- Firestore 최신 30개 글 실시간 구독
- 사용자가 실행을 선택할 때만 불러오는 js-dos/WebAssembly 게임
- skip link, `focus-visible`, `prefers-reduced-motion`을 포함한 접근성 처리

## 기술 스택

| 영역 | 기술 | 역할 |
|---|---|---|
| UI | React 19, Vite 8, CSS | 단일 페이지와 반응형·접근성 UI |
| 인증·데이터 | Firebase Auth, Firestore | 익명·Google 로그인과 실시간 방명록 |
| 브라우저 런타임 | js-dos, WebAssembly | DOOM Shareware 지연 로딩·실행 |
| 배포 | Firebase Hosting | 정적 웹사이트 배포 |

## 실행

```bash
npm ci
cp .env.example .env.local
npm run dev
```

현재 구현은 앱 시작 시 Firebase를 초기화하므로 `.env.local`의 `VITE_FIREBASE_API_KEY`가 비어 있으면 사이트 전체가 렌더링되지 않습니다. Firebase 프로젝트의 익명 인증, Google 로그인, Firestore와 권한 규칙도 별도로 준비해야 합니다.

## 빌드

```bash
npm run build
```

2026-08-09 로컬 프로덕션 빌드는 통과했습니다. js-dos와 게임 런타임의 영향으로 메인 JavaScript chunk가 약 792KB로 보고되어 초기 로딩 성능은 추가 최적화 대상입니다.

## 주요 파일

- `src/App.jsx`: 소개 페이지와 전체 섹션 구성
- `src/Guestbook.jsx`: 익명 인증, Firestore 구독과 방명록 CRUD
- `src/GoogleSignIn.jsx`: Google 로그인 상태 처리
- `src/HeroGame.jsx`: js-dos runtime 지연 로딩과 게임 수명주기
- `src/firebase.js`: Firebase 클라이언트 초기화
- `public/games/doom-shareware-NOTICE.txt`: 외부 게임 자산의 출처와 해시 고지

## 현재 한계

- 저장소에 Firestore rules, indexes와 재현 가능한 Firebase 배포 설정이 없어 방명록 권한 정책을 코드만으로 감사할 수 없습니다.
- Firebase 설정 누락이 방명록만이 아니라 전체 페이지 실행을 막습니다.
- 자동 테스트와 CI가 없으며 Firebase 인증·방명록·게임 수명주기 회귀를 수동으로 확인해야 합니다.
- npm과 pnpm 잠금 파일이 함께 있어 패키지 관리 기준을 하나로 정리할 필요가 있습니다.
- 외부 js-dos runtime과 Shareware 자산은 작성자 코드와 구분되며, 재배포 조건은 각 고지와 원 라이선스를 따라야 합니다.

## 링크

- Website: <https://ssalmuk-e3a30-e3530.web.app>
- GitHub: <https://github.com/nsjjjjjj>
