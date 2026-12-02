/* Theme "Lâu đài Giáng sinh": công chúa & pony là nhân vật TỰ THIẾT KẾ cho web này (SVG thuần). */
(() => {
  let uid = 0;
  /* Công chúa: gown, hair, skin, braid (tóc tết dài), accent (khăn/nơ) */
  function princess(o = {}) {
    const id = 'pr' + (uid++);
    const g = o.gown || '#f48fb1', g2 = o.gown2 || '#f8bbd0', h = o.hair || '#f6c945', s = o.skin || '#ffe0c7', a = o.accent || '#d32f2f';
    const braid = o.braid ? Array.from({ length: 7 }, (_, i) => `<ellipse cx="${80 + (i % 2 ? 3 : -2)}" cy="${60 + i * 12}" rx="7" ry="8" fill="${h}" stroke="#e0a800" stroke-width=".8"/>`).join('') + `<circle cx="80" cy="146" r="4" fill="${a}"/>` : '';
    return `<svg viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" class="char" role="img" aria-label="Công chúa">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g2}"/><stop offset="1" stop-color="${g}"/></linearGradient></defs>
      ${o.braid ? '' : `<path d="M38 40 Q36 85 30 98 L90 98 Q84 85 82 40Z" fill="${h}"/>`}
      <path d="M60 72 L18 154 Q60 164 102 154Z" fill="url(#${id})"/>
      <path d="M30 140 Q60 150 90 140" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
      <rect x="47" y="60" width="26" height="22" rx="8" fill="${g}"/>
      <circle cx="44" cy="66" r="8" fill="${g2}"/><circle cx="76" cy="66" r="8" fill="${g2}"/>
      <path d="M44 72 Q40 90 50 96" stroke="${s}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M76 72 Q80 90 70 96" stroke="${s}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M48 58 Q60 66 72 58 L70 63 Q60 70 50 63Z" fill="${a}"/>
      <rect x="55" y="50" width="10" height="10" fill="${s}"/>
      <circle cx="60" cy="40" r="17" fill="${s}"/>
      <path d="M43 40 Q42 20 60 20 Q78 20 77 40 Q72 28 60 28 Q48 28 43 40Z" fill="${h}"/>
      ${braid}
      <circle cx="54" cy="41" r="2.2" fill="#3b2a4a"/><circle cx="66" cy="41" r="2.2" fill="#3b2a4a"/>
      <circle cx="54.7" cy="40.3" r=".7" fill="#fff"/><circle cx="66.7" cy="40.3" r=".7" fill="#fff"/>
      <circle cx="50" cy="47" r="3" fill="#ff9eb5" opacity=".7"/><circle cx="70" cy="47" r="3" fill="#ff9eb5" opacity=".7"/>
      <path d="M56 49 Q60 52 64 49" stroke="#c2185b" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M48 22 L51 12 L55 19 L60 9 L65 19 L69 12 L72 22Z" fill="#ffd54f" stroke="#f9a825" stroke-width="1"/>
      <circle cx="60" cy="14" r="2" fill="${a}"/>
      ${o.holly ? `<g transform="translate(70 92)"><ellipse cx="-4" cy="0" rx="5" ry="2.5" fill="#2e7d32" transform="rotate(-25)"/><ellipse cx="4" cy="0" rx="5" ry="2.5" fill="#2e7d32" transform="rotate(25)"/><circle cx="0" cy="1" r="2.2" fill="#d32f2f"/></g>` : ''}
    </svg>`;
  }
  /* Pony: body, mane, horn (kỳ lân), hat (mũ Noel) */
  function pony(o = {}) {
    const b = o.body || '#fde4f2', m = o.mane || '#b39ddb', m2 = o.mane2 || '#81d4fa';
    return `<svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg" class="char" role="img" aria-label="Pony">
      <path d="M28 62 Q4 60 10 92 Q18 78 30 76Z" fill="${m}"/><path d="M26 70 Q10 76 14 96 Q22 84 32 80Z" fill="${m2}"/>
      <rect x="40" y="76" width="10" height="34" rx="5" fill="${b}" stroke="#e8c3d8"/><rect x="58" y="78" width="10" height="32" rx="5" fill="${b}" stroke="#e8c3d8"/>
      <rect x="78" y="78" width="10" height="32" rx="5" fill="${b}" stroke="#e8c3d8"/><rect x="94" y="76" width="10" height="34" rx="5" fill="${b}" stroke="#e8c3d8"/>
      <rect x="40" y="104" width="10" height="6" rx="2" fill="#a1887f"/><rect x="58" y="104" width="10" height="6" rx="2" fill="#a1887f"/><rect x="78" y="104" width="10" height="6" rx="2" fill="#a1887f"/><rect x="94" y="104" width="10" height="6" rx="2" fill="#a1887f"/>
      <ellipse cx="70" cy="72" rx="40" ry="20" fill="${b}" stroke="#e8c3d8"/>
      <path d="M94 66 Q100 40 108 30 L122 44 Q112 58 108 72Z" fill="${b}" stroke="#e8c3d8"/>
      <ellipse cx="114" cy="40" rx="16" ry="14" fill="${b}" stroke="#e8c3d8"/>
      <ellipse cx="124" cy="46" rx="9" ry="7" fill="#fbcfe8"/><circle cx="127" cy="45" r="1.3" fill="#8d6e63"/>
      <path d="M104 26 L102 12 L112 22Z" fill="${b}" stroke="#e8c3d8"/>
      ${o.horn ? '<path d="M114 25 L120 4 L121 26Z" fill="#ffe082" stroke="#f9a825"/>' : ''}
      <path d="M100 24 Q84 30 90 50 Q78 44 82 62 Q94 52 98 44 Q104 34 112 28Z" fill="${m}"/><path d="M104 26 Q92 36 96 52 Q102 40 110 32Z" fill="${m2}"/>
      <ellipse cx="114" cy="38" rx="4.5" ry="5.5" fill="#4a3060"/><circle cx="115.5" cy="36" r="1.6" fill="#fff"/>
      <path d="M108 32 L106 29 M111 31 L110 28" stroke="#4a3060" stroke-width="1.2"/>
      <circle cx="110" cy="47" r="3.5" fill="#ff9eb5" opacity=".6"/>
      ${o.hat === false ? '' : '<path d="M100 22 Q112 -6 132 12 Q122 10 120 22Z" fill="#d32f2f"/><rect x="98" y="19" width="26" height="7" rx="3.5" fill="#fff"/><circle cx="133" cy="13" r="5" fill="#fff"/>'}
      <path d="M52 60 Q60 54 66 62" stroke="#f48fb1" stroke-width="0" fill="none"/>
      ${o.star ? `<path d="M64 66 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1Z" fill="#ffd54f"/>` : ''}
    </svg>`;
  }
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="0" width="12" height="14" fill="#795548"/><path d="M0 -70 L-30 -30 L-18 -30 L-38 0 L38 0 L18 -30 L30 -30Z" fill="#2e7d32"/>
    <circle cx="-14" cy="-14" r="3.5" fill="#e53935"/><circle cx="12" cy="-22" r="3.5" fill="#fdd835"/><circle cx="-6" cy="-40" r="3" fill="#42a5f5"/><circle cx="20" cy="-6" r="3.5" fill="#ab47bc"/><circle cx="4" cy="-8" r="3" fill="#fdd835"/>
    <path d="M0 -82 l4 8 9 1 -6.5 6 2 9 -8.5 -4.5 -8.5 4.5 2 -9 -6.5 -6 9 -1Z" fill="#ffd54f"/></g>`;
  const castle = (x, y) => `<g transform="translate(${x} ${y})" opacity=".95">
    <rect x="-60" y="-60" width="120" height="60" fill="#f3e5f5"/><rect x="-80" y="-90" width="28" height="90" fill="#ede7f6"/><rect x="52" y="-90" width="28" height="90" fill="#ede7f6"/><rect x="-16" y="-110" width="32" height="50" fill="#f3e5f5"/>
    <path d="M-84 -90 L-66 -128 L-48 -90Z" fill="#ec407a"/><path d="M48 -90 L66 -128 L84 -90Z" fill="#ec407a"/><path d="M-20 -110 L0 -150 L20 -110Z" fill="#ab47bc"/>
    <path d="M-84 -92 L-48 -92 M48 -92 L84 -92" stroke="#fff" stroke-width="4"/>
    <path d="M-12 0 L-12 -24 Q0 -38 12 -24 L12 0Z" fill="#8e24aa"/><rect x="-72" y="-70" width="12" height="16" rx="6" fill="#ffe082"/><rect x="60" y="-70" width="12" height="16" rx="6" fill="#ffe082"/><rect x="-6" y="-96" width="12" height="16" rx="6" fill="#ffe082"/>
    <path d="M-60 -60 h120" stroke="#fff" stroke-width="5"/></g>`;
  const flakes = n => Array.from({ length: n }, (_, i) => `<circle cx="${(i * 73) % 360}" cy="${(i * 41) % 150}" r="${1.5 + (i % 3)}" fill="#fff" opacity=".9"/>`).join('');
  const embed = (svg, x, y, w) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" `);

  IMG.princess = princess;
  IMG.pony = pony;
  IMG.cast = {
    rose: princess({ gown: '#ec407a', gown2: '#f8bbd0', hair: '#f6c945', braid: true, holly: true }),
    snow: princess({ gown: '#42a5f5', gown2: '#e3f2fd', hair: '#b5532c', accent: '#b0bec5', holly: true }),
    gold: princess({ gown: '#43a047', gown2: '#c8e6c9', hair: '#f6c945', accent: '#d32f2f', holly: true }),
    plum: princess({ gown: '#8e24aa', gown2: '#e1bee7', hair: '#212121', skin: '#c68e6a', accent: '#fdd835' }),
    ponyPink: pony({ body: '#fde4f2', mane: '#ba68c8', mane2: '#81d4fa', horn: true }),
    ponyBlue: pony({ body: '#e3f2fd', mane: '#f06292', mane2: '#ffd54f', star: true }),
    ponyMint: pony({ body: '#e8f5e9', mane: '#ff8a65', mane2: '#ce93d8', horn: true, star: true })
  };
  IMG.hero = `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" class="hero-img" role="img" aria-label="Lâu đài Giáng sinh">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7e57c2"/><stop offset="1" stop-color="#f8bbd0"/></linearGradient></defs>
    <rect width="360" height="240" rx="18" fill="url(#sky)"/>
    <circle cx="300" cy="44" r="20" fill="#fff8e1"/><circle cx="292" cy="38" r="20" fill="url(#sky)" opacity=".0"/>
    ${flakes(28)}
    ${castle(190, 190)}
    <path d="M0 190 Q90 170 180 188 T360 182 L360 240 L0 240Z" fill="#fff"/>
    ${tree(318, 200, .8)}
    ${embed(IMG.cast.rose, 18, 78, 110)}
    ${embed(IMG.cast.ponyPink, 222, 132, 118)}
    <text x="120" y="70" font-size="18">❄️</text><text x="250" y="110" font-size="16">✨</text></svg>`;
})();
