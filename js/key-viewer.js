/* Render the publisher's original PDF in the browser, without republishing it. */
window.KeyViewer = (() => {
  const scriptUrl = document.currentScript.src;
  let library;
  const documents = new Map();
  async function getDocument(url) {
    if (!library) library = import(new URL('../vendor/pdfjs/pdf.min.mjs', scriptUrl).href).then(lib => {
      lib.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdfjs/pdf.worker.min.mjs', scriptUrl).href;
      return lib;
    }).catch(error => { library = null; throw error; });
    const lib = await library;
    if (!documents.has(url)) {
      const promise = lib.getDocument({ url, disableAutoFetch: true, disableStream: true, rangeChunkSize: 262144 }).promise;
      documents.set(url, promise);
      promise.catch(() => documents.delete(url));
    }
    return documents.get(url);
  }
  function show(container, pages, title) {
    pages = [...new Set(pages)].filter(n => Number.isInteger(n) && n >= 1 && n <= BOOK_STUDY.keyPageCount).sort((a, b) => a - b);
    if (!pages.length) return;
    let index = 0, generation = 0;
    container.innerHTML = `<div class="card key-source"><h3>${esc(title)}</h3>
      <div class="row"><button class="btn sm" data-prev aria-label="Trang tài liệu trước">◀</button>
        <label>Trang tài liệu <select data-page>${pages.map((page, i) => `<option value="${i}">${page}</option>`).join('')}</select></label>
        <button class="btn sm" data-next aria-label="Trang tài liệu sau">▶</button>
        <a class="btn sm" data-source target="_blank" rel="noopener">Mở tài liệu gốc</a></div>
      <p data-status class="small muted" role="status">Đang tải tài liệu của nhà phát hành…</p>
      <div class="viewer key-canvas"><canvas aria-label="${esc(title)}"></canvas></div>
      <button class="btn sm hide" data-retry>Thử tải lại</button></div>`;
    const prev = $('[data-prev]', container), next = $('[data-next]', container), select = $('[data-page]', container);
    async function render() {
      const request = ++generation, pageNumber = pages[index];
      prev.disabled = index === 0; next.disabled = index === pages.length - 1; select.value = index;
      $('[data-source]', container).href = `${BOOK_STUDY.keyInlineUrl}#page=${pageNumber}`;
      const status = $('[data-status]', container), retry = $('[data-retry]', container);
      status.textContent = 'Đang tải trang ' + pageNumber + ' từ tài liệu gốc…'; retry.classList.add('hide');
      const canvas = $('canvas', container);
      canvas.hidden = true;
      try {
        const pdf = await getDocument(BOOK_STUDY.keyRawUrl);
        if (request !== generation || !container.isConnected) return;
        const page = await pdf.getPage(pageNumber);
        if (request !== generation || !container.isConnected) return;
        // Render into a fresh canvas so rapid navigation never draws two pages on one canvas.
        const fresh = document.createElement('canvas'), viewport = page.getViewport({ scale: 2.2 });
        fresh.width = Math.ceil(viewport.width); fresh.height = Math.ceil(viewport.height);
        fresh.setAttribute('aria-label', title + ' · Trang ' + pageNumber);
        await page.render({ canvasContext: fresh.getContext('2d'), viewport }).promise;
        if (request !== generation || !container.isConnected) return;
        $('canvas', container).replaceWith(fresh);
        status.textContent = 'Trang ' + pageNumber + ' · Audioscript & Answer Key · Nhân Trí Việt';
      } catch (error) {
        if (request !== generation || !container.isConnected) return;
        status.textContent = 'Chưa tải được tài liệu trực tuyến. Bạn có thể thử lại, mở tài liệu gốc hoặc chọn PDF đáp án trên máy.';
        retry.classList.remove('hide');
      }
    }
    prev.onclick = () => { index = Math.max(0, index - 1); render(); };
    next.onclick = () => { index = Math.min(pages.length - 1, index + 1); render(); };
    select.onchange = () => { index = +select.value; render(); };
    $('[data-retry]', container).onclick = render;
    render();
  }
  return { show };
})();
