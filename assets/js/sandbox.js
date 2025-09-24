/* Live Sandbox */

function renderSandboxView(mountEl) {
  const starter = `<!doctype html>\n<html>\n<head>\n  <meta charset=\"utf-8\">\n  <title>Sandbox</title>\n  <style>body{font-family:system-ui,Arial,Helvetica,sans-serif;padding:10px} .box{width:80px;height:80px;background:#09f}</style>\n</head>\n<body>\n  <h2>Sandbox</h2>\n  <p>Edit HTML below and see live preview.</p>\n  <div class=\"box\"></div>\n  <script>console.log('Hello from the sandbox')</script>\n</body>\n</html>`;

  mountEl.innerHTML = `
    <section class="card">
      <div class="card-title">
        <h1>${I18N.t('sandboxTitle')}</h1>
        <span class="badge">${I18N.t('sandboxBadge')}</span>
      </div>
      <p class="small">${I18N.t('sandboxTip')}</p>
      <div class="grid cols-2">
        <textarea class="code" id="sb-editor">${starter}</textarea>
        <iframe class="preview" id="sb-preview"></iframe>
      </div>
      <div class="row" style="margin-top:10px;">
        <button class="btn" id="sb-run">${I18N.t('btnRun')}</button>
        <button class="btn secondary" id="sb-reset">${I18N.t('btnReset')}</button>
      </div>
    </section>
  `;

  const editor = mountEl.querySelector('#sb-editor');
  const preview = mountEl.querySelector('#sb-preview');
  const runBtn = mountEl.querySelector('#sb-run');
  const resetBtn = mountEl.querySelector('#sb-reset');

  const run = () => preview.srcdoc = editor.value;
  runBtn.addEventListener('click', run);
  resetBtn.addEventListener('click', () => { editor.value = starter; run(); });
  run();
}
