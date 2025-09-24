/* Practice Levels: Editor + Auto-check */

function renderPracticeView(mountEl) {
  const levels = [
    {
      id: 'lvl-html-easy-1',
      title: 'Hello Page',
      difficulty: 'easy',
      description: 'Create a simple page with a heading and a paragraph.',
      starter: '<!doctype html>\n<html>\n<head><meta charset="utf-8"><title>Hello</title></head>\n<body>\n  <!-- TODO -->\n</body>\n</html>',
      checks: [
        (doc) => ({ label: 'Has an <h1>', ...Validator.hasTag(doc, 'h1') }),
        (doc) => ({ label: 'Has a <p>', ...Validator.hasTag(doc, 'p') }),
        (doc) => ({ label: 'Contains text "Don Bosco"', ...Validator.hasText(doc, 'Don Bosco') })
      ]
    },
    {
      id: 'lvl-html-mid-1',
      title: 'Image and Link',
      difficulty: 'mid',
      description: 'Add an image with alt text and a link to the school site.',
      starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Media</title></head><body>\n</body></html>',
      checks: [
        (doc) => ({ label: 'Has <img> with alt', ...Validator.imageWithAlt(doc) }),
        (doc) => ({ label: 'Has a link to donbosco', ...Validator.linkTo(doc, 'donbosco') })
      ]
    },
    {
      id: 'lvl-css-high-1',
      title: 'Styled Button',
      difficulty: 'high',
      description: 'Create a button with blue background and white text using CSS class .btn.',
      starter: '<!doctype html>\n<html><head><meta charset="utf-8"><style>/* your CSS */</style></head><body>\n<button class="btn">Click</button>\n</body></html>',
      checks: [
        (doc) => ({ label: 'Has .btn element', ...Validator.hasClass(doc, 'btn') }),
        (doc) => ({ label: '.btn has blue background', ...Validator.computedIncludes(doc, '.btn', 'backgroundColor', 'rgb(0, 0, 255)') || Validator.computedIncludes(doc, '.btn', 'backgroundColor', 'blue') })
      ]
    }
  ];

  const initial = levels[0];

  function renderLevelSelect() {
    return `
      <div class="row">
        ${levels.map(l => `<a class="btn ${l.difficulty}" href="#level/${l.id}">
          <span class="badge ${l.difficulty}">${l.difficulty}</span> ${l.title}
        </a>`).join('')}
      </div>
    `;
  }

  function render() {
    mountEl.innerHTML = `
      <section class="card">
        <div class="card-title">
          <h1>${I18N.t('practiceTitle')}</h1>
          <span class="badge">${I18N.t('practiceLevelsBadge')}</span>
        </div>
        <p class="small">${I18N.t('homePracticeDesc')}</p>
      </section>

      <section class="card">
        <h3>${I18N.t('practiceTitle')}</h3>
        <div class="table">
          ${levels.map((l,i)=>`
            <a class="table-row" href="#level/${l.id}">
              <span class="cell index">${i+1}</span>
              <span class="cell title">${l.title}</span>
              <span class="cell action">›</span>
            </a>
          `).join('')}
        </div>
      </section>
    `;
  }

  render();
}

