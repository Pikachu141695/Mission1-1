/**
 * ==========================================================================
 * main.js — Mission 1-1 Portfolio
 * --------------------------------------------------------------------------
 * 이 파일의 핵심 흐름은 단 하나입니다.
 *
 *   [사용자 이벤트]  →  [state 변경]  →  [render 함수가 화면 갱신]
 *
 * 예)
 *   햄버거 클릭 → setMenuOpen(true) → renderMenu() → 메뉴 표시
 *   필터 클릭   → state.activeLanguage 변경 → renderProjects() → 카드 갱신
 *   폼 제출     → state.form.errors 변경 → renderForm() → 에러 메시지 표시
 *   API 호출    → state.projectsStatus 변경 → renderProjects() → 로딩/성공/에러 UI
 *
 * React의 "상태가 바뀌면 화면이 다시 그려진다"는 개념을
 * 순수 JavaScript로 직접 구현한 형태입니다.
 * ==========================================================================
 */

'use strict';

/* ==========================================================================
   1. DOM 선택 헬퍼
   ========================================================================== */

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const dom = {
  root: document.documentElement,
  header: $('#site-header'),
  navMenu: $('#nav-menu'),
  navToggle: $('#nav-toggle'),
  themeToggle: $('#theme-toggle'),
  themeMeta: $('meta[name="theme-color"]'),
  navLinks: $$('.nav-link'),
  scrollTop: $('#scroll-top'),
  sections: $$('main section[id]'),
  heroRole: $('#hero-role'),
  heroTitleStage: $('#hero-title-stage'),

  // Projects
  projectsSection: $('#projects'),
  projectFilters: $('#project-filters'),
  projectCount: $('#project-count'),
  projectsStatus: $('#projects-status'),
  projectsGrid: $('#projects-grid'),

  // Form
  form: $('#contact-form'),
  formStatus: $('#form-status'),
  submitButton: $('#submit-button'),
  submitLabel: $('#submit-label'),

  year: $('#year'),
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ==========================================================================
   2. 애플리케이션 상태 (Single Source of Truth)
   ========================================================================== */

const state = {
  /** 'light' | 'dark' */
  theme: dom.root.dataset.theme === 'dark' ? 'dark' : 'light',

  /** 모바일 햄버거 메뉴 열림 여부 */
  menuOpen: false,

  /** GitHub 저장소 (normalized) */
  projects: [],

  /** 'idle' | 'loading' | 'success' | 'error' | 'empty' */
  projectsStatus: 'idle',

  /** 에러 상태일 때 보여줄 안내 문구 */
  projectsError: '',

  /** 현재 선택된 언어 필터 ('all' 또는 언어명) */
  activeLanguage: 'all',

  /** Contact 폼 상태 */
  form: {
    values: { name: '', email: '', message: '' },
    errors: { name: '', email: '', message: '' },
    touched: { name: false, email: false, message: false },
    /** 'idle' | 'sending' | 'success' | 'error' */
    status: 'idle',
    /** 전송에 실패했을 때 보여 줄 이유 */
    failReason: '',
  },
};

/* ==========================================================================
   3. 테마 (다크 모드)
   ========================================================================== */

const THEME_STORAGE_KEY = 'theme';

const getSystemTheme = () =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

/** state.theme → 실제 화면(html[data-theme])에 반영 */
const renderTheme = () => {
  const isDark = state.theme === 'dark';
  dom.root.dataset.theme = state.theme;

  dom.themeToggle.setAttribute('aria-pressed', String(isDark));
  dom.themeToggle.setAttribute(
    'aria-label',
    isDark ? '라이트 모드로 전환' : '다크 모드로 전환'
  );

  if (dom.themeMeta) {
    dom.themeMeta.setAttribute('content', isDark ? '#000000' : '#ffffff');
  }
};

/** 테마 변경 + (옵션) 로컬스토리지 저장 */
const setTheme = (theme, { persist = true } = {}) => {
  state.theme = theme;
  renderTheme();

  if (!persist) return;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // 시크릿 모드 등 localStorage를 쓸 수 없는 환경은 조용히 무시
  }
};

