/* Decorative motion is independent of the router and can be paused at any time. */
(() => {
  const snow = document.querySelector('#snowfield');
  const lights = document.querySelector('#christmasLights');
  const toggle = document.querySelector('#effectsToggle');
  const label = document.querySelector('#effectsLabel');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  snow.innerHTML = Array.from({ length: 26 }, (_, i) =>
    `<i class="snowflake festive-motion" style="--x:${(i * 43) % 100}%;--size:${10 + i % 4 * 5}px;--delay:-${i * 1.7}s;--duration:${13 + i % 6 * 3}s;--drift:${i % 2 ? 36 : -36}px">${i % 3 ? '❄' : '•'}</i>`).join('');
  lights.innerHTML = Array.from({ length: 30 }, (_, i) =>
    `<i class="light-bulb festive-motion" style="--delay:-${i % 4 * .7}s"></i>`).join('');

  let enabled = Store.get().settings.festiveEffects ?? !reduced.matches;
  function render() {
    document.body.dataset.effects = enabled ? 'on' : 'off';
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.setAttribute('aria-label', enabled ? 'Tắt hiệu ứng Giáng sinh' : 'Bật hiệu ứng Giáng sinh');
    label.textContent = `Hiệu ứng: ${enabled ? 'Bật' : 'Tắt'}`;
  }
  toggle.onclick = () => {
    enabled = !enabled;
    Store.get().settings.festiveEffects = enabled;
    Store.save(); render();
  };
  reduced.addEventListener?.('change', () => {
    if (Store.get().settings.festiveEffects === undefined) { enabled = !reduced.matches; render(); }
  });
  render();
})();
