/* App: router + pages + quiz engine + flashcards + dictation + mock tests */
(() => {
const app = $('#app');
let session = null;      // current quiz session
let cleanup = [];        // functions run on route change (timers, tts)
const onLeave = f => cleanup.push(f);

/* ================= ROUTER ================= */
const routes = {
  '': home, plan, games: () => GamePage.hub(app), game: id => GamePage.play(app, id), book: (...a) => BookPage(app, ...a), roadmap, practice, set: setPage, quiz: quizPage, flash, type: typePage,
  dictation, mock, mistakes, strategy, method
};
function route() {
  cleanup.forEach(f => { try { f(); } catch (e) {} }); cleanup = [];
  BookWorkspace.stop();
  app.classList.remove('book-work-active');
  app.classList.toggle('home-page', !location.hash || /^#\/?$/.test(location.hash));
  document.body.dataset.studying = /^(book\/\d+|quiz|type|dictation|game\/)/.test(location.hash.replace(/^#\/?/, '')) ? 'true' : 'false';
  TTS.stop();
  BookStudy.stop();
  const parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  const r = parts[0] || '';
  $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r || ((r === 'set' || r === 'quiz' || r === 'game' || r === 'games' || r === 'mistakes' || r === 'dictation') && a.dataset.r === 'practice') || (r === 'type' && a.dataset.r === 'flash')));
  $('#nav').classList.remove('open');
  $('#menuBtn').setAttribute('aria-expanded', 'false');
  (routes[r] || home)(...parts.slice(1));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
$('#menuBtn').onclick = () => { const open = $('#nav').classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', String(open)); };
$('.skip-link').onclick = e => { e.preventDefault(); app.focus(); app.scrollIntoView({ block: 'start' }); };

/* ================= STATS HELPERS ================= */
function setStats(set) {
  const s = Store.get(); let total = 0, done = 0, right = 0;
  set.items.forEach(it => (it.qs || [it]).forEach(q => { total++; const r = s.q[q._id]; if (r) { done++; if (r.last) right++; } }));
  return { total, done, right };
}
function groupStats(g) {
  let total = 0, done = 0, right = 0;
  SETS.filter(x => x.group === g).forEach(set => { const t = setStats(set); total += t.total; done += t.done; right += t.right; });
  return { total, done, right };
}
function srsCounts(deck) {
  const s = Store.get(), t = today(); let nw = 0, due = 0, learned = 0;
  deck.cards.forEach(c => { const r = s.srs[deck.id + '|' + c[0]]; if (!r) nw++; else { learned++; if (r.due <= t) due++; } });
  return { nw, due, learned, total: deck.cards.length };
}
function totalDue() { return DECKS.reduce((a, d) => a + srsCounts(d).due, 0); }

/* ================= HOME ================= */
function daysLeft() {
  const s = Store.get();
  if (!s.settings.examDay) { s.settings.examDay = today() + 2; Store.save(); }
  return s.settings.examDay - today();
}
function home() {
  const s = Store.get();
  const answered = Object.values(s.q).reduce((a, r) => a + r.c + r.w, 0);
  const correct = Object.values(s.q).reduce((a, r) => a + r.c, 0);
  const due = totalDue(), mis = Object.keys(s.mistakes).filter(id => QIndex.get(id)).length;
  const t = s.days[today()] || { n: 0, c: 0 };
  const dl = daysLeft();
  const planDone = PLAN.flatMap(d => d.steps).filter(x => s.road['plan-' + x.id]).length, planTotal = PLAN.flatMap(d => d.steps).length;
  app.innerHTML = `
  <div class="home-welcome"><div><h1>TOEIC Giáng sinh <span aria-hidden="true">🎄</span></h1><p>Pass the TOEIC Test – Introductory Course</p></div><div class="exam-date">${IMG.icon('clock')}<span>${dl > 0 ? `Ngày thi: còn <b>${dl} ngày</b>` : dl === 0 ? 'Ngày thi: hôm nay' : 'Ngày thi đã qua'}<button class="text-btn" id="setDay">Đổi ngày thi</button></span></div></div>
  <section class="xmas-hero" aria-label="Học TOEIC">
    <div class="xmas-hero-text"><span class="season-tag"><span aria-hidden="true">❄</span> ÔN THI TOEIC</span>
      <h2>Chọn bài và<br>bắt đầu học.</h2>
      <p>Đọc sách, nghe audio, làm bài và xem điểm ngay trên web.</p>
      <div class="row"><a class="btn pri big" href="#/book">${IMG.icon('book')} Học với sách</a><a class="btn big" href="#/flash">${IMG.icon('cards')} Ôn từ vựng</a></div>
      <p class="hero-note">${IMG.icon('check')} Lộ trình chỉ là gợi ý. Mọi bài học luôn mở.</p>
    </div>
    ${IMG.christmasScene}
  </section>

  <section class="learning-stats" aria-label="Tiến độ học tập">
    <div class="learning-stat"><span class="stat-icon pink">${IMG.icon('book')}</span><div><strong>${t.n} <small>câu hôm nay</small></strong><span>${t.c} câu trả lời đúng</span></div></div>
    <div class="learning-stat"><span class="stat-icon peach">${IMG.icon('star')}</span><div><strong>${pct(correct, answered)}% <small>trả lời đúng</small></strong><span>${answered ? `${answered} lượt làm bài` : 'Chưa có lượt làm bài'}</span></div></div>
    <a class="learning-stat" href="#/flash"><span class="stat-icon mint">${IMG.icon('cards')}</span><div><strong>${due} <small>thẻ đến hạn</small></strong><span>Có thể ôn trước lịch</span></div></a>
    <a class="learning-stat" href="#/plan"><span class="stat-icon lavender">${IMG.icon('chart')}</span><div><strong>${planDone}/${planTotal} <small>bước lộ trình</small></strong><span>Xem kế hoạch ôn 2 ngày</span></div></a>
  </section>

  <section class="learning-worlds" aria-labelledby="worldsTitle">
    <div class="section-heading"><div><h2 id="worldsTitle">Nội dung học</h2><p>Chọn phần bạn muốn luyện.</p></div><a class="subtle-link" href="#/practice">Tất cả bài luyện ${IMG.icon('book')}</a></div>
    <div class="world-grid">
      <a class="world-card world-belle" href="#/book"><div class="world-art">${IMG.character('belle', true)}<span class="world-badge">BELLE <span aria-hidden="true">🎁</span></span></div><div class="world-copy"><span class="world-category">${IMG.icon('book')} SÁCH & BÀI TẬP</span><h3>Học với sách</h3><p>Xem đề, nghe audio và làm bài bên cạnh trang sách.</p><div class="world-meta">${ROADMAP.length} mục học<span>Vào học ↗</span></div></div></a>
      <a class="world-card world-ariel" href="#/practice/listen"><div class="world-art">${IMG.character('ariel', true)}<span class="world-badge">ARIEL <span aria-hidden="true">❄</span></span></div><div class="world-copy"><span class="world-category">${IMG.icon('headphones')} LISTENING</span><h3>Luyện nghe</h3><p>Luyện từng dạng câu hỏi trong Part 1 đến Part 4.</p><div class="world-meta">Part 1 · 2 · 3 · 4<span>Vào học ↗</span></div></div></a>
      <a class="world-card world-rapunzel" href="#/flash"><div class="world-art">${IMG.character('rapunzel', true)}<span class="world-badge">RAPUNZEL <span aria-hidden="true">✦</span></span></div><div class="world-copy"><span class="world-category">${IMG.icon('cards')} FLASHCARD & GÕ TỪ</span><h3>Từ vựng</h3><p>Học thẻ, gõ từ và ôn lại những từ chưa nhớ.</p><div class="world-meta">300 từ · 12 chủ đề<span>Vào học ↗</span></div></div></a>
      <a class="world-card world-cinderella" href="#/practice/read"><div class="world-art">${IMG.character('cinderella', true)}<span class="world-badge">CINDERELLA <span aria-hidden="true">❄</span></span></div><div class="world-copy"><span class="world-category">${IMG.icon('sparkles')} READING & GRAMMAR</span><h3>Đọc & ngữ pháp</h3><p>Ôn ngữ pháp, luyện Part 5–7 và xem giải thích.</p><div class="world-meta">Grammar · Part 5–7<span>Vào học ↗</span></div></div></a>
      <a class="world-card world-mulan" href="#/mock"><div class="world-art">${IMG.character('mulan', true)}<span class="world-badge">MULAN <span aria-hidden="true">🎄</span></span></div><div class="world-copy"><span class="world-category">${IMG.icon('clock')} BẤM GIỜ & CHẤM ĐIỂM</span><h3>Thi thử</h3><p>Làm đề tổng hợp có giới hạn thời gian và xem điểm.</p><div class="world-meta">Đề trộn ngẫu nhiên<span>Vào thi ↗</span></div></div></a>
      <a class="world-card world-pony" href="#/games"><div class="world-art pony-world"><div class="card-pony pinkie-card">${IMG.pony('pinkie')}</div><div class="card-pony twilight-card">${IMG.pony('twilight')}</div><span class="world-badge">PINKIE PIE & TWILIGHT <span aria-hidden="true">🎅</span></span></div><div class="world-copy"><span class="world-category">${IMG.icon('play')} MINI GAME</span><h3>Game kiến thức</h3><p>Ghép cặp, phân loại và ôn quy tắc qua các lượt chơi ngắn.</p><div class="world-meta">Từ vựng · Ngữ pháp<span>Vào chơi ↗</span></div></div></a>
    </div>
  </section>

  <div class="home-bottom-grid"><section class="study-path card"><div class="section-heading"><h2>Lộ trình ôn 2 ngày</h2><span class="soft-tag">GỢI Ý</span></div><p class="muted">Chọn theo lộ trình hoặc mở trực tiếp phần bạn muốn học.</p><div class="path-days"><a href="#/practice/read"><span>01</span><div><b>Đọc & ngữ pháp</b><small>Part 5–7 · Từ loại · Thì · Cấu trúc câu</small></div></a><a href="#/practice/listen"><span>02</span><div><b>Nghe & thi thử</b><small>Part 1–4 · Bẫy nghe · Đề tổng hợp</small></div></a></div><div class="path-progress"><div class="bar"><i style="width:${pct(planDone, planTotal)}%"></i></div><small>${planDone}/${planTotal} bước</small></div><a class="subtle-link" href="#/plan">Mở lộ trình ${IMG.icon('book')}</a></section>
    <section class="quick-review card"><div class="section-heading"><h2>Ôn tập nhanh</h2><span class="review-gift" aria-hidden="true">🎁</span></div><a class="quick-link" href="#/mistakes">${IMG.icon('cards')}<span>Ôn câu sai<small>${mis} câu cần ôn</small></span></a><a class="quick-link" href="#/dictation">${IMG.icon('headphones')}<span>Nghe chép chính tả<small>Nghe và kiểm tra từng từ</small></span></a><a class="quick-link" href="#/strategy">${IMG.icon('book')}<span>Mẹo thi<small>Chiến lược làm bài theo từng Part</small></span></a></section></div>

  <details class="card"><summary>⚙️ Cài đặt & sao lưu</summary>
    <div class="row" style="margin-top:12px"><label style="min-width:180px">Tốc độ giọng đọc: <b id="rateV">${s.settings.rate}</b></label>
      <input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="${s.settings.rate}" style="flex:1">
      <button class="btn sm" id="testV">🔊 Thử</button></div>
    <div class="row" style="margin-top:10px"><label><input type="checkbox" id="p2t" ${s.settings.showP2Text ? 'checked' : ''}> Phần nghe: hiện sẵn chữ các phương án (dễ hơn)</label></div>
    <div class="row" style="margin-top:10px">
      <button class="btn sm" id="exp">⬇️ Xuất tiến độ</button>
      <label class="btn sm">⬆️ Nhập tiến độ<input type="file" id="imp" accept=".json" class="hide"></label>
      <button class="btn sm" id="rst">🗑 Xoá tiến độ</button>
      <a class="btn sm" href="#/roadmap">🗺️ Mục lục sách + audio gốc</a>
      <a class="btn sm" href="#/method">🧠 Vì sao học thế này hiệu quả</a>
    </div>
  </details>`;
  $('#setDay').onclick = () => {
    const v = prompt('Còn bao nhiêu ngày nữa thì thi? (nhập số)', Math.max(0, dl));
    if (v !== null && !isNaN(parseInt(v))) { s.settings.examDay = today() + parseInt(v); Store.save(); route(); }
  };
  $('#rate').oninput = e => { s.settings.rate = +e.target.value; $('#rateV').textContent = s.settings.rate; Store.save(); };
  $('#testV').onclick = () => TTS.play([{ text: 'Where is the nearest post office?', who: 'W' }, { text: "It's just around the corner.", who: 'M' }]);
  $('#p2t').onchange = e => { s.settings.showP2Text = e.target.checked; Store.save(); };
  $('#exp').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(Store.get())], { type: 'application/json' }));
    a.download = 'toeic-tien-do.json'; a.click();
  };
  $('#imp').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(t => { try { Store.replace(JSON.parse(t)); alert('Đã nhập tiến độ!'); route(); } catch (er) { alert('File không hợp lệ'); } });
  };
  $('#rst').onclick = () => { if (confirm('Xoá toàn bộ tiến độ trên trình duyệt này?')) { Store.reset(); route(); } };
}