const initTheme = () => {
  renderTheme();

  dom.themeToggle.addEventListener('click', () => {
    setTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  // 사용자가 직접 고른 적이 없으면 시스템 설정 변경을 따라감
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', (event) => {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch (error) {
      saved = null;
    }
    if (!saved) setTheme(event.matches ? 'dark' : 'light', { persist: false });
  });
};

/* ==========================================================================
   4. 모바일 네비게이션
   ========================================================================== */

const renderMenu = () => {
  dom.navMenu.classList.toggle('active', state.menuOpen);
  dom.navToggle.setAttribute('aria-expanded', String(state.menuOpen));
  dom.navToggle.setAttribute('aria-label', state.menuOpen ? '메뉴 닫기' : '메뉴 열기');
  document.body.classList.toggle('menu-open', state.menuOpen);
};

const setMenuOpen = (open) => {
  state.menuOpen = open;
  renderMenu();
};

const initMenu = () => {
  renderMenu();

  dom.navToggle.addEventListener('click', () => {
    setMenuOpen(!state.menuOpen);
  });

  // ESC로 닫기 + 포커스 복귀
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.menuOpen) {
      setMenuOpen(false);
      dom.navToggle.focus();
    }
  });

  // 메뉴 바깥을 클릭하면 닫기
  document.addEventListener('click', (event) => {
    if (!state.menuOpen) return;
    if (!dom.header.contains(event.target)) setMenuOpen(false);
  });

  // 태블릿 이상으로 커지면 메뉴 상태 초기화
  window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
    if (event.matches) setMenuOpen(false);
  });

  renderMenu();
};

/* ==========================================================================
   5. 스크롤 인터랙션
      - 헤더 배경 변경 (60px)
      - 맨 위로 버튼 표시 (300px)
      - 앵커 클릭 시 부드러운 스크롤
   ========================================================================== */

const scrollBehavior = () => (prefersReducedMotion.matches ? 'auto' : 'smooth');

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
};

const initScrollEffects = () => {
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    dom.header.classList.toggle('is-scrolled', y >= CONFIG.ui.headerScrollOffset);
    dom.scrollTop.classList.toggle('is-visible', y >= CONFIG.ui.scrollTopOffset);
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    },
    { passive: true }
  );

  update();
  dom.scrollTop.addEventListener('click', scrollToTop);
};

/** 모든 내부 앵커(#...) 클릭을 가로채 부드럽게 이동 */
const initSmoothScroll = () => {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;

    const target = document.querySelector(hash);
    if (!target) return;

    event.preventDefault();

    // 메뉴가 열려 있으면 먼저 닫고 이동
    if (state.menuOpen) setMenuOpen(false);

    target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });

    try {
      history.replaceState(null, '', hash);
    } catch (error) {
      // file:// 등 일부 환경에서는 히스토리 갱신이 제한될 수 있음
    }
  });
};

/** 현재 보고 있는 섹션을 네비게이션에 표시 */
const initActiveNavigation = () => {
  if (!('IntersectionObserver' in window)) return;

  const setActive = (id) => {
    dom.navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );

  dom.sections.forEach((section) => observer.observe(section));
};

/* ==========================================================================
   6. 스크롤 등장 애니메이션 (Intersection Observer)
   ========================================================================== */

const initReveal = () => {
  const items = $$('.reveal');

  if (!('IntersectionObserver' in window) || prefersReducedMotion.matches) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        // 화면에 들어오면 선명하게, 다시 벗어나면 흐리게 (양방향)
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    },
    { threshold: CONFIG.ui.revealThreshold, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((item) => observer.observe(item));
};

/* ==========================================================================
   7. Hero 제목 타이핑 & 역할 문구 크로스페이드
   ========================================================================== */

