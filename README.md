# Mission 1-1 · 반응형 포트폴리오

자기소개, 기술 목록, GitHub 저장소 목록, 문의 폼을 한 페이지에 담은 반응형 포트폴리오 웹사이트입니다. 라이브러리 없이 HTML, CSS, JavaScript만으로, 누른 것에 따라 값이 바뀌고 화면이 다시 그려지는 웹의 동작을 만들었습니다.

## 한눈에 보기

| 항목 | 내용 |
| --- | --- |
| 만든 것 | 휴대전화부터 데스크톱까지 화면에 맞춰 보이는 한 페이지 포트폴리오 |
| 사용 기술 | HTML, CSS, JavaScript, GitHub API. 외부 라이브러리 없음(웹 폰트만 사용) |
| 배포 주소 | <https://pikachu141695.github.io/Mission1-1/> (GitHub 배포 기록 success, 2026-12-23) |
| 저장소 | <https://github.com/Pikachu141695/Mission1-1> |
| 확인한 환경 | Chrome 159(Ubuntu 24.04), 화면 너비 390, 768, 1024, 1280px |
| 필수 요구사항 | 31개 중 29개 충족, 2개 일부 충족(헤더 배경색, 배포 주소에서 확인) |
| 보너스 과제 | 4개 모두 완료. 문의 폼은 Formspree를 거쳐 실제 이메일로 도착합니다. |

## 둘러보는 순서

위에서부터 차례로 누르면 화면, 조작, 데이터, 상태 관리, 배포 순서로 설명이 이어집니다.