// Detail route: #level/<id>
function renderLevelDetail(mountEl, id) {
  const levels = (function(){
    // reuse same levels definition from renderPracticeView scope by constructing a quick map
    return [
      {
        id: 'lvl-html-easy-1',
        title: 'Hello Page', difficulty: 'easy',
        description: 'Create a simple page with a heading and a paragraph.',
        starter: '<!doctype html>\n<html>\n<head><meta charset="utf-8"><title>Hello</title></head>\n<body>\n  <!-- TODO -->\n</body>\n</html>',
        checks: [ (doc) => ({ label: 'Has an <h1>', ...Validator.hasTag(doc, 'h1') }), (doc) => ({ label: 'Has a <p>', ...Validator.hasTag(doc, 'p') }), (doc) => ({ label: 'Contains text "Don Bosco"', ...Validator.hasText(doc, 'Don Bosco') }) ]
      },
      {
        id: 'lvl-html-mid-1',
        title: 'Image and Link', difficulty: 'mid',
        description: 'Add an image with alt text and a link to the school site.',
        starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Media</title></head><body>\n</body></html>',
        checks: [ (doc) => ({ label: 'Has <img> with alt', ...Validator.imageWithAlt(doc) }), (doc) => ({ label: 'Has a link to donbosco', ...Validator.linkTo(doc, 'donbosco') }) ]
      },
      {
        id: 'lvl-css-high-1',
        title: 'Styled Button', difficulty: 'high',
        description: 'Create a button with blue background and white text using CSS class .btn.',
        starter: '<!doctype html>\n<html><head><meta charset="utf-8"><style>/* your CSS */</style></head><body>\n<button class="btn">Click</button>\n</body></html>',
        checks: [ (doc) => ({ label: 'Has .btn element', ...Validator.hasClass(doc, 'btn') }), (doc) => ({ label: '.btn has blue background', ...Validator.computedIncludes(doc, '.btn', 'backgroundColor', 'rgb(0, 0, 255)') || Validator.computedIncludes(doc, '.btn', 'backgroundColor', 'blue') }) ]
      }
    ];
  })();
  const level = levels.find(l => l.id === id);
  if (!level) { mountEl.innerHTML = `<section class="card alert warn">Level not found.</section>`; return; }

  // reuse layout skeleton
  mountEl.innerHTML = `
    <nav class="row" style="margin-bottom:10px;"><a class="btn ghost" href="#practice">← ${I18N.t('practiceTitle')}</a></nav>
    ${(() => {
      return `
        <section class="card" style="margin-top:0;">
          <div class="row" style="justify-content: space-between;">
            <div class="row"><h3 style="margin:0">${level.title}</h3><span class="badge ${level.difficulty}">${level.difficulty}</span></div>
            <div class="row">
              <button class="btn" id="run">${I18N.t('btnRun')}</button>
              <button class="btn secondary" id="reset">${I18N.t('btnReset')}</button>
              <button class="btn success" id="check">${I18N.t('btnCheck')}</button>
            </div>
          </div>
          <p class="small">${level.description}</p>
          <div class="grid cols-2">
            <div>
              <label>HTML/CSS/JS</label>
              <textarea class="code" id="editor">${level.starter}</textarea>
            </div>
            <div>
              <label>Preview</label>
              <iframe class="preview" id="preview"></iframe>
            </div>
          </div>
          <div id="results" style="margin-top:10px;"></div>
        </section>
      `;
    })()}
  `;

  const editor = mountEl.querySelector('#editor');
  const preview = mountEl.querySelector('#preview');
  const results = mountEl.querySelector('#results');
  const runBtn = mountEl.querySelector('#run');
  const resetBtn = mountEl.querySelector('#reset');
  const checkBtn = mountEl.querySelector('#check');

  const run = () => { preview.srcdoc = editor.value; };
  const reset = () => { editor.value = level.starter; run(); results.innerHTML = ''; };
  const check = () => {
    try {
      const doc = preview.contentDocument || preview.contentWindow.document;
      const outcomes = level.checks.map(fn => {
        const r = fn(doc);
        return { label: r.label, pass: !!r.pass, expected: r.expected, found: r.found };
      });
      results.innerHTML = `
        <section class="alert ${outcomes.every(o=>o.pass)?'success':'warn'}">
          ${outcomes.every(o=>o.pass)?I18N.t('checksAllPass'):I18N.t('checksSomeFail')}
        </section>
        <ul class="checks">
          ${outcomes.map(o => `<li class="${o.pass?'pass':'fail'}">${o.pass?'✓':'✗'} ${o.label} ${o.pass?'':'— expected ' + (o.expected||'')}${o.found!=null?' (found '+o.found+')':''}</li>`).join('')}
        </ul>
      `;
    } catch (e) {
      results.innerHTML = `<div class="alert danger">Error running checks: ${e.message}</div>`;
    }
  };

  runBtn.addEventListener('click', run);
  resetBtn.addEventListener('click', reset);
  checkBtn.addEventListener('click', check);
  run();
}
