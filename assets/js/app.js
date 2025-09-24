/* App Router with I18N and Theme */
(function() {
  const appEl = document.getElementById('app');
  const routes = ['home','course','practice','sandbox'];

  // Theme handling
  function applyTheme(theme) {
    const t = (theme === 'light') ? 'theme-light' : 'theme-dark';
    document.body.classList.remove('theme-light','theme-dark');
    document.body.classList.add(t);
    localStorage.setItem('theme', theme);
    const toggle = document.getElementById('theme-toggle');
    if (toggle) toggle.textContent = theme === 'light' ? '🌙' : '☀️';
  }

  function initTheme() {
    const theme = localStorage.getItem('theme') || 'dark';
    applyTheme(theme);
    const toggle = document.getElementById('theme-toggle');
    if (toggle) toggle.addEventListener('click', () => {
      const current = localStorage.getItem('theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // I18N wiring
  function setNavTexts() {
    document.title = I18N.t('siteTitle');
    const $ = (id) => document.getElementById(id);
    const map = {
      'nav-home': I18N.t('navHome'),
      'nav-course': I18N.t('navCourse'),
      'nav-practice': I18N.t('navPractice'),
      'nav-sandbox': I18N.t('navSandbox'),
      'brand-title': `${I18N.t('brandLong')} • Web Dev`,
      'footer-text': I18N.t('footer')
    };
    Object.entries(map).forEach(([id, text]) => { const el = $(id); if (el) el.textContent = text; });
    const langSel = document.getElementById('lang');
    if (langSel) langSel.value = I18N.currentLang();
  }

  function setActive(route) {
    document.querySelectorAll('.nav-link').forEach(a => {
      a.classList.toggle('is-active', a.getAttribute('data-route') === route);
    });
  }

  function renderHome() {
    appEl.innerHTML = `
      <section class="card hero">
        <div class="hero-inner">
          <div class="hero-copy">
            <h1 class="hero-title">${I18N.t('homeHeroTitle')}</h1>
            <p class="small">${I18N.t('homeHeroTag')}</p>
            <div class="row">
              <a class="btn" href="#course">${I18N.t('homeCourseCta')}</a>
              <a class="btn ghost" href="#practice">${I18N.t('homePracticeCta')}</a>
            </div>
          </div>
          <div class="hero-art" aria-hidden="true">
            <div class="orb orb-1"></div>
            <div class="orb orb-2"></div>
          </div>
        </div>
      </section>

      <section class="card">
        <h2>${I18N.t('howToUse')}</h2>
        <ul class="clean">
          <li><strong>${I18N.t('homeCourseTitle')}:</strong> ${I18N.t('howCourse')}</li>
          <li><strong>${I18N.t('homePracticeTitle')}:</strong> ${I18N.t('howPractice')}</li>
          <li><strong>${I18N.t('homeSandboxTitle')}:</strong> ${I18N.t('howSandbox')}</li>
        </ul>
      </section>
    `;
  }

  function renderCourse() { renderCourseView(appEl); }
  function renderPractice() { renderPracticeView(appEl); }
  function renderSandbox() { renderSandboxView(appEl); }

  function router() {
    const raw = (location.hash || '#home').slice(1); // remove #
    const parts = raw.split('/');
    const base = parts[0] || 'home';
    setActive(routes.includes(base) ? base : 'home');

    // Toggle home-only animation class
    if (base === 'home') document.body.classList.add('home-anim');
    else document.body.classList.remove('home-anim');

    if (base === 'home') return renderHome();
    if (base === 'course') return renderCourse();
    if (base === 'practice') return renderPractice();
    if (base === 'sandbox') return renderSandbox();

    // Detail routes
    if (base === 'lesson' && parts[1]) {
      return renderLessonDetail(appEl, parts[1]);
    }
    if (base === 'level' && parts[1]) {
      return renderLevelDetail(appEl, parts[1]);
    }

    // Fallback
    renderHome();
  }

  // Initialize on DOMContentLoaded
  window.addEventListener('DOMContentLoaded', () => {
    // Enable site-wide subtle animations
    document.body.classList.add('flow-anim');
    // Init language
    I18N.init();
    const langSel = document.getElementById('lang');
    if (langSel) langSel.addEventListener('change', () => I18N.setLang(langSel.value));
    document.addEventListener('i18n:change', () => { setNavTexts(); router(); });

    // Theme
    initTheme();

    // Initial render
    setNavTexts();
    router();

    // Mobile nav toggle
    const nav = document.querySelector('nav.nav');
    const navToggle = document.getElementById('nav-toggle');
    if (nav && navToggle) {
      const closeNav = () => { nav.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); };
      navToggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
      // Close on link click
      nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));
      // Close on route change
      window.addEventListener('hashchange', closeNav);
    }
  });

  window.addEventListener('hashchange', router);
})();
