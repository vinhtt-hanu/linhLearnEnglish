import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const decks = [];
const context = vm.createContext({ window: {}, addDeck: deck => decks.push(deck) });
for (const file of ['data/flashcards.js', 'js/vocabulary.js']) {
  vm.runInContext(fs.readFileSync(root + file, 'utf8'), context, { filename: file });
}
const vocab = context.window.Vocabulary;
const cards = decks.flatMap(deck => deck.cards.map(([w, pos, vi, ex, meta]) => ({ w, pos, vi, ex, ...meta })));
const card = word => cards.find(c => c.w === word);
assert.equal(cards.length, 300);
for (const c of cards) {
  const example = vocab.example(c);
  assert.ok(example.target, `${c.w}: example must blank an actual complete word/phrase`);
  assert.ok(example.text.includes('_____'), c.w);
  assert.ok(vocab.check(c, example.target).ok, `${c.w}: example's inflection must be accepted`);
  for (const answer of vocab.answers(c)) {
    assert.ok(vocab.check(c, answer).ok, `${c.w}: ${answer}`);
    assert.ok(vocab.check(c, `  ${answer.toUpperCase()}  `).ok, c.w);
  }
  assert.equal(vocab.check(c, '').empty, true);
  assert.equal(vocab.check(c, 'zzzz unrelated answer').ok, false, c.w);
}

assert.equal(vocab.example(card('waiter / server')).text, 'Our _____ brought us some water.');
for (const word of ['waiter', 'server']) assert.ok(vocab.check(card('waiter / server'), word).ok);
assert.ok(!vocab.hint(card('waiter / server')).includes('15 ký tự'));
for (const word of ['bill', 'check']) assert.ok(vocab.check(card('bill / check'), word).ok);
assert.equal(vocab.example(card('main course')).text, 'The _____ was grilled salmon.');
assert.equal(vocab.check(card('main course'), 'main').ok, false, 'Require the whole phrase');
assert.ok(vocab.check(card('main course'), 'main courses').ok);
assert.match(vocab.check(card('main course'), 'main courses').formNote, /main course/);
assert.equal(vocab.check(card('main course'), 'main course').formNote, '');
for (const word of ['shelf', 'shelves']) assert.ok(vocab.check(card('shelf (shelves)'), word).ok);
assert.equal(vocab.example(card('shelf (shelves)')).text, 'A clerk is stocking the _____.');
assert.ok(vocab.check(card('résumé'), 'RESUME').ok);
assert.equal(vocab.example(card('résumé')).text, 'Please attach your _____ to the e-mail.');
assert.ok(vocab.check(card('full-time'), 'full time').ok);
assert.ok(vocab.check(card('cancel'), 'canceled').ok);
assert.equal(vocab.check(card('luggage'), 'luggages').ok, false, 'No guessed plural for uncountable nouns');
assert.equal(vocab.check(card('serve'), 'server').ok, false, 'Do not accept a different part of speech');
assert.equal(vocab.check(card('reserve'), 'reservation').ok, false);
assert.equal(vocab.check(card('main course'), 'main-coursework').ok, false);
assert.equal(vocab.example({ w: 'serve', ex: 'The server is serving us.' }).target, '', 'Do not hide unrelated stem matches');
console.log('PASS: 300 cards; complete clozes; aliases, explicit inflections, accents; reject unrelated words and incomplete phrases.');
