/* Public Disney Princess artwork. Original URLs and credits: assets/disney/sources.json. */
(() => {
  const portraits = {
    belle: 'Belle', ariel: 'Ariel', rapunzel: 'Rapunzel',
    cinderella: 'Cinderella', mulan: 'Mulan', tiana: 'Tiana'
  };
  IMG.character = (name, eager = false) => `<img class="char disney-art" src="assets/disney/${name}.webp" alt="${portraits[name]} — Disney Princess" width="640" height="640" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
  IMG.cast = Object.fromEntries(Object.keys(portraits).map(name => [name, IMG.character(name)]));
  IMG.hero = '<img class="hero-img disney-art" src="assets/disney/princess-world.webp" alt="Tiana, Rapunzel, Moana, Ariel, Belle và Mulan trong thế giới Disney Princess" width="1440" height="617" fetchpriority="high" decoding="async">';
  IMG.pony = name => `<img class="pony-art" src="assets/pony/${name}.webp" alt="${name === 'pinkie' ? 'Pinkie Pie' : 'Twilight Sparkle'} — My Little Pony" width="${name === 'pinkie' ? 393 : 323}" height="${name === 'pinkie' ? 476 : 439}" decoding="async">`;
  IMG.christmasScene = `<div class="christmas-stage" aria-label="Rapunzel, Cinderella và pony trang trí Giáng sinh">
    <div class="stage-orbit" aria-hidden="true"></div>
    <span class="hanging-bauble bauble-pink festive-motion" aria-hidden="true"></span><span class="hanging-bauble bauble-gold festive-motion" aria-hidden="true"></span>
    <span class="stage-star star-one festive-motion" aria-hidden="true">✦</span><span class="stage-star star-two festive-motion" aria-hidden="true">✧</span><span class="stage-star star-three festive-motion" aria-hidden="true">✦</span>
    <div class="character-sticker sticker-rapunzel festive-motion"><span class="santa-hat" aria-hidden="true"></span>${IMG.character('rapunzel', true)}<span class="character-name">Rapunzel</span></div>
    <div class="character-sticker sticker-cinderella festive-motion"><span class="santa-hat" aria-hidden="true"></span>${IMG.character('cinderella', true)}<span class="character-name">Cinderella</span></div>
    <div class="stage-pony pony-pinkie festive-motion">${IMG.pony('pinkie')}</div><div class="stage-pony pony-twilight festive-motion">${IMG.pony('twilight')}</div>
    <span class="stage-tree festive-motion" aria-hidden="true">🎄</span><span class="stage-gift festive-motion" aria-hidden="true">🎁</span>
    <div class="stage-snow" aria-hidden="true">${Array.from({length:12},(_,i)=>`<i class="festive-motion" style="--x:${(i*37)%100}%;--delay:-${i*1.2}s;--duration:${7+i%5}s">❄</i>`).join('')}</div>
    <div class="snowbank" aria-hidden="true"></div>
  </div>`;
  const paths = {
    book: '<path d="M12 6c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v15"/>',
    headphones: '<path d="M4 14v-3a8 8 0 0 1 16 0v3M4 13H3v7h5v-7H4Zm16 0h1v7h-5v-7h4Z"/>',
    cards: '<rect x="7" y="3" width="13" height="17" rx="3"/><path d="M4 7v12a4 4 0 0 0 4 4M11 9h5m-5 4h3"/>',
    sparkles: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Zm8-2v4m-2-2h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
    crown: '<path d="m3 6 4.5 4L12 3l4.5 7L21 6l-2 13H5L3 6Zm2 9h14"/>',
    chart: '<path d="M5 20V10m7 10V4m7 16v-7M3 21h18"/>',
    play: '<path d="m9 5 11 7-11 7V5Z"/>',
    heart: '<path d="M20 5c-2-2-5-2-8 1C9 3 6 3 4 5c-3 3-1 7 8 15 9-8 11-12 8-15Z"/>'
  };
  IMG.icon = name => `<svg class="ui-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.sparkles}</svg>`;
})();
