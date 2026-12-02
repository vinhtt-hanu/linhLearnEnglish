/* A single exercise workspace: source pages, audio, answers, and local grading. */
window.BookWorkspace = (() => {
  let active = null;
  const labelFor = (g, answer) => g.choiceLabels?.[answer] || answer || 'Chưa trả lời';
  const clock = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  function scopeFor(group, state) {
    const labels = (state.reviewLabels || []).filter(q => group.labels.includes(q));
    return labels.length ? labels : group.labels;
  }
  function score(group, answers, labels = group.labels) {
    const indices = new Map(group.labels.map((q, i) => [q, i]));
    const rows = labels.filter(q => indices.has(q)).map(q => {
      const expected = group.answers[indices.get(q)], given = answers[q] || '';
      return { q, expected, given, alternatives: BookStudy.accepted(group,q), status: !given ? 'blank' : BookStudy.accepted(group,q).includes(given) ? 'correct' : 'wrong' };
    });
    const correct = rows.filter(q => q.status === 'correct').length;
    return { rows, correct, wrong: rows.filter(q => q.status === 'wrong').length, blank: rows.filter(q => q.status === 'blank').length,
      total: rows.length, percent: rows.length ? Math.round(correct * 100 / rows.length) : 0,
      points: rows.length ? +(correct * 10 / rows.length).toFixed(1) : 0 };
  }
  function tick(ctx) {
    const now = Date.now();
    if (!ctx.state.graded && !document.hidden) ctx.state.elapsedMs += now - ctx.lastTick;
    ctx.lastTick = now;
    const el = $('#workClock', ctx.app); if (el) el.textContent = clock(ctx.state.elapsedMs);
  }
  function stop() {
    if (active) { tick(active); clearInterval(active.timer); Store.save(); active = null; }
    document.body.classList.remove('work-focus');
  }
  function explanation(r, group, q) {
    const specific = window.BOOK_NOTES?.[group.bookPage]?.[group.labels.indexOf(q)];
    if (specific) return specific;
    if (group.choices === 'TF') return 'Đối chiếu từng chi tiết của câu nghe với ảnh. Một câu chỉ đúng khi mọi chi tiết đều khớp; chú ý cả hành động, đồ vật và vị trí.';
    if (group.choices === 'AF') return 'Fact là điều nhìn thấy được trong ảnh. Assumption là suy đoán thêm về mục đích, ý định hoặc hành động chưa xảy ra.';
    if (group.choices.length > 4) return 'Ghép theo ý nghĩa của cả câu hỏi và câu trả lời. Xác định câu hỏi cần thông tin về người, nơi chốn, thời gian hay lựa chọn; đừng chỉ tìm từ lặp lại.';
    return BookStudy.guide(r);
  }
  function mount(app, r, requestedId) {
    const focused = document.body.classList.contains('work-focus');
    stop(); BookStudy.stop();
    if (focused) document.body.classList.add('work-focus');
    const groups = BookStudy.groupsFor(r);
    if (!groups.length) return;
    if (groups.some(g => g.id === requestedId)) BookStudy.selectGroup(r, requestedId);
    const group = BookStudy.groupFor(r), state = BookStudy.stateFor(group);
    state.elapsedMs ||= 0; state.flags ||= {}; state.attempts ||= [];
    const pages = (group.workPages || [group.bookPage]).filter(n => n >= r.page && n <= r.endPage);
    const idx = ROADMAP.indexOf(r), labels = scopeFor(group, state);
    const ctx = { app, r, group, state, labels, pages, idx, filter: 'all', lastTick: Date.now(), timer: null };
    active = ctx;
    Store.get().settings.bookLast = { key: r.key, page: pages[0] + 4 }; Store.save();
    history.replaceState(null, '', `#/book/${idx}/work/${encodeURIComponent(group.id)}`);
    app.classList.add('book-work-active');
    app.innerHTML = `<div class="work-header"><div><a href="#/book">📚 Mục lục</a><span class="small muted"> · ${esc(r.sec)}</span><h1>${esc(r.title)}</h1></div>
      <div class="row"><a class="btn sm" href="#/book/${idx}/read">Đọc lý thuyết</a><button class="btn sm" id="workFocus" aria-pressed="${focused}">${focused ? 'Thoát tập trung' : 'Tập trung'}</button></div></div>
      <div class="work-selection"><label>Mục học<select id="workLesson">${BOOK_ORDER.filter(x => BookStudy.groupsFor(x).length).map(x => `<option value="${ROADMAP.indexOf(x)}" ${x === r ? 'selected' : ''}>${esc(x.sec + ' · ' + x.title)}</option>`).join('')}</select></label>
        <label>Bài tập<select id="workGroup">${groups.map(g => `<option value="${g.id}" ${g === group ? 'selected' : ''}>${Store.get().bookSheets?.[g.id]?.graded ? '✓ ' : ''}${esc(g.title)} · ${g.labels.length} câu</option>`).join('')}</select></label></div>
      <div class="work-mobile" role="group" aria-label="Bố cục trên điện thoại"><button class="btn sm" data-layout="both" aria-pressed="true">Đề + trả lời</button><button class="btn sm" data-layout="book" aria-pressed="false">Chỉ xem đề</button><button class="btn sm" data-layout="answers" aria-pressed="false">Chỉ trả lời</button></div>
      <div class="work-stage" data-mobile="both" style="--book-width:${Math.max(50, Math.min(75, Store.get().settings.workSplit || 63))}%">
        <section class="work-source" aria-label="Đề trong sách"><div class="work-source-tools"><b>📖 Đề bài</b><label>Trang <select id="workPage">${pages.map(n => `<option value="${n}">${n}</option>`).join('')}</select></label>
          <label>Phóng to <select id="workZoom">${[100,125,150,200].map(n => `<option value="${n}">${n}%</option>`).join('')}</select></label><span class="small muted">${pages.length} trang</span></div>
          <div class="work-book-pages" id="workBookPages" tabindex="0" aria-label="Cuộn xem trang sách"><div class="work-page-stack">${pages.map((n, i) => `<figure class="work-page" data-book-page="${n}"><figcaption>Trang ${n}</figcaption><img src="${BOOK_ASSETS.pageBase}${String(n + 4).padStart(3, '0')}.webp" alt="Đề ${esc(group.title)} · trang sách ${n}" width="1429" height="2021" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async"><div class="work-image-error hide" role="alert">Chưa tải được trang này. <button class="btn sm" data-retry-page>Thử lại</button><a class="btn sm" href="${BOOK_ASSETS.lessons[r.key].url}#page=${n + 4 - r.pdfStart + 1}" target="_blank" rel="noopener">Mở PDF</a></div></figure>`).join('')}</div></div></section>
        <div class="work-divider" tabindex="0" role="separator" aria-label="Điều chỉnh độ rộng đề bài" aria-orientation="vertical" aria-valuemin="50" aria-valuemax="75" aria-valuenow="${Store.get().settings.workSplit || 63}"></div>
        <section class="work-answer-pane" aria-label="Làm bài và kết quả"><div class="work-answer-scroll" id="workAnswerScroll"><div class="work-answer-title"><h2>${state.reviewLabels ? 'Ôn câu sai / bỏ trống' : 'Trả lời'}</h2><span class="small">⏱ <time id="workClock">${clock(state.elapsedMs)}</time></span></div>
          ${group.track ? '<section class="work-audio" id="workAudio"></section>' : ''}<div id="workBoard"></div><div id="workAux"></div></div></section></div>`;
    $('#workLesson', app).onchange = e => { location.hash = '#/book/' + e.target.value; };
    $('#workGroup', app).onchange = e => mount(app, r, e.target.value);
    $('#workFocus', app).onclick = e => { const on = document.body.classList.toggle('work-focus'); e.target.setAttribute('aria-pressed', String(on)); e.target.textContent = on ? 'Thoát tập trung' : 'Tập trung'; };
    $$('[data-layout]', app).forEach(b => b.onclick = () => {
      $('.work-stage', app).dataset.mobile = b.dataset.layout;
      $$('[data-layout]', app).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    });
    const book = $('#workBookPages', app), stack = $('.work-page-stack', app);
    $('#workZoom', app).onchange = e => { stack.style.width = e.target.value + '%'; };
    $('#workPage', app).onchange = e => {
      const node = $(`[data-book-page="${e.target.value}"]`, app);
      book.scrollTop = node.offsetTop;
    };
    book.onscroll = () => {
      const visible = $$('.work-page', app).filter(node => node.offsetTop <= book.scrollTop + 50).pop();
      if (visible) {
        $('#workPage', app).value = visible.dataset.bookPage;
        state.viewPage = +visible.dataset.bookPage;
        state.viewOffset = visible.offsetHeight ? (book.scrollTop-visible.offsetTop)/visible.offsetHeight : 0;
      }
    };
    $$('.work-page', app).forEach(figure => {
      const img = $('img', figure), error = $('.work-image-error', figure);
      img.onerror = () => error.classList.remove('hide');
      $('[data-retry-page]', figure).onclick = () => { error.classList.add('hide'); img.src = img.getAttribute('src'); };
    });
    bindDivider(ctx);
    if (group.track) {
      BookStudy.audioPanel($('#workAudio', app), r, () => {
        BookStudy.keyPane($('#workAux', app), r);
        $('#workAux', app).scrollIntoView?.({block:'nearest'});
      }, () => {
        if ($('#workAux', app).children.length) BookStudy.keyPane($('#workAux', app), r);
      });
      const track = $('#bookTrack', app);
      if (track && [...track.options].some(o => +o.value === group.track)) { track.value = group.track; track.dispatchEvent(new Event('change')); }
    }
    renderBoard(ctx);
    if (!state.graded && labels.includes(state.focusQ)) focusQuestion(ctx,state.focusQ);
    if (pages.includes(state.viewPage)) {
      const page = $(`[data-book-page="${state.viewPage}"]`, app);
      book.scrollTop = page.offsetTop + (state.viewOffset || 0)*page.offsetHeight;
      $('#workPage', app).value = state.viewPage;
    }
    ctx.timer = setInterval(() => { if (active !== ctx) return; tick(ctx); if (Math.floor(state.elapsedMs / 1000) % 10 === 0) Store.save(); }, 1000);
  }
  function bindDivider(ctx) {
    const divider = $('.work-divider', ctx.app), stage = $('.work-stage', ctx.app);
    const resize = n => { const value = Math.max(50, Math.min(75, Math.round(n))); stage.style.setProperty('--book-width', value + '%'); divider.setAttribute('aria-valuenow', value); Store.get().settings.workSplit = value; };
    let dragging = false;
    divider.onpointerdown = e => { dragging = true; divider.setPointerCapture?.(e.pointerId); e.preventDefault(); };
    divider.onpointermove = e => { if (!dragging) return; const rect = stage.getBoundingClientRect(); if (rect.width) resize((e.clientX - rect.left) * 100 / rect.width); };
    divider.onpointerup = divider.onpointercancel = () => { dragging = false; Store.save(); };
    divider.onkeydown = e => { if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return; e.preventDefault(); resize(e.key === 'Home' ? 50 : e.key === 'End' ? 75 : Number(divider.getAttribute('aria-valuenow')) + (e.key === 'ArrowLeft' ? -2 : 2)); Store.save(); };
  }
  function renderBoard(ctx) {
    const { app, group, state, labels, r } = ctx, board = $('#workBoard', app);
    const result = score(group, state.a, labels);
    const shown = result.rows.filter(row => ctx.filter === 'all' || (ctx.filter === 'blank' ? row.status === 'blank' : ctx.filter === 'flagged' ? state.flags[row.q] : row.status !== 'correct'));
    board.innerHTML = `<div id="workProgress" role="status"></div><div class="bar"><i id="workProgressBar"></i></div>
      ${state.graded ? `<section class="work-result" aria-label="Kết quả"><strong class="work-score">${result.points}<small>/10</small></strong><div><b>${result.percent}% · ${result.correct}/${result.total} câu đúng</b><p>Sai ${result.wrong} · Bỏ trống ${result.blank}</p><span class="small">${state.reviewLabels ? 'Lần ôn câu sai' : 'Điểm bài luyện'} · ${clock(state.elapsedMs)}</span></div></section>` : ''}
      <div class="work-question-tools"><label class="small">Hiển thị<select id="workFilter"><option value="all">Tất cả câu</option><option value="blank">Chưa trả lời</option><option value="flagged">Đã đánh dấu</option>${state.graded ? '<option value="wrong">Sai / bỏ trống</option>' : ''}</select></label><button class="btn sm" id="workNextBlank">Câu chưa làm</button></div>
      <details class="work-question-map"><summary>Sơ đồ ${labels.length} câu</summary><div id="workMap"></div></details>
      <div id="workQuestions">${shown.map(row => {
        const index = group.labels.indexOf(row.q);
        return `<article class="work-question ${state.graded ? 'is-' + row.status : ''}" data-question="${esc(row.q)}"><div class="row"><button class="work-qtitle" data-qfocus="${esc(row.q)}">Câu ${esc(row.q)}</button><span class="spacer"></span><button class="work-flag" data-flag="${esc(row.q)}" aria-label="Đánh dấu câu ${esc(row.q)} để xem lại" aria-pressed="${!!state.flags[row.q]}">${state.flags[row.q] ? '★' : '☆'}</button></div>
          <div class="work-choices" role="group" aria-label="Câu ${esc(row.q)}">${[...group.choices].map(o => `<button class="work-choice" data-answer-q="${esc(row.q)}" data-answer="${o}" aria-label="Câu ${esc(row.q)}, chọn ${esc(labelFor(group,o))}" aria-pressed="${state.a[row.q] === o}" ${state.graded ? 'disabled' : ''}>${esc(labelFor(group,o))}</button>`).join('')}</div>
          ${state.graded ? `<p class="work-feedback">${row.status === 'correct' ? '✓ Đúng' : row.status === 'blank' ? '○ Chưa trả lời' : '✗ Bạn chọn ' + esc(labelFor(group,row.given))} · Đáp án: <b>${esc(row.alternatives.map(a=>labelFor(group,a)).join(' / '))}</b></p><details class="work-explanation"><summary>${window.BOOK_NOTES?.[group.bookPage]?.[index] ? 'Giải thích' : 'Gợi ý ôn câu này'}</summary><p>${esc(explanation(r,group,row.q))}</p></details>` : ''}</article>`;
      }).join('') || '<p class="muted">Không có câu thuộc bộ lọc này.</p>'}</div>
      <div class="work-submit"><button class="btn pri" id="workSubmit" ${state.graded ? 'disabled' : ''}>${state.graded ? 'Đã chấm bài' : 'Nộp bài & chấm điểm'}</button>${state.graded && result.wrong + result.blank ? '<button class="btn" id="workReview">Ôn câu sai / bỏ trống</button>' : ''}</div>
      ${state.graded ? '<button class="btn pri work-next-group" id="workNextGroup">Bài tập tiếp theo</button><button class="btn sm" id="workRetry">Làm lại toàn bài</button><button class="btn sm" id="workSourceAnswers">Script & lời giải gốc</button>' : ''}
      ${state.reviewLabels ? '<button class="btn sm" id="workAllQuestions">Về toàn bộ bài</button>' : ''}
      ${state.attempts.length ? `<details class="work-history"><summary>Lịch sử ${state.attempts.length} lần gần nhất</summary><ol>${[...state.attempts].reverse().map(a => `<li>${new Date(a.at).toLocaleString('vi-VN')} · ${a.correct}/${a.total} · ${a.points}/10${a.review ? ' · Ôn lại' : ''}</li>`).join('')}</ol></details>` : ''}`;
    $('#workFilter', app).value = ctx.filter;
    $('#workFilter', app).onchange = e => { ctx.filter = e.target.value; renderBoard(ctx); };
    $$('[data-answer-q]', board).forEach(button => button.onclick = () => {
      const q = button.dataset.answerQ, value = button.dataset.answer;
      if (state.graded) return;
      if (state.a[q] === value) delete state.a[q]; else state.a[q] = value;
      state.focusQ = q; tick(ctx); Store.save();
      if (ctx.filter === 'blank') renderBoard(ctx); else update(ctx);
    });
    $$('[data-flag]', board).forEach(button => button.onclick = () => {
      const q = button.dataset.flag; if (state.flags[q]) delete state.flags[q]; else state.flags[q] = true;
      Store.save(); if (ctx.filter === 'flagged') renderBoard(ctx); else update(ctx);
    });
    $$('[data-qfocus]', board).forEach(button => button.onclick = () => focusQuestion(ctx, button.dataset.qfocus));
    $('#workNextBlank', app).onclick = () => {
      const start = Math.max(0, labels.indexOf(state.focusQ) + 1), order = [...labels.slice(start), ...labels.slice(0,start)];
      const q = order.find(q => !state.a[q]); if (q) focusQuestion(ctx,q);
    };
    $('#workSubmit', app).onclick = () => submit(ctx);
    if ($('#workReview', app)) $('#workReview', app).onclick = () => {
      state.reviewLabels = result.rows.filter(row => row.status !== 'correct').map(row => row.q);
      state.reviewLabels.forEach(q => delete state.a[q]); state.graded = false; state.elapsedMs = 0;
      Store.save(); mount(app,r,group.id);
    };
    if ($('#workRetry', app)) $('#workRetry', app).onclick = () => {
      if (!confirm('Làm lại toàn bộ bài này? Kết quả trước vẫn được giữ trong lịch sử.')) return;
      state.a = {}; state.graded = false; state.elapsedMs = 0; delete state.reviewLabels;
      Store.save(); mount(app,r,group.id);
    };
    if ($('#workAllQuestions', app)) $('#workAllQuestions', app).onclick = () => {
      delete state.reviewLabels; state.graded = false; Store.save(); mount(app,r,group.id);
    };
    if ($('#workNextGroup', app)) $('#workNextGroup', app).onclick = () => {
      const groups = BookStudy.groupsFor(r), next = groups[groups.indexOf(group)+1];
      if (next) mount(app,r,next.id);
      else { const candidates = BOOK_ORDER.slice(BOOK_ORDER.indexOf(r)+1).filter(x => BookStudy.groupsFor(x).length); location.hash = candidates.length ? '#/book/'+ROADMAP.indexOf(candidates[0]) : '#/book'; }
    };
    if ($('#workSourceAnswers', app)) $('#workSourceAnswers', app).onclick = () => BookStudy.keyPane($('#workAux', app),r);
    update(ctx);
  }
  function update(ctx) {
    const { app, group, state, labels } = ctx, result = score(group,state.a,labels);
    $('#workProgress', app).textContent = state.graded ? `Đã chấm ${result.total} câu · Tự lưu kết quả` : `${result.total - result.blank}/${result.total} câu đã trả lời · Tự lưu`;
    $('#workProgressBar', app).style.width = `${(result.total-result.blank)*100/result.total}%`;
    $$('[data-answer-q]', app).forEach(b => { const q = b.dataset.answerQ, chosen = state.a[q] === b.dataset.answer, correct=BookStudy.accepted(group,q).includes(b.dataset.answer); b.classList.toggle('selected',chosen); b.setAttribute('aria-pressed',String(chosen)); b.classList.toggle('correct',state.graded && correct); b.classList.toggle('wrong',state.graded && chosen && !correct); });
    $$('[data-flag]', app).forEach(b => { b.textContent=state.flags[b.dataset.flag]?'★':'☆';b.setAttribute('aria-pressed',String(!!state.flags[b.dataset.flag])); });
    $$('[data-question]', app).forEach(node => node.classList.toggle('focused', node.dataset.question === state.focusQ));
    $('#workMap', app).innerHTML = result.rows.map(row => `<button class="work-map-q ${state.graded ? 'is-'+row.status : state.a[row.q] ? 'answered' : ''}" data-map-q="${esc(row.q)}" aria-label="Câu ${esc(row.q)}${state.graded ? row.status === 'correct' ? ', đúng' : row.status === 'wrong' ? ', sai' : ', bỏ trống' : state.a[row.q] ? ', đã trả lời' : ', chưa trả lời'}">${esc(row.q)}${state.flags[row.q]?' ★':''}</button>`).join('');
    $$('[data-map-q]', app).forEach(b=>b.onclick=()=>focusQuestion(ctx,b.dataset.mapQ));
    $('#workNextBlank', app).disabled = result.blank === 0;
  }
  function focusQuestion(ctx, q) {
    ctx.state.focusQ=q;
    let row=$(`[data-question="${q}"]`,ctx.app);
    if(!row){ctx.filter='all';renderBoard(ctx);row=$(`[data-question="${q}"]`,ctx.app);}
    update(ctx);row?.scrollIntoView?.({block:'nearest'});
    $('[data-qfocus]',row)?.focus();
  }
  function submit(ctx) {
    if (ctx.state.graded || active !== ctx) return;
    tick(ctx);
    const result=score(ctx.group,ctx.state.a,ctx.labels);
    ctx.state.graded=true;
    ctx.state.attempts.push({at:Date.now(),correct:result.correct,total:result.total,wrong:result.wrong,blank:result.blank,points:result.points,elapsedMs:ctx.state.elapsedMs,review:!!ctx.state.reviewLabels});
    ctx.state.attempts=ctx.state.attempts.slice(-10);Store.save();
    if (BookStudy.groupsFor(ctx.r).every(g => {
      const state = BookStudy.stateFor(g);
      return state.graded && g.labels.every(q=>!!state.a[q]);
    })) { Store.get().road[ctx.r.key] ||= Date.now(); Store.save(); }
    renderBoard(ctx);$('#workAnswerScroll',ctx.app).scrollTop=0;
  }
  window.addEventListener('beforeunload', stop);
  document.addEventListener('visibilitychange', () => { if(active){tick(active);Store.save();} });
  return { mount, stop, score };
})();
