/* Mini game kiến thức: sort (phân loại), match (ghép cặp), tf (đúng/sai) */
window.GamePage = (() => {
  const stars = p => p >= 90 ? '⭐⭐⭐' : p >= 70 ? '⭐⭐' : p >= 40 ? '⭐' : '💪';
  const ICON = { sort: '🗂️', match: '🔗', tf: '✅' };
  const NAME = { sort: 'Phân loại', match: 'Ghép cặp', tf: 'Đúng hay sai' };

  function hub(app) {
    const list = Object.entries(GAMES).filter(([id]) => SETS.find(s => s.id === id));
    app.innerHTML = `<div class="side-char" style="width:120px">${IMG.cast.ponyBlue}</div><h1>🎮 Game kiến thức</h1>
    <p class="muted">Mỗi game 1–2 phút. Chơi trước khi làm bài để nhớ quy tắc, chơi lại trước giờ thi để ôn nhanh.</p>
    <div class="grid" style="clear:both">${list.map(([id, g]) => { const set = SETS.find(s => s.id === id); const best = (Store.get().games || {})[id];
      return `<a class="tile game-tile" href="#/game/${id}"><div class="gi">${ICON[g.game.type]}</div><div class="t">${esc(g.game.title)}</div>
      <div class="s">${NAME[g.game.type]} · ${esc(set.title.split(' – ')[0])}</div><div class="s">${best != null ? 'Kỷ lục: ' + stars(best) + ' ' + best + '%' : 'Chưa chơi'}</div></a>`; }).join('')}</div>`;
  }

  function finish(app, id, pct, retry, extra) {
    const s = Store.get(); s.games ||= {}; s.games[id] = Math.max(s.games[id] || 0, pct); Store.save();
    app.querySelector('#gbox').innerHTML = `<div class="cheer">${pct >= 70 ? IMG.cast.ponyPink : IMG.cast.rose}<div>
      <div class="msg">${stars(pct)} ${pct}%</div><div>${pct >= 90 ? 'Hoàn hảo! Bạn đã nắm chắc quy tắc này.' : pct >= 70 ? 'Tốt lắm! Chơi lại 1 lần nữa cho nhớ lâu.' : 'Xem lại thẻ quy tắc rồi chơi lại nhé.'}</div></div></div>
      ${extra || ''}
      <div class="row"><button class="btn pri" id="again">🔁 Chơi lại</button>${retry ? '<button class="btn" id="retry">Chơi lại câu sai</button>' : ''}
      <a class="btn" href="#/set/${id}">✍️ Làm bài tập chủ đề này →</a><a class="btn" href="#/games">🎮 Game khác</a></div>`;
    app.querySelector('#again').onclick = () => play(app, id);
    if (retry) app.querySelector('#retry').onclick = () => retry();
  }

  /* ---- sort & tf ---- */
  function sortGame(app, id, g, items) {
    const buckets = g.type === 'tf' ? ['✔ Đúng', '✘ Sai'] : g.buckets;
    items = items || shuffle(g.type === 'tf' ? g.items.map(([t, ok, ex]) => [t, ok ? 0 : 1, ex]) : g.items);
    let i = 0, right = 0; const wrong = [];
    const box = app.querySelector('#gbox');
    const show = () => {
      if (i >= items.length) return finish(app, id, Math.round(100 * right / items.length), wrong.length ? () => sortGame(app, id, g, shuffle(wrong)) : null);
      const [t] = items[i];
      box.innerHTML = `<div class="gprog"><div class="bar"><i style="width:${Math.round(100 * i / items.length)}%"></i></div><span>${i + 1}/${items.length} · ✔ ${right}</span></div>
        <div class="gcard" id="gc">${esc(t)}</div>
        <div class="gbtns b${buckets.length}">${buckets.map((b, k) => `<button class="btn gbtn" data-k="${k}">${esc(b)}<small>${k + 1}</small></button>`).join('')}</div><div id="gfb"></div>`;
      $$('.gbtn', box).forEach(btn => btn.onclick = () => answer(+btn.dataset.k));
    };
    const answer = k => {
      const [, ans, ex] = items[i]; const card = $('#gc', box);
      if (!card || card.dataset.done) return; card.dataset.done = 1;
      $$('.gbtn', box).forEach(b => { b.disabled = true; if (+b.dataset.k === ans) b.classList.add('right'); else if (+b.dataset.k === k) b.classList.add('wrong'); });
      if (k === ans) { right++; card.classList.add('ok'); bumpActivity(1, 1); setTimeout(() => { i++; show(); }, ex ? 900 : 550); if (ex) $('#gfb', box).innerHTML = `<div class="ex ok">${md(ex)}</div>`; }
      else { card.classList.add('no'); wrong.push(items[i]); bumpActivity(1, 0);
        $('#gfb', box).innerHTML = `<div class="ex"><b>Đáp án: ${esc(buckets[ans])}</b>${ex ? ' – ' + md(ex) : ''}</div><button class="btn pri" id="gn" style="margin-top:8px">Tiếp →</button>`;
        $('#gn', box).onclick = () => { i++; show(); }; }
    };
    const key = e => { if (!location.hash.startsWith('#/game/')) return document.removeEventListener('keydown', key);
      if (/^[1-4]$/.test(e.key) && +e.key <= buckets.length) answer(+e.key - 1); else if (e.key === 'Enter' && $('#gn', box)) $('#gn', box).click(); };
    document.removeEventListener('keydown', window.__gkey || (() => {})); window.__gkey = key; document.addEventListener('keydown', key);
    show();
  }

  /* ---- match ---- */
  function matchGame(app, id, g) {
    const pairs = shuffle(g.pairs).slice(0, 8);
    const L = shuffle(pairs.map((p, k) => ({ t: p[0], k }))), R = shuffle(pairs.map((p, k) => ({ t: p[1], k })));
    let sel = null, done = 0, miss = 0;
    const box = app.querySelector('#gbox');
    box.innerHTML = `<p class="small muted">Bấm 1 ô bên trái rồi bấm ô bên phải tương ứng.</p><div class="gprog"><span id="ms">Đã ghép 0/${pairs.length} · sai 0</span></div>
      <div class="match"><div>${L.map(x => `<button class="mcell" data-s="L" data-k="${x.k}">${esc(x.t)}</button>`).join('')}</div>
      <div>${R.map(x => `<button class="mcell" data-s="R" data-k="${x.k}">${esc(x.t)}</button>`).join('')}</div></div>`;
    $$('.mcell', box).forEach(c => c.onclick = () => {
      if (c.classList.contains('done')) return;
      if (!sel || sel.dataset.s === c.dataset.s) { if (sel) sel.classList.remove('sel'); sel = c; c.classList.add('sel'); return; }
      if (sel.dataset.k === c.dataset.k) { sel.classList.remove('sel'); sel.classList.add('done'); c.classList.add('done'); done++; bumpActivity(1, 1); }
      else { miss++; const a = sel; a.classList.add('bad'); c.classList.add('bad'); setTimeout(() => { a.classList.remove('bad', 'sel'); c.classList.remove('bad'); }, 500); bumpActivity(1, 0); }
      sel = null;
      $('#ms', box).textContent = `Đã ghép ${done}/${pairs.length} · sai ${miss}`;
      if (done === pairs.length) setTimeout(() => finish(app, id, Math.max(0, Math.round(100 * pairs.length / (pairs.length + miss))), null,
        `<div class="card"><b>Đáp án:</b><table>${g.pairs.map(p => `<tr><td><b>${esc(p[0])}</b></td><td>${esc(p[1])}</td></tr>`).join('')}</table></div>`), 400);
    });
  }

  function play(app, id) {
    const G = GAMES[id], set = SETS.find(s => s.id === id); if (!G) return hub(app);
    const g = G.game;
    app.innerHTML = `<p><a href="#/set/${id}">← ${esc(set.title)}</a> · <a href="#/games">🎮 Tất cả game</a></p>
      <h1>${ICON[g.type]} ${esc(g.title)}</h1>
      <details class="card rules-mini"><summary>📌 Xem lại thẻ quy tắc</summary>${rulesHtml(G.rules)}</details>
      <div class="card" id="gbox"></div>`;
    if (g.type === 'match') matchGame(app, id, g); else sortGame(app, id, g);
  }
  function rulesHtml(rules) {
    return `<div class="rules">${rules.map(([r, ex], i) => `<div class="rule r${i % 4}"><div class="rn">${i + 1}</div><div><div class="rt">${esc(r)}</div>${ex ? `<div class="rx">${esc(ex)}</div>` : ''}</div></div>`).join('')}</div>`;
  }
  return { hub, play, rulesHtml };
})();