/* ================= 2-DAY PLAN ================= */
const PLAN = [
  { day: 'Ngày 1 – Đọc & Ngữ pháp', icon: '📖', note: 'Phần Đọc tăng điểm nhanh nhất vì có quy tắc rõ ràng.', steps: [
    { id: 'd1a', bp: 36, time: '20′', t: 'Đọc “Mẹo thi” – Part 5 & Ngữ pháp 1 trang', link: '#/strategy', book: 'Sách tr. 160–189 (đọc lướt phần lý thuyết)' },
    { id: 'd1b', time: '30′', t: 'Từ loại – dạng hay gặp nhất', sets: ['v-forms', 'p5-c'] },
    { id: 'd1c', time: '40′', t: 'Thì động từ · Hoà hợp S–V · V-ing/to V', sets: ['g-verb', 'g-sva', 'g-gerinf'] },
    { id: 'd1d', time: '30′', t: 'Giới từ · Liên từ · Đại từ', sets: ['v-prep', 'v-conj', 'g-pron'] },
    { id: 'd1e', time: '20′', t: 'Part 5 – làm chế độ Thi có bấm giờ', sets: ['p5-a', 'p5-d'] },
    { id: 'd1f', bp: 54, time: '40′', t: 'Part 6 + Part 7', sets: ['p6', 'p7-single', 'p7-b'], book: 'Sách: Part 7 Try It Out tr. 219–232' },
    { id: 'd1g', time: '15′', t: 'Tối: ôn câu sai + flashcard 2 bộ', link: '#/mistakes', extra: '<a href="#/flash">🃏 Flashcard</a>' }
  ] },
  { day: 'Ngày 2 – Nghe & Thi thử', icon: '🎧', note: 'Học bẫy nghe, rồi làm đề tổng hợp để quen áp lực thời gian.', steps: [
    { id: 'd2a', bp: 2, time: '25′', t: 'Part 1 – bẫy tranh (có hình minh hoạ)', sets: ['p1-sound', 'p1-key', 'p1-interp'], book: 'Sách tr. 22–27 · audio track 5, 8, 11', track: 5 },
    { id: 'd2b', bp: 8, time: '35′', t: 'Part 2 – theo từng dạng câu hỏi', sets: ['p2-whenwhere', 'p2-wwww', 'p2-yesno', 'p2-choice', 'p2-stmt', 'p2-trap'], book: 'Sách Mini Test tr. 42–56 · track 20–41', track: 20 },
    { id: 'd2c', bp: 76, time: '30′', t: 'Part 3 + Part 4', sets: ['p3-main', 'p3-detail', 'p4-main', 'p4-detail'], book: 'Sách Review Test Part 3 tr. 104 · track 84', track: 84 },
    { id: 'd2d', time: '50′', t: 'Đề tổng hợp có bấm giờ', link: '#/mock' },
    { id: 'd2e', time: '20′', t: 'Ôn toàn bộ câu sai', link: '#/mistakes' },
    { id: 'd2f', time: '10′', t: 'Tối: đọc lại “Mẹo thi”, ngủ sớm 😴', link: '#/strategy' }
  ] }
];
function shortTitle(t) {
  const [a, b = ''] = t.split(' – ');
  return /^(Part|Hội thoại|Bài nói)/.test(a) ? a + ' · ' + b.replace(/\s*\(.*\)/, '').replace(/:.*/, '') : a;
}
function plan() {
  const s = Store.get();
  app.innerHTML = `<div class="side-char">${IMG.cast.mulan}</div><h1>🚀 Kế hoạch ôn 2 ngày</h1>
  <p class="muted">Mỗi bước: bấm vào bài → làm → đọc giải thích → tick ✅. Mỗi ngày khoảng 3 tiếng. Có sách thì làm thêm phần ghi “Sách” và chấm bằng <a href="https://www.dropbox.com/s/dbfwijzj2r7gtpb/PasstheTOEICTest-Introductory-AudioscriptAK.pdf?dl=0" target="_blank" rel="noopener">đáp án gốc</a>.</p>
  ${PLAN.map(d => `<div class="card day"><h2 style="margin-top:0">${d.icon} ${d.day}</h2><p class="muted small">${d.note}</p>
    ${d.steps.map(st => { const done = !!s.road['plan-' + st.id]; return `<div class="step ${done ? 'done' : ''}">
      <label class="chk"><input type="checkbox" data-p="${st.id}" ${done ? 'checked' : ''}></label>
      <div class="time">${st.time}</div>
      <div class="body"><div class="t">${st.t}</div>
        <div class="links">${(st.sets || []).map(id => { const set = SETS.find(x => x.id === id); if (!set) return ''; const x = setStats(set); return `<a class="chip ${x.done === x.total ? 'ok' : ''}" href="#/set/${id}">${esc(shortTitle(set.title))} <small>${x.done}/${x.total}</small></a>`; }).join('')}
        ${st.link ? `<a class="chip" href="${st.link}">Mở →</a>` : ''}${st.extra || ''}</div>
        ${st.book ? `<div class="small muted">${st.bp != null ? `<a href="#/book/${st.bp}">📘 Mở sách</a> · ` : '📘 '}${st.book}${st.track ? ` · <a href="${trackUrl(st.track)}" target="_blank" rel="noopener">🎧 nghe audio gốc</a>` : ''}</div>` : ''}
      </div></div>`; }).join('')}</div>`).join('')}`;
  $$('[data-p]', app).forEach(cb => cb.onchange = () => {
    const k = 'plan-' + cb.dataset.p;
    if (cb.checked) s.road[k] = Date.now(); else delete s.road[k];
    cb.closest('.step').classList.toggle('done', cb.checked); Store.save();
  });
}

