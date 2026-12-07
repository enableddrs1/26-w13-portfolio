# 나의 웹콘텐츠 포트폴리오 (`26-w13-portfolio`)

> 이 README는 포트폴리오를 완성한 뒤, 3교시에 직접 채워 넣습니다.
> 실습 안내와 완성 기준은 [`guide.md`](./guide.md)를 참고하세요.

## 소개

한 학기(4~12주차) 동안 제작한 11개의 웹콘텐츠 결과물을 화면 폭에 따라 1열 → 2열 → 3열로 전환되는 반응형 카드 갤러리로 모은 포트폴리오 사이트입니다. 시스템 설정(라이트/다크 모드)에 맞춰 색상이 자동 전환되는 깔끔한 모던 톤과 일반 CSS로 구성했습니다.

## 배포 링크

- GitHub Pages 배포 URL: https://enableddrs1.github.io/26-w13-portfolio/

## Modern Web Guidance 활용

1. **참고한 가이드 ID**: `optimize-image-priority`, `dark-mode`, `card`, `css-layout`, `responsive-design`, `color`, `css`, `accessibility`, `performance`
2. **가이드 적용 후 달라진 점**:
   - **이미지 로딩 최적화 (`optimize-image-priority`, `performance`)**: 모든 스크린샷에 일괄 `loading="lazy"`를 쓰는 대신, 첫 화면에 보이는 상단 카드 3개는 즉시 로딩하고 첫 번째 이미지에만 `fetchPriority="high"`를 지정했습니다. 나머지 아래쪽 카드에만 `loading="lazy"`를 적용하고 `width`/`height`와 `aspect-ratio: 16 / 10`을 함께 지정해 레이아웃 밀림(CLS)을 방지했습니다.
   - **다크 모드 (`dark-mode`, `color`)**: `index.html`에 `<meta name="color-scheme" content="light dark">`를 선언해 초기 화면 깜빡임(FOUC)을 줄였고, CSS에서는 `@media (prefers-color-scheme: dark)` 폴백과 `@supports (color: light-dark(...))`를 함께 사용해 구형·신형 브라우저 모두 대응했습니다.
   - **카드 레이아웃 및 반응형 (`card`, `css-layout`, `responsive-design`)**: 카드를 시맨틱 태그(`article`, `header`, `footer`)로 구성하고 `container: card / inline-size`와 `clamp(... cqi ...)`를 사용해 카드 자체 너비에 맞춰 제목 크기가 조절되게 했습니다.
   - **CSS 구조 및 접근성 (`css`, `accessibility`)**: 전역 `*` 리셋 대신 `@layer`와 `:where()`로 우선순위를 정리했고, 건너뛰기 링크(`.skip-link`), `:focus-visible` 포커스 링, `.visually-hidden` 보조 라벨을 적용해 키보드 및 스크린 리더 탐색성을 높였습니다.

## 결과물 점검 결과

- **수정 완료**: `26-w05-web-inline`의 `url` 값 앞에 들어가 있던 불필요한 공백을 제거했고, 11개 결과물의 배포 화면 스크린샷을 `public/screenshots/`에 저장해 `src/data/projects.js`와 연결했습니다.
- **정상 동작 확인 (8개)**: `26-w04-calculator`, `26-w05-web-inline`, `26-w05-web-plan`, `26-w06-apple`, `26-w08-todo`(화면 상·하단에 머지 충돌 마커가 남아 있음), `26-w09-diary`, `26-w10-weather`, `26-w11-mobile-otp`
- **추가 점검·수정 필요 (3개)**:
  - `26-w04-profilecard`: 현재 GitHub Pages URL에서 404 표시 (Pages 브랜치 설정 확인 필요)
  - `26-w06-minesweeper`: 현재 GitHub Pages URL에서 404 표시 (Pages 브랜치 설정 확인 필요)
  - `26-w12-password`: 현재 GitHub Pages에 Vite 초기 템플릿 화면이 배포되어 있어 실제 앱 재배포 또는 배포 URL 확인 필요

## 한 학기 회고

1. **가장 기억에 남는 결과물과 이유**: <!-- 직접 작성해 주세요 -->
2. **AI 도구 변화에 따른 작업 방식의 변화**: <!-- 직접 작성해 주세요 -->
3. **4주차와 지금의 나를 비교했을 때 할 수 있게 된 것**: <!-- 직접 작성해 주세요 -->
4. **앞으로 포트폴리오에 추가하고 싶은 결과물**: <!-- 직접 작성해 주세요 -->