const initHeroTyping = () => {
  const stage = dom.heroTitleStage;
  if (!stage) return;

  const prefixEl = $('.hero-typed-prefix', stage);
  const nameEl = $('.hero-typed-name', stage);
  const suffixEl = $('.hero-typed-suffix', stage);
  const caret = $('.hero-caret', stage);
  if (!prefixEl || !nameEl || !suffixEl || !caret) return;

  const { prefix, name, suffix, speed, startDelay, caretHideDelay } = CONFIG.heroTyping;

  const renderText = (count) => {
    prefixEl.textContent = prefix.slice(0, Math.min(count, prefix.length));
    nameEl.textContent = name.slice(
      0,
      Math.max(0, Math.min(count - prefix.length, name.length))
    );
    suffixEl.textContent = suffix.slice(
      0,
      Math.max(0, Math.min(count - prefix.length - name.length, suffix.length))
    );
  };

  const complete = () => {
    renderText(prefix.length + name.length + suffix.length);
    stage.classList.add('is-complete');
  };

  // 모션 최소화 환경에서는 타이핑 없이 완성된 문구만 보여줍니다.
  if (prefersReducedMotion.matches) {
    complete();
    return;
  }

  // HTML에 들어 있는 완성 문구를 지우고 한 글자씩 다시 그립니다.
  renderText(0);
  caret.classList.add('is-visible');

  const total = prefix.length + name.length + suffix.length;
  let count = 0;

  const typeNext = () => {
    count += 1;
    renderText(count);

    if (count < total) {
      window.setTimeout(typeNext, speed);
      return;
    }

    window.setTimeout(() => stage.classList.add('is-complete'), caretHideDelay);
  };

  window.setTimeout(typeNext, startDelay);
};

const initRoleRotator = () => {
  const container = dom.heroRole;
  if (!container) return;

  const { phrases, interval } = CONFIG.roles;
  if (phrases.length === 0) return;

  if (prefersReducedMotion.matches || phrases.length === 1) {
    container.textContent = phrases[0];
    return;
  }

  container.innerHTML = phrases
    .map(
      (phrase, index) =>
        `<span class="hero-role-item${index === 0 ? ' is-active' : ''}">${escapeHtml(phrase)}</span>`
    )
    .join('');

  const items = $$('.hero-role-item', container);
  let index = 0;

  window.setInterval(() => {
    items[index].classList.remove('is-active');
    index = (index + 1) % items.length;
    items[index].classList.add('is-active');
  }, interval);
};

/* ==========================================================================
   8. GitHub Projects
      fetch + async/await → 상태 변경 → renderProjects()
   ========================================================================== */

const API_CACHE_KEY = 'portfolio:github-repos';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

/* ---------- 8-1. 유틸 ---------- */

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const formatUpdatedAt = (isoString) => {
  const diff = Date.now() - new Date(isoString).getTime();
  const days = Math.floor(diff / 86400000);

  if (Number.isNaN(days) || days < 0) return '최근 업데이트';
  if (days === 0) return '오늘 업데이트';
  if (days < 30) return `${days}일 전 업데이트`;
  if (days < 365) return `${Math.floor(days / 30)}개월 전 업데이트`;
  return `${Math.floor(days / 365)}년 전 업데이트`;
};

/* ---------- 8-2. 데이터 변환 ---------- */

/**
 * API 응답(원본)에서 화면에 필요한 값만 구조분해로 꺼내
 * 우리 앱의 형태(normalized repo)로 바꿉니다.
 */
const normalizeRepo = ({
  id,
  name,
  html_url,
  description,
  language,
  stargazers_count,
  forks_count,
  topics = [],
  updated_at,
}) => ({
  id,
  name,
  url: html_url,
  description: description || '',
  language: language || null,
  stars: stargazers_count,
  forks: forks_count,
  topics,
  updatedAt: updated_at,
});

const sortRepos = (a, b) => {
  if (CONFIG.github.sortBy === 'updated') {
    return new Date(b.updatedAt) - new Date(a.updatedAt);
  }
  if (b.stars !== a.stars) return b.stars - a.stars;
  return new Date(b.updatedAt) - new Date(a.updatedAt);
};