/* ================= ROADMAP ================= */
const AUDIO_PAGE = 'https://www.nhantriviet.com/MP3-PTTT-INTRO';
const trackUrl = n => `${AUDIO_PAGE}?audiogallery_startitem_ag1=${n - 1}`;
function roadmap() {
  const s = Store.get();
  let sec = '';
  const rows = BOOK_ORDER.map(r => {
    let head = '';
    if (r.sec !== sec) { sec = r.sec; head = `<tr><th colspan="5" style="padding-top:18px;font-size:.9rem;color:var(--ink)">${esc(sec)}</th></tr>`; }
    const done = !!s.road[r.key];
    return head + `<tr class="${done ? 'done' : ''}">
      <td><input type="checkbox" data-k="${esc(r.key)}" ${done ? 'checked' : ''}></td>
      <td>${esc(r.title)}</td><td>${r.page < 1 ? 'Bìa & mục lục' : 'tr. ' + r.page + (r.page === r.endPage ? '' : '–' + r.endPage)}</td>
      <td>${r.track ? `<a href="${trackUrl(r.track)}" target="_blank" rel="noopener">🎧 Track ${r.track}</a>` : ''}</td>
      <td><a href="#/book/${ROADMAP.indexOf(r)}">📘 Mở sách</a> ${(r.sets || []).map(id => { const st = SETS.find(x => x.id === id); return st ? `<a href="#/set/${id}">Luyện web →</a>` : ''; }).join(' ')}</td></tr>`;
  }).join('');
  app.innerHTML = `
  <h1>🗺️ Lộ trình theo sách</h1>
  <p class="muted">Đi lần lượt từ trên xuống. Với mỗi mục: <b>đọc chiến lược → làm bài trong sách → nghe audio gốc → chấm bằng đáp án gốc → luyện thêm trên web</b>. Tick ô khi học xong.</p>
  <div class="tip">📥 Tài liệu chính thức của nhà phát hành:
    <a href="${AUDIO_PAGE}?audiogallery_startitem_ag1=0" target="_blank" rel="noopener">Nghe audio online (144 track)</a> ·
    <a href="https://www.dropbox.com/s/1mons6duj5jcc7e/MP3-PTTT-INTRO.zip?dl=0" target="_blank" rel="noopener">Tải MP3</a> ·
    <a href="https://www.dropbox.com/s/dbfwijzj2r7gtpb/PasstheTOEICTest-Introductory-AudioscriptAK.pdf?dl=0" target="_blank" rel="noopener">Audioscript &amp; Answer Key (PDF)</a></div>
  <div class="card" style="padding:6px 10px;overflow-x:auto"><table>
    <tr><th></th><th>Mục</th><th>Trang</th><th>Audio</th><th></th></tr>${rows}</table></div>`;
  $$('input[data-k]', app).forEach(cb => cb.onchange = () => {
    if (cb.checked) s.road[cb.dataset.k] = Date.now(); else delete s.road[cb.dataset.k];
    cb.closest('tr').classList.toggle('done', cb.checked); Store.save();
  });
}

/* ================= PRACTICE LIST ================= */
const READ_G = ['p5', 'grammar', 'vocab', 'p6', 'p7'], LISTEN_G = ['p1', 'p2', 'p3', 'p4'];
const GICON = { p1: '📷', p2: '💬', p3: '👥', p4: '📢', grammar: '🧩', vocab: '🔤', p5: '✏️', p6: '📝', p7: '📰' };
function practice(tab) {
  tab = tab === 'listen' ? 'listen' : 'read';
  const groups = (tab === 'read' ? READ_G : LISTEN_G).filter(g => SETS.some(x => x.group === g));
  const mis = Object.keys(Store.get().mistakes).filter(id => QIndex.get(id)).length;
  app.innerHTML = `<div class="side-char">${tab === 'read' ? IMG.cast.belle : IMG.cast.cinderella}</div><h1>✍️ Luyện tập</h1>
  <div class="tabs"><a href="#/practice/read" class="${tab === 'read' ? 'on' : ''}">📖 Đọc & Ngữ pháp</a><a href="#/practice/listen" class="${tab === 'listen' ? 'on' : ''}">🎧 Nghe</a><a href="#/book">📘 Bài trong sách</a></div>
  <div class="row" style="margin:12px 0">
    <a class="btn big game-btn" href="#/games">🎮 Game kiến thức</a>
    ${tab === 'read' ? '<button class="btn pri" id="mix">🔀 20 câu ngẫu nhiên</button>' : '<button class="btn pri" id="mixL">🔀 15 câu Part 2 ngẫu nhiên</button><a class="btn" href="#/dictation">✍️ Nghe chép chính tả</a>'}
    ${mis ? `<a class="btn" href="#/mistakes">📕 Ôn ${mis} câu sai</a>` : ''}
  </div>
  ${tab === 'listen' ? '<p class="small muted">🔊 Bài nghe do trình duyệt đọc (nên dùng Chrome/Edge/Safari, bật loa). Audio gốc của sách: xem <a href="#/roadmap">mục lục sách</a>.</p>' : ''}
  ${groups.map(g => `<h2 id="${g}"><span class="gicon g-${g}">${GICON[g]}</span> ${GROUPS[g].name}</h2><div class="grid">${SETS.filter(x => x.group === g).map(set => {
    const st = setStats(set);
    const badge = st.done === st.total ? (pct(st.right, st.done) >= 80 ? '<span class="pill ok">Tốt</span>' : '<span class="pill warn">Ôn lại</span>') : st.done ? '<span class="pill">Đang làm</span>' : '';
    return `<a class="tile" href="#/set/${set.id}"><div class="t">${esc(set.title)} ${badge}</div>
      <div class="s">${st.total} câu · ${st.done ? `đúng ${pct(st.right, st.done)}%` : 'chưa làm'}${set.book ? ' · sách tr. ' + esc(set.book) : ''}</div>
      <div class="bar" style="margin-top:8px"><i style="width:${pct(st.done, st.total)}%"></i></div></a>`;
  }).join('')}</div>`).join('')}`;
  $('#mix') && ($('#mix').onclick = () => {
    const pool = SETS.filter(x => ['grammar', 'vocab', 'p5'].includes(x.group)).flatMap(set => set.items.map(item => ({ set, item })));
    startSession({ title: '20 câu ngẫu nhiên', blocks: shuffle(pool).slice(0, 20), mode: 'practice', back: '#/practice/read', mixed: true });
  });
  $('#mixL') && ($('#mixL').onclick = () => {
    const pool = SETS.filter(x => x.group === 'p2').flatMap(set => set.items.map(item => ({ set, item })));
    startSession({ title: 'Part 2 ngẫu nhiên', blocks: shuffle(pool).slice(0, 15), mode: 'practice', back: '#/practice/listen' });
  });
}

