# Mission 1-1 · Portfolio

> **HTML · CSS · JavaScript만으로 만든 반응형 포트폴리오**
> 외부 라이브러리 0개. DOM 조작 · 이벤트 · 비동기 · 상태 관리 패턴을 직접 구현했습니다.

- **저장소**: <https://github.com/Pikachu141695/Mission1-1>
- **배포 URL**: <https://pikachu141695.github.io/Mission1-1/>
  - GitHub Pages에서 **Source: `main` / `/ (root)`** 로 설정하면 위 주소에서 바로 열립니다. (배포 방법은 아래 [배포](#배포-github-pages) 참고)

---

## 목차

1. [미리보기](#미리보기)
2. [디자인 컨셉](#디자인-컨셉)
3. [주요 기능](#주요-기능)
4. [사용 기술](#사용-기술)
5. [폴더 구조](#폴더-구조)
6. [실행 방법](#실행-방법)
7. [설정값 한눈에 보기](#설정값-한눈에-보기)
8. [상태 관리 패턴](#상태-관리-패턴-이벤트--상태--렌더링)
9. [GitHub API 연동](#github-api-연동)
10. [폼 유효성 검사](#폼-유효성-검사)
11. [반응형 설계](#반응형-설계)
12. [접근성](#접근성)
13. [학습 목표 정리](#학습-목표-정리)
14. [레이트 리밋 & 트러블슈팅](#레이트-리밋--트러블슈팅)
15. [배포 (GitHub Pages)](#배포-github-pages)
16. [과제 요구사항 체크리스트](#과제-요구사항-체크리스트)

---

## 미리보기

### 데스크톱 · 라이트 모드

<p align="center">
  <img src="images/screenshot-desktop.png" alt="데스크톱 라이트 모드 전체 화면" width="820" />
</p>

### 데스크톱 · 다크 모드

<p align="center">
  <img src="images/screenshot-dark.png" alt="데스크톱 다크 모드 전체 화면" width="820" />
</p>

### 모바일

<p align="center">
  <img src="images/screenshot-mobile.png" alt="모바일 라이트 모드 히어로 화면" width="240" />
  <img src="images/screenshot-mobile-menu.png" alt="모바일 햄버거 메뉴가 열린 화면" width="240" />
  <img src="images/screenshot-mobile-projects.png" alt="모바일 GitHub 프로젝트 목록" width="240" />
  <img src="images/screenshot-mobile-dark.png" alt="모바일 다크 모드 히어로 화면" width="240" />
</p>

---

## 디자인 컨셉

Apple 제품 페이지의 문법을 참고해 **여백 · 타이포그래피 · 재질감** 중심으로 설계했습니다.

- **타이포그래피** — SF Pro 계열 → Inter → Noto Sans KR로 이어지는 폰트 스택. 큰 제목은 `clamp()`와 음수 자간으로 Apple식 헤드라인을 만듭니다.
- **색** — 라이트는 `#ffffff` / `#f5f5f7`, 다크는 `#000000` / `#1d1d1f`. 포인트 컬러는 시스템 블루 `#0071e3`(다크 `#2997ff`)입니다.
- **재질** — 반투명 sticky 헤더(`backdrop-filter`), 1px 헤어라인, 부드러운 그림자, 18~28px 라운드.
- **구성** — 상단 프로모 바 → 중앙 정렬 Hero → Bento Skills → 카드형 Projects → 2열 Contact → 링크가 있는 Footer.
- **인터랙션** — pill 형태 필터, hover 시 살짝 떠오르는 카드, 스크롤 힌트, Hero 타이핑 효과, 역할 문구 크로스페이드, `prefers-reduced-motion` 대응.

> 모든 스타일은 `:root` 디자인 토큰에서 파생되며, `[data-theme="dark"]`에서는 색과 그림자만 교체합니다.

---

## 주요 기능

### 반응형 웹사이트
- 모바일 퍼스트 레이아웃, 브레이크포인트 **768px / 1024px**
- Hero · About · Skills · Projects · Contact · Footer 6개 섹션
- 네비게이션은 Flexbox, 카드 목록은 Grid(`auto-fit` + `minmax`)

### 인터랙티브 UI
- **다크 모드**: 토글 + `localStorage` 저장 + `prefers-color-scheme` 감지
- **햄버거 메뉴**: 열기/닫기, ESC 닫기, 바깥 클릭 닫기, `aria-expanded` 동기화
- **부드러운 스크롤**: 앵커 클릭 시 `scrollIntoView({ behavior: 'smooth' })`
- **스크롤 탑 버튼**: 300px 이상 스크롤 시 등장 → 클릭 시 맨 위로
- **헤더 배경 변경**: 60px 이상 스크롤 시 반투명 + blur + 그림자
- **스크롤 애니메이션**: Intersection Observer(`threshold: 0.2`)로 `.reveal`이 흐림 → 선명하게 등장하고, 화면을 벗어나면 다시 흐려짐
- **현재 섹션 표시**: 스크롤 위치에 따라 네비게이션 링크 강조
- **Hero 타이핑 효과**: 제목 `Hello, I'm Pikachu.`가 한 글자씩 나타나고, 완료 후 커서가 부드럽게 사라짐
- **역할 문구 전환**: Hero 부제목이 blur + fade + slide로 문구를 부드럽게 교체
- **폼 유효성 검사**: 실시간 에러 표시, 제출 시 첫 번째 오류 필드로 포커스

### 외부 API 연동
- GitHub REST API에서 저장소 목록을 가져와 카드로 렌더링
- **로딩 / 성공 / 에러 / 빈 상태** 4가지 UI를 모두 구현
- 에러 시 **다시 시도** 버튼, 403(레이트 리밋) 시 **초기화 시각 안내**
- 언어별 필터(전체 / JavaScript / HTML / Python …) — `Array.filter()`
- 5분 `sessionStorage` 캐시로 불필요한 API 호출 방지

### 상태 유지
- 다크 모드 설정을 `localStorage`에 저장 → 새로고침 후에도 유지
- 첫 페인트 전에 테마를 적용하는 인라인 스크립트로 **깜빡임(FOUC) 방지**

### 배포
- GitHub Pages 정적 배포 (서버 코드 없음)

---

## 사용 기술

| 구분 | 사용 기술 |
| --- | --- |
| 마크업 | HTML5 (시맨틱 태그, `aria-*`, Open Graph) |
| 스타일 | CSS3 (Custom Properties, Flexbox, Grid, `clamp()`, media query) |
| 동작 | JavaScript ES6+ (Vanilla, 외부 라이브러리 없음) |
| 데이터 | GitHub REST API (`/users/{username}/repos`) |
| 배포 | GitHub Pages |
| 개발 도구 | VS Code + Live Server, Chrome DevTools |

> **허용 범위만 사용했습니다.** React · Vue · jQuery · Bootstrap · Tailwind 등은 사용하지 않았고, 웹 폰트(Google Fonts)만 외부 리소스로 불러옵니다. 아이콘은 Font Awesome 대신 **인라인 SVG**로 직접 작성했습니다.

---

## 폴더 구조

```text
Mission1-1/
├─ index.html                  # 메인 페이지 (시맨틱 마크업)
├─ css/
│  └─ style.css                # 디자인 토큰 + 전체 스타일 (mobile first)
├─ js/
│  ├─ config.js                # GitHub 아이디 · 기준값 · Hero 타이핑/역할 문구 설정
│  └─ main.js                  # 상태 · 이벤트 · 렌더링 · API · 폼 검사
├─ images/
│  ├─ profile.png              # 프로필 이미지
│  ├─ favicon.svg              # 파비콘
│  └─ screenshot-*.png         # README용 스크린샷
└─ README.md
```

HTML에서 `css/style.css`를 `<link>`로 연결하고, JS는 **`defer`** 로 불러옵니다.

```html
<link rel="stylesheet" href="css/style.css" />
<script src="js/config.js" defer></script>
<script src="js/main.js" defer></script>
```

`defer` 덕분에 스크립트는 HTML 파싱을 막지 않고, DOM이 준비된 뒤 순서대로 실행됩니다.

---

## 실행 방법

### 1. VS Code + Live Server (권장)

1. VS Code에서 프로젝트 폴더를 엽니다.
2. 확장 프로그램 **Live Server** 설치 → `index.html` 우클릭 → **Open with Live Server**
3. `http://127.0.0.1:5500` 에서 자동 새로고침으로 개발합니다.

### 2. Python 간이 서버

```bash
python -m http.server 8000
# http://localhost:8000
```

> `index.html`을 더블클릭(`file://`)해도 대부분 동작하지만, 브라우저 정책에 따라 히스토리 갱신 등이 제한될 수 있어 **로컬 서버 사용을 권장**합니다.

### GitHub 아이디 바꾸기

`js/config.js`의 한 줄만 수정하면 됩니다.

```js
const CONFIG = Object.freeze({
  github: Object.freeze({
    username: 'Pikachu141695', // ← 본인 GitHub 아이디
    ...
```

---

## 설정값 한눈에 보기

과제에서 "기준값은 자유롭게 변경 가능하나 README에 명시"라고 한 값들입니다.

| 항목 | 값 | 코드 위치 |
| --- | --- | --- |
| 헤더 배경 변경 기준 | **60px** | `CONFIG.ui.headerScrollOffset` |
| 스크롤 탑 버튼 노출 기준 | **300px** | `CONFIG.ui.scrollTopOffset` |
| Intersection Observer 임계값 | **0.2** | `CONFIG.ui.revealThreshold` |
| API 캐시 유효 시간 | **5분** | `CONFIG.github.cacheTtl` |
| 모바일 브레이크포인트 | **768px** | `css/style.css` |
| 데스크톱 브레이크포인트 | **1024px** | `css/style.css` |
| GitHub API 페이지 크기 | **100개** | `CONFIG.github.perPage` |
| Hero 타이핑 속도 | **85ms/글자** | `CONFIG.heroTyping.speed` |
| 폴더 제외 여부 | 포크 저장소 제외 | `CONFIG.github.includeForks` |

---

## 상태 관리 패턴 (이벤트 → 상태 → 렌더링)

`js/main.js`에는 앱의 상태를 한 곳에 모아 둔 **`state` 객체**가 있습니다.

```js
const state = {
  theme: 'light',              // 'light' | 'dark'
  menuOpen: false,             // 모바일 메뉴
  projects: [],                // 정규화된 저장소 목록
  projectsStatus: 'idle',      // idle | loading | success | error | empty
  activeLanguage: 'all',       // 언어 필터
  form: {
    values: { name: '', email: '', message: '' },
    errors: { name: '', email: '', message: '' },
    touched: { ... },
    status: 'idle',            // idle | success
  },
};
```

이벤트 핸들러는 **state만 바꾸고**, 화면은 항상 **render 함수**가 state를 읽어서 그립니다.

| # | 사용자 이벤트 | 바뀌는 상태 | 호출되는 렌더 함수 | 화면 변화 |
| --- | --- | --- | --- | --- |
| 1 | 다크 모드 버튼 클릭 | `state.theme` | `renderTheme()` | `html[data-theme]` 변경, 아이콘/aria 갱신, `localStorage` 저장 |
| 2 | 햄버거 버튼 클릭 | `state.menuOpen` | `renderMenu()` | `.nav-menu.active`, `aria-expanded`, body 스크롤 잠금 |
| 3 | 언어 필터 클릭 | `state.activeLanguage` | `renderProjects()` | 카드 목록 · 개수 텍스트 · `aria-pressed` 갱신 |
| 4 | GitHub API 호출 | `state.projectsStatus` | `renderProjects()` | 스피너(로딩) → 카드(성공) / 에러 패널 / 빈 상태 |
| 5 | 폼 입력 · 제출 | `state.form.errors`, `touched` | `renderForm()` | 필드 에러 메시지, 성공 배너, `aria-invalid` |
| 6 | 스크롤 | 브라우저의 스크롤 위치 | `update()` (rAF) | 헤더 배경, 스크롤 탑 버튼 표시 |

### 예시: 필터 버튼 하나의 흐름

```js
// 1) 이벤트
dom.projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;

  // 2) 상태 변경
  state.activeLanguage = button.dataset.language;

  // 3) 렌더링
  renderProjects();
});
```

`renderProjects()`는 다시 `renderProjectFilters → renderProjectStatus → renderProjectGrid → renderProjectCount`를 호출합니다.
**"상태가 바뀌면 화면을 다시 그린다"** 는 React의 상태-렌더링 흐름과 같은 구조입니다.

---

## GitHub API 연동

### 엔드포인트

```text
GET https://api.github.com/users/{username}/repos?per_page=100&sort=updated
```

### 4가지 상태

| 상태 | 조건 | UI |
| --- | --- | --- |
| **로딩** | 요청 시작 | 스피너 + "프로젝트를 불러오는 중입니다…" + 스켈레톤 카드 6개 |
| **성공** | 응답 200 + 데이터 있음 | 저장소 카드 그리드 + 언어 필터 + 총 개수 |
| **에러** | 네트워크 오류 / 4xx / 5xx | "프로젝트를 불러올 수 없습니다" + **다시 시도** 버튼 |
| **빈 상태** | 응답 200 + 데이터 0개 | "표시할 프로젝트가 없습니다" |

### 비동기 처리

```js
const loadProjects = async ({ force = false } = {}) => {
  state.projectsStatus = 'loading';
  renderProjects();                       // 로딩 UI

  try {
    const response = await fetch(buildApiUrl(), {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) throw createApiError(response);

    const repos = await response.json();

    const visibleRepos = repos
      .filter((repo) => CONFIG.github.includeForks || !repo.fork)
      .map(normalizeRepo)
      .sort(sortRepos);
    // ...
  } catch (error) {
    state.projectsStatus = 'error';
    state.projectsError = error.message;
  } finally {
    renderProjects();                     // 상태에 맞는 UI
  }
};
```

- `map`으로 API 원본을 화면용 객체로 변환
- `filter`로 포크 제외 및 언어 필터
- `sort`로 별점 → 최신순 정렬
- API에서 받은 문자열은 `escapeHtml()`로 이스케이프해서 `innerHTML`에 넣습니다.

### 레이트 리밋 대응
- 인증 없는 GitHub API는 **시간당 60회** 제한이 있습니다.
- 응답 헤더 `x-ratelimit-remaining === '0'` 이면 `x-ratelimit-reset`을 시각으로 변환해 안내합니다.
  예: `GitHub API 호출 한도를 초과했습니다. 14:20 이후에 다시 시도해 주세요.`
- 같은 세션에서 5분간은 `sessionStorage` 캐시를 사용합니다.
- **다시 시도** 버튼은 캐시를 무시하고(`force: true`) 새로 요청합니다.

---

## 폼 유효성 검사

| 필드 | 규칙 | 에러 메시지 예시 |
| --- | --- | --- |
| 이름 | 필수, 2자 이상 | `이름은 2자 이상 입력해 주세요.` |
| 이메일 | 필수, 이메일 정규식 | `올바른 이메일 형식이 아닙니다. (예: you@example.com)` |
| 메시지 | 필수, 10자 이상 | `메시지는 10자 이상 입력해 주세요. (현재 3자)` |

- `novalidate` + `event.preventDefault()`로 브라우저 기본 검증 대신 직접 검증합니다.
- `input` 이벤트: 이미 에러가 난 필드나 `blur`된 필드는 **실시간 재검증**
- `focusout` 이벤트: 필드를 벗어나면 한 번 검증
- `submit` 이벤트: 전체 검증 → 첫 번째 오류 필드로 포커스 이동
- 에러 메시지는 각 입력창 바로 아래에 표시되고 `role="alert"`로 읽힙니다.
- 성공 시 success 배너를 표시하고 폼을 초기화합니다.
  (데모이므로 실제 서버 전송은 하지 않습니다. Formspree/EmailJS 연동 지점은 `submit` 핸들러의 성공 분기입니다.)

---

## 반응형 설계

**모바일 퍼스트** — 기본 스타일은 모바일 기준으로 작성하고 `min-width` 미디어 쿼리로 확장합니다.

| 구간 | 레이아웃 |
| --- | --- |
| ~767px | 1열, 햄버거 메뉴, Hero 비주얼 숨김, 카드 1열 |
| 768px~ | 네비게이션 가로 표시, About 2열, Contact 2열, 햄버거 숨김 |
| 1024px~ | Hero 2열(텍스트 + 코드 윈도우), 프로젝트 3열 |

### Flexbox vs Grid — 이 프로젝트에서의 선택 기준

- **Flexbox**: 한 방향(가로 또는 세로)으로 요소를 배치할 때.
  → 네비게이션(로고 왼쪽 / 메뉴 오른쪽), 버튼 그룹, 카드 내부 메타 정보, 푸터.
- **Grid**: 행과 열을 동시에 제어해야 할 때.
  → Projects 카드(`repeat(auto-fit, minmax(...))`), Skills 카드, About/Contact의 2열 레이아웃.
- 간단히 말해 **"한 줄 정렬은 Flex, 2차원 배치는 Grid"** 를 기준으로 잡았습니다.

---

## 접근성

- 시맨틱 태그: `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`
- 모든 이미지에 의미 있는 `alt` (장식용 요소는 `aria-hidden="true"`)
- 모든 폼 요소에 `<label for="...">` 연결
- `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-invalid`, `aria-live`, `aria-current` 사용
- 키보드만으로 모든 기능 사용 가능 + `:focus-visible` 아웃라인
- 본문 바로가기 **skip link**
- `prefers-reduced-motion` 사용자는 애니메이션·문구 전환 최소화
- 텍스트 대비를 고려한 라이트/다크 팔레트

---

## 학습 목표 정리

### 1. 시맨틱 태그를 왜 쓰고, 어떤 기준으로 구조를 설계했나?

시맨틱 태그는 "이 영역이 무엇인지"를 브라우저·검색엔진·스크린 리더에게 알려 줍니다.
`div`만 쓰면 문서 구조를 사람이 읽어야 알 수 있지만, `header`/`nav`/`main`/`section`을 쓰면
**의미가 코드에 드러나고** 접근성 트리와 SEO가 좋아집니다.

설계 기준은 **"한 화면 안에서 역할이 바뀌는 경계"** 입니다.
전역 네비게이션은 `header > nav`, 페이지의 핵심 콘텐츠는 `main`, 주제별 묶음은 `section`,
그 안의 독립적인 카드는 `article`, 반복되는 링크 묶음은 `ul > li`로 나눴습니다.

### 2. Flexbox와 Grid의 차이, 언제 무엇을 선택하나?

- Flexbox는 **1차원** 레이아웃입니다. 아이템 크기와 순서를 한 축 기준으로 유연하게 배치합니다.
- Grid는 **2차원** 레이아웃입니다. 행/열 트랙을 정의하고 아이템을 셀에 배치합니다.
- 이 프로젝트에서는 네비게이션·버튼·푸터처럼 **한 줄 정렬**은 Flexbox,
  카드 목록·About/Contact처럼 **열과 행을 함께 맞춰야 하는 곳**은 Grid를 사용했습니다.
- Grid의 `auto-fit` + `minmax()`는 미디어 쿼리 없이도 카드 개수에 맞춰 열 수가 자동으로 바뀝니다.

### 3. querySelector로 DOM을 선택하고 addEventListener로 이벤트를 연결하는 흐름

```js
const themeToggle = document.querySelector('#theme-toggle'); // 1) 요소 선택
themeToggle.addEventListener('click', () => {                // 2) 이벤트 연결
  state.theme = state.theme === 'dark' ? 'light' : 'dark';    // 3) 상태 변경
  renderTheme();                                             // 4) 화면 갱신
});
```

`querySelector`는 첫 번째 일치 요소, `querySelectorAll`은 모든 요소를 반환합니다.
`querySelectorAll`의 결과는 `NodeList`라서 `Array.from()`으로 배열로 바꿔 `map`/`filter`를 씁니다.
동적으로 생기는 필터 버튼·재시도 버튼은 **이벤트 위임**(부모에 리스너 + `closest()`)으로 처리해
요소를 다시 그려도 이벤트가 유지됩니다.

### 4. 화살표 함수, 구조분해 할당, 배열 메서드는 왜 필요하고 어떻게 쓰나?

- **화살표 함수**: 콜백에서 `this`를 새로 만들지 않아 이벤트 핸들러·배열 콜백에 안전하고 짧습니다.
  ```js
  const visible = state.projects.filter((repo) => repo.language === 'HTML');
  ```
- **구조분해 할당**: 필요한 값만 꺼내 코드 의도를 드러냅니다.
  ```js
  const normalizeRepo = ({ name, html_url, stargazers_count, topics = [] }) => ({ ... });
  const { phrases, interval } = CONFIG.roles;
  ```
- **map**: 원본 배열을 같은 길이의 새 배열로 변환합니다. (API 데이터 → 카드 HTML)
- **filter**: 조건을 만족하는 항목만 남깁니다. (포크 제외, 언어 필터)
- **forEach**: 각 항목에 대해 부수 효과를 실행합니다. (DOM 요소마다 이벤트 연결)
- **reduce**: 언어별 개수를 하나의 객체로 누적합니다.

### 5. fetch + async/await로 데이터를 가져오고 상태를 UI로 표현하는 방법

`async` 함수 안에서 `await fetch()`로 응답을 기다리고, `response.ok`를 확인한 뒤 `await response.json()`으로 데이터를 꺼냅니다.
요청 **전에** `loading`, 성공하면 `success`/`empty`, 실패하면 `error`로 상태를 바꾸고,
`try/catch/finally`에서 항상 `renderProjects()`를 호출해 상태에 맞는 화면을 그립니다.
로딩은 스피너, 성공은 카드, 에러는 메시지 + 재시도 버튼, 빈 데이터는 안내 문구로 표현했습니다.

### 6. 이벤트 → 상태 변경 → DOM 업데이트가 어떻게 연결되는가? (React의 기초)

이 프로젝트의 모든 기능은 같은 사이클을 따릅니다.

```text
사용자 이벤트  →  state 변경  →  render 함수  →  DOM 변경
   (click)        (menuOpen)      (renderMenu)     (.is-open)
```

React에서는 이 흐름이 `setState → 리렌더링`으로 자동화되어 있고, 여기서는 `renderX()`를 직접 호출합니다.
DOM을 직접 조작하는 대신 **상태를 먼저 바꾸고 상태에서 화면을 계산**하는 습관이
컴포넌트 · 상태 · 이벤트라는 React 개념으로 그대로 이어집니다.

---

## 레이트 리밋 & 트러블슈팅

| 증상 | 원인 | 해결 |
| --- | --- | --- |
| 카드 대신 "프로젝트를 불러올 수 없습니다" | 네트워크 끊김 / API 오류 | **다시 시도** 버튼 또는 네트워크 확인 |
| `403` + "호출 한도를 초과했습니다" | 시간당 60회 제한 | 안내된 초기화 시각 이후 재시도, 새로고침 반복 자제 |
| `404` + "GitHub 사용자를 찾을 수 없습니다" | `config.js`의 username 오타 | `CONFIG.github.username` 확인 |
| 프로젝트가 하나도 안 보임 | 모든 저장소가 포크이거나 비공개 | `includeForks: true`로 변경하거나 공개 저장소 생성 |
| 다크 모드가 새로고침 후 풀림 | `localStorage` 차단(시크릿 모드 등) | 일반 창에서 확인 |
| 폰트가 다르게 보임 | Google Fonts 차단 | 시스템 폰트로 자동 대체 (기능 영향 없음) |

> **레이트 리밋 확인**: <https://api.github.com/rate_limit>

---

## 배포 (GitHub Pages)

### 1. 저장소에 올리기

```bash
git init
git add .
git commit -m "feat: Mission 1-1 portfolio"
git branch -M main
git remote add origin https://github.com/Pikachu141695/Mission1-1.git
git push -u origin main
```

### 2. Pages 켜기

1. GitHub 저장소 → **Settings** → **Pages**
2. **Build and deployment → Source**를 **Deploy from a branch**로 선택
3. Branch를 **`main`**, 폴더를 **`/ (root)`** 로 설정 후 **Save**
4. 1~2분 뒤 아래 주소에서 접속

```text
https://pikachu141695.github.io/Mission1-1/
```

> 저장소 이름이 `Mission1-1`이므로 URL에 **대소문자까지 동일하게** `/Mission1-1/`이 들어갑니다.
> 페이지가 404라면 Settings → Pages의 배포 상태와 브랜치 설정을 다시 확인하세요.

### 3. 배포 후 확인할 것

- [ ] 모바일에서 햄버거 메뉴가 열리고 닫힌다
- [ ] 다크 모드 토글 후 새로고침해도 유지된다
- [ ] Projects에 실제 저장소 6개가 보인다
- [ ] 언어 필터가 동작한다
- [ ] 빈 폼 제출 시 에러 메시지가 보인다
- [ ] 정상 입력 후 성공 메시지가 보인다
- [ ] 300px 스크롤 시 맨 위로 버튼이 나타난다

---

## 과제 요구사항 체크리스트

### 프로젝트 기본 구성
- [x] `index.html` / `css/` / `js/` / `images/` 역할 분리
- [x] 외부 CSS · JS 연결 (`defer` 사용)
- [x] Live Server로 실행 가능

### HTML (시맨틱 마크업)
- [x] `header`, `nav`, `main`, `section`, `article`, `footer`, `aside`, `figure` 사용
- [x] Hero · About · Skills · Projects · Contact · Footer 6개 섹션
- [x] 네비게이션 앵커 링크
- [x] 모든 이미지에 `alt`
- [x] `<label for>` ↔ `id` 매칭

### CSS
- [x] 외부 스타일시트 `css/style.css`
- [x] `:root` CSS 변수 (색상 · 폰트 · 간격)
- [x] `[data-theme="dark"]` 다크 모드 변수
- [x] 네비게이션 Flexbox / 카드 Grid(`auto-fit`, `minmax`)
- [x] 모바일 퍼스트 + 768px · 1024px 브레이크포인트
- [x] 모바일에서 햄버거 표시 / 메뉴 숨김
- [x] hover + transition + box-shadow

### JavaScript
- [x] `defer` 연결, `const`/`let`만 사용
- [x] 인라인 `onclick` 없이 `addEventListener`
- [x] `querySelector`, `querySelectorAll`
- [x] `textContent`, `innerHTML`, `classList`
- [x] `click`, `submit`, `scroll`, `input`, `focusout`, `keydown` 이벤트
- [x] `event.preventDefault()`

### 인터랙션
- [x] 햄버거 토글 (`classList.toggle('active')`, `aria-expanded`)
- [x] 부드러운 스크롤
- [x] 스크롤 탑 버튼 (300px, README 명시)
- [x] 네비게이션 배경 변경 (60px, README 명시)
- [x] 다크 모드 + `localStorage` 유지
- [x] Intersection Observer 스크롤 애니메이션 (threshold 0.2, blur ↔ clear 양방향)
- [x] 폼 필수값 · 이메일 형식 · 필드 근처 에러 메시지 · 성공 메시지

### ES6+ & 배열 메서드
- [x] 화살표 함수
- [x] 템플릿 리터럴
- [x] 구조분해 할당
- [x] `map`(카드 변환) · `filter`(언어 필터, 포크 제외) · `forEach`(DOM 순회) · `reduce`(언어 개수)

### 비동기 & API
- [x] `fetch` + `async/await`
- [x] `https://api.github.com/users/Pikachu141695/repos`
- [x] 로딩 · 성공 · 에러 · 빈 상태
- [x] 재시도 버튼, 403 레이트 리밋 안내
- [x] `try/catch/finally`

### 상태 관리
- [x] `state` 객체 + 이벤트 → 상태 → 렌더링 흐름
- [x] 3가지 이상의 상태-렌더링 흐름 (테마, API, 폼, 필터)

### 보너스
- [x] 언어별 프로젝트 필터 (`Array.filter`)
- [x] Hero 제목 타이핑 효과 (보너스 2)
- [x] Hero 역할 문구 크로스페이드 (blur + fade + slide)
- [x] 시스템 다크 모드 감지 (`prefers-color-scheme`)
- [ ] 폼 실제 전송 (Formspree/EmailJS) — 데모용으로 미연동

### 제약 준수
- [x] React · Vue · jQuery · Bootstrap · Tailwind 미사용
- [x] 인라인 `style="..."` 미사용
- [x] 최신 Chrome 기준 동작 확인