const buildApiUrl = () => {
  const { username, perPage } = CONFIG.github;
  return `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=${perPage}&sort=updated`;
};

/* ---------- 8-3. 세션 캐시 (레이트 리밋 보호) ---------- */

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(API_CACHE_KEY);
    if (!raw) return null;

    const { savedAt, repos } = JSON.parse(raw);
    if (!Array.isArray(repos) || Date.now() - savedAt > CONFIG.github.cacheTtl) return null;
    return repos;
  } catch (error) {
    return null;
  }
};

const writeCache = (repos) => {
  try {
    sessionStorage.setItem(API_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), repos }));
  } catch (error) {
    // 저장 실패는 기능에 영향을 주지 않으므로 무시
  }
};

/* ---------- 8-4. API 호출 ---------- */

const createApiError = (response) => {
  const error = new Error();

  if (response.status === 403 || response.status === 429) {
    const remaining = response.headers.get('x-ratelimit-remaining');
    const resetAt = Number(response.headers.get('x-ratelimit-reset'));

    if (remaining === '0' && resetAt) {
      const time = new Date(resetAt * 1000).toLocaleTimeString('ko-KR', {
        hour: '2-digit',
        minute: '2-digit',
      });
      error.message = `GitHub API 호출 한도를 초과했습니다. ${time} 이후에 다시 시도해 주세요.`;
    } else {
      error.message = 'GitHub API 요청이 거부되었습니다. 잠시 후 다시 시도해 주세요.';
    }
  } else if (response.status === 404) {
    error.message = 'GitHub 사용자를 찾을 수 없습니다. js/config.js의 username을 확인해 주세요.';
  } else {
    error.message = `프로젝트를 불러올 수 없습니다. (HTTP ${response.status})`;
  }

  return error;
};

const loadProjects = async ({ force = false } = {}) => {
  // 1) 캐시가 있으면 API를 다시 호출하지 않음
  if (!force) {
    const cached = readCache();
    if (cached) {
      state.projects = cached;
      state.projectsStatus = cached.length > 0 ? 'success' : 'empty';
      state.activeLanguage = 'all';
      renderProjects();
      return;
    }
  }

  // 2) 로딩 상태로 변경 → 화면에 스피너 표시
  state.projectsStatus = 'loading';
  state.projectsError = '';
  renderProjects();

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

    // 3-a) 성공 또는 빈 상태
    state.projects = visibleRepos;
    state.projectsStatus = visibleRepos.length > 0 ? 'success' : 'empty';
    state.activeLanguage = 'all';
    writeCache(visibleRepos);
  } catch (error) {
    // 3-b) 실패 상태
    state.projects = [];
    state.projectsStatus = 'error';
    state.projectsError =
      error.name === 'TypeError'
        ? '네트워크 연결을 확인한 뒤 다시 시도해 주세요.'
        : error.message || '알 수 없는 오류가 발생했습니다.';
  } finally {
    // 4) 어떤 결과든 상태에 맞춰 화면을 다시 그린다
    renderProjects();
  }
};

/* ---------- 8-5. 렌더링 ---------- */

const getVisibleProjects = () =>
  state.activeLanguage === 'all'
    ? state.projects
    : state.projects.filter(({ language }) => language === state.activeLanguage);

const getLanguageCounts = () => {
  const counts = state.projects.reduce((acc, { language }) => {
    if (language) acc.set(language, (acc.get(language) || 0) + 1);
    return acc;
  }, new Map());

  return Array.from(counts.entries()).sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  );
};

