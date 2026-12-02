import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import vm from 'node:vm';
const root = new URL('../', import.meta.url);
const data = JSON.parse(readFileSync(new URL('data/book-study.json', root), 'utf8'));
const context = {window:null,ROADMAP:[]};context.window=context;vm.createContext(context);
vm.runInContext(readFileSync(new URL('data/roadmap.js',root),'utf8'),context);
assert.equal(data.tracks.length,144);
for(const entry of [...data.tracks,...data.groups]){
 assert.equal(context.ROADMAP.filter(r=>entry.bookPage>=r.page&&entry.bookPage<=r.endPage).length,1,'Ambiguous lesson: '+(entry.id||entry.n));
}
for(const [i,track] of data.tracks.entries()){
 assert.equal(track.n,i+1);
 assert.ok(track.url.endsWith('/'+String(i+1).padStart(3,'0')+'-PTTT-Introductory-Course.mp3'));
 assert.ok(track.scriptPages?.length||track.bookScriptPage);
 for(const page of track.scriptPages||[])assert.ok(page>=2&&page<=35);
}
for(const group of data.groups){
 assert.equal(group.labels.length,group.answers.length);
 assert.equal(new Set(group.labels).size,group.labels.length,'Duplicate numbering: '+group.id);
 assert.ok([...group.answers].every(a=>group.choices.includes(a)));
 for(const page of group.keyPages)assert.ok(page>=36&&page<=66);
 const lesson=context.ROADMAP.find(r=>group.bookPage>=r.page&&group.bookPage<=r.endPage);
 assert.ok(group.workPages.length);
 for(const page of group.workPages){
  assert.ok(page>=lesson.page&&page<=lesson.endPage,'Exercise page outside lesson: '+group.id);
  assert.ok(existsSync(new URL('assets/book/pages/'+String(page+4).padStart(3,'0')+'.webp',root)));
 }
}
const groupsAt = page => data.groups.filter(g=>g.bookPage===page);
assert.equal(groupsAt(13)[0].answers,'DADBAC');
assert.equal(groupsAt(161)[0].answers,'CBABDCBABD');
// Full tests must have continuous, original numbering with no omitted questions.
for(const [first,last,start,end] of [[145,154,1,100],[296,304,101,200],[343,351,1,100],[354,362,101,200],[383,391,1,100],[394,402,101,200]]){
 const labels=data.groups.filter(g=>g.bookPage>=first&&g.bookPage<=last).flatMap(g=>g.labels).map(Number);
 assert.deepEqual(labels,Array.from({length:end-start+1},(_,i)=>start+i),`Incomplete test ${first}–${last}`);
}
assert.equal(data.tracks[0].bookPage,13);
assert.equal(data.tracks[113].bookPage,145);
const generated=readFileSync(new URL('data/book-study.js',root),'utf8');
const parsed={window:{}};vm.createContext(parsed);vm.runInContext(generated,parsed);
assert.equal(JSON.stringify(parsed.window.BOOK_STUDY),JSON.stringify(data),'Regenerate data/book-study.js');
context.BOOK_STUDY=data;context.document={addEventListener(){}};context.addEventListener=()=>{};
vm.runInContext(readFileSync(new URL('js/book-study.js',root),'utf8'),context);
vm.runInContext(readFileSync(new URL('js/book-workspace.js',root),'utf8'),context);
const sample=groupsAt(13)[0], score=context.BookWorkspace.score(sample,{'1':'D','2':'B'});
assert.equal(score.correct,1);assert.equal(score.wrong,1);assert.equal(score.blank,4);assert.equal(score.points,1.7);
const review=context.BookWorkspace.score(sample,{'1':'D','2':'A'},['2','3']);
assert.equal(review.total,2);assert.equal(review.correct,1);assert.equal(review.blank,1);assert.equal(review.points,5);
assert.equal(context.BookWorkspace.score(groupsAt(173)[0],{'8':'C'},['8']).correct,1);
vm.runInContext(readFileSync(new URL('data/book-notes.js',root),'utf8'),context);
for(const page of [161,163,165,167,169,171,173])assert.equal(context.BOOK_NOTES[page].length,10);
console.log(`PASS: ${data.tracks.length} tracks, ${data.groups.length} answer groups, complete tests, source pages and generated data.`);