/* ================= SET PAGE ================= */
function setPage(id) {
  const set = SETS.find(x => x.id === id);
  if (!set) return practice();
  const st = setStats(set);
  app.innerHTML = `<p><a href="#/practice/${READ_G.includes(set.group) ? 'read' : 'listen'}">← Luyện tập</a></p>
  <h1><span class="gicon g-${set.group}">${GICON[set.group]}</span> ${esc(set.title)}</h1>
  <p class="muted">${GROUPS[set.group].name}${set.book ? ' · Sách trang ' + esc(set.book) : ''} · ${st.total} câu · đã làm ${st.done} · đúng ${pct(st.right, st.done)}%</p>
  ${(() => { const lessons = BOOK_ORDER.filter(r => r.sets.includes(set.id)); return lessons.length ? `<div class="card"><b>📘 Làm bài trong sách và chấm điểm ngay trên web</b><div class="row book-actions">${lessons.map(r => `<a class="chip" href="#/book/${ROADMAP.indexOf(r)}">${esc(r.title)} · tr. ${r.page}–${r.endPage}</a>`).join('')}</div></div>` : ''; })()}
  ${(() => { const G = GAMES[set.id], gd = GUIDE[set.group]; return `
  <div class="card guide"><div class="gsteps">${gd.steps.map((t, i) => `<div class="gstep"><span>${i + 1}</span>${esc(t)}</div>`).join('')}</div>
    <div class="gtip">💡 <b>Mẹo:</b> ${esc(gd.tip)}</div></div>
  ${G ? `<h2>📌 Thẻ quy tắc</h2>${GamePage.rulesHtml(G.rules)}` : ''}
  <div class="row actions">
    ${G ? `<a class="btn big game-btn" href="#/game/${set.id}">🎮 Chơi game: ${esc(G.game.title)}</a>` : ''}
    <button class="btn pri big" id="go1">▶ Làm bài (chấm từng câu)</button>
    <button class="btn" id="go2">📝 Làm như thi</button>
    <label class="small"><input type="checkbox" id="shuf" checked> Trộn thứ tự</label>
  </div>
  ${set.tips ? `<details class="card prose" style="margin-top:14px"><summary>📖 Ghi chú chi tiết</summary>${set.tips}</details>` : ''}`; })()}`;
  const go = mode => {
    let blocks = set.items.map(item => ({ set, item }));
    if ($('#shuf').checked) blocks = shuffle(blocks);
    startSession({ title: set.title, blocks, mode, back: '#/set/' + set.id });
  };
  $('#go1').onclick = () => go('practice');
  $('#go2').onclick = () => go('exam');
}

/* ================= QUIZ ENGINE ================= */
function startSession(opts) {
  session = Object.assign({ idx: 0, answers: {}, locked: {}, submitted: false, start: Date.now(), back: '#/practice' }, opts);
  if (location.hash === '#/quiz') route(); else location.hash = '#/quiz';
}
function qsOf(b) { return b.item.qs || [b.item]; }
function allQs() { return session.blocks.flatMap(qsOf); }

function quizPage() {
  if (!session) { location.hash = '#/practice'; return; }
  if (session.timeLimit && !session.submitted) {
    const tick = () => {
      const left = session.timeLimit * 1000 - (Date.now() - session.start);
      const el = $('#timer'); if (el) el.textContent = left > 0 ? fmtTime(left) : '00:00';
      if (left <= 0) { submitExam(); }
    };
    const h = setInterval(tick, 1000); onLeave(() => clearInterval(h));
  }
  renderQuiz();
}
function fmtTime(ms) { const t = Math.max(0, Math.round(ms / 1000)); return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); }

