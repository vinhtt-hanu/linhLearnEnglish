/* Original audio, factual answer keys, grading, and source-script references. */
window.BookStudy = (() => {
  const data = BOOK_STUDY;
  const tracksFor = r => data.tracks.filter(t => t.bookPage >= r.page && t.bookPage <= r.endPage);
  const groupsFor = r => data.groups.filter(g => g.bookPage >= r.page && g.bookPage <= r.endPage);
  const referencePages = r => [...new Set([...(r.ans != null ? [r.ans + 1] : []), ...groupsFor(r).flatMap(g => g.keyPages)])].sort((a, b) => a - b);
  let mode = 'answers', audio, audioLesson = null, trackNumber = null, scriptHandler;
  const notes = {
    'Part 1': 'Đối chiếu chủ thể, hành động và vị trí với ảnh. Với câu sai, nghe lại cả phương án đã chọn và phương án đúng; chú ý các từ gần âm.',
    'Part 2': 'Xác định mục đích của câu hỏi trước khi chọn phản hồi. Câu trả lời có thể gián tiếp. Khi nghe lại, tìm điểm khiến phương án bạn chọn không phù hợp với câu hỏi.',
    'Part 3': 'Đọc ba câu hỏi trước khi nghe. Ghi lại ai đang nói, họ ở đâu và việc tiếp theo là gì. Đối chiếu câu sai với đúng lượt lời trong script.',
    'Part 4': 'Xác định người nói, người nghe và mục đích thông báo. Ghi chú con số, thời gian, lý do và hành động tiếp theo; phân biệt điều được nói rõ với điều cần suy ra.',
    'Part 5': 'Xác định câu hỏi kiểm tra ngữ pháp hay nghĩa của từ. Đọc các từ trước và sau chỗ trống, xác định từ loại và cấu trúc rồi đọc lại cả câu.',
    'Part 6': 'Đọc cả đoạn trước khi chọn. Với câu chèn, kiểm tra chủ đề, đại từ và mạch thời gian ở cả câu trước lẫn câu sau.',
    'Part 7': 'Tìm câu hoặc chi tiết chứng minh từng đáp án. Với bài nhiều văn bản, đánh dấu thông tin lấy từ mỗi văn bản và kiểm tra chúng có khớp nhau không.',
    Grammar: 'Xác định cấu trúc đang được kiểm tra. Sau khi chấm, viết lại câu đúng và tự nêu quy tắc trước khi xem lời giải gốc.',
    Vocabulary: 'Xác định từ loại và cụm từ đi cùng nhau. Ghi lại cả cụm chứa đáp án đúng, rồi đặt một câu mới để ôn lại.',
    default: 'Làm bài trước khi xem đáp án. Với câu sai, tìm bằng chứng trong sách hoặc script và ghi lại lý do chọn sai để lần sau nhận ra bẫy.'
  };
  const guide = r => notes[Object.keys(notes).find(k => r.sec.startsWith(k))] || notes.default;
  function groupFor(r) {
    const groups = groupsFor(r), chosen = Store.get().settings.bookGroup?.[r.key];
    return groups.find(g => g.id === chosen) || groups[0];
  }
  function selectGroup(r, id) {
    Store.get().settings.bookGroup ||= {};
    Store.get().settings.bookGroup[r.key] = id; Store.save();
  }
  function stateFor(group) {
    const s = Store.get(); s.bookSheets ||= {};
    return s.bookSheets[group.id] ||= { a: {}, graded: false };
  }
  function grade(group, answers) {
    let correct = 0, wrong = 0, blank = 0;
    group.labels.forEach((q, i) => { if (!answers[q]) blank++; else if (accepted(group, q).includes(answers[q])) correct++; else wrong++; });
    return { correct, wrong, blank, total: group.labels.length };
  }
  const accepted = (group, q) => group.acceptedAnswers?.[q] || [group.answers[group.labels.indexOf(q)]];
  function currentTrack(r) {
    const tracks = tracksFor(r);
    return tracks.find(t => t.n === trackNumber) || tracks[0];
  }
  function stop() { if (audio) audio.pause(); }
  function audioPanel(container, r, onScript, onTrackChange = () => {}) {
    const tracks = tracksFor(r); scriptHandler = onScript;
    if (!tracks.length) { stop(); audioLesson = null; return; }
    if (!audio) { audio = document.createElement('audio'); audio.controls = true; audio.preload = 'none'; audio.id = 'bookAudio'; }
    container.innerHTML = `<h2>🎧 Audio gốc</h2><div class="row"><label class="book-audio-select">Chọn track<select id="bookTrack">${tracks.map(t => `<option value="${t.n}">Track ${t.n} · mục sách tr. ${t.bookPage}</option>`).join('')}</select></label>
      <label>Tốc độ<select id="audioRate">${[0.75, 0.9, 1, 1.25, 1.5].map(rate => `<option value="${rate}">${rate}×</option>`).join('')}</select></label><label><input type="checkbox" id="audioLoop"> Lặp track</label></div>
      <div id="audioMount"></div><div class="row"><button class="btn sm" id="audioPrev">Track trước</button><button class="btn sm" id="audioNext">Track sau</button><button class="btn sm" id="audioScript">Xem script</button><a id="audioSource" class="small" target="_blank" rel="noopener">Mở MP3 gốc</a></div>
      <p class="small muted">Nguồn: <a href="${data.source}" target="_blank" rel="noopener">Nhân Trí Việt</a> · Cần kết nối mạng để nghe.</p><p id="audioError" role="alert" class="small"></p>`;
    $('#audioMount', container).append(audio);
    const saved = Store.get().settings;
    $('#audioRate', container).value = saved.bookAudioRate || 1;
    audio.playbackRate = Number($('#audioRate', container).value);
    audio.defaultPlaybackRate = audio.playbackRate;
    $('#audioLoop', container).checked = audio.loop;
    function setTrack(n, play = false) {
      const track = tracks.find(t => t.n === n); if (!track) return;
      if (trackNumber !== n || audioLesson !== r.key) {
        stop(); audio.src = track.url; trackNumber = n; audioLesson = r.key;
      }
      $('#bookTrack', container).value = n;
      const index = tracks.indexOf(track);
      $('#audioPrev', container).disabled = index === 0;
      $('#audioNext', container).disabled = index === tracks.length - 1;
      $('#audioSource', container).href = track.url;
      $('#audioError', container).textContent = '';
      if (play) audio.play().catch(() => { $('#audioError', container).textContent = 'Hãy bấm nút phát để bắt đầu nghe.'; });
    }
    const choose = n => { setTrack(n, !audio.paused); onTrackChange(); };
    $('#bookTrack', container).onchange = e => choose(+e.target.value);
    $('#audioPrev', container).onclick = () => choose(tracks[tracks.findIndex(t => t.n === trackNumber) - 1]?.n);
    $('#audioNext', container).onclick = () => choose(tracks[tracks.findIndex(t => t.n === trackNumber) + 1]?.n);
    $('#audioRate', container).onchange = e => { audio.playbackRate = +e.target.value; audio.defaultPlaybackRate = +e.target.value; saved.bookAudioRate = +e.target.value; Store.save(); };
    $('#audioLoop', container).onchange = e => { audio.loop = e.target.checked; };
    $('#audioScript', container).onclick = () => { mode = 'script'; scriptHandler(); };
    audio.onerror = () => { if ($('#audioError', container)) $('#audioError', container).textContent = 'Không tải được MP3. Hãy kiểm tra kết nối hoặc mở MP3 gốc.'; };
    setTrack(currentTrack(r).n);
  }
  function picker(r) {
    const group = groupFor(r);
    return `<label>Bài nhỏ trong mục này<select id="answerGroup">${groupsFor(r).map(g => `<option value="${g.id}" ${g.id === group.id ? 'selected' : ''}>${esc(g.title)} · tr. ${g.bookPage} · ${g.labels.length} câu</option>`).join('')}</select></label>`;
  }
  function bindPicker(container, r, refresh) {
    $('#answerGroup', container).onchange = e => {
      selectGroup(r, e.target.value);
      const group = groupFor(r), choice = $('#bookTrack', document);
      if (choice && group.track && tracksFor(r).some(t => t.n === group.track)) { choice.value = group.track; choice.dispatchEvent(new Event('change')); }
      refresh();
    };
  }
  function sourceButton(group) { return `<button class="btn sm" id="showKeySource">Xem lời giải gốc · tr. ${group.keyPages.join(', ')}</button><div id="keySource"></div>`; }
  function bindSource(container, group) {
    $('#showKeySource', container).onclick = () => KeyViewer.show($('#keySource', container), group.keyPages, 'Lời giải chính thức · ' + group.title);
  }
  function keyPane(container, r) {
    container.innerHTML = `<div class="row study-modes"><button class="btn ${mode === 'answers' ? 'pri' : ''}" id="modeAnswers">Đáp án & lời giải</button><button class="btn ${mode === 'script' ? 'pri' : ''}" id="modeScript">Audioscript</button></div><div id="studyContent"></div>`;
    $('#modeAnswers', container).onclick = () => { mode = 'answers'; keyPane(container, r); };
    $('#modeScript', container).onclick = () => { mode = 'script'; keyPane(container, r); };
    const content = $('#studyContent', container);
    if (mode === 'script') { scriptPane(content, r); return; }
    const groups = groupsFor(r);
    if (!groups.length) {
      const pages = r.ans != null ? [r.ans + 1] : [];
      content.innerHTML = `<div class="card"><p>Mục này không có bộ câu trắc nghiệm riêng. Với bài điền từ hoặc tự luận, hãy đối chiếu tài liệu gốc.</p>${pages.length ? '<button class="btn" id="openReference">Mở đáp án của mục</button><div id="keySource"></div>' : ''}<a href="${data.keyUrl}" target="_blank" rel="noopener">Audioscript & Answer Key của nhà phát hành</a></div>`;
      if (pages.length) $('#openReference', content).onclick = () => KeyViewer.show($('#keySource', content), pages, 'Đáp án chính thức');
      return;
    }
    const group = groupFor(r);
    content.innerHTML = `<div class="card">${picker(r)}<p class="small muted">Làm bài trước, rồi bấm để hiện đáp án. Số câu giữ theo sách, kể cả câu 101–200 trong đề thi.</p>
      <button class="btn pri" id="revealKey" aria-expanded="false">Hiện đáp án</button><div id="answerGrid" class="answer-grid hide">${group.labels.map((q, i) => `<span><b>${esc(q)}</b> ${group.answers[i]}</span>`).join('')}</div>
      <p class="study-note">💡 ${esc(guide(r))}</p>${sourceButton(group)}
      <p class="small muted">Bài điền từ, tự luận và các ví dụ khác: <button class="btn sm" id="showLessonKey">Xem toàn bộ đáp án mục này</button></p><div id="lessonKeySource"></div></div>`;
    $('#revealKey', content).onclick = e => { const grid = $('#answerGrid', content), show = grid.classList.contains('hide'); grid.classList.toggle('hide', !show); e.target.textContent = show ? 'Ẩn đáp án' : 'Hiện đáp án'; e.target.setAttribute('aria-expanded', String(show)); };
    bindPicker(content, r, () => keyPane(container, r)); bindSource(content, group);
    $('#showLessonKey', content).onclick = () => KeyViewer.show($('#lessonKeySource', content), referencePages(r), 'Đáp án đầy đủ của mục · ' + r.title);
  }
  function scriptPane(container, r) {
    const tracks = tracksFor(r), selected = currentTrack(r);
    if (!selected) { container.innerHTML = '<div class="card">Mục này không có bài nghe. Chọn “Đáp án & lời giải” để xem đáp án bài đọc hoặc ngữ pháp.</div>'; return; }
    container.innerHTML = `<div class="card"><label>Script theo track<select id="scriptTrack">${tracks.map(t => `<option value="${t.n}" ${t.n === selected.n ? 'selected' : ''}>Track ${t.n} · mục sách tr. ${t.bookPage}</option>`).join('')}</select></label>
      <p class="small muted">Nghe trước, rồi mở script để đối chiếu. Nghe lại câu sai và đọc nhại từng lượt lời.</p><div id="scriptSource"></div></div>`;
    $('#scriptTrack', container).onchange = e => {
      const choice = $('#bookTrack', document);
      if (choice) { choice.value = e.target.value; choice.dispatchEvent(new Event('change')); }
      else trackNumber = +e.target.value;
      scriptPane(container, r);
    };
    const source = $('#scriptSource', container);
    if (selected.bookScriptPage) {
      source.innerHTML = `<p>Script có ngay trong sách · tr. ${selected.bookScriptPage}${selected.n === 118 ? '–333' : ''}.</p><div class="viewer"><img class="script-book-page" src="${BOOK_ASSETS.pageBase}${String(selected.bookScriptPage + 4).padStart(3, '0')}.webp" alt="Script track ${selected.n}, trang sách ${selected.bookScriptPage}"></div>${selected.n === 118 ? `<div class="viewer"><img class="script-book-page" src="${BOOK_ASSETS.pageBase}337.webp" alt="Từ vựng track 118, trang sách 333"></div>` : ''}`;
    } else {
      source.innerHTML = `<p>Track ${selected.n} · trang script ${selected.scriptPages.join(', ')} trong tài liệu của nhà phát hành.</p><button class="btn pri" id="loadScript">Mở script gốc</button><div id="scriptDocument"></div>`;
      $('#loadScript', source).onclick = () => KeyViewer.show($('#scriptDocument', source), selected.scriptPages, 'Audioscript · Track ' + selected.n);
    }
  }
  function sheet(container, r, onFreeform) {
    const group = groupFor(r), state = stateFor(group), result = grade(group, state.a);
    container.innerHTML = `<div class="card">${picker(r)}<p class="small muted">Tô đáp án đúng số câu trong sách. Chọn “Chấm bài” khi làm xong. Phiếu được lưu riêng cho từng bài nhỏ.</p>
      <div class="sheet">${group.labels.map((q, i) => `<div class="srow ${state.graded && state.a[q] && !accepted(group,q).includes(state.a[q]) ? 'wrong' : ''}"><span class="qn">${esc(q)}</span>${[...group.choices].map(o => `<button class="bub ${state.a[q] === o ? 'on' : ''} ${state.graded && accepted(group,q).includes(o) ? 'answer-correct' : ''}" data-q="${esc(q)}" data-o="${o}" aria-label="Câu ${esc(q)}, đáp án ${o}" aria-pressed="${state.a[q] === o}">${o}</button>`).join('')}</div>`).join('')}</div>
      <div class="row book-actions"><button class="btn pri" id="gradeSheet">Chấm bài</button><button class="btn" id="clearStudySheet">Làm lại bài này</button><button class="btn sm" id="freeSheet">Phiếu tự do / phiếu cũ</button></div>
      <p id="sheetResult" role="status">${state.graded ? `Đúng ${result.correct}/${result.total} · Sai ${result.wrong} · Chưa trả lời ${result.blank}. Đáp án đúng được viền xanh.` : `Đã trả lời ${result.total - result.blank}/${result.total} câu.`}</p>
      ${state.graded ? `<p class="study-note">💡 ${esc(guide(r))}</p>${sourceButton(group)}` : ''}</div>`;
    $$('.bub', container).forEach(b => b.onclick = () => { const q = b.dataset.q; if (state.a[q] === b.dataset.o) delete state.a[q]; else state.a[q] = b.dataset.o; state.graded = false; Store.save(); sheet(container, r, onFreeform); });
    $('#gradeSheet', container).onclick = () => { state.graded = true; Store.save(); sheet(container, r, onFreeform); };
    $('#clearStudySheet', container).onclick = () => { if (!confirm('Xoá câu trả lời của bài nhỏ này để làm lại?')) return; state.a = {}; state.graded = false; Store.save(); sheet(container, r, onFreeform); };
    $('#freeSheet', container).onclick = onFreeform;
    bindPicker(container, r, () => sheet(container, r, onFreeform));
    if (state.graded) bindSource(container, group);
  }
  // Keep old lesson URLs and progress while replacing the single-track shortcut.
  ROADMAP.forEach(r => { const tracks = tracksFor(r); if (tracks.length) r.track = tracks[0].n; });
  return { tracksFor, groupsFor, groupFor, selectGroup, stateFor, guide, accepted, audioPanel, keyPane, sheet, grade, stop };
})();