| # | 볼 것 | 핵심 |
| --- | --- | --- |
| 1 | [미리보기](#미리보기) | 6개 구역이 한 페이지에 있고, 화면이 좁아지면 한 줄로 바뀝니다. |
| 2 | [메뉴와 스크롤](#메뉴와-스크롤) | 좁은 화면에서는 메뉴를 햄버거 버튼 뒤에 숨기고, 내려가면 맨 위로 버튼이 생깁니다. |
| 3 | [다크 모드](#다크-모드) | 고른 테마를 브라우저에 저장해서 다시 열어도 또 누를 필요가 없습니다. |
| 4 | [Projects의 네 가지 상태](#projects의-네-가지-상태) | 기다리는 중이거나 실패했을 때도 빈 화면 대신 무슨 일인지 알려 줍니다. |
| 5 | [문의 폼](#문의-폼) | 잘못 적으면 그 칸 바로 아래에 이유를 보여 줘서 어디를 고칠지 알 수 있습니다. |
| 6 | [상태 관리 패턴](#상태-관리-패턴-이벤트--상태--렌더링) | 테마, 메뉴, 필터, 폼은 이벤트가 값을 바꾸고 render 함수가 그 값으로 화면을 그려, 둘이 어긋나지 않습니다. |
| 7 | [배포 후 확인](#3-배포-후-확인할-것) | GitHub Pages에 올렸고, 어디까지 확인했는지 표에 나눠 적었습니다. |

### 짧은 시연

[배포 주소](https://pikachu141695.github.io/Mission1-1/)를 열면 설치 없이 보여 줄 수 있습니다. 내려받아 열 때는 아래 세 줄을 씁니다.

```bash
git clone https://github.com/Pikachu141695/Mission1-1.git
cd Mission1-1
python -m http.server 8111
```

| 순서 | 할 일 | 보여야 하는 것 |
| --- | --- | --- |
| 1 | <http://localhost:8111> 열기 | 제목이 한 글자씩 나타나고, Projects에 저장소 카드 |
| 2 | 테마 버튼(해 또는 달 모양)을 누르고 F5 | 바꾼 테마가 그대로 유지 |
| 3 | 창 폭을 768px보다 좁게 줄이기 | 메뉴가 사라지고 햄버거 버튼이 나타남 |
| 4 | Contact에서 빈 칸으로 `메시지 보내기` | 세 칸 아래에 각각 안내 문구 |
| 5 | 인터넷을 끊고 새 탭에서 같은 주소 열기 | `프로젝트를 불러올 수 없습니다`와 `다시 시도` 버튼 |
| 6 | 인터넷을 연결하고 `다시 시도` 누르기 | 저장소 카드가 나타남 |

## 요구사항 달성표

과제에 적힌 요구사항을 옮기고, 실제 결과와 확인할 곳을 붙였습니다. O는 충족, △는 일부 충족, X는 하지 않은 것입니다. 실제 결과는 저장소를 로컬 서버로 열어 확인한 값이며, GitHub 응답은 저장해 둔 목록으로 대신했습니다([확인 방법](#확인-방법)).

### 화면 구성 (HTML, CSS)

| 요구사항 | 달성 | 실제 결과 | 확인할 곳 |
| --- | --- | --- | --- |
| `index.html`, `css/`, `js/`, `images/` 분리와 CSS, JS 연결 | O | `css/style.css`, `js/config.js defer=true`, `js/main.js defer=true` | [구조](#폴더-구조), [코드](index.html#L39-L41) |
| 시맨틱 태그 `header`, `nav`, `main`, `section`, `article`, `footer` | O | `header 5, nav 2, main 1, section 5, article 25, aside 1, figure 1, footer 1` | [기록](#처음-열기), [설명](#접근성) |
| Hero(인사말, CTA), About, Skills, Projects, Contact, Footer(저작권, 소셜 링크) | O | `main 안의 section: hero, about, skills, projects, contact`와 Footer | [화면](#미리보기), [기록](#처음-열기) |
| 네비게이션에서 각 섹션으로 가는 앵커 링크 | O | `#about 있음, #skills 있음, #projects 있음, #contact 있음` | [기록](#처음-열기), [코드](index.html#L68-L73) |
| 모든 이미지의 `alt`, 폼 `<label>`의 for-id 연결 | O | 이미지에 `alt`가 있고 `for="email" id="email"` 등 3개 모두 연결 | [기록](#처음-열기), [코드](index.html#L415-L457) |
| `:root` 변수(색, 폰트, 간격)와 `[data-theme="dark"]` 변수 | O | 색, 글꼴, 간격을 변수로 정의. 다크에서는 색과 그림자만 바꿈 | [변수](css/style.css#L10-L78), [다크](css/style.css#L80-L116) |
| 네비게이션 Flexbox (로고 왼쪽, 메뉴 오른쪽) | O | `로고 100~210, 메뉴 551~803, 버튼 묶음 1144~1180`. 로고는 왼쪽, 버튼 묶음은 오른쪽 끝이고 메뉴는 그 사이. 과제 예시 그림의 배치를 따름 | [기록](#화면-너비별-배치), [코드](css/style.css#L447-L454) |
| Projects 카드 Grid (`auto-fit`, `minmax`) | O | 390px 1열, 768px 2열, 1024px 이상 3열 | [기록](#화면-너비별-배치), [코드](css/style.css#L1207-L1212) |
| 모바일 퍼스트, 브레이크포인트 768px와 1024px | O | 기본이 1열이고 768px, 1024px에서 넓은 배치를 덧붙임 | [설명](#반응형-설계), [코드](css/style.css#L1764-L1857) |
| 버튼과 카드의 hover와 transition, 카드의 box-shadow | O | 카드는 위로 4px 뜨고 그림자가 진해지며, 버튼은 색이 바뀜 | [기록](#효과와-키보드), [버튼](css/style.css#L328-L358), [카드](css/style.css#L990-L1004) |

### JavaScript와 인터랙션

| 요구사항 | 달성 | 실제 결과 | 확인할 곳 |
| --- | --- | --- | --- |
| `const`, `let`만 사용, `onclick` 대신 `addEventListener`, 인라인 `style` 금지 | O | `var 선언: 0건`, `onclick, onsubmit, oninput, style= : 0건` | [검색](#콘솔-오류와-코드-검색) |
| `querySelector(All)`, `textContent`, `innerHTML`, `classList`, click, submit, scroll, input 이벤트 | O | `focusout`, `keydown`까지 처리하고 `preventDefault()`로 기본 동작을 막음 | [선택](js/main.js#L26-L56), [변경](js/main.js#L848-L882), [innerHTML](js/main.js#L681-L694), [이벤트](docs/browser-check.md#코드-검색) |
| 모바일 햄버거: 누르면 메뉴가 나오고 다시 누르면 사라짐 (`classList.toggle('active')`) | O | `class="nav-menu active"`, 다시 누르면 `class="nav-menu"` | [기록](#메뉴와-스크롤), [코드](js/main.js#L157-L174) |
| 메뉴를 누르면 해당 섹션으로 부드럽게 이동 | O | scrollY가 `163, 1290, 2207` 순으로 늘며 Projects에 도착 | [기록](#메뉴와-스크롤), [코드](js/main.js#L236-L260) |
| 300px 이상에서 맨 위로 버튼, 누르면 맨 위로 | O | 299에서 `hidden`, 300에서 `visible`, 누르면 scrollY 0 | [기록](#메뉴와-스크롤), [코드](js/main.js#L207-L233) |
| 60px 이상에서 네비게이션 배경색 변경 | △ | 60px부터 그림자만 생기고 배경색 `rgba(255, 255, 255, 0.72)`는 그대로 | [기록](#메뉴와-스크롤), [코드](css/style.css#L432-L445) |
| 다크 모드 토글, 로컬스토리지 저장, 새로고침 후 유지 | O | 새로고침 뒤에도 `data-theme=dark localStorage=dark` | [기록](#다크-모드), [코드](js/main.js#L121-L138) |
| Intersection Observer 스크롤 애니메이션 (threshold 0.2 이상) | O | threshold `0.2`. 15% 보이면 `is-visible=false`, 34% 보이면 `true` | [기록](#메뉴와-스크롤), [코드](js/main.js#L294-L313) |
| 문의 폼(이름, 이메일, 메시지): 필수값, 이메일 형식, 칸 근처 에러, 성공 메시지 | O | `올바른 이메일 형식이 아닙니다. (예: you@example.com)` | [기록](#문의-폼), [코드](js/main.js#L917-L993) |
| 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`, `filter`, `forEach` | O | `js/main.js`에 `map` 8곳, `filter` 2곳, `forEach` 8곳, `reduce` 1곳 | [검색](#콘솔-오류와-코드-검색), [코드](js/main.js#L440-L460) |

### GitHub API와 상태 관리

| 요구사항 | 달성 | 실제 결과 | 확인할 곳 |
| --- | --- | --- | --- |
| `fetch`, `async/await`, `try/catch`로 본인 저장소를 받아 카드 표시 | O | `저장소 카드 19개`, 새로고침해도 `api.github.com 요청은 누적 1건`(5분 캐시) | [기록](#projects의-네-가지-상태), [코드](js/main.js#L525-L574) |
| 로딩 상태: 스피너나 "로딩 중" 글자 | O | `스피너 1개, 뼈대 카드 6개`, `프로젝트를 불러오는 중입니다…` | [화면](#projects의-네-가지-상태), [코드](js/main.js#L706-L715) |
| 에러 상태: "프로젝트를 불러올 수 없습니다"와 재시도 버튼, 403 처리 | O | `GitHub API 호출 한도를 초과했습니다.`, 버튼 `다시 시도` | [화면](#projects의-네-가지-상태), [코드](js/main.js#L500-L523) |
| 빈 상태: "표시할 프로젝트가 없습니다" | O | `표시할 프로젝트가 없습니다` | [화면](#projects의-네-가지-상태), [코드](js/main.js#L730-L738) |
| "이벤트, 상태 변경, 화면 갱신" 흐름 3가지 이상 | O | 테마, 메뉴, API 상태, 언어 필터, 폼의 5가지 | [설명](#상태-관리-패턴-이벤트--상태--렌더링), [코드](js/main.js#L64-L93) |

### 개발 환경, 배포, 제출물

| 요구사항 | 달성 | 실제 결과 | 확인할 곳 |
| --- | --- | --- | --- |
| VS Code와 Live Server로 개발 환경 구성 | O | 개발 도구는 `VS Code + Live Server, Chrome DevTools`. 여는 순서를 적었고 화면 기록은 없음 | [도구](#사용-기술), [방법](#실행-방법) |
| React, Vue, jQuery, Bootstrap, Tailwind 등 외부 라이브러리 금지 | O | 밖에서 불러오는 것은 Google Fonts뿐. 아이콘은 HTML에 적은 SVG와 글자 기호 | [검색](#콘솔-오류와-코드-검색), [기술](#사용-기술) |
| GitHub Pages로 배포, 접속 URL | O | 배포 기록 `success`, 커밋 `0dd6dea`, 2026-12-23T05:45:00Z | [배포](#배포-github-pages) |
| 배포 주소에서 반응형, 인터랙션, API 연동, 폼 검사가 모두 동작 | △ | 폼 검사와 전송은 배포 주소에서 확인. 나머지는 같은 코드를 로컬 서버에서 확인 | [표](#3-배포-후-확인할-것) |
| README에 설명, 사용 기술, 배포 URL, 데스크톱, 모바일, 다크 모드 스크린샷 | O | 모두 있고 저장소 URL도 함께 적음 | [화면](#미리보기), [기술](#사용-기술), [표](#한눈에-보기) |
| 최신 Chrome에서 정상 동작 | O | Chrome 159의 정상 흐름에서 콘솔 오류 `0건` | [기록](#콘솔-오류와-코드-검색) |

### 보너스 과제

| 요구사항 | 달성 | 실제 결과 | 확인할 곳 |
| --- | --- | --- | --- |
| 언어별 필터 버튼과 `array.filter()` | O | Python을 누르면 `Python · 8개 / 전체 19개` | [기록](#projects의-네-가지-상태), [코드](js/main.js#L578-L581) |
| Hero 타이핑 효과 | O | `"Hello, "`에서 `"Hello, I'm Pikachu."`까지 한 글자씩 | [기록](#효과와-키보드), [코드](js/main.js#L319-L374) |
| Formspree나 EmailJS로 실제 이메일 전송 | O | 배포 주소에서 보낸 메시지가 Formspree 접수 목록을 거쳐 받은 메일함에 도착 | [기록](#formspree-실제-전송), [코드](js/main.js#L895-L915) |
| 시스템 다크 모드 감지 (`prefers-color-scheme`) | O | 저장값 없이 시스템이 dark면 `data-theme=dark localStorage=null` | [기록](#다크-모드), [코드](index.html#L29-L32) |

## 과제 목표별 설명

| 과제 목표 | 한 문장 답 | 자세히 |
| --- | --- | --- |
| 시맨틱 태그를 쓰는 이유와 구조를 설계한 기준 | 태그 이름이 영역의 역할을 알려 주기 때문이며, 역할이 바뀌는 경계마다 나눴습니다. | [설명](#1-시맨틱-태그를-왜-쓰고-어떤-기준으로-구조를-설계했나) |
| Flexbox와 Grid의 차이, 언제 무엇을 고르는지 | 한 줄로 늘어놓을 때는 Flexbox, 행과 열을 함께 맞출 때는 Grid를 씁니다. | [설명](#2-flexbox와-grid의-차이-언제-무엇을-선택하나) |
| querySelector로 고르고 addEventListener로 연결하는 흐름 | 화면의 요소를 먼저 찾고, 그 요소에서 일이 생기면 실행할 함수를 걸어 둡니다. | [설명](#3-queryselector로-dom을-선택하고-addeventlistener로-이벤트를-연결하는-흐름) |
| 화살표 함수, 구조분해 할당, map과 filter를 왜 어떻게 쓰는지 | 콜백은 화살표 함수로 짧게 쓰고 필요한 값만 꺼내며, 목록을 map으로 바꾸고 filter로 걸러 코드가 짧고 뜻이 분명합니다. | [설명](#4-화살표-함수-구조분해-할당-배열-메서드는-왜-필요하고-어떻게-쓰나) |
| fetch와 async/await, 로딩, 성공, 실패를 화면에 나타낸 방법 | 요청 전에는 로딩, 결과에 따라 성공, 빈 상태, 에러로 값을 바꾸고 그 값대로 그립니다. | [설명](#5-fetch--asyncawait로-데이터를-가져오고-상태를-ui로-표현하는-방법), [기록](#projects의-네-가지-상태) |
| 이벤트, 상태 변경, DOM 업데이트가 연결되는 방식 | 이벤트가 state의 값을 바꾸면 render 함수가 그 값을 읽어 화면(DOM)을 다시 만듭니다. | [설명](#6-이벤트--상태-변경--dom-업데이트가-어떻게-연결되는가-react의-기초) |

## 자주 묻는 질문

### 왜 React 같은 프레임워크 없이 만들었나요?

외부 라이브러리를 쓰지 않는 것이 조건이고, React를 배우기 전에 DOM, 이벤트, 비동기가 어떻게 움직이는지 하나씩 확인하는 것이 목적이기 때문입니다. 대신 값이 바뀔 때마다 render 함수를 코드에서 불러야 하고, 빠뜨리면 화면에는 예전 값이 남습니다. ([코드](js/main.js#L784-L803))

### 필터 버튼은 누를 때마다 새로 만드는데 왜 클릭이 계속되나요?

버튼마다가 아니라 버튼을 담은 상자에 클릭 리스너를 하나만 걸었기 때문입니다(이벤트 위임). 클릭은 상자까지 전달되고, `closest('.filter-btn')`로 어느 버튼인지 찾습니다. 누르기 전의 버튼 요소가 문서에서 사라진 뒤에도 새 버튼은 그대로 눌렸습니다. ([코드](js/main.js#L796-L809), [기록](#projects의-네-가지-상태))

### fetch는 403이나 404도 실패로 치지 않는데 에러 화면은 어떻게 나오나요?

fetch는 응답을 받기만 하면 오류를 내지 않아서, `response.ok`를 확인해 실패 응답이면 코드가 `throw`합니다. 연결 자체가 안 되면 fetch가 `TypeError`를 던지고, 두 경우 모두 같은 `catch`에서 상태를 error로 바꿉니다. 확인 삼아 이 검사를 빼고 403을 보내면, 안내 객체를 저장소 목록처럼 다루다 오류가 나서 원인과 다른 `네트워크 연결을 확인한 뒤 다시 시도해 주세요.`가 뜹니다. ([코드](js/main.js#L543-L573))

### 서버 없이 브라우저에서 GitHub API를 불러도 되나요? 호출 한도는요?

GitHub API는 다른 주소의 페이지도 응답을 읽도록 허용 헤더(CORS)를 보내므로 서버 없이 부를 수 있습니다. 대신 로그인 없이 부르면 시간당 60회까지라서, 받은 목록을 이 탭의 `sessionStorage`에 5분 동안 두어, 그 안에 새로고침하면 다시 부르지 않습니다. 한도를 넘어 403이 오면 다시 시도할 수 있는 시각을 안내합니다. ([코드](js/main.js#L477-L523))

### 스크롤 애니메이션에 scroll 이벤트 대신 Intersection Observer를 쓴 이유는요?

scroll 이벤트는 움직이는 동안 계속 일어나 요소마다 위치를 다시 계산해야 하지만, Observer는 요소가 정해 둔 비율을 넘거나 벗어날 때만 알려 줍니다. 헤더와 맨 위로 버튼은 지금 스크롤 위치의 숫자가 필요해 scroll 이벤트를 쓰되, `requestAnimationFrame`으로 화면을 그리는 때에 한 번씩만 처리합니다. ([등장](js/main.js#L294-L313), [스크롤](js/main.js#L211-L231))

### 새로고침할 때 밝은 화면이 잠깐 번쩍이지 않는 이유는 무엇인가요?

`<head>` 안의 짧은 스크립트가 본문을 그리기 전에 저장된 테마를 읽어 `data-theme`을 정하기 때문입니다. `main.js`는 `defer`라서 HTML을 다 읽은 뒤에 실행되므로 거기서 정하면 늦을 수 있습니다. `main.js`를 막고 열어도 저장한 dark가 적용되었습니다. ([코드](index.html#L24-L37), [기록](#다크-모드))

### 저장소가 100개를 넘으면 어떻게 되나요?

지금은 최근에 바뀐 순서로 100개까지만 한 번 받고(GitHub이 한 번에 주는 최대치) 다음 쪽은 요청하지 않아서, 나머지는 보이지 않습니다. 모두 보여 주려면 응답의 `Link` 헤더를 따라 다음 쪽을 이어서 요청해야 하고, 그만큼 호출 한도도 더 씁니다. ([코드](js/main.js#L470-L473))

## 미리보기

2026-12-24에 저장소를 로컬 서버로 열어 Chrome으로 찍은 화면입니다. 등장 애니메이션이 끝난 모습이 보이도록 모션 줄이기 설정을 켰고, Projects 카드는 저장해 둔 GitHub 저장소 19개 목록으로 그렸습니다.

### 데스크톱 · 라이트 모드

<p align="center">
  <img src="images/desktop-light.jpg" alt="데스크톱 라이트 모드 첫 화면" width="820" />
</p>

<details>
<summary>라이트 모드 전체 페이지 보기 (Hero부터 Footer까지)</summary>

<p align="center">
  <img src="images/desktop-full.jpg" alt="데스크톱 라이트 모드 전체 페이지" width="640" />
</p>

</details>

### 데스크톱 · 다크 모드

<p align="center">
  <img src="images/desktop-dark.jpg" alt="데스크톱 다크 모드 첫 화면" width="820" />
</p>

### 모바일

<p align="center">
  <img src="images/mobile-light.jpg" alt="모바일 라이트 모드 첫 화면" width="200" />
  <img src="images/mobile-menu.jpg" alt="모바일 햄버거 메뉴가 열린 화면" width="200" />
  <img src="images/mobile-projects.jpg" alt="모바일 GitHub 프로젝트 목록" width="200" />
  <img src="images/mobile-dark.jpg" alt="모바일 다크 모드 첫 화면" width="200" />
</p>

---

## 디자인 컨셉

Apple 제품 페이지의 문법을 참고해 **여백 · 타이포그래피 · 재질감** 중심으로 설계했습니다.

- **타이포그래피**: SF Pro 계열 → Inter → Noto Sans KR로 이어지는 폰트 스택. 큰 제목은 `clamp()`와 음수 자간으로 Apple식 헤드라인을 만듭니다.
- **색**: 라이트는 `#ffffff` / `#f5f5f7`, 다크는 `#000000` / `#1d1d1f`. 포인트 컬러는 시스템 블루 `#0071e3`(다크 `#2997ff`)입니다.
- **재질**: 반투명 sticky 헤더(`backdrop-filter`), 1px 헤어라인, 부드러운 그림자, 18~28px 라운드.
- **구성**: 상단 프로모 바 → 중앙 정렬 Hero → Bento Skills → 카드형 Projects → 2열 Contact → 링크가 있는 Footer.
- **인터랙션**: pill 형태 필터, hover 시 살짝 떠오르는 카드, 스크롤 힌트, Hero 타이핑 효과, 역할 문구 크로스페이드, `prefers-reduced-motion` 대응.

> 색, 글꼴, 간격은 `:root` 디자인 토큰(변수)을 기본으로 쓰고, `[data-theme="dark"]`에서는 색과 그림자만 교체합니다. 코드 창 등 일부 색은 직접 적었습니다.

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
- **헤더 그림자**: 헤더는 늘 반투명 + blur이고, 60px 이상 스크롤하면 그림자가 생김 (배경색은 바뀌지 않음)
- **스크롤 애니메이션**: Intersection Observer(`threshold: 0.2`)로 `.reveal`이 흐림 → 선명하게 등장하고, 화면을 벗어나면 다시 흐려짐
- **현재 섹션 표시**: 스크롤 위치에 따라 네비게이션 링크 강조
- **Hero 타이핑 효과**: 제목 `Hello, I'm Pikachu.`가 한 글자씩 나타나고, 완료 후 커서가 부드럽게 사라짐
- **역할 문구 전환**: Hero 부제목이 blur + fade + slide로 문구를 부드럽게 교체
- **폼 유효성 검사**: 실시간 에러 표시, 제출 시 첫 번째 오류 필드로 포커스

### 외부 API 연동
- GitHub REST API에서 저장소 목록을 가져와 카드로 렌더링
- **로딩 / 성공 / 에러 / 빈 상태** 4가지 UI를 모두 구현
- 에러 시 **다시 시도** 버튼, 403(레이트 리밋) 시 **초기화 시각 안내**
- 언어별 필터(전체 / JavaScript / HTML / Python …): `Array.filter()`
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

> **허용 범위만 사용했습니다.** React · Vue · jQuery · Bootstrap · Tailwind 등은 사용하지 않았고, 웹 폰트(Google Fonts)만 외부 리소스로 불러옵니다. 아이콘은 Font Awesome 대신 **인라인 SVG**와 글자 기호를 씁니다.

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
│  └─ *.jpg                    # README용 스크린샷
├─ docs/
│  └─ browser-check.md         # 브라우저로 확인한 전체 기록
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

프로젝트 목록은 `js/config.js`의 한 줄로 바꿉니다. `index.html`에 적힌 GitHub 링크 5곳은 따로 고칩니다. 같은 탭에는 받아 둔 목록이 5분 동안 남습니다.

```js
const CONFIG = Object.freeze({
  github: Object.freeze({
    username: 'Pikachu141695', // ← 본인 GitHub 아이디
    ...
```

---

## 실행 확인 기록

### 확인 방법

2026-12-24(한국 시각)에 Ubuntu 24.04에서 저장소를 `python3 -m http.server 8111`로 열고, Chrome 159.0.8154.112를 puppeteer-core 26.3.0(브라우저를 코드로 조작하는 도구, Node.js 22.24.0)으로 조작했습니다. 확인한 `index.html`, `css/`, `js/`는 배포 기록의 커밋 `0dd6dea`와 같습니다. 2026-12-26에 커밋 작성자 표시를 바꾸면서 이 커밋의 번호는 `dd741de`가 되었습니다. 내용은 그대로이고, 아래 기록의 번호는 실행할 때의 것입니다.

이 확인에서는 GitHub 응답을 같은 날 GitHub에서 받은 저장소 19개 목록으로 대신했고, 실패와 빈 목록은 응답을 바꿔 만들었습니다. 403 응답에는 남은 호출 0과 초기화 시각 헤더를 넣었습니다. 배포 주소 접속과 실제 GitHub API 호출은 이 확인에 들어 있지 않습니다. 아래에는 핵심 줄만 옮겼고, 나머지는 [전체 기록](docs/browser-check.md)에 있습니다.

### 처음 열기

파일 연결, 6개 섹션, 이미지 설명, 입력 칸의 이름표를 화면에서 읽은 결과입니다.

```text
== 처음 열기 (화면 1280x800)
브라우저 제목: Mission 1-1 · Pikachu Portfolio
시맨틱 태그 개수: header 5, nav 2, main 1, section 5, article 25, aside 1, figure 1, footer 1
main 안의 section: hero, about, skills, projects, contact
Hero 버튼: 프로젝트 보기 (#projects), 연락하기 (#contact)
메뉴 링크와 도착할 섹션: #about 있음, #skills 있음, #projects 있음, #contact 있음
About 소개 문단: 2개
Skills 카드: HTML5, CSS3, JavaScript, REST API, Git & GitHub, UI / UX
이미지: images/profile.png alt="노란색 피카츄 캐릭터가 웃고 있는 프로필 일러스트"
label 연결: for="name" id="name" 글자="이름 *"
label 연결: for="email" id="email" 글자="이메일 *"
label 연결: for="message" id="message" 글자="메시지 *"
Footer: © 2026 Pikachu · Built with HTML, CSS & JavaScript.
Footer 소셜 링크: GitHub (https://github.com/Pikachu141695), Contact (#contact)
스크립트: head 안의 테마 스크립트, js/config.js defer=true, js/main.js defer=true
style="..." 속성이 있는 요소: 0개, on으로 시작하는 속성이 있는 요소: 0개
콘솔 오류와 경고: 0건, 페이지 예외: 0건, 상태 400 이상 응답: 0건
```

### 화면 너비별 배치

390px에서는 햄버거와 1열, 768px에서는 메뉴가 펼쳐지고 2열, 1024px에서는 카드가 3열입니다.

```text
== 화면 너비별 배치
[390px] 햄버거 버튼 display=flex, 메뉴 visibility=hidden flex-direction=column
[390px] 열 수: Projects 1, Skills 1, About 1, Contact 1 / Hero 코드 창 display=block
[390px] 네비게이션 flex space-between, 가로 위치(px): 로고 20~130, 메뉴 20~370, 버튼 묶음 296~370
[768px] 햄버거 버튼 display=none, 메뉴 visibility=visible flex-direction=row
[768px] 열 수: Projects 2, Skills 2, About 2, Contact 2 / Hero 코드 창 display=block
[1024px] 열 수: Projects 3, Skills 3, About 2, Contact 2 / Hero 코드 창 display=block
[1280px] 열 수: Projects 3, Skills 3, About 2, Contact 2 / Hero 코드 창 display=block
[1280px] 네비게이션 flex space-between, 가로 위치(px): 로고 100~210, 메뉴 551~803, 버튼 묶음 1144~1180
[1280px] Projects 그리드 display=grid, 계산된 열 너비: 349.328px 349.328px 349.344px
```

### 메뉴와 스크롤

햄버거 메뉴는 버튼, Esc, 바깥 누르기, 메뉴 링크로 닫힙니다.

```text
== 모바일 햄버거 메뉴 (화면 390x844)
처음: class="nav-menu" visibility=hidden aria-expanded=false 버튼="메뉴 열기" body overflow-y=auto
햄버거 누름: class="nav-menu active" visibility=visible aria-expanded=true 버튼="메뉴 닫기" body overflow-y=hidden
다시 누름: class="nav-menu" visibility=hidden aria-expanded=false 버튼="메뉴 열기" body overflow-y=auto
연 뒤 Esc: class="nav-menu" visibility=hidden aria-expanded=false 버튼="메뉴 열기" body overflow-y=auto 포커스=#nav-toggle
연 뒤 메뉴 바깥(section.hero) 누름: class="nav-menu" visibility=hidden aria-expanded=false 버튼="메뉴 열기" body overflow-y=auto
연 뒤 Contact 링크 누름: class="nav-menu" visibility=hidden aria-expanded=false 버튼="메뉴 열기" body overflow-y=auto 주소 끝=#contact Contact 윗변=124px
연 채로 너비를 800px로 늘림: class="nav-menu" aria-expanded=false
```

60px를 넘으면 헤더에 그림자만 생기고 배경색은 같습니다. 등장 애니메이션은 20% 이상 보이면 선명해지고, 벗어나면 다시 흐려집니다.

```text
== 스크롤 (화면 1280x800)
scrollY=0: 헤더 is-scrolled=false, 배경색=rgba(255, 255, 255, 0.72), 그림자=none, 맨 위로 버튼 visibility=hidden
scrollY=59: 헤더 is-scrolled=false, 배경색=rgba(255, 255, 255, 0.72), 그림자=none, 맨 위로 버튼 visibility=hidden
scrollY=60: 헤더 is-scrolled=true, 배경색=rgba(255, 255, 255, 0.72), 그림자=rgba(0, 0, 0, 0.08) 0px 1px 20px 0px, 맨 위로 버튼 visibility=hidden
scrollY=299: 헤더 is-scrolled=true, 배경색=rgba(255, 255, 255, 0.72), 그림자=rgba(0, 0, 0, 0.08) 0px 1px 20px 0px, 맨 위로 버튼 visibility=hidden
scrollY=300: 헤더 is-scrolled=true, 배경색=rgba(255, 255, 255, 0.72), 그림자=rgba(0, 0, 0, 0.08) 0px 1px 20px 0px, 맨 위로 버튼 visibility=visible
scrollY=3000에서 맨 위로 버튼 누름, 이어서 잰 scrollY: 2890, 1711, 786, 390, 159, 55, 8, 0, 0
메뉴의 Projects 누름, 이어서 잰 scrollY: 163, 1290, 2207, 2558, 2807, 2931, 2980, 2984, 2984
도착 후 Projects 윗변=132px, 주소 끝=#projects, 강조된 메뉴=Projects (aria-current=true)
스크롤 등장 대상(.reveal) 16개, 설정된 threshold=0.2
About 글: 맨 위에 있을 때 is-visible=false opacity=0 filter=blur(9px)
About 글: 화면 가운데로 온 뒤 is-visible=true opacity=1 filter=blur(0px)
About 글: 다시 맨 위로 간 뒤 is-visible=false opacity=0 filter=blur(9px)
== 등장 기준(threshold) 확인: About 글
[스크롤해서] 보이는 비율 0.15: is-visible=false
[스크롤해서] 보이는 비율 0.34: is-visible=true
[스크롤해서] 보이는 비율 0.06: is-visible=false
```

### 다크 모드

```text
== 다크 모드
처음 (운영체제 설정 light): data-theme=light localStorage=null 바탕색=rgb(255, 255, 255) aria-pressed=false
테마 버튼 누름: data-theme=dark localStorage=dark 바탕색=rgb(0, 0, 0) aria-pressed=true
새로고침: data-theme=dark localStorage=dark 바탕색=rgb(0, 0, 0) aria-pressed=true
다시 누름: data-theme=light localStorage=light 바탕색=rgb(255, 255, 255) aria-pressed=false
새로고침: data-theme=light localStorage=light 바탕색=rgb(255, 255, 255) aria-pressed=false
main.js를 막고 저장값 dark로 새로고침: data-theme=dark (head의 테마 스크립트만 실행)
저장값 없이 운영체제 설정 dark로 처음 열기: data-theme=dark localStorage=null
연 채로 운영체제 설정을 light로 바꿈: data-theme=light localStorage=null
테마 버튼으로 직접 고름: data-theme=dark localStorage=dark
고른 뒤 운영체제 설정을 dark, light로 바꿈: data-theme=dark localStorage=dark
```

### Projects의 네 가지 상태

왼쪽 위부터 로딩, 성공(Python 필터), 에러, 빈 상태입니다.

<p align="center">
  <img src="images/projects-loading.jpg" alt="GitHub 응답을 기다리는 로딩 화면" width="400" />
  <img src="images/projects-filter.jpg" alt="Python 필터를 누른 성공 화면" width="400" />
  <img src="images/projects-error.jpg" alt="호출 한도 초과 에러와 다시 시도 버튼" width="400" />
  <img src="images/projects-empty.jpg" alt="표시할 프로젝트가 없는 빈 상태" width="400" />
</p>

```text
== Projects의 상태 (GitHub 응답은 스크립트가 대신 보냄)
[로딩] 응답을 붙잡아 둔 상태: "프로젝트를 불러오는 중입니다… GitHub API에 연결하고 있어요. 잠시만 기다려 주세요."
[로딩] 스피너 1개, 뼈대 카드 6개, aria-busy=true, 저장소 카드 0개
[성공] 요청 주소: https://api.github.com/users/Pikachu141695/repos?per_page=100&sort=updated
[성공] 저장소 카드 19개, 개수 문구 "총 19개의 저장소", 상태 칸 ""
[성공] 언어 필터 버튼: 전체 19, Python 8, Shell 3, HTML 2, CSS 1, JavaScript 1, PLpgSQL 1, PowerShell 1
[필터] Python 누름: 카드 8개, 카드의 언어 Python, 눌린 버튼 Python, 개수 문구 "Python · 8개 / 전체 19개"
[필터] 누르기 전의 Python 버튼 요소가 문서에 남아 있는가: false
[필터] 새로 그려진 Shell 누름: 카드 3개, 눌린 버튼 Shell, 개수 문구 "Shell · 3개 / 전체 19개"
[필터] 전체 누름: 카드 19개, 개수 문구 "총 19개의 저장소"
[캐시] 새로고침 뒤 카드 19개, api.github.com 요청은 누적 1건, sessionStorage 키=portfolio:github-repos
[에러: 403, 남은 호출 0] "프로젝트를 불러올 수 없습니다 GitHub API 호출 한도를 초과했습니다. 오전 05:58 이후에 다시 시도해 주세요."
[에러: 403, 남은 호출 0] 버튼: 다시 시도, GitHub에서 보기, 저장소 카드 0개
[다시 시도] 응답을 정상으로 바꾸고 누름: 카드 19개, 개수 문구 "총 19개의 저장소", api.github.com 요청 누적 2건
[에러: 연결 실패] "프로젝트를 불러올 수 없습니다 네트워크 연결을 확인한 뒤 다시 시도해 주세요."
[에러: 404] "프로젝트를 불러올 수 없습니다 GitHub 사용자를 찾을 수 없습니다. js/config.js의 username을 확인해 주세요."
[빈 상태: 저장소 0개] "표시할 프로젝트가 없습니다 GitHub에 공개된 저장소가 아직 없어요. 저장소를 만들면 자동으로 나타납니다."
[HTML 글자] 저장소 이름에 태그를 넣어 보냄: 카드 제목 "<img src=x onerror=alert(1)>", 설명 "<b>굵게</b>"
[HTML 글자] 카드 안에 생긴 img 태그 0개, b 태그 0개, 경고창 안 뜸
```

### 문의 폼

<p align="center">
  <img src="images/form-errors.jpg" alt="잘못 적은 칸 아래의 안내 문구" width="400" />
  <img src="images/form-success.jpg" alt="바르게 적은 뒤의 성공 문구" width="400" />
</p>

```text
== 문의 폼
빈 칸으로 "메시지 보내기" 누름
  name: "이름을 입력해 주세요." aria-invalid=true
  email: "이메일을 입력해 주세요." aria-invalid=true
  message: "메시지를 입력해 주세요." aria-invalid=true
  포커스=#name, 성공 문구=""
  name 입력 칸 아래 6px 위치에 안내 문구
name=홍, email=hong@abc, message=안녕 으로 누름
  name: "이름은 2자 이상 입력해 주세요." aria-invalid=true
  email: "올바른 이메일 형식이 아닙니다. (예: you@example.com)" aria-invalid=true
  message: "메시지는 10자 이상 입력해 주세요. (현재 2자)" aria-invalid=true
name을 홍길동으로 고침 (버튼은 안 누름): name 안내=""
모두 바르게 적고 누름
  성공 문구="메시지가 성공적으로 제출되었습니다. 곧 답변드릴게요!"
  칸의 값: name="" email="" message=""
  제출 뒤 새 네트워크 요청 0건, 주소 그대로
다시 입력을 시작함: 성공 문구=""
email 칸을 비운 채 Tab으로 벗어남: email 안내="이메일을 입력해 주세요."
```

위 기록과 화면은 Formspree를 연결하기 전 것입니다. 그래서 새 네트워크 요청이 0건이고, 성공 문구도 지금의 "전송되었습니다"와 다릅니다.

#### Formspree 실제 전송

배포 주소에서 2026-12-26 16:49(한국 시간)에 보낸 기록입니다. 환경은 Windows, Chromium 156 기반 브라우저, 너비 1145px입니다.

```text
빈 칸으로 "메시지 보내기" 누름
  안내: "이름을 입력해 주세요." "이메일을 입력해 주세요." "메시지를 입력해 주세요."
  포커스=#name, 전송 없음
name=홍길동, email=test@example.com, message=Mission1-1 문의 폼 전송 시험입니다. ... 으로 누름
  보내는 중... disabled=true
  메시지 보내기 disabled=false 성공 문구="메시지가 성공적으로 전송되었습니다. 곧 답변드릴게요!"
  칸의 값: name="" email="" message="", 주소 그대로
Formspree 접수 목록: Dec 26, 07:49(UTC) test@example.com 홍길동, Spam으로 분류됨
```

첫 메시지는 Formspree의 스팸 필터에 걸려 Spam 목록에 들어갔고, `Not Spam`으로 바꾸었습니다. 그 뒤 시험 메일이 받은 메일함에 도착한 것을 확인했습니다(2026-12-26). 성공 응답은 "접수했다"는 뜻이지 "메일함에 도착했다"는 뜻은 아니라는 것을 알 수 있습니다.

실패 처리는 실제 서버 대신 가짜 응답을 돌려주어 로컬 서버에서 확인했습니다(Ubuntu 24.04, Playwright).

```text
연결 끊김: "서버에 연결하지 못했습니다. 인터넷 연결을 확인하고 다시 보내 주세요." 적은 내용 유지
429: "짧은 시간에 너무 많이 보냈습니다. 잠시 뒤에 다시 보내 주세요." 적은 내용 유지
422: "메시지를 보내지 못했습니다. 잠시 뒤에 다시 보내 주세요. (오류 코드 422)" 적은 내용 유지
```

### 효과와 키보드

```text
== Hero 효과, hover, 모션 줄이기
[타이핑] 약 0.5초: "Hello, "
[타이핑] 약 0.9초: "Hello, I'm P"
[타이핑] 약 1.4초: "Hello, I'm Pikachu"
[타이핑] 약 2.6초: "Hello, I'm Pikachu."
[타이핑] 약 4.6초: "Hello, I'm Pikachu." (커서 사라짐)
[역할 문구] 3.2초 간격으로 본 값: HTML · CSS · JavaScript / GitHub로 기록하는 성장 / Front-End Developer
[hover 전] Projects 카드: transform=none box-shadow=none 배경색=rgb(245, 245, 247)
[hover 중] Projects 카드: transform=matrix(1, 0, 0, 1, 0, -4) box-shadow=rgba(0, 0, 0, 0.1) 0px 18px 50px 0px 배경색=rgb(255, 255, 255)
[모션 줄이기] 제목="Hello, I'm Pikachu." 역할 문구="Front-End Developer" .reveal 16/16개가 is-visible
[모션 줄이기] 메뉴 누른 직후 scrollY=2984, 1초 뒤 scrollY=2984
```

키보드로도 조작됩니다. 다만 본문 바로가기 링크는 화면만 옮기고 초점은 그 링크에 남습니다.

```text
== 키보드만 사용
[1280px] Tab: a "본문으로 건너뛰기" (헤더와 main 밖, outline=solid 2px)
[1280px] Enter: 주소 끝=#main, 포커스 a "본문으로 건너뛰기" (헤더와 main 밖, outline=solid 2px)
[1280px] 이어서 Tab: a "프로젝트 보기" (헤더와 main 밖, outline=solid 2px)
[1280px] 테마 버튼에 포커스를 두고 Enter: data-theme=dark
[1280px] 이어서 Space: data-theme=light
[390px] 햄버거에 포커스를 두고 Enter: 메뉴 열림=true, 포커스 button "메뉴 닫기"
[390px] 이어서 Tab: 포커스 a "프로젝트 보기"
[390px] 햄버거에서 Shift+Tab 두 번: 포커스 a "Contact"
[390px] Esc: 메뉴 열림=false, 포커스 button "메뉴 열기"
```

### 콘솔 오류와 코드 검색

정상 흐름의 콘솔 오류는 0건입니다. 에러 화면을 만든 경우에만 브라우저가 실패한 요청을 한 줄 남깁니다.

```text
== 상황별 콘솔 오류와 페이지 예외
처음 열기: 콘솔 0건, 페이지 예외 0건
Projects 성공: 콘솔 0건, 페이지 예외 0건
Projects 에러 403, 남은 호출 0: 콘솔 1건, 페이지 예외 0건
    error: Failed to load resource: the server responded with a status of 403 (Forbidden)
Projects 빈 상태: 콘솔 0건, 페이지 예외 0건
```

```console
$ git --no-pager log --oneline -1
0dd6dea (HEAD -> main, origin/main, origin/HEAD) docs: rename Mission 2-1 to Mission 1-1
$ grep -rnE '\bvar +[A-Za-z_$]' js index.html || echo 'var 선언: 0건'
var 선언: 0건
$ grep -rnE 'onclick|onsubmit|oninput|style="' index.html js || echo 'onclick, onsubmit, oninput, style= : 0건'
onclick, onsubmit, oninput, style= : 0건
$ grep -noE '(src|href)="https?://[^"]+"' index.html | grep -v 'github.com'
20:href="https://fonts.googleapis.com"
21:href="https://fonts.gstatic.com"
22:href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+KR:wght@400;500;700;800&family=JetBrains+Mono:wght@400;600&display=swap"
$ grep -oE '\.(map|filter|forEach|reduce)\(' js/main.js | sort | uniq -c
      2 .filter(
      8 .forEach(
      8 .map(
      1 .reduce(
```

---

## 설정값 한눈에 보기

과제에서 "기준값은 자유 변경 가능하나 README에 명시"라고 한 값(60px, 300px, 0.2)과 주요 설정값입니다.

| 항목 | 값 | 코드 위치 |
| --- | --- | --- |
| 헤더 그림자가 생기는 기준 | **60px** | `CONFIG.ui.headerScrollOffset` |
| 스크롤 탑 버튼 노출 기준 | **300px** | `CONFIG.ui.scrollTopOffset` |
| Intersection Observer 임계값 | **0.2** | `CONFIG.ui.revealThreshold` |
| API 캐시 유효 시간 | **5분** | `CONFIG.github.cacheTtl` |
| 모바일 브레이크포인트 | **768px** | `css/style.css` |
| 데스크톱 브레이크포인트 | **1024px** | `css/style.css` |
| GitHub API 페이지 크기 | **100개** | `CONFIG.github.perPage` |
| Hero 타이핑 속도 | **85ms/글자** | `CONFIG.heroTyping.speed` |
| 포크 저장소 표시 | 표시하지 않음 | `CONFIG.github.includeForks` |

---

## 상태 관리 패턴 (이벤트 → 상태 → 렌더링)

`js/main.js`에는 앱의 상태를 한 곳에 모아 둔 **`state` 객체**가 있습니다.

```js
const state = {
  theme: 'light',              // 'light' | 'dark'
  menuOpen: false,             // 모바일 메뉴
  projects: [],                // 정규화된 저장소 목록
  projectsStatus: 'idle',      // idle | loading | success | error | empty
  projectsError: '',           // 에러 때 보여 줄 문구
  activeLanguage: 'all',       // 언어 필터
  form: {
    values: { name: '', email: '', message: '' },
    errors: { name: '', email: '', message: '' },
    touched: { ... },
    status: 'idle',            // idle | success
  },
};
```

테마, 메뉴, 필터, 폼, API는 이벤트가 **state를 바꾸고** **render 함수**가 state를 읽어 화면을 그립니다. 스크롤과 등장 효과는 state 없이 class를 바로 바꿉니다.

| # | 사용자 이벤트 | 바뀌는 상태 | 호출되는 렌더 함수 | 화면 변화 |
| --- | --- | --- | --- | --- |
| 1 | 다크 모드 버튼 클릭 | `state.theme` | `renderTheme()` | `html[data-theme]` 변경, 아이콘/aria 갱신, `localStorage` 저장 |
| 2 | 햄버거 버튼 클릭 | `state.menuOpen` | `renderMenu()` | `.nav-menu.active`, `aria-expanded`, body 스크롤 잠금 |
| 3 | 언어 필터 클릭 | `state.activeLanguage` | `renderProjects()` | 카드 목록 · 개수 텍스트 · `aria-pressed` 갱신 |
| 4 | GitHub API 호출 | `state.projectsStatus` | `renderProjects()` | 스피너(로딩) → 카드(성공) / 에러 패널 / 빈 상태 |
| 5 | 폼 입력 · 제출 | `state.form.errors`, `touched` | `renderForm()` | 필드 에러 메시지, 성공 배너, `aria-invalid` |
| 6 | 스크롤 | 브라우저의 스크롤 위치 | `update()` (rAF) | 헤더 그림자, 스크롤 탑 버튼 표시 |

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
  // 5분 안에 받아 둔 목록이 있으면 그것을 그리고 끝냅니다 (이 부분은 생략)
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
    state.projects = [];
    state.projectsStatus = 'error';
    state.projectsError =
      error.name === 'TypeError'
        ? '네트워크 연결을 확인한 뒤 다시 시도해 주세요.'
        : error.message || '알 수 없는 오류가 발생했습니다.';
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
  문구 모양: `GitHub API 호출 한도를 초과했습니다. (시각) 이후에 다시 시도해 주세요.`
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
- `submit` 이벤트: 전체 검증 → 오류가 있으면 첫 번째 오류 필드로 포커스 이동, 없으면 전송
- 에러 메시지는 각 입력창 바로 아래에 표시되고 `role="alert"`로 읽힙니다.
- 상태는 `idle`, `sending`, `success`, `error` 네 가지입니다. `sending` 동안에는 버튼을 잠가 두 번 보내지 않게 합니다.
- 전송은 `fetch`로 Formspree에 `POST`합니다. GitHub Pages는 파일만 보여 주는 곳이라 메일을 보낼 서버가 없어서, 받아서 메일로 넘겨 주는 서비스를 씁니다.
- 성공하면 success 배너를 표시하고 폼을 비웁니다. 실패하면 이유를 보여 주고 적은 내용은 남겨 둡니다.
- 폼 주소(`js/config.js`의 `contact.endpoint`)는 브라우저에 공개되는 값이고 비밀번호나 API 키가 아닙니다. 받는 이메일 주소는 코드에 없습니다.
- 숨긴 칸 `_gotcha`에 값이 있으면 봇이 채운 것으로 보고 Formspree가 스팸으로 처리합니다.

---

## 반응형 설계

**모바일 퍼스트**: 기본 스타일은 모바일 기준으로 작성하고 `min-width` 미디어 쿼리로 확장합니다.

| 구간 | 레이아웃 |
| --- | --- |
| ~767px | 1열, 햄버거 메뉴, Hero 코드 창은 글 아래에 표시, 카드 1열 |
| 768px~ | 네비게이션 가로 표시, About 2열, Contact 2열, 햄버거 숨김, Skills와 카드 2열(약 910px부터는 3열) |
| 1024px~ | Hero는 한 열 그대로이고 여백이 넓어짐, Skills와 프로젝트 3열 |

### Flexbox vs Grid: 이 프로젝트에서의 선택 기준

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
- 키보드로 메뉴, 테마 버튼, 필터, 폼을 조작할 수 있고 `:focus-visible` 아웃라인이 보임. 모바일에서 메뉴를 연 뒤에는 Tab이 아니라 Shift+Tab으로 메뉴 항목에 갑니다.
- 본문 바로가기 **skip link**: 화면은 본문으로 이동하지만 키보드 초점은 링크에 남아, 다음 Tab이 본문 밖으로 갑니다(고칠 점).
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
- Grid의 `auto-fit` + `minmax()`는 미디어 쿼리 없이도 화면 너비에 맞춰 열 수가 자동으로 바뀝니다.

### 3. querySelector로 DOM을 선택하고 addEventListener로 이벤트를 연결하는 흐름

```js
const themeToggle = document.querySelector('#theme-toggle'); // 1) 요소 선택
themeToggle.addEventListener('click', () => {                // 2) 이벤트 연결
  state.theme = state.theme === 'dark' ? 'light' : 'dark';    // 3) 상태 변경
  renderTheme();                                             // 4) 화면 갱신
});
```

흐름을 보이려고 줄인 예입니다. 실제 코드는 상태를 바꾸고 저장까지 하는 `setTheme()`를 부릅니다([코드](js/main.js#L133-L138)).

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
- **forEach**: 각 항목에 대해 부수 효과를 실행합니다. (메뉴 강조 바꾸기, Observer 등록, 폼 칸 검사)
- **reduce**: 언어별 개수를 하나의 객체로 누적합니다.

### 5. fetch + async/await로 데이터를 가져오고 상태를 UI로 표현하는 방법

`async` 함수 안에서 `await fetch()`로 응답을 기다리고, `response.ok`를 확인한 뒤 `await response.json()`으로 데이터를 꺼냅니다.
요청 **전에** `loading`, 성공하면 `success`/`empty`, 실패하면 `error`로 상태를 바꾸고,
`try/catch/finally`에서 항상 `renderProjects()`를 호출해 상태에 맞는 화면을 그립니다.
로딩은 스피너, 성공은 카드, 에러는 메시지 + 재시도 버튼, 빈 데이터는 안내 문구로 표현했습니다.

### 6. 이벤트 → 상태 변경 → DOM 업데이트가 어떻게 연결되는가? (React의 기초)

값을 기억해야 하는 테마, 메뉴, API, 필터, 폼은 모두 같은 사이클을 따릅니다.

```text
사용자 이벤트  →  state 변경  →  render 함수  →  DOM 변경
   (click)        (menuOpen)      (renderMenu)     (.active)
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
| 다크 모드가 새로고침 후 풀림 | 브라우저가 사이트 데이터 저장을 막음(`localStorage` 차단) | 차단 설정을 풀고 다시 확인 |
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

GitHub의 배포 기록에는 커밋 `0dd6dea`가 2026-12-23T05:45:00Z에 `success`로 남아 있습니다. 아래의 "로컬 서버"는 같은 코드를 `localhost` 주소로 열어 확인한 결과이고, 배포 주소에서는 문의 폼만 확인했습니다(2026-12-26).

| 확인할 것 | 로컬 서버 (같은 코드) | 배포 주소 |
| --- | --- | --- |
| GitHub Pages 배포 | 해당 없음 | 배포 기록 success |
| 모바일에서 햄버거 메뉴가 열리고 닫힌다 | 390px에서 [확인](#메뉴와-스크롤) | 미확인 |
| 다크 모드 토글 후 새로고침해도 유지된다 | [확인](#다크-모드) | 미확인 |
| Projects에 공개 저장소가 보인다 (2026-12-24 기준 19개) | 저장해 둔 목록으로 [확인](#projects의-네-가지-상태), 실제 API 호출은 아님 | 미확인 |
| 언어 필터가 동작한다 | [확인](#projects의-네-가지-상태) | 미확인 |
| 빈 폼 제출 시 에러 메시지가 보인다 | [확인](#문의-폼) | [확인](#formspree-실제-전송) |
| 정상 입력 후 성공 메시지가 보인다 | [확인](#문의-폼) | [확인](#formspree-실제-전송) |
| 300px 스크롤 시 맨 위로 버튼이 나타난다 | [확인](#메뉴와-스크롤) | 미확인 |