function renderQuiz() {
  const S = session, b = S.blocks[S.idx], set = b.set, item = b.item;
  const qs = qsOf(b), total = S.blocks.length;
  const exam = S.mode === 'exam' && !S.submitted;
  const blockDone = qs.every(q => S.locked[q._id]);
  const isP2 = set.group === 'p2' || set.group === 'p1', isP1 = set.group === 'p1';
  const showP2Text = S.showListeningText ?? Store.get().settings.showP2Text;
  const nQ = allQs().length, nAns = allQs().filter(q => S.answers[q._id] !== undefined).length;

  let html = `<div class="qhead"><a href="${S.back}">✕</a><b>${esc(S.title)}</b>
    <span class="pill">${GROUPS[set.group].name.split('–')[0].trim()}</span>
    <div class="qprog"><div class="bar"><i style="width:${pct(S.idx + 1, total)}%"></i></div></div>
    <span class="small muted">${S.idx + 1}/${total}</span>
    ${S.timeLimit && !S.submitted ? `<span class="timer" id="timer">${fmtTime(S.timeLimit * 1000 - (Date.now() - S.start))}</span>` : ''}</div>
    <details class="tipbar"><summary>💡 Mẹo làm ${GROUPS[set.group].name.split('–')[0].trim()}</summary><ol>${GUIDE[set.group].steps.map(t => `<li>${esc(t)}</li>`).join('')}</ol><b>${esc(GUIDE[set.group].tip)}</b></details>`;
  if (S.mode === 'exam') {
    html += `<div class="qdots">${S.blocks.map((bb, i) => {
      const q0 = qsOf(bb); const ans = q0.every(q => S.answers[q._id] !== undefined);
      let cls = ans ? 'ans' : '';
      if (S.submitted) cls = q0.every(q => S.answers[q._id] === q.a) ? 'right' : 'wrong';
      return `<button data-go="${i}" class="${cls} ${i === S.idx ? 'cur' : ''}">${i + 1}</button>`;
    }).join('')}</div>`;
  }
  html += `<div class="card">`;
  if (!isP2 && (set.group !== S.blocks[0].set.group || S.mixed)) html += `<div class="small muted" style="margin-bottom:6px">${esc(set.title)}</div>`;

  // audio player
  if (isP2 || item.script) {
    html += `<div class="player"><button class="btn pri" id="play">🔊 Nghe</button><button class="btn" id="stopA">⏹</button>
      <span class="small muted">${isP1 ? 'Nhìn tranh, nghe 4 câu (A)–(D) và chọn câu mô tả đúng.' : isP2 ? 'Nghe câu hỏi và 3 câu trả lời (A), (B), (C) rồi chọn đáp án đúng nhất.' : 'Đọc câu hỏi bên dưới, nghe đoạn ' + (set.group === 'p3' ? 'hội thoại' : 'bài nói') + ' rồi chọn đáp án.'}</span></div>`;
    if (isP2 && !blockDone) html += `<div class="listening-text-control"><label><input type="checkbox" id="listeningText" ${showP2Text ? 'checked' : ''}> Hiện chữ câu hỏi và phương án</label><p class="small muted">Bỏ chọn nếu muốn luyện chỉ nghe. Ảnh và các lựa chọn A–${isP1 ? 'D' : 'C'} vẫn hiển thị.</p></div>`;
  }
  if (item.passage) html += `<div class="passage">${fmtPassage(item.passage)}</div>`;
  if (item.graphic) html += `<div class="passage">${item.graphic}</div>`;

  qs.forEach((q, qi) => {
    const locked = !!S.locked[q._id], chosen = S.answers[q._id];
    const hideText = isP2 && !locked && !showP2Text;
    html += `<div class="subq" data-q="${q._id}">`;
    if (!isP2) html += `<div class="qtext">${qs.length > 1 ? `<b>${qi + 1}.</b> ` : ''}${md(q.q)}</div>`;
    else if (isP1) html += q.img || item.img ? `<div class="photo">${q.img || item.img}<div class="small muted">${locked ? '📷 ' + md(q.q) : 'Nhìn tranh, nghe 4 câu và chọn câu mô tả đúng.'}</div></div>` : `<div class="passage">📷 <b>Bức ảnh:</b> ${md(q.q)}</div>`;
    else html += `<div class="qtext">${locked || showP2Text ? `<b>Câu hỏi:</b> ${esc(q.q)}` : '<span class="muted">(Nội dung ẩn – hãy nghe)</span>'}</div>`;
    html += `<div class="opts">${q.o.map((o, oi) => {
      let cls = '';
      if (locked) { if (oi === q.a) cls = 'right'; else if (oi === chosen) cls = 'wrong'; }
      else if (oi === chosen) cls = 'sel';
      return `<button class="opt ${cls}" data-oi="${oi}" ${locked ? 'disabled' : ''}><span class="k">(${L(oi)})</span><span>${hideText ? '' : esc(o)}</span></button>`;
    }).join('')}</div>`;
    if (locked) {
      const ok = chosen === q.a;
      html += `<div class="ex ${ok ? 'ok' : ''}"><b>${chosen === undefined ? '⏺ Chưa trả lời' : ok ? '✔ Chính xác!' : '✘ Chưa đúng.'}</b> Đáp án: <b>(${L(q.a)})</b>. ${md(q.ex || '')}</div>`;
    }
    html += `</div>`;
  });
  if (item.script && (blockDone || exam === false && S.submitted)) {
    html += `<details class="subq" ${blockDone ? 'open' : ''}><summary>📄 Lời thoại (transcript)</summary><div class="script">${item.script.map(([w, t]) => `<p><span class="sp">${w === 'W' ? 'Woman' : w === 'M' ? 'Man' : w === 'N' ? 'Speaker' : esc(w)}:</span> ${esc(t)}</p>`).join('')}</div>${item.vi ? `<p class="small muted">${md(item.vi)}</p>` : ''}</details>`;
  }
  html += `</div>`;

  // nav
  const last = S.idx === total - 1;
  html += `<div class="nav-q">
    <button class="btn" id="prev" ${S.idx === 0 ? 'disabled' : ''}>← Trước</button><span class="spacer"></span>`;
  if (exam) html += `<button class="btn" id="submit">Nộp bài (${nAns}/${nQ})</button>`;
  if (!last) html += `<button class="btn pri" id="next">Tiếp →</button>`;
  else if (S.mode === 'practice' || S.submitted) html += `<button class="btn pri" id="finish">Xem kết quả</button>`;
  html += `</div>`;
  if (S.mode === 'practice') html += `<p class="small muted" style="margin-top:10px">Phím tắt: <span class="kbd">1</span>–<span class="kbd">4</span> chọn đáp án, <span class="kbd">Enter</span> câu tiếp, <span class="kbd">Space</span> nghe lại.</p>`;
  app.innerHTML = html;

  // events
  $$('.subq[data-q]', app).forEach(div => {
    const q = qs.find(x => x._id === div.dataset.q);
    $$('.opt', div).forEach(btn => btn.onclick = () => choose(q, +btn.dataset.oi));
  });
  $$('[data-go]', app).forEach(bt => bt.onclick = () => { S.idx = +bt.dataset.go; TTS.stop(); renderQuiz(); });
  const textToggle = $('#listeningText');
  if (textToggle) textToggle.onchange = () => { S.showListeningText = textToggle.checked; renderQuiz(); };
  const pl = $('#play');
  if (pl) {
    const segs = isP2 ? p2Segs(item) : item.script.map(([w, t]) => ({ text: t, who: w, pause: 450 }));
    pl.onclick = () => TTS.play(segs);
    $('#stopA').onclick = () => TTS.stop();
    if (S.autoplayAudio !== false && !blockDone && !S._autoplayed?.[item._bid] && !S.submitted) {
      (S._autoplayed ||= {})[item._bid] = 1;
      const auto = setTimeout(() => { if (session === S && S.blocks[S.idx] === b && location.hash === '#/quiz' && !S.submitted) TTS.play(segs); }, 300);
      onLeave(() => clearTimeout(auto));
      pl.onclick = () => { clearTimeout(auto); TTS.play(segs); };
      $('#stopA').onclick = () => { clearTimeout(auto); TTS.stop(); };
    }
  }
  $('#prev') && ($('#prev').onclick = () => { S.idx--; TTS.stop(); renderQuiz(); });
  $('#next') && ($('#next').onclick = () => { S.idx++; TTS.stop(); renderQuiz(); });
  $('#finish') && ($('#finish').onclick = () => showResult());
  $('#submit') && ($('#submit').onclick = () => { if (nAns < nQ && !confirm(`Còn ${nQ - nAns} câu chưa làm. Nộp bài?`)) return; submitExam(); });
}
function fmtPassage(p) {
  return esc(p).replace(/\[(\d+|[A-Z])\]/g, '<span class="blank">[$1] ______</span>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*([^*\n]+?)\*/g, '<i>$1</i>');
}
function p2Segs(item) {
  if (item.o.length === 4) return item.o.flatMap((o, i) => [{ text: L(i) + '.', who: 'N', pause: 200 }, { text: o, who: 'N', pause: 800 }]);
  const qWho = item.who || (item._bid.split('.').pop() % 2 ? 'M' : 'W'), aWho = qWho === 'M' ? 'W' : 'M';
  return [{ text: item.q, who: qWho, pause: 900 }, ...item.o.flatMap((o, i) => [{ text: L(i) + '.', who: aWho, pause: 200 }, { text: o, who: aWho, pause: 700 }])];
}
function choose(q, oi) {
  const S = session;
  if (S.locked[q._id]) return;
  S.answers[q._id] = oi;
  if (S.mode === 'practice') {
    S.locked[q._id] = true;
    const ok = oi === q.a;
    recordAnswer(q._id, ok);
    if (ok && S.fromMistakes) { delete Store.get().mistakes[q._id]; Store.save(); }
  }
  const y = window.scrollY; renderQuiz(); window.scrollTo(0, y);
}
function submitExam() {
  const S = session; if (S.submitted) return;
  S.submitted = true; S.end = Date.now();
  allQs().forEach(q => {
    S.locked[q._id] = true;
    if (S.answers[q._id] !== undefined) recordAnswer(q._id, S.answers[q._id] === q.a);
    else { recordAnswer(q._id, false); }
  });
  TTS.stop(); showResult();
}
function showResult() {
  const S = session, qs = allQs();
  const right = qs.filter(q => S.answers[q._id] === q.a).length;
  const done = qs.filter(q => S.answers[q._id] !== undefined).length;
  const p = pct(right, qs.length);
  // per-group breakdown
  const by = {};
  S.blocks.forEach(b => qsOf(b).forEach(q => { const g = b.set.group; (by[g] ||= { n: 0, r: 0 }).n++; if (S.answers[q._id] === q.a) by[g].r++; }));
  const msg = 'Xem lại đáp án và giải thích hoặc làm lại các câu sai.';
  app.innerHTML = `<div class="cheer">${p >= 75 ? IMG.cast.rapunzel : p >= 50 ? IMG.cast.belle : IMG.cast.cinderella}<div><div class="msg">Đã hoàn thành bài luyện</div><div>${msg}</div></div></div><h1>Kết quả: ${right}/${qs.length} (${p}%)</h1>
  ${S.end ? `<p class="muted">Thời gian làm: ${fmtTime(S.end - S.start)}</p>` : ''}
  <div class="card"><table><tr><th>Phần</th><th>Đúng</th><th>%</th></tr>
  ${Object.entries(by).map(([g, v]) => `<tr><td>${GROUPS[g].name}</td><td>${v.r}/${v.n}</td><td>${pct(v.r, v.n)}%</td></tr>`).join('')}</table>
  ${done < qs.length ? `<p class="small muted">Bỏ trống ${qs.length - done} câu.</p>` : ''}</div>
  <div class="row"><button class="btn pri" id="review">🔍 Xem lại từng câu &amp; giải thích</button>
  <button class="btn" id="again">🔁 Làm lại các câu sai</button>
  <a class="btn" href="${S.back}">Quay lại</a></div>
  <p class="small muted">Các câu sai đã được thêm vào <a href="#/mistakes">Sổ lỗi sai</a> để ôn lại sau.</p>`;
  $('#review').onclick = () => { S.mode = 'exam'; S.submitted = true; allQs().forEach(q => S.locked[q._id] = true); S.idx = 0; S.timeLimit = 0; renderQuiz(); };
  $('#again').onclick = () => {
    const wrong = S.blocks.filter(b => qsOf(b).some(q => S.answers[q._id] !== q.a));
    if (!wrong.length) return alert('Không có câu sai nào 🎉');
    startSession({ title: S.title + ' – làm lại câu sai', blocks: wrong, mode: 'practice', back: S.back, fromMistakes: true, showListeningText: S.showListeningText, autoplayAudio: S.autoplayAudio });
  };
}

/* ================= KEYBOARD ================= */
document.addEventListener('keydown', e => {
  if (!location.hash.startsWith('#/quiz') || !session) return;
  if (/input|textarea/i.test(e.target.tagName)) return;
  const b = session.blocks[session.idx]; const qs = qsOf(b);
  if (/^[1-4]$/.test(e.key)) {
    const q = qs.find(x => !session.locked[x._id] && (session.mode !== 'exam' || session.answers[x._id] === undefined)) || (session.mode === 'exam' && !session.submitted ? qs[0] : null);
    if (q && +e.key <= q.o.length) choose(q, +e.key - 1);
  } else if (e.key === 'Enter') { const n = $('#next') || $('#finish'); n && n.click(); }
  else if (e.key === ' ') { const p = $('#play'); if (p) { e.preventDefault(); p.click(); } }
});

/* ================= MISTAKES ================= */
function mistakes() {
  const s = Store.get();
  const ids = Object.keys(s.mistakes).filter(id => QIndex.get(id));
  const bySet = {};
  ids.forEach(id => { const m = QIndex.get(id); (bySet[m.set.id] ||= { set: m.set, ids: [] }).ids.push(id); });
  app.innerHTML = `<div class="side-char" style="width:130px">${IMG.cast.belle}</div><h1>📕 Sổ lỗi sai</h1>
  <p class="muted">Mọi câu bạn làm sai được tự động lưu ở đây. Ôn lại – làm đúng thì câu đó được gạch khỏi sổ. Nghiên cứu cho thấy việc <b>làm lại đúng câu từng sai sau vài ngày</b> giúp nhớ lâu hơn nhiều so với đọc lại đáp án.</p>
  ${ids.length ? `<div class="row" style="margin-bottom:12px"><button class="btn pri" id="all">Ôn tất cả (${ids.length} câu)</button><button class="btn" id="clr">Xoá sổ</button></div>
  <div class="grid">${Object.values(bySet).map(x => `<div class="tile"><div class="t">${esc(x.set.title)}</div><div class="s">${x.ids.length} câu sai · ${GROUPS[x.set.group].name}</div><button class="btn sm" style="margin-top:8px" data-s="${x.set.id}">Ôn phần này</button></div>`).join('')}</div>`
  : `<div class="card">Chưa có câu sai nào. Hãy <a href="#/practice">luyện tập</a> nhé!</div>`}`;
  const start = list => {
    const seen = new Set(), blocks = [];
    list.forEach(id => { const m = QIndex.get(id); const key = m.set.id + '.' + m.bi; if (!seen.has(key)) { seen.add(key); blocks.push({ set: m.set, item: m.set.items[m.bi] }); } });
    startSession({ title: 'Ôn lỗi sai', blocks: shuffle(blocks), mode: 'practice', back: '#/mistakes', fromMistakes: true, mixed: true });
  };
  $('#all') && ($('#all').onclick = () => start(ids));
  $('#clr') && ($('#clr').onclick = () => { if (confirm('Xoá toàn bộ sổ lỗi sai?')) { s.mistakes = {}; Store.save(); route(); } });
  $$('[data-s]', app).forEach(b => b.onclick = () => start(bySet[b.dataset.s].ids));
}

/* ================= MOCK TEST ================= */
function mock() {
  const opts = [
    { id: 'r', t: '📖 Mini đề Reading', d: '20 câu Part 5 + 1 đoạn Part 6 + 2 bài Part 7 · 25 phút', min: 25 },
    { id: 'l', t: '🎧 Mini đề Listening', d: '6 tranh Part 1 + 10 câu Part 2 + 2 hội thoại Part 3 + 2 bài nói Part 4 · 20 phút', min: 20 },
    { id: 'f', t: '🏁 Đề tổng hợp', d: 'Listening + Reading (~60 câu) · 50 phút', min: 50 }
  ];
  app.innerHTML = `<div class="side-char">${IMG.cast.tiana}</div><h1>⏱️ Đề thi thử</h1>
  <p class="muted">Đề được trộn ngẫu nhiên từ ngân hàng câu hỏi, có bấm giờ và chấm điểm sau khi nộp. Phần nghe có tranh, câu hỏi và phương án trên màn hình; bấm <b>Nghe</b> khi sẵn sàng.</p>
  <div class="card"><label><input type="checkbox" id="mockListeningText" checked> Hiện chữ câu hỏi và phương án ở Part 1–2</label><p class="small muted">Có thể bật/tắt ngay khi làm bài. Part 3–4 luôn hiện câu hỏi; lời thoại và đáp án chỉ mở sau khi nộp. Audio đề trộn dùng giọng đọc của trình duyệt.</p></div>
  <div class="grid">${opts.map(o => `<div class="tile"><div class="t">${o.t}</div><div class="s">${o.d}</div><button class="btn pri sm" style="margin-top:10px" data-m="${o.id}">Bắt đầu</button></div>`).join('')}</div>
  <h2>📚 Practice Test trong sách</h2><p class="muted">Mở trang đề gốc cạnh phần trả lời và chấm điểm trên web. Bài Listening có audio gốc từ Nhân Trí Việt.</p>
  <div class="grid">${ROADMAP.map((r, i) => ({ r, i })).filter(({ r }) => /^Practice Test [12] – (Listening|Reading)/.test(r.title)).map(({ r, i }) => `<a class="tile" href="#/book/${i}"><div class="t">${esc(r.title)}</div><div class="s">Trang ${r.page} · ${r.track ? 'Trang đề + audio gốc + chấm điểm' : 'Trang đề + chấm điểm'}</div><span class="btn sm" style="margin-top:10px">Mở đề →</span></a>`).join('')}</div>`;
  const pick = (g, n) => shuffle(SETS.filter(x => x.group === g).flatMap(set => set.items.map(item => ({ set, item })))).slice(0, n);
  $$('[data-m]', app).forEach(b => b.onclick = () => {
    const m = b.dataset.m, o = opts.find(x => x.id === m);
    const pictures = shuffle(SETS.filter(s => s.group === 'p1').flatMap(set => set.items.filter(item => item.img).map(item => ({ set, item })))).slice(0, 6);
    const L_ = () => [...pictures, ...pick('p2', 10), ...pick('p3', 2), ...pick('p4', 2)];
    const R_ = () => [...shuffle([...pick('p5', 12), ...pick('grammar', 4), ...pick('vocab', 4)]), ...pick('p6', 1), ...pick('p7', 2)];
    const blocks = m === 'r' ? R_() : m === 'l' ? L_() : [...L_(), ...R_()];
    startSession({ title: o.t.replace(/^\S+\s/, ''), blocks, mode: 'exam', timeLimit: o.min * 60, back: '#/mock', mixed: true, showListeningText: $('#mockListeningText').checked, autoplayAudio: false });
  });
}

/* ================= FLASHCARDS (SRS) ================= */
function flash(deckId, mode) {
  if (deckId) return flashStudy(deckId, mode);
  const s = Store.get();
  const t = today();
  if (s.newDay.d !== t) { s.newDay = { d: t, n: 0 }; Store.save(); }
  app.innerHTML = `<div class="side-char" style="width:130px">${IMG.cast.cinderella}</div><h1>🃏 Flashcard từ vựng</h1>
  <p class="muted">Thẻ dùng thuật toán <b>lặp lại ngắt quãng</b>: ưu tiên thẻ đến hạn, rồi thẻ mới. Lịch ôn và lộ trình chỉ là gợi ý; bạn luôn có thể học mọi bộ thẻ, ôn trước hạn hoặc học lại ngay.</p>
  <p class="small muted">Hôm nay đã học ${s.newDay.n} thẻ mới · Mục tiêu gợi ý: ${s.settings.newPerDay} thẻ/ngày, không giới hạn số thẻ được học.</p>
  <div class="row" style="margin-bottom:14px"><a class="btn pri" href="#/flash/all/recommended">▶ Phiên gợi ý (${totalDue()} thẻ đến hạn)</a><a class="btn" href="#/flash/all">Học / ôn toàn bộ</a><a class="btn" href="#/type/all">⌨️ Gõ từ (nhớ chủ động)</a></div>
  <div class="grid">${DECKS.map(d => { const c = srsCounts(d); return `<div class="tile"><div class="t">${esc(d.title)}</div>
    <div class="s">${c.total} từ · <span style="color:var(--pri)">${c.nw} mới</span> · <span style="color:var(--warn)">${c.due} đến hạn</span> · <span style="color:var(--ok)">${c.learned} đã học</span></div>
    <div class="bar" style="margin:8px 0"><i style="width:${pct(c.learned, c.total)}%"></i></div>
    <div class="row"><a class="btn sm pri" href="#/flash/${d.id}">Học thẻ</a><a class="btn sm" href="#/type/${d.id}">Gõ từ</a><button class="btn sm" data-list="${d.id}">Danh sách</button></div></div>`; }).join('')}</div>
  <div id="wlist"></div>`;
  $$('[data-list]', app).forEach(b => b.onclick = () => {
    const d = DECKS.find(x => x.id === b.dataset.list);
    $('#wlist').innerHTML = `<h2>${esc(d.title)}</h2><div class="card" style="overflow-x:auto"><table><tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ</th></tr>${d.cards.map(c => `<tr><td><a href="javascript:void 0" data-say="${esc(c[0])}">🔊</a> <b>${esc(c[0])}</b> <i class="muted">${esc(c[1])}</i></td><td>${esc(c[2])}</td><td class="small">${esc(c[3] || '')}</td></tr>`).join('')}</table></div>`;
    $$('[data-say]', $('#wlist')).forEach(a => a.onclick = () => TTS.say(a.dataset.say));
    $('#wlist').scrollIntoView({ behavior: 'smooth' });
  });
}
function cardsFor(deckId) {
  const decks = deckId === 'all' ? DECKS : DECKS.filter(d => d.id === deckId);
  return decks.flatMap(d => d.cards.map(c => ({ ...(c[4] || {}), id: d.id + '|' + c[0], w: c[0], pos: c[1], vi: c[2], ex: c[3] || '', deck: d.title })));
}
function buildQueue(deckId, mode) {
  const s = Store.get(), t = today();
  if (s.newDay.d !== t) s.newDay = { d: t, n: 0 };
  const cards = cardsFor(deckId);
  const due = shuffle(cards.filter(c => s.srs[c.id] && s.srs[c.id].due <= t)); // interleave due cards
  const fresh = cards.filter(c => !s.srs[c.id]);
  const ahead = shuffle(cards.filter(c => s.srs[c.id] && s.srs[c.id].due > t));
  if (mode === 'recommended') {
    const batch = Math.max(1, Number(s.settings.newPerDay) || 20);
    const newLeft = Math.max(0, batch - s.newDay.n);
    const suggested = [...due, ...fresh.slice(0, newLeft)];
    // Reaching the daily suggestion never prevents another session.
    return suggested.length ? suggested : [...fresh, ...ahead].slice(0, batch);
  }
  return [...due, ...fresh, ...ahead];
}
function nextIvl(r, g) { // g: 0 again,1 hard,2 good,3 easy -> days
  r = r || { ivl: 0, ef: 2.5, reps: 0 };
  if (g === 0) return 0;
  if (g === 1) return Math.max(1, Math.round((r.ivl || 1) * 1.2));
  if (g === 2) return r.reps === 0 ? 1 : r.reps === 1 ? 3 : Math.round(r.ivl * r.ef);
  return r.reps === 0 ? 3 : Math.round(Math.max(r.ivl, 1) * r.ef * 1.3);
}
function gradeCard(card, g) {
  const s = Store.get(), t = today();
  const isNew = !s.srs[card.id];
  const r = s.srs[card.id] || { ivl: 0, ef: 2.5, reps: 0, lapses: 0 };
  // Extra successful practice before the due date must not inflate the interval.
  if (!isNew && r.due > t && g > 0) { bumpActivity(1, 1); return; }
  const ivl = nextIvl(r, g);
  if (g === 0) { r.lapses++; r.reps = 0; r.ef = Math.max(1.3, r.ef - 0.2); }
  else { r.reps++; r.ef = Math.max(1.3, r.ef + (g === 1 ? -0.15 : g === 3 ? 0.15 : 0)); }
  r.ivl = ivl; r.due = t + ivl;
  s.srs[card.id] = r;
  if (isNew) { if (s.newDay.d !== t) s.newDay = { d: t, n: 0 }; s.newDay.n++; }
  bumpActivity(1, g > 0 ? 1 : 0);
  Store.save();
}
const ivlLabel = d => d === 0 ? '<1 ngày' : d === 1 ? '1 ngày' : d < 30 ? d + ' ngày' : Math.round(d / 30) + ' tháng';

function flashStudy(deckId, mode) {
  let queue = buildQueue(deckId, mode);
  let done = 0, again = 0;
  const deckIndex = DECKS.findIndex(d => d.id === deckId);
  const title = deckId === 'all' ? 'Tất cả bộ thẻ' : DECKS[deckIndex]?.title || 'Không tìm thấy bộ thẻ';
  const nextDeck = deckIndex >= 0 ? DECKS[(deckIndex + 1) % DECKS.length] : null;
  const restart = nextMode => { queue = buildQueue(deckId, nextMode); done = 0; again = 0; show(); };
  const show = () => {
    if (!queue.length) {
      const hasCards = cardsFor(deckId).length > 0;
      app.innerHTML = `<p><a href="#/flash">← Flashcard</a></p><div class="card"><h2 style="margin-top:0">${hasCards ? '🎉 Xong phiên ôn!' : 'Không tìm thấy bộ thẻ'}</h2><p>Bạn đã ôn ${done} lượt thẻ${again ? `, quên ${again} lượt` : ''}. Bạn có thể tiếp tục học ngay; lịch ôn chỉ giúp chọn thứ tự ưu tiên.</p><div class="row">${hasCards ? '<button class="btn pri" id="flashContinue">Học tiếp phiên gợi ý</button><button class="btn" id="flashRepeat">Ôn lại cả bộ</button>' : ''}${nextDeck ? `<a class="btn" href="#/flash/${nextDeck.id}">Học bộ tiếp theo: ${esc(nextDeck.title)}</a>` : ''}${hasCards ? `<a class="btn" href="#/type/${deckId}">Gõ từ bộ này</a>` : ''}<a class="btn" href="#/flash">Chọn bộ thẻ khác</a></div></div>`;
      if (hasCards) {
        $('#flashContinue').onclick = () => restart('recommended');
        $('#flashRepeat').onclick = () => restart();
      }
      return;
    }
    const c = queue[0], r = Store.get().srs[c.id];
    const exampleTerm = Vocabulary.example(c).target;
    const exHtml = exampleTerm ? esc(c.ex).replace(esc(exampleTerm), `<b>${esc(exampleTerm)}</b>`) : esc(c.ex);
    app.innerHTML = `<p><a href="#/flash">← Flashcard</a> · ${esc(title)} · còn <b>${queue.length}</b> thẻ ${r ? '' : '<span class="pill">mới</span>'}</p>
    <div class="fc-wrap"><div class="fc" id="fc">
      <div class="face front"><div class="small muted">${esc(c.deck)}</div><div class="word">${esc(c.w)}</div><div class="pos">${esc(c.pos)}</div>
        <button class="btn sm" id="say" style="margin-top:10px">🔊 Nghe</button><p class="small muted" style="margin-top:18px">Tự nhớ nghĩa rồi bấm vào thẻ / phím <span class="kbd">Space</span> để lật</p></div>
      <div class="face back"><div class="word" style="font-size:1.3rem">${esc(c.w)} <span class="pos">${esc(c.pos)}</span></div><div class="mean">${esc(c.vi)}</div>${c.ex ? `<div class="exs">${exHtml}</div>` : ''}
        <button class="btn sm" id="sayEx" style="margin-top:10px">🔊 Nghe ví dụ</button></div>
    </div></div>
    <div class="grade hide" id="grade">
      ${['Quên', 'Khó', 'Nhớ', 'Dễ'].map((t, g) => `<button class="btn ${g === 0 ? 'g-again' : g === 2 ? 'g-good' : ''}" data-g="${g}">${t}<small>${r?.due > today() && g > 0 ? 'Giữ lịch ôn' : ivlLabel(nextIvl(r, g))} · ${g + 1}</small></button>`).join('')}
    </div>${r?.due > today() ? '<p class="small muted">Đang ôn trước hạn. Nếu vẫn nhớ, lịch ôn đã hẹn được giữ nguyên; nếu quên, thẻ sẽ được ôn lại sớm.</p>' : ''}`;
    const fc = $('#fc');
    const flip = () => { fc.classList.add('flip'); $('#grade').classList.remove('hide'); };
    fc.onclick = e => { if (e.target.tagName !== 'BUTTON') flip(); };
    $('#say').onclick = e => { e.stopPropagation(); TTS.say(c.w); };
    $('#sayEx').onclick = e => { e.stopPropagation(); TTS.say(c.ex || c.w); };
    TTS.say(c.w);
    $$('[data-g]', app).forEach(b => b.onclick = () => grade(+b.dataset.g));
    show.flip = flip;
  };
  const grade = g => {
    if (!queue.length) return;
    const c = queue.shift(); gradeCard(c, g); done++;
    if (g === 0) { again++; queue.splice(Math.min(3, queue.length), 0, c); }
    show();
  };
  const key = e => {
    if (!location.hash.startsWith('#/flash/')) return;
    if (e.key === ' ') { e.preventDefault(); const fc = $('#fc'); if (fc && !fc.classList.contains('flip')) show.flip(); }
    else if (/^[1-4]$/.test(e.key) && $('#grade') && !$('#grade').classList.contains('hide')) grade(+e.key - 1);
  };
  document.addEventListener('keydown', key); onLeave(() => document.removeEventListener('keydown', key));
  show();
}

/* typing mode: see Vietnamese meaning + example with gap -> type the English word */
function typePage(deckId = 'all') {
  let cards = shuffle(cardsFor(deckId));
  let i = 0, right = 0, answered = false, missed = [];
  const deckIndex = DECKS.findIndex(d => d.id === deckId);
  const title = deckId === 'all' ? 'Tất cả bộ thẻ' : DECKS[deckIndex]?.title || 'Không tìm thấy bộ thẻ';
  const nextDeck = deckIndex >= 0 ? DECKS[(deckIndex + 1) % DECKS.length] : null;
  const restart = list => { cards = shuffle(list); i = 0; right = 0; missed = []; show(); };
  const show = () => {
    if (i >= cards.length) {
      app.innerHTML = `<p><a href="#/flash">← Flashcard</a> · ${esc(title)}</p><div class="card"><h2>${cards.length ? `Hoàn thành: ${right}/${cards.length}` : 'Không tìm thấy bộ thẻ'}</h2><p>Bạn có thể học tiếp hoặc ôn lại ngay.</p><div class="row">${missed.length ? `<button class="btn pri" id="typeRetry">Ôn ${missed.length} từ chưa nhớ</button>` : ''}${cards.length ? '<button class="btn" id="typeRepeat">Gõ lại cả bộ</button>' : ''}${nextDeck ? `<a class="btn" href="#/type/${nextDeck.id}">Gõ từ bộ tiếp theo: ${esc(nextDeck.title)}</a>` : ''}<a class="btn" href="#/flash">Chọn bộ thẻ khác</a></div></div>`;
      if (missed.length) $('#typeRetry').onclick = () => restart([...missed]);
      if (cards.length) $('#typeRepeat').onclick = () => restart(cardsFor(deckId));
      return;
    }
    const c = cards[i]; answered = false;
    const example = Vocabulary.example(c);
    app.innerHTML = `<p><a href="#/flash">← Flashcard</a> · ⌨️ Gõ từ · ${esc(title)} · ${i + 1}/${cards.length} · đúng ${right}</p>
    <div class="card"><div class="mean" style="font-size:1.3rem;font-weight:600">${esc(c.vi)} <i class="muted small">${esc(c.pos)}</i></div>
    <p class="small muted" id="typeHelp">Gõ đầy đủ từ hoặc cụm từ tiếng Anh. Chấp nhận từ đồng nghĩa được liệt kê trên thẻ và các dạng biến đổi đã bổ sung; không phân biệt hoa/thường hay dấu trong résumé.</p>
    ${example.target ? `<p class="muted" id="typeExample">${esc(example.text)}</p>` : ''}
    <details class="small muted"><summary>Xem gợi ý</summary><p>${esc(Vocabulary.hint(c))}</p></details>
    <div class="row vocab-input"><input type="text" id="ans" aria-label="Đáp án tiếng Anh" aria-describedby="typeHelp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ cả từ / cụm từ rồi Enter"><button class="btn pri" id="chk">Kiểm tra</button></div>
    <div id="fb" role="status" aria-live="polite"></div></div>`;
    const inp = $('#ans'); inp.focus();
    const check = () => {
      if (answered) { i++; return show(); }
      const result = Vocabulary.check(c, inp.value);
      if (result.empty) {
        $('#fb').textContent = 'Bạn hãy nhập từ hoặc cụm từ trước khi kiểm tra.';
        inp.focus(); return;
      }
      answered = true;
      inp.readOnly = true;
      if (result.ok) right++; else missed.push(c);
      gradeCard(c, result.ok ? 2 : 0);
      $('#fb').innerHTML = `<div class="ex ${result.ok ? 'ok' : ''}"><b>${result.ok ? '✔ Đúng từ vựng!' : '✘ Đáp án:'}</b> <b>${esc(c.w)}</b>${result.formNote ? `<p>${esc(result.formNote)}</p>` : ''}${c.ex ? `<p>${esc(c.ex)}</p>` : ''}</div><p class="small muted">Enter để tiếp tục</p>`;
      $('#chk').textContent = 'Tiếp →';
      TTS.say(Vocabulary.terms(c)[0]);
    };
    $('#chk').onclick = check;
    inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing && !e.repeat) { e.preventDefault(); check(); } };
  };
  show();
}

