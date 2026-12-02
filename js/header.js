/* Keep navigation visible; switch once between full and compact sizes. */
(() => {
  const header = document.querySelector('.topbar');
  const nav = document.querySelector('#nav');
  const root = document.documentElement;
  let compact = false, pending = false;

  function update() {
    pending = false;
    const y = Math.max(0, window.scrollY);
    const next = nav.classList.contains('open') ? false : y > 120 ? true : y < 24 ? false : compact;
    if (next === compact) return;
    compact = next;
    header.classList.toggle('is-compact', compact);
    root.classList.toggle('header-compact', compact);
  }
  function schedule() {
    if (!pending) { pending = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('hashchange', schedule);
  window.addEventListener('resize', schedule);
  document.querySelector('#menuBtn').addEventListener('click', schedule);
  update();
})();
