/* Shared vocabulary rules. Forms are authored with each card, never guessed by stems. */
window.Vocabulary = (() => {
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[‐‑–—-]/g, ' ').replace(/[’‘]/g, "'")
    .replace(/^[\s.,!?;:"“”]+|[\s.,!?;:"“”]+$/g, '').replace(/\s+/g, ' ').trim();
  const unique = values => [...new Map(values.filter(Boolean).map(v => [normalize(v), v])).values()];
  function terms(card) {
    return unique(card.w.split(/\s*\/\s*|[()]/).map(w => w.trim()));
  }
  function answers(card) { return unique([...terms(card), ...(card.forms || [])]); }
  function example(card) {
    // Match complete phrases, including every alias and explicitly authored inflection.
    const candidates = unique([card.exampleTerm, ...answers(card)]).sort((a, b) => b.length - a.length);
    const pattern = candidates.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    if (!pattern || !card.ex) return { text: card.ex || '', target: '' };
    const re = new RegExp('(?<![\\p{L}\\p{N}])(?:' + pattern + ')(?![\\p{L}\\p{N}])', 'giu');
    const matches = [...card.ex.matchAll(re)];
    return { text: card.ex.replace(re, '_____'), target: matches[0]?.[0] || '' };
  }
  function check(card, input) {
    const value = normalize(input);
    const accepted = answers(card);
    const match = accepted.find(w => normalize(w) === value);
    const ok = Boolean(value && match);
    const target = example(card).target;
    // A vocabulary recall exercise accepts listed forms; teach the sentence's grammar separately.
    const formNote = ok && target && normalize(match) !== normalize(target) &&
      (!terms(card).some(w => normalize(w) === normalize(match)) ||
       !terms(card).some(w => normalize(w) === normalize(target)))
      ? `Câu ví dụ dùng dạng “${target}”.` : '';
    return { ok, empty: !value, formNote };
  }
  function hint(card) {
    const choices = terms(card).map(w => `“${w[0]}”, ${w.length} ký tự`).join(' hoặc ');
    return `Gợi ý từ gốc: bắt đầu bằng ${choices} (tính cả khoảng trắng và dấu nối).`;
  }
  return { normalize, terms, answers, example, check, hint };
})();
