// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '김우진',      // 이름 (또는 닉네임)
  intro: '아이디어를 코드로 구현하고, 경험을 웹으로 완성합니다.',     // 한 줄 소개
  github: 'https://github.com/enableddrs1/',    // https://github.com/<내아이디>
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://enableddrs1.github.io/26-w04-calculator/', code: 'https://github.com/enableddrs1/26-w04-calculator', summary: '사칙연산과 키보드 입력을 지원하는 계산기', learned: 'AI가 만든 코드를 처음으로 읽고 고쳐 본 결과물', image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://enableddrs1.github.io/26-w04-profilecard/', code: 'https://github.com/enableddrs1/26-w04-profilecard/', summary: '', learned: '', image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://enableddrs1.github.io/26-w05-web-inline/', code: '', summary: '', learned: '', image: '26-w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://enableddrs1.github.io/26-w05-web-plan/', code: '', summary: '', learned: '', image: '26-w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://enableddrs1.github.io/26-w06-apple/', code: '', summary: '', learned: '', image: '26-w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://enableddrs1.github.io/26-w06-minesweeper/', code: '', summary: '', learned: '', image: '26-w06-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://enableddrs1.github.io/26-w08-todo/', code: '', summary: '', learned: '', image: '26-w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://enableddrs1.github.io/26-w09-diary/', code: '', summary: '', learned: '', image: '26-w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://enableddrs1.github.io/26-w10-weather/', code: '', summary: '', learned: '', image: '26-w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://enableddrs1.github.io/26-w11-mobile-otp/', code: '', summary: '', learned: '', image: '26-w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://enableddrs1.github.io/26-w12-password/', code: '', summary: '', learned: '', image: '26-w12-password.png',
  },
]