const projectCardTemplate = (repo) => {
  const description = repo.description
    ? escapeHtml(repo.description)
    : '설명이 아직 없습니다.';

  const topics = repo.topics.length
    ? `<ul class="project-topics">${repo.topics
        .slice(0, 3)
        .map((topic) => `<li>#${escapeHtml(topic)}</li>`)
        .join('')}</ul>`
    : '';

  const language = repo.language
    ? `<span class="project-meta-item">
         <span class="lang-dot" data-lang="${escapeHtml(repo.language)}" aria-hidden="true"></span>
         ${escapeHtml(repo.language)}
       </span>`
    : '';

  return `
    <article class="project-card">
      <div class="project-card-top">
        <span class="project-icon" aria-hidden="true">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13.5"></path>
            <path d="M8 9h8M8 13h5"></path>
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
          </svg>
        </span>
        <a class="project-link-icon" href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(repo.name)} 저장소를 새 탭에서 열기">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M14 4h6v6M20 4l-8 8"></path>
            <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"></path>
          </svg>
        </a>
      </div>

      <h3 class="project-name">
        <a href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(repo.name)}</a>
      </h3>

      <p class="project-desc${repo.description ? '' : ' is-empty'}">${description}</p>
      ${topics}

      <div class="project-meta">
        ${language}
        <span class="project-meta-item" title="Stars">
          <span aria-hidden="true">★</span> ${repo.stars}
          <span class="sr-only">stars</span>
        </span>
        <span class="project-meta-item" title="Forks">
          <span aria-hidden="true">⑂</span> ${repo.forks}
          <span class="sr-only">forks</span>
        </span>
        <span class="project-meta-item">${formatUpdatedAt(repo.updatedAt)}</span>
      </div>
    </article>
  `;
};

const skeletonTemplate = () =>
  Array.from({ length: 6 })
    .map(
      () => `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton-line is-title"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-line is-short"></div>
      </div>`
    )
    .join('');

const renderProjectFilters = () => {
  if (state.projectsStatus !== 'success') {
    dom.projectFilters.innerHTML = '';
    return;
  }

  const total = state.projects.length;
  const languages = getLanguageCounts();

  const filters = [
    { label: '전체', value: 'all', count: total },
    ...languages.map(([language, count]) => ({ label: language, value: language, count })),
  ];

  dom.projectFilters.innerHTML = filters
    .map(
      ({ label, value, count }) => `
      <button
        type="button"
        class="filter-btn"
        data-language="${escapeHtml(value)}"
        aria-pressed="${state.activeLanguage === value}"
      >
        ${escapeHtml(label)}
        <span class="filter-count">${count}</span>
      </button>`
    )
    .join('');
};

const renderProjectStatus = () => {
  const retryButton = `
    <button type="button" class="btn btn-primary" data-action="retry">
      다시 시도
    </button>
    <a class="btn btn-ghost" href="https://github.com/${escapeHtml(CONFIG.github.username)}" target="_blank" rel="noopener noreferrer">
      GitHub에서 보기
    </a>`;

  if (state.projectsStatus === 'loading') {
    dom.projectsStatus.innerHTML = `
      <div class="status-panel" role="status">
        <span class="spinner" aria-hidden="true"></span>
        <p class="status-title">프로젝트를 불러오는 중입니다…</p>
        <p class="status-text">GitHub API에 연결하고 있어요. 잠시만 기다려 주세요.</p>
      </div>`;
    dom.projectsStatus.setAttribute('aria-busy', 'true');
    return;
  }

  dom.projectsStatus.removeAttribute('aria-busy');

  if (state.projectsStatus === 'error') {
    dom.projectsStatus.innerHTML = `
      <div class="status-panel is-error" role="alert">
        <span class="status-icon" aria-hidden="true">!</span>
        <p class="status-title">프로젝트를 불러올 수 없습니다</p>
        <p class="status-text">${escapeHtml(state.projectsError)}</p>
        <div class="status-actions">${retryButton}</div>
      </div>`;
    return;
  }

  if (state.projectsStatus === 'empty') {
    dom.projectsStatus.innerHTML = `
      <div class="status-panel">
        <span class="status-icon" aria-hidden="true">∅</span>
        <p class="status-title">표시할 프로젝트가 없습니다</p>
        <p class="status-text">GitHub에 공개된 저장소가 아직 없어요. 저장소를 만들면 자동으로 나타납니다.</p>
      </div>`;
    return;
  }

  dom.projectsStatus.innerHTML = '';
};

const renderProjectGrid = () => {
  if (state.projectsStatus === 'loading') {
    dom.projectsGrid.innerHTML = skeletonTemplate();
    return;
  }

  if (state.projectsStatus === 'success') {
    const visible = getVisibleProjects();

    if (visible.length === 0) {
      dom.projectsGrid.innerHTML = `
        <div class="status-panel">
          <span class="status-icon" aria-hidden="true">∅</span>
          <p class="status-title">해당 언어의 프로젝트가 없습니다</p>
          <p class="status-text">다른 언어를 선택해 보세요.</p>
        </div>`;
      return;
    }

    dom.projectsGrid.innerHTML = visible.map(projectCardTemplate).join('');
    return;
  }

  dom.projectsGrid.innerHTML = '';
};

const renderProjectCount = () => {
  if (state.projectsStatus !== 'success') {
    dom.projectCount.textContent = '';
    return;
  }

  const total = state.projects.length;
  const visible = getVisibleProjects().length;

  dom.projectCount.textContent =
    state.activeLanguage === 'all'
      ? `총 ${total}개의 저장소`
      : `${state.activeLanguage} · ${visible}개 / 전체 ${total}개`;
};

const renderProjects = () => {
  renderProjectFilters();
  renderProjectStatus();
  renderProjectGrid();
  renderProjectCount();
};

/* ---------- 8-6. 이벤트 연결 ---------- */

const initProjects = () => {
  renderProjects();

  // 필터: 이벤트 → 상태 변경 → 렌더링
  dom.projectFilters.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;

    state.activeLanguage = button.dataset.language;
    renderProjects();
  });

  // 재시도 버튼 (이벤트 위임)
  dom.projectsStatus.addEventListener('click', (event) => {
    const retry = event.target.closest('[data-action="retry"]');
    if (retry) loadProjects({ force: true });
  });

  loadProjects();
};

/* ==========================================================================
   9. Contact 폼 (유효성 검사와 Formspree 전송)
      입력 이벤트 → 상태(errors) 변경 → 에러 메시지 렌더링
      제출 이벤트 → 상태(status) 변경 → 버튼과 안내 문구 렌더링
   ========================================================================== */

const fieldRules = {
  name: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return '이름을 입력해 주세요.';
    if (trimmed.length < 2) return '이름은 2자 이상 입력해 주세요.';
    return '';
  },
  email: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(trimmed)) return '올바른 이메일 형식이 아닙니다. (예: you@example.com)';
    return '';
  },
  message: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return '메시지를 입력해 주세요.';
    if (trimmed.length < 10) return `메시지는 10자 이상 입력해 주세요. (현재 ${trimmed.length}자)`;
    return '';
  },
};

const formFields = $$('.field', dom.form).map((wrapper) => ({
  name: wrapper.dataset.field,
  wrapper,
  input: $('input, textarea', wrapper),
  error: $('.field-error', wrapper),
}));

const renderFormField = (field) => {
  const message = state.form.errors[field.name] || '';
  const touched = state.form.touched[field.name];
  const hasValue = state.form.values[field.name].trim().length > 0;

  field.wrapper.classList.toggle('has-error', Boolean(message));
  field.wrapper.classList.toggle('has-success', touched && !message && hasValue);
  field.error.textContent = message;

  if (message) {
    field.input.setAttribute('aria-invalid', 'true');
  } else {
    field.input.removeAttribute('aria-invalid');
  }
};

const renderFormStatus = () => {
  dom.formStatus.className = 'form-status';
  dom.formStatus.textContent = '';

  if (state.form.status === 'success') {
    dom.formStatus.classList.add('is-success');
    dom.formStatus.textContent = '메시지가 성공적으로 전송되었습니다. 곧 답변드릴게요!';
  }

  if (state.form.status === 'error') {
    dom.formStatus.classList.add('is-error');
    dom.formStatus.textContent = state.form.failReason;
  }

  // 전송 중에는 버튼을 잠가 같은 메시지가 두 번 가지 않게 합니다.
  const sending = state.form.status === 'sending';
  dom.submitButton.disabled = sending;
  dom.submitLabel.textContent = sending ? '보내는 중...' : '메시지 보내기';
};

const renderForm = () => {
  formFields.forEach(renderFormField);
  renderFormStatus();
};

const validateField = (field) => {
  const rule = fieldRules[field.name];
  state.form.values[field.name] = field.input.value;
  state.form.errors[field.name] = rule ? rule(field.input.value) : '';
};

/** Formspree로 보냅니다. 실패하면 화면에 보여 줄 이유를 담아 에러를 던집니다. */
const sendMessage = async (formData) => {
  let response;
  try {
    response = await fetch(CONFIG.contact.endpoint, {
      method: 'POST',
      // 이 헤더가 있어야 Formspree가 감사 페이지로 이동시키지 않고 JSON으로 답합니다.
      headers: { Accept: 'application/json' },
      body: formData,
      signal: AbortSignal.timeout(CONFIG.contact.timeout),
    });
  } catch {
    throw new Error('서버에 연결하지 못했습니다. 인터넷 연결을 확인하고 다시 보내 주세요.');
  }

  if (response.ok) return;
  if (response.status === 429) {
    throw new Error('짧은 시간에 너무 많이 보냈습니다. 잠시 뒤에 다시 보내 주세요.');
  }
  throw new Error(`메시지를 보내지 못했습니다. 잠시 뒤에 다시 보내 주세요. (오류 코드 ${response.status})`);
};

const initForm = () => {
  renderForm();

  // input: 타이핑 중에는 "이미 에러가 난 필드" 또는 제출 후에만 실시간 검사
  dom.form.addEventListener('input', (event) => {
    const field = formFields.find(({ input }) => input === event.target);
    if (!field) return;

    state.form.values[field.name] = field.input.value;

    // 다시 입력을 시작하면 지난 결과 문구를 지웁니다.
    if (state.form.status === 'success' || state.form.status === 'error') {
      state.form.status = 'idle';
      renderFormStatus();
    }

    if (state.form.errors[field.name] || state.form.touched[field.name]) {
      state.form.errors[field.name] = fieldRules[field.name](field.input.value);
      renderFormField(field);
    }
  });

  // focusout: 필드를 벗어나면 한 번 검사
  dom.form.addEventListener('focusout', (event) => {
    const field = formFields.find(({ input }) => input === event.target);
    if (!field) return;

    state.form.touched[field.name] = true;
    validateField(field);
    renderFormField(field);
  });

  // submit: 기본 동작 차단 → 전체 검사 → 전송 → 상태 변경 → 렌더링
  dom.form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (state.form.status === 'sending') return;

    let firstInvalid = null;

    formFields.forEach((field) => {
      state.form.touched[field.name] = true;
      validateField(field);
      renderFormField(field);

      if (state.form.errors[field.name] && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      state.form.status = 'idle';
      renderFormStatus();
      firstInvalid.input.focus();
      return;
    }

    state.form.status = 'sending';
    renderFormStatus();

    try {
      await sendMessage(new FormData(dom.form));
    } catch (error) {
      // 실패: 적은 내용은 그대로 두어 다시 보낼 수 있게 합니다.
      state.form.status = 'error';
      state.form.failReason = error.message;
      renderFormStatus();
      return;
    }

    // 성공: 상태 초기화 + 성공 메시지
    dom.form.reset();
    state.form.values = { name: '', email: '', message: '' };
    state.form.errors = { name: '', email: '', message: '' };
    state.form.touched = { name: false, email: false, message: false };
    state.form.status = 'success';

    renderForm();
  });
};

/* ==========================================================================
   10. 초기화
   ========================================================================== */

const initFooter = () => {
  if (dom.year) dom.year.textContent = String(new Date().getFullYear());
};

const init = () => {
  initTheme();
  initMenu();
  initScrollEffects();
  initSmoothScroll();
  initActiveNavigation();
  initReveal();
  initHeroTyping();
  initRoleRotator();
  initProjects();
  initForm();
  initFooter();
};

// defer 스크립트이므로 DOM은 이미 준비되어 있습니다.
init();
