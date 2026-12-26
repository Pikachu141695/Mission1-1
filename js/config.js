/**
 * ==========================================================================
 * config.js — 사이트 설정
 * --------------------------------------------------------------------------
 * GitHub 아이디, API 옵션, 스크롤 기준값, Hero 역할 문구처럼
 * "자주 바꿀 값"을 한 곳에 모아 두었습니다.
 * 이 파일만 수정하면 나머지 코드는 그대로 동작합니다.
 * ==========================================================================
 */
const CONFIG = Object.freeze({
  github: Object.freeze({
    /** GitHub 사용자명 (본인 아이디로 변경하세요) */
    username: 'Pikachu141695',
    /** 한 번에 가져올 저장소 수 (최대 100) */
    perPage: 100,
    /** 포크 저장소도 표시할지 여부 */
    includeForks: false,
    /** 정렬 기준: 'stars' | 'updated' */
    sortBy: 'stars',
    /** API 응답 캐시 유효 시간 (5분) — 레이트 리밋 보호 */
    cacheTtl: 5 * 60 * 1000,
  }),

  contact: Object.freeze({
    /** Formspree 폼 주소. 이 주소는 HTML의 action처럼 공개되는 값이라 비밀 키가 아닙니다. */
    endpoint: 'https://formspree.io/f/xwlbaqqz',
    /** 이 시간 안에 응답이 없으면 전송을 포기합니다. (ms) */
    timeout: 15000,
  }),

  ui: Object.freeze({
    /** 이만큼 스크롤하면 헤더 배경색이 바뀝니다. (px) */
    headerScrollOffset: 60,
    /** 이만큼 스크롤하면 맨 위로 버튼이 나타납니다. (px) */
    scrollTopOffset: 300,
    /** Intersection Observer 임계값 (0.2 이상 권장) */
    revealThreshold: 0.2,
  }),

  roles: Object.freeze({
    /** Hero 부제목에 크로스페이드로 순환할 문구 */
    phrases: [
      'Front-End Developer',
      'HTML · CSS · JavaScript',
      'GitHub로 기록하는 성장',
    ],
    /** 문구가 바뀌는 간격 (ms) */
    interval: 3200,
  }),

  heroTyping: Object.freeze({
    /** "Hello, I'm Pikachu."를 세 부분으로 나눠 타이핑합니다. */
    prefix: "Hello, I'm ",
    name: 'Pikachu',
    suffix: '.',
    /** 글자 하나가 나타나는 간격 (ms) */
    speed: 85,
    /** 페이지 진입 후 타이핑 시작까지 대기 (ms) */
    startDelay: 350,
    /** 타이핑 완료 후 커서가 사라지기까지 (ms) */
    caretHideDelay: 1800,
  }),
});