/* ================= DICTATION ================= */
function dictation() {
  const pools = {
    p2: () => SETS.filter(x => x.group === 'p2').flatMap(s => s.items.flatMap(it => [it.q, it.o[it.a]])),
    talk: () => SETS.filter(x => x.group === 'p3' || x.group === 'p4').flatMap(s => s.items.flatMap(it => it.script.flatMap(([, t]) => t.match(/[^.!?]+[.!?]/g) || [t]))).map(s => s.trim()).filter(s => s.split(' ').length >= 5 && s.split(' ').length <= 22),
    ex: () => DECKS.flatMap(d => d.cards.map(c => c[3]).filter(Boolean))
  };
  let src = 'p2', list = shuffle(pools[src]()), i = 0, score = 0, n = 0;
  const words = s => s.replace(/[“”]/g, '"').replace(/[’]/g, "'").toLowerCase().replace(/[^a-z0-9'\s$%]/g, ' ').split(/\s+/).filter(Boolean);
  const diff = (ref, hyp) => { // LCS alignment
    const a = words(ref), b = words(hyp), m = a.length, k = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(k + 1).fill(0));
    for (let x = m - 1; x >= 0; x--) for (let y = k - 1; y >= 0; y--) dp[x][y] = a[x] === b[y] ? dp[x + 1][y + 1] + 1 : Math.max(dp[x + 1][y], dp[x][y + 1]);
    let x = 0, y = 0; const out = [];
    while (x < m || y < k) {
      if (x < m && y < k && a[x] === b[y]) { out.push(`<span class="ok">${esc(a[x])}</span>`); x++; y++; }
      else if (y < k && (x >= m || dp[x][y + 1] >= dp[x + 1][y])) { out.push(`<span class="bad">${esc(b[y])}</span>`); y++; }
      else { out.push(`<span class="miss">[${esc(a[x])}]</span>`); x++; }
    }
    return { html: out.join(' '), score: m ? dp[0][0] / m : 0 };
  };
  const show = () => {
    if (i >= list.length) { i = 0; list = shuffle(list); }
    const sent = list[i];
    app.innerHTML = `<h1>✍️ Nghe – chép chính tả</h1>
    <p class="muted">Nghe câu, gõ lại chính xác những gì nghe được. Đây là cách luyện nghe chủ động rất hiệu quả: bạn phát hiện đúng những âm mình nghe nhầm (đuôi -s, -ed, từ nối, từ đồng âm…) – chính là những bẫy của Part 1 &amp; 2. Tip: sau khi chấm, bấm nghe lại và <b>nhại theo (shadowing)</b> 2–3 lần.</p>
    <div class="row" style="margin-bottom:10px"><label>Nguồn câu:</label>
      <select id="src" style="max-width:300px"><option value="p2">Câu hỏi/đáp Part 2</option><option value="talk">Câu trong hội thoại Part 3/4</option><option value="ex">Câu ví dụ từ vựng</option></select>
      <span class="spacer"></span><span class="muted small">Điểm phiên: ${n ? Math.round(score / n) : 0}% · ${n} câu</span></div>
    <div class="card">
      <div class="player"><button class="btn pri" id="pl">🔊 Nghe</button><button class="btn" id="slow">🐢 Nghe chậm</button><span class="small muted">Phím tắt: <span class="kbd">Ctrl</span>+<span class="kbd">Space</span> nghe lại</span></div>
      <textarea id="inp" rows="2" placeholder="Gõ câu bạn nghe được… (Enter để chấm)"></textarea>
      <div class="row" style="margin-top:10px"><button class="btn pri" id="chk">Chấm</button><button class="btn" id="skip">Câu khác</button></div>
      <div id="res" class="diff" style="margin-top:12px"></div>
    </div>
    <p class="small muted">Chú thích: <span class="diff"><span class="ok">đúng</span> · <span class="bad">thừa/sai</span> · <span class="miss">[thiếu]</span></span></p>`;
    $('#src').value = src;
    $('#src').onchange = e => { src = e.target.value; list = shuffle(pools[src]()); i = 0; show(); };
    const play = r => { const st = Store.get().settings, old = st.rate; if (r) st.rate = r; TTS.say(sent, i % 2 ? 'M' : 'W'); st.rate = old; };
    $('#pl').onclick = () => play(); $('#slow').onclick = () => play(0.7);
    let checked = false;
    const check = () => {
      if (checked) { i++; return show(); }
      checked = true;
      const d = diff(sent, $('#inp').value); n++; score += Math.round(d.score * 100);
      $('#res').innerHTML = `<p>${d.html}</p><p><b>Câu gốc:</b> ${esc(sent)}</p><p><b>${Math.round(d.score * 100)}%</b> từ đúng. ${d.score === 1 ? '🎉 Hoàn hảo!' : ''} <span class="muted small">Bấm Enter để sang câu tiếp.</span></p>`;
      $('#chk').textContent = 'Câu tiếp →';
      bumpActivity(1, d.score >= 0.9 ? 1 : 0);
    };
    $('#chk').onclick = check; $('#skip').onclick = () => { i++; show(); };
    $('#inp').onkeydown = e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); check(); }
      if (e.key === ' ' && e.ctrlKey) { e.preventDefault(); play(); }
    };
    $('#inp').focus();
    setTimeout(() => play(), 300);
  };
  show();
}

/* ================= STATIC PAGES ================= */
function strategy() { app.innerHTML = window.STRATEGY_HTML; }
function method() { app.innerHTML = window.METHOD_HTML; }

QIndex.build();
route();
})();
