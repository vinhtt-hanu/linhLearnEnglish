/* Bundled lessons, with an optional local PDF and answer-key reader. */
window.BookPage = (() => {
  const OFFSET = 4;
  const KEY_URL = 'https://www.dropbox.com/s/dbfwijzj2r7gtpb/PasstheTOEICTest-Introductory-AudioscriptAK.pdf?dl=0';
  const AUDIO = n => `https://www.nhantriviet.com/MP3-PTTT-INTRO?audiogallery_startitem_ag1=${n - 1}`;
  const docs = { book: null, key: null };
  const view = { tab: 'book', page: { book: 1, key: 1 }, zoom: 100, sec: 0, query: '', filter: 'all' };
  let root, renderToken = 0;
  const assets = () => window.BOOK_ASSETS;
  const ordered = () => window.BOOK_ORDER || ROADMAP;
  const lessonAsset = r => assets()?.lessons[r.key];
  const link = r => '#/book/' + ROADMAP.indexOf(r);
  const range = r => r.page < 1 ? `PDF ${r.pdfStart}–${r.pdfEnd}` : `tr. ${r.page}${r.endPage !== r.page ? '–' + r.endPage : ''}`;
  const pageLabel = (r, page) => r.page < 1 ? `Trang PDF ${page}` : `Trang sách ${page - OFFSET}`;
  const normalized = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase();

  const idb = (mode, fn) => new Promise((resolve, reject) => {
    const request = indexedDB.open('toeic-book', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('files');
    request.onblocked = () => reject(new Error('Không mở được bộ nhớ file.'));
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result, tx = db.transaction('files', mode);
      const result = fn(tx.objectStore('files'));
      tx.oncomplete = () => { db.close(); resolve(result?.result); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    };
  });
  const saveFile = (k, f) => idb('readwrite', st => st.put(f, k)).catch(() => {});
  const loadFile = k => idb('readonly', st => st.get(k)).catch(() => null);
  function setFile(which, file) {
    if (docs[which]) URL.revokeObjectURL(docs[which].url);
    docs[which] = { url: URL.createObjectURL(file), name: file.name };
  }
  function remember() {
    Store.get().settings.bookLast = { key: ROADMAP[view.sec].key, page: view.page.book };
    Store.save();
  }

  function catalog() {
    const done = ordered().filter(r => Store.get().road[r.key]).length;
    const last = Store.get().settings.bookLast;
    const current = ROADMAP.find(r => r.key === last?.key);
    root.innerHTML = `<div class="side-char">${IMG.cast.ponyMint}</div><h1>📘 Học với sách</h1>
      <p class="muted">Pass the TOEIC Test – Introductory Course · ${ordered().length} mục · 428 trang sách.</p>
      <div class="card book-welcome"><b>Sách đã có sẵn. Chọn bài để bắt đầu học.</b>
        <p class="small muted">Đề và phần trả lời ở cùng màn hình. Chọn bài, nghe audio nếu có, rồi nộp để xem điểm và ôn câu sai. Có ${BOOK_STUDY.groups.length} bài tập với ${BOOK_STUDY.groups.reduce((n,g)=>n+g.answers.length,0).toLocaleString('vi-VN')} đáp án được chấm trên web.</p>
        <div class="row"><a class="btn pri" href="${link(current || ROADMAP[0])}">${current ? 'Tiếp tục: ' + esc(current.title) : 'Bắt đầu Part 1'}</a><span id="bookProgress">${done}/${ordered().length} mục đã học</span></div>
        <div class="bar" style="margin-top:12px"><i style="width:${pct(done, ordered().length)}%"></i></div>
      </div>
      <div class="card"><div class="row"><label class="book-search">Tìm bài<input type="search" id="bookSearch" placeholder="Part 2, ngữ pháp, Word Forms…" value="${esc(view.query)}"></label>
        <label>Tiến độ<select id="bookFilter"><option value="all">Tất cả</option><option value="todo">Chưa học</option><option value="done">Đã học</option></select></label></div></div>
      <p id="bookCount" class="small muted" role="status"></p><div id="bookCatalog"></div>`;
    $('#bookFilter', root).value = view.filter;
    $('#bookSearch', root).oninput = e => { view.query = e.target.value; catalogRows(); };
    $('#bookFilter', root).onchange = e => { view.filter = e.target.value; catalogRows(); };
    catalogRows();
  }
  function catalogRows() {
    const groups = new Map();
    const translations = { Grammar: 'Ngữ pháp', Vocabulary: 'Từ vựng', 'Reading Test': 'Đề đọc', 'Listening Comprehension Test': 'Đề nghe', 'Accents & Practice Tests': 'Giọng đọc và đề thi thử' };
    let count = 0;
    ordered().forEach(r => {
      const done = !!Store.get().road[r.key];
      if (view.filter === 'done' && !done || view.filter === 'todo' && done) return;
      if (!normalized(r.sec + ' ' + r.title + ' ' + (translations[r.sec] || '')).includes(normalized(view.query.trim()))) return;
      if (!groups.has(r.sec)) groups.set(r.sec, []);
      groups.get(r.sec).push(r); count++;
    });
    $('#bookCount', root).textContent = `${count} mục${view.query ? ' phù hợp' : ''}`;
    $('#bookCatalog', root).innerHTML = count ? [...groups].map(([sec, rows]) => `<section class="card book-group"><h2>${esc(sec)}${translations[sec] ? ' · ' + translations[sec] : ''}</h2>
      ${rows.map(r => `<a class="book-lesson ${Store.get().road[r.key] ? 'completed' : ''}" href="${link(r)}"><span class="book-check" aria-label="${Store.get().road[r.key] ? 'Đã học' : 'Chưa học'}">${Store.get().road[r.key] ? '✓' : '○'}</span><span class="book-lesson-title">${esc(r.title)}</span><span class="small muted">${range(r)} · ${r.pdfEnd - r.pdfStart + 1} trang</span></a>`).join('')}</section>`).join('') : '<div class="card empty">Không tìm thấy bài phù hợp. Hãy đổi từ khóa hoặc bộ lọc.</div>';
  }

  function shell() {
    const r = ROADMAP[view.sec], all = ordered(), index = all.indexOf(r), asset = lessonAsset(r);
    root.innerHTML = `<p><a href="#/book">📚 Mục lục sách</a> <span class="muted">/ ${esc(r.sec)}</span></p>
      <h1>${esc(r.title)}</h1><p class="muted">${range(r)} · ${r.pdfEnd - r.pdfStart + 1} trang</p>
      <div class="card"><div class="row"><label class="book-select">Chuyển bài<select id="sec">${all.map(item => `<option value="${ROADMAP.indexOf(item)}" ${item === r ? 'selected' : ''}>${esc(item.sec + ' · ' + item.title)} (${range(item)})</option>`).join('')}</select></label>
        <label><input type="checkbox" id="done" ${Store.get().road[r.key] ? 'checked' : ''}> Đã học xong</label></div>
        <div class="row book-actions">${r.track ? `<a class="chip" href="${AUDIO(r.track)}" target="_blank" rel="noopener">🎧 Audio track ${r.track}</a>` : ''}
          ${asset ? `<a class="chip" href="${asset.url}" download="${r.key}.pdf">⬇ Tải PDF bài này (${(asset.bytes / 1048576).toFixed(1)} MB)</a>` : ''}
          ${(r.sets || []).map(id => { const set = SETS.find(s => s.id === id); return set ? `<a class="chip" href="#/set/${id}">✍️ Luyện thêm: ${esc(set.title.split(' – ')[0])}</a>` : ''; }).join('')}</div>
      </div>
      ${BookStudy.tracksFor(r).length ? '<section class="card book-audio" id="bookAudioPanel"></section>' : ''}
      <div class="tabs book-tabs"><button data-t="book" class="${view.tab === 'book' ? 'on' : ''}">📘 Sách</button><button data-t="key" class="${view.tab === 'key' ? 'on' : ''}">✅ Đáp án & Script</button><button data-t="sheet" class="${view.tab === 'sheet' ? 'on' : ''}">📝 Phiếu trả lời</button></div>
      <div id="pane" style="margin-top:10px"></div>
      <nav class="row book-next" aria-label="Chuyển bài">${index > 0 ? `<a class="btn" href="${link(all[index - 1])}">Bài trước</a>` : ''}<span class="spacer"></span>${index < all.length - 1 ? `<a class="btn pri" href="${link(all[index + 1])}">Bài tiếp theo</a>` : ''}</nav>
      <details class="card book-files"><summary>Dùng file PDF trên máy</summary><p class="small muted">File bạn chọn được đọc và ghi nhớ trên trình duyệt này.</p>
        <div class="row"><label class="btn sm">📂 Chọn sách PDF<input type="file" accept="application/pdf,.pdf" class="hide" id="fBook"></label>
        <label class="btn sm">📂 Chọn đáp án PDF<input type="file" accept="application/pdf,.pdf" class="hide" id="fKey"></label>
        ${docs.book ? '<button class="btn sm" id="useBundled">Dùng sách có sẵn</button>' : ''}</div>
        <p class="small muted">${docs.book ? 'Sách riêng: ' + esc(docs.book.name) : 'Đang dùng sách có sẵn.'}${docs.key ? ' · Đáp án: ' + esc(docs.key.name) : ''}</p></details>`;
    $('#sec', root).onchange = e => { location.hash = '#/book/' + e.target.value; };
    $('#done', root).onchange = e => { const s = Store.get(); if (e.target.checked) s.road[r.key] = Date.now(); else delete s.road[r.key]; Store.save(); };
    const changeTab = tab => { view.tab = tab; $$('[data-t]', root).forEach(b => b.classList.toggle('on', b.dataset.t === tab)); pane(); };
    $$('[data-t]', root).forEach(b => b.onclick = () => changeTab(b.dataset.t));
    if ($('#bookAudioPanel', root)) BookStudy.audioPanel($('#bookAudioPanel', root), r, () => changeTab('key'), () => {
      if (view.tab === 'key') pane();
    });
    $('#fBook', root).onchange = e => pick('book', e.target.files[0]);
    $('#fKey', root).onchange = e => pick('key', e.target.files[0]);
    if ($('#useBundled', root)) $('#useBundled', root).onclick = () => {
      URL.revokeObjectURL(docs.book.url); docs.book = null;
      Store.get().settings.bookSource = 'bundled'; Store.save(); view.tab = 'book'; shell();
    };
    pane();
  }

  function pane() {
    const p = $('#pane', root), r = ROADMAP[view.sec];
    if (view.tab === 'sheet') return sheet(p, r);
    if (view.tab === 'key') return keyPane(p, r);
    if (docs.book) return localPane(p, 'book', r);
    const asset = lessonAsset(r);
    if (!asset) { p.innerHTML = '<div class="card empty">Chưa có dữ liệu sách. Bạn có thể chọn PDF trong mục “Dùng file PDF trên máy”.</div>'; return; }
    const pg = view.page.book;
    p.innerHTML = `<div class="viewer-bar row"><button class="btn sm" id="prev" aria-label="Trang trước" ${pg <= r.pdfStart ? 'disabled' : ''}>◀</button>
      <span aria-live="polite">${pageLabel(r, pg)} · ${pg - r.pdfStart + 1}/${r.pdfEnd - r.pdfStart + 1}</span>
      <button class="btn sm" id="next" aria-label="Trang sau" ${pg >= r.pdfEnd ? 'disabled' : ''}>▶</button>
      <label class="small">Đến trang <input type="number" id="goto" aria-label="Đến trang" min="${r.page < 1 ? r.pdfStart : r.page}" max="${r.page < 1 ? r.pdfEnd : r.endPage}" value="${r.page < 1 ? pg : pg - OFFSET}"></label>
      <label class="small">Thu phóng <select id="zoom" aria-label="Thu phóng">${[100, 125, 150, 200].map(z => `<option value="${z}" ${z === view.zoom ? 'selected' : ''}>${z}%</option>`).join('')}</select></label>
      <a class="btn sm" href="${asset.url}#page=${pg - r.pdfStart + 1}" target="_blank" rel="noopener">Mở PDF</a></div>
      <div class="viewer book-viewer" tabindex="0" aria-label="Trang sách, dùng phím trái phải để lật trang"><div class="book-page-image" style="width:${view.zoom}%"><img id="bookImage" src="${assets().pageBase}${String(pg).padStart(3, '0')}.webp" alt="${esc(r.title)} – ${pageLabel(r, pg)}" decoding="async"></div><div id="pageError" role="alert"></div></div>
      <p class="small muted">Dùng nút lật trang hoặc phím trái/phải khi chọn khung sách. Phóng to để đọc chữ nhỏ.</p>`;
    const change = next => { view.page.book = Math.max(r.pdfStart, Math.min(r.pdfEnd, next)); remember(); pane(); };
    $('#prev', p).onclick = () => change(pg - 1);
    $('#next', p).onclick = () => change(pg + 1);
    $('#goto', p).onchange = e => { const n = Number(e.target.value); if (Number.isInteger(n)) change(n + (r.page < 1 ? 0 : OFFSET)); };
    $('#goto', p).onkeydown = e => { if (e.key === 'Enter') e.target.dispatchEvent(new Event('change')); };
    $('#zoom', p).onchange = e => { view.zoom = +e.target.value; $('.book-page-image', p).style.width = view.zoom + '%'; };
    $('.book-viewer', p).onkeydown = e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); change(pg + (e.key === 'ArrowLeft' ? -1 : 1)); $('.book-viewer', p).focus(); } };
    $('#bookImage', p).onerror = () => { $('#pageError', p).innerHTML = `Không tải được trang sách. <button class="btn sm" id="retryPage">Thử lại</button> hoặc <a href="${asset.url}" target="_blank" rel="noopener">mở PDF bài này</a>.`; $('#retryPage', p).onclick = pane; };
  }

  function keyPane(p, r) {
    if (!docs.key) {
      BookStudy.keyPane(p, r); return;
    }
    localPane(p, 'key', r);
  }
  function localPane(p, which, r) {
    const doc = docs[which], pg = view.page[which];
    p.innerHTML = `<div class="viewer-bar row"><button class="btn sm" id="prev" aria-label="Trang trước" ${pg <= 1 ? 'disabled' : ''}>◀</button><span>Trang PDF ${pg}</span><button class="btn sm" id="next" aria-label="Trang sau">▶</button>
      ${which === 'key' && r.script != null ? '<button class="btn sm" id="toScript">Lời thoại</button>' : ''}${which === 'key' && r.ans != null ? '<button class="btn sm" id="toAns">Đáp án</button>' : ''}
      <a class="btn sm" href="${doc.url}#page=${pg}" target="_blank" rel="noopener">Mở tab mới</a></div><div class="viewer"><iframe title="${which === 'key' ? 'Đáp án và lời thoại' : 'Sách PDF riêng'}" src="${doc.url}#page=${pg}&view=FitH"></iframe></div>`;
    const go = n => { view.page[which] = Math.max(1, n); pane(); };
    $('#prev', p).onclick = () => go(pg - 1); $('#next', p).onclick = () => go(pg + 1);
    if ($('#toScript', p)) $('#toScript', p).onclick = () => go(r.script + 1);
    if ($('#toAns', p)) $('#toAns', p).onclick = () => go(r.ans + 1);
  }

  function sheet(p, r) {
    if (BookStudy.groupsFor(r).length) {
      BookStudy.sheet(p, r, () => legacySheet(p, r));
      return;
    }
    legacySheet(p, r);
  }
  function legacySheet(p, r) {
    const s = Store.get(); s.sheets ||= {};
    const sh = s.sheets[r.key] ||= { n: 10, a: {} };
    Store.save();
    p.innerHTML = `${BookStudy.groupsFor(r).length ? '<button class="btn sm" id="backToAutoSheet">Quay lại phiếu chấm tự động</button>' : ''}<div class="card"><h3 style="margin-top:0">📝 Phiếu trả lời – ${esc(r.title)}</h3>
      <p class="small muted">Làm bài trong sách rồi tô đáp án ở đây (tự lưu). Mở tab Đáp án & Script để tự chấm. Bấm số câu để đánh dấu câu sai.</p>
      <div class="sheet">${Array.from({ length: sh.n }, (_, i) => i + 1).map(q => `<div class="srow ${sh.x?.[q] ? 'wrong' : ''}"><button class="qn" data-x="${q}" aria-label="Đánh dấu câu ${q} sai" aria-pressed="${!!sh.x?.[q]}">${q}</button>${['A', 'B', 'C', 'D'].map(o => `<button class="bub ${sh.a[q] === o ? 'on' : ''}" data-q="${q}" data-o="${o}" aria-label="Câu ${q}, đáp án ${o}" aria-pressed="${sh.a[q] === o}">${o}</button>`).join('')}</div>`).join('')}</div>
      <div class="row book-actions"><button class="btn sm" id="more" ${sh.n >= 200 ? 'disabled' : ''}>+5 câu</button><button class="btn sm" id="less" ${sh.n <= 5 ? 'disabled' : ''}>−5 câu</button><button class="btn sm" id="clr">Xoá phiếu</button>
      <span class="small muted">${Object.keys(sh.a).length}/${sh.n} câu đã tô · ${Object.keys(sh.x || {}).length} câu đánh dấu sai</span></div></div>`;
    if ($('#backToAutoSheet', p)) $('#backToAutoSheet', p).onclick = () => sheet(p, r);
    $$('.bub', p).forEach(b => b.onclick = () => { const q = b.dataset.q; if (sh.a[q] === b.dataset.o) delete sh.a[q]; else sh.a[q] = b.dataset.o; Store.save(); legacySheet(p, r); });
    $$('.qn', p).forEach(b => b.onclick = () => { sh.x ||= {}; const q = b.dataset.x; if (sh.x[q]) delete sh.x[q]; else sh.x[q] = 1; Store.save(); legacySheet(p, r); });
    $('#more', p).onclick = () => { sh.n = Math.min(200, sh.n + 5); Store.save(); legacySheet(p, r); };
    $('#less', p).onclick = () => {
      const n = Math.max(5, sh.n - 5);
      const hasAnswers = Object.keys(sh.a).some(q => +q > n) || Object.keys(sh.x || {}).some(q => +q > n);
      if (hasAnswers && !confirm('Các câu bị ẩn có dữ liệu. Xoá dữ liệu các câu đó?')) return;
      sh.n = n; for (const obj of [sh.a, sh.x || {}]) Object.keys(obj).forEach(q => { if (+q > n) delete obj[q]; });
      Store.save(); legacySheet(p, r);
    };
    $('#clr', p).onclick = () => { if (confirm('Xoá phiếu trả lời của mục này?')) { s.sheets[r.key] = { n: sh.n, a: {} }; Store.save(); legacySheet(p, r); } };
  }

  async function pick(which, file) {
    if (!file) return;
    if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') { alert('Hãy chọn file PDF.'); return; }
    const header = await file.slice(0, 5).text();
    if (header !== '%PDF-') { alert('File không phải PDF hợp lệ.'); return; }
    setFile(which, file); saveFile(which, file);
    if (which === 'book') { Store.get().settings.bookSource = 'local'; Store.save(); }
    view.tab = which;
    if (location.hash.startsWith('#/book/')) shell();
  }
  async function restore() {
    let changed = false;
    for (const k of ['key', ...(Store.get().settings.bookSource === 'local' ? ['book'] : [])]) {
      if (docs[k]) continue;
      const file = await loadFile(k); if (file) { setFile(k, file); changed = true; }
    }
    return changed;
  }
  return async function (app, idx, mode, groupId) {
    root = app;
    const token = ++renderToken;
    if (idx === undefined || idx === '') { catalog(); return; }
    const number = Number(idx);
    if (!Number.isInteger(number) || !ROADMAP[number]) { catalog(); return; }
    const r = ROADMAP[number], last = Store.get().settings.bookLast;
    view.sec = number;
    if (mode !== 'read' && BookStudy.groupsFor(r).length) {
      BookWorkspace.mount(app, r, groupId); return;
    }
    view.tab = 'book';
    view.page.book = last?.key === r.key && last.page >= r.pdfStart && last.page <= r.pdfEnd ? last.page : r.pdfStart;
    view.page.key = (r.ans ?? 0) + 1;
    remember(); shell();
    const changed = await restore();
    if (changed && token === renderToken && location.hash === '#/book/' + idx) shell();
  };
})();
