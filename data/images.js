/* Hình minh hoạ SVG tự vẽ (không cần file ảnh, nhẹ, không lo bản quyền) */
window.IMG = (() => {
  const W = 320, H = 200;
  const wrap = (inner, bg = '#dbeafe') => `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="scene" role="img"><rect width="${W}" height="${H}" fill="${bg}"/>${inner}</svg>`;
  /* person: x = centre, b = feet line. o: shirt, pants, skin, hair, fem, armL/armR: [dx,dy] hand offset from shoulder, kneel */
  function person(x, b, o = {}) {
    const s = o.skin || '#f2c9a0', sh = o.shirt || '#3b82f6', pa = o.pants || '#334155', hr = o.hair || '#3f2a1d';
    const k = o.kneel ? 28 : 0, top = b - 112 + k;
    const aL = o.armL || [-6, 40], aR = o.armR || [6, 40];
    let g = '';
    // legs
    if (o.kneel) g += `<rect x="${x - 11}" y="${b - 26}" width="34" height="10" rx="4" fill="${pa}"/><rect x="${x - 11}" y="${b - 50 + k - 26}" width="10" height="${30}" rx="4" fill="${pa}"/>`;
    else if (o.skirt) g += `<path d="M${x - 13} ${b - 52} L${x + 13} ${b - 52} L${x + 17} ${b - 28} L${x - 17} ${b - 28}Z" fill="${pa}"/><rect x="${x - 8}" y="${b - 28}" width="5" height="28" fill="${s}"/><rect x="${x + 3}" y="${b - 28}" width="5" height="28" fill="${s}"/>`;
    else g += `<rect x="${x - 11}" y="${b - 52}" width="10" height="52" rx="3" fill="${pa}"/><rect x="${x + 1}" y="${b - 52}" width="10" height="52" rx="3" fill="${pa}"/>`;
    // body
    g += `<rect x="${x - 14}" y="${top + 26}" width="28" height="${o.kneel ? 36 : 40}" rx="7" fill="${sh}"/>`;
    // arms
    const sy = top + 32;
    g += `<line x1="${x - 12}" y1="${sy}" x2="${x - 12 + aL[0]}" y2="${sy + aL[1]}" stroke="${sh}" stroke-width="8" stroke-linecap="round"/><circle cx="${x - 12 + aL[0]}" cy="${sy + aL[1]}" r="4" fill="${s}"/>`;
    g += `<line x1="${x + 12}" y1="${sy}" x2="${x + 12 + aR[0]}" y2="${sy + aR[1]}" stroke="${sh}" stroke-width="8" stroke-linecap="round"/><circle cx="${x + 12 + aR[0]}" cy="${sy + aR[1]}" r="4" fill="${s}"/>`;
    // head
    if (o.fem) g += `<path d="M${x - 14} ${top + 12} Q${x} ${top - 12} ${x + 14} ${top + 12} L${x + 14} ${top + (o.short ? 16 : 30)} L${x - 14} ${top + (o.short ? 16 : 30)}Z" fill="${hr}"/>`;
    g += `<circle cx="${x}" cy="${top + 12}" r="12" fill="${s}"/>`;
    g += o.fem ? `<path d="M${x - 12} ${top + 9} Q${x} ${top - 6} ${x + 12} ${top + 9} Q${x} ${top + 2} ${x - 12} ${top + 9}Z" fill="${hr}"/>` : `<path d="M${x - 12} ${top + 10} Q${x} ${top - 8} ${x + 12} ${top + 10} Q${x} ${top + 3} ${x - 12} ${top + 10}Z" fill="${hr}"/>`;
    if (o.cap) g += `<path d="M${x - 13} ${top + 6} Q${x} ${top - 8} ${x + 13} ${top + 6}Z" fill="${o.cap}"/><rect x="${x - 2}" y="${top + 3}" width="20" height="4" rx="2" fill="${o.cap}"/>`;
    return g;
  }
  const tree = (x, b, s = 1) => `<rect x="${x - 5 * s}" y="${b - 40 * s}" width="${10 * s}" height="${40 * s}" fill="#8b5a2b"/><circle cx="${x}" cy="${b - 55 * s}" r="${26 * s}" fill="#4ade80"/><circle cx="${x - 14 * s}" cy="${b - 44 * s}" r="${16 * s}" fill="#22c55e"/>`;
  const S = {};

  S.coffee = wrap(`
    <rect y="0" width="320" height="200" fill="#fef3c7"/><rect x="0" y="150" width="320" height="50" fill="#e5d3b3"/>
    <rect x="150" y="110" width="170" height="40" fill="#a16207"/><rect x="150" y="104" width="170" height="8" fill="#ca8a04"/>
    <rect x="270" y="60" width="38" height="46" rx="4" fill="#334155"/><rect x="278" y="70" width="22" height="10" fill="#94a3b8"/>
    <rect x="30" y="30" width="70" height="50" fill="#bae6fd" stroke="#fff" stroke-width="4"/>
    ${person(120, 196, { shirt: '#16a34a', armR: [40, 6] })}
    <path d="M168 120 l16 0 l-2 -14 l-12 0z" fill="#475569"/><path d="M184 108 q8 2 4 10" stroke="#475569" fill="none" stroke-width="3"/>
    <path d="M176 124 q2 10 0 14" stroke="#7c2d12" stroke-width="3" fill="none"/>
    <rect x="168" y="138" width="16" height="12" rx="2" fill="#fff" stroke="#94a3b8"/>`, '#fef3c7');

  S.walking = wrap(`
    <rect y="130" width="320" height="70" fill="#86efac"/><path d="M0 175 Q160 140 320 168 L320 190 Q160 160 0 200Z" fill="#d6d3d1"/>
    ${tree(40, 135, 1.1)}${tree(280, 130, 1.2)}${tree(230, 125, .7)}
    <circle cx="270" cy="35" r="18" fill="#fde047"/>
    ${person(140, 178, { fem: true, shirt: '#ec4899', pants: '#1e3a8a', armL: [-10, 34], armR: [8, 36] })}
    ${person(185, 176, { fem: true, short: true, shirt: '#f97316', pants: '#475569', armL: [-8, 36], armR: [10, 34], hair: '#111' })}`, '#bfdbfe');

  S.lamp = wrap(`
    <rect y="0" width="320" height="200" fill="#ede9fe"/><rect y="160" width="320" height="40" fill="#c4b5fd"/>
    <ellipse cx="160" cy="112" rx="70" ry="10" fill="#92400e"/><rect x="155" y="116" width="10" height="46" fill="#78350f"/><rect x="130" y="158" width="60" height="6" rx="3" fill="#78350f"/>
    <rect x="156" y="70" width="6" height="38" fill="#475569"/><path d="M135 72 L183 72 L172 42 L146 42Z" fill="#facc15"/>
    <ellipse cx="159" cy="104" rx="14" ry="4" fill="#475569"/>
    <path d="M162 104 Q200 120 205 160 Q210 175 260 178" stroke="#111" stroke-width="2.5" fill="none"/>
    <rect x="258" y="170" width="16" height="14" rx="2" fill="#e2e8f0" stroke="#64748b"/>
    <path d="M120 72 L105 60 M198 72 L213 60 M159 36 L159 22" stroke="#fde047" stroke-width="3"/>`, '#ede9fe');

  S.watering = wrap(`
    <rect y="130" width="320" height="70" fill="#4ade80"/>
    <rect x="200" y="50" width="110" height="82" fill="#fca5a5"/><path d="M190 52 L255 10 L320 52Z" fill="#b91c1c"/><rect x="240" y="92" width="24" height="40" fill="#7c2d12"/><rect x="212" y="66" width="20" height="18" fill="#bae6fd"/>
    ${person(110, 184, { fem: true, shirt: '#a855f7', pants: '#1e293b', armR: [28, 8], armL: [-4, 38] })}
    <path d="M150 112 q30 -10 50 30" stroke="#38bdf8" stroke-width="3" fill="none" stroke-dasharray="4 4"/><path d="M150 112 q34 -4 58 36" stroke="#38bdf8" stroke-width="2" fill="none" stroke-dasharray="3 5"/>
    <path d="M60 196 Q90 150 150 112" stroke="#16a34a" stroke-width="4" fill="none"/>`, '#bfdbfe');

  S.tire = wrap(`
    <rect y="150" width="320" height="50" fill="#94a3b8"/><rect y="0" width="320" height="150" fill="#e2e8f0"/>
    <path d="M110 80 L250 80 L285 110 L290 150 L105 150Z" fill="#f8fafc" stroke="#64748b" stroke-width="2"/><path d="M250 84 L278 110 L250 110Z" fill="#bae6fd"/>
    <circle cx="150" cy="152" r="17" fill="#1e293b"/><circle cx="150" cy="152" r="7" fill="#94a3b8"/>
    <circle cx="254" cy="152" r="17" fill="#1e293b"/><circle cx="254" cy="152" r="7" fill="#94a3b8"/>
    <circle cx="70" cy="178" r="17" fill="#1e293b"/><circle cx="70" cy="178" r="7" fill="#64748b"/>
    ${person(100, 196, { shirt: '#ea580c', pants: '#1e40af', kneel: true, armR: [30, 14], armL: [-20, 18], cap: '#1e40af' })}`, '#e2e8f0');

  S.train = wrap(`
    <rect y="0" width="320" height="200" fill="#cbd5e1"/><rect y="70" width="320" height="10" fill="#475569"/>
    <rect y="140" width="320" height="60" fill="#9ca3af"/><rect y="138" width="320" height="6" fill="#fde047"/>
    <rect x="0" y="112" width="320" height="4" fill="#334155"/><rect x="0" y="124" width="320" height="4" fill="#334155"/>
    ${Array.from({ length: 22 }, (_, i) => `<line x1="${i * 15 + 4}" y1="${10 + (i % 3) * 18}" x2="${i * 15 - 2}" y2="${26 + (i % 3) * 18}" stroke="#3b82f6" stroke-width="2"/>`).join('')}
    <rect x="60" y="160" width="150" height="8" rx="3" fill="#7c2d12"/><rect x="70" y="168" width="6" height="24" fill="#57534e"/><rect x="194" y="168" width="6" height="24" fill="#57534e"/>
    ${person(95, 196, { shirt: '#0ea5e9', pants: '#1f2937', kneel: true, armL: [-2, 24], armR: [2, 24] })}
    ${person(170, 196, { fem: true, shirt: '#db2777', pants: '#1f2937', kneel: true, armL: [-2, 24], armR: [2, 24] })}
    <rect x="250" y="88" width="50" height="24" rx="3" fill="#1e293b"/><text x="275" y="104" fill="#fde047" font-size="10" text-anchor="middle" font-family="monospace">TRAIN 8:15</text>`, '#cbd5e1');

  /* Hero & module icons */
  S.hero = `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" class="hero-img" role="img" aria-label="Học TOEIC">
    <circle cx="300" cy="50" r="34" fill="#fde68a"/><circle cx="60" cy="40" r="10" fill="#c7d2fe"/><circle cx="330" cy="170" r="14" fill="#bbf7d0"/>
    <rect x="40" y="150" width="280" height="12" rx="4" fill="#a16207"/><rect x="60" y="162" width="10" height="50" fill="#92400e"/><rect x="290" y="162" width="10" height="50" fill="#92400e"/>
    <rect x="190" y="92" width="96" height="58" rx="6" fill="#1e293b"/><rect x="196" y="98" width="84" height="44" rx="3" fill="#60a5fa"/><text x="238" y="126" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="system-ui">TOEIC</text><rect x="180" y="148" width="116" height="5" rx="2" fill="#334155"/>
    <path d="M70 150 L70 128 L130 122 L170 128 L170 150Z" fill="#fff" stroke="#2563eb" stroke-width="2"/><line x1="120" y1="124" x2="120" y2="150" stroke="#2563eb" stroke-width="2"/>
    <path d="M78 132 h34 M78 138 h30 M128 132 h34 M128 138 h28" stroke="#93c5fd" stroke-width="2"/>
    ${person(130, 150, { fem: true, shirt: '#f43f5e', pants: '#1e293b', armL: [-14, 16], armR: [30, 18] }).replace(/(<rect x="[\d.-]+" y="[\d.-]+" width="10" height="52"[^>]*>){2}/, '')}
    <text x="40" y="96" font-size="28">🎧</text><text x="300" y="120" font-size="26">✏️</text><text x="160" y="40" font-size="26">⭐</text></svg>`;
  return S;
})();
