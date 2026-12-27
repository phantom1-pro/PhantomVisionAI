(() => {
  const $ = (id) => document.getElementById(id);
  const fileInput = $('fileInput'), dropzone = $('dropzone'), previewWrap = $('previewWrap');
  const imagePreview = $('imagePreview'), searchBtn = $('searchBtn'), buttonNote = $('buttonNote');
  const toast = $('toast');
  let currentFile = null, previewUrl = null, toastTimer = null;
  const history = [];

  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }
  function formatSize(bytes) {
    return bytes < 1024 * 1024 ? Math.max(1, Math.round(bytes / 1024)) + ' KB' : (bytes / 1024 / 1024).toFixed(2) + ' MB';
  }
  function setFile(file) {
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) { notify('Please choose a JPG, PNG or WEBP image.'); return; }
    if (file.size > 10 * 1024 * 1024) { notify('Image is larger than the 10 MB limit.'); return; }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    currentFile = file;
    previewUrl = URL.createObjectURL(file);
    imagePreview.src = previewUrl;
    $('fileName').textContent = file.name;
    $('fileSize').textContent = formatSize(file.size);
    dropzone.classList.add('hidden');
    previewWrap.classList.remove('hidden');
    searchBtn.disabled = false;
    buttonNote.textContent = 'Ready to prepare your visual search';
  }
  function clearFile() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null; currentFile = null; fileInput.value = '';
    imagePreview.removeAttribute('src');
    previewWrap.classList.add('hidden'); dropzone.classList.remove('hidden');
    searchBtn.disabled = true; buttonNote.textContent = 'Upload an image to continue';
  }
  $('browseBtn').addEventListener('click', (e) => { e.stopPropagation(); fileInput.click(); });
  dropzone.addEventListener('click', () => fileInput.click());
  dropzone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); } });
  fileInput.addEventListener('change', () => setFile(fileInput.files[0]));
  $('removeImage').addEventListener('click', clearFile);
  ['dragenter','dragover'].forEach(type => dropzone.addEventListener(type, e => { e.preventDefault(); dropzone.classList.add('dragover'); }));
  ['dragleave','drop'].forEach(type => dropzone.addEventListener(type, e => { e.preventDefault(); dropzone.classList.remove('dragover'); }));
  dropzone.addEventListener('drop', e => setFile(e.dataTransfer.files[0]));

  const labels = {search:'Visual Search',history:'Search History',collections:'Collections',how:'How it works',privacy:'Privacy center'};
  function showView(name) {
    if (!labels[name]) return;
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === name));
    $('crumb').textContent = labels[name];
    $('sidebar').classList.remove('open');
  }
  document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => showView(b.dataset.view)));
  document.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', () => showView(b.dataset.goto)));
  $('menuToggle').addEventListener('click', () => $('sidebar').classList.toggle('open'));
  $('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('light');
    $('themeToggle').textContent = document.body.classList.contains('light') ? '☾' : '◐';
  });

  function renderHistory() {
    const list = $('historyList');
    if (!history.length) {
      list.innerHTML = '<div class="empty-icon">◷</div><h2>No searches yet</h2><p>Your prepared searches will appear here.</p><button class="secondary-button" data-goto="search">Start a visual search</button>';
      list.querySelector('[data-goto]').addEventListener('click', () => showView('search'));
      return;
    }
    list.innerHTML = '<div class="history-head"><h2>Recent activity</h2><button class="remove-button" id="clearHistory">Clear history</button></div><div class="history-items">' + history.map(item => '<div class="history-item"><div class="history-thumb">▧</div><div><strong>' + escapeHtml(item.name) + '</strong><small>' + escapeHtml(item.category) + ' · ' + escapeHtml(item.time) + '</small></div><span class="tag">PREPARED</span></div>').join('') + '</div>';
    $('clearHistory').addEventListener('click', () => { history.length = 0; renderHistory(); notify('Local history cleared.'); });
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  searchBtn.addEventListener('click', () => {
    if (!currentFile) return;
    const category = $('searchType').selectedOptions[0].textContent;
    history.unshift({name:currentFile.name, category, time:new Date().toLocaleString()});
    renderHistory();
    $('resultImage').src = previewUrl;
    $('resultFileName').textContent = currentFile.name;
    $('resultFileSize').textContent = formatSize(currentFile.size);
    $('resultCategory').textContent = category;
    $('resultContext').textContent = $('extraQuery').value.trim() || 'No extra context';
    notify('Search prepared. No external request was sent.');
    buttonNote.textContent = 'Prepared locally — no external search was sent';
    showView('results');
  });
  $('newSearch').addEventListener('click', () => showView('search'));
  $('clearData').addEventListener('click', () => {
    clearFile(); history.length = 0; renderHistory();
    $('extraQuery').value = '';
    notify('Local session data cleared.');
  });
  renderHistory();
})();