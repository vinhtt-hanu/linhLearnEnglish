/* Lộ trình bám theo mục lục sách (trang & track lấy từ Audioscript/Answer Key chính thức) */
(() => {
  const R = [
    // [section, title, page, track, [set ids]]
    ['Part 1 – Photographs', 'Try It Out', 13, 4, null, 1, 35],
    ['Part 1 – Photographs', 'Analyzing Distractors', 18, 0, null, null, 35],
    ['Part 1 – Photographs', 'Similar-sounding Words (Ex. A–C + Mini Test)', 22, 5, ['p1-sound'], 1, 35],
    ['Part 1 – Photographs', 'Incorrect Key Words (+ Mini Test)', 24, 8, ['p1-key'], 1, 35],
    ['Part 1 – Photographs', 'Incorrect Interpretations (+ Mini Test)', 26, 11, ['p1-interp'], 1, 35],
    ['Part 1 – Photographs', 'Steps to Success', 28, 0, null, 2, 35],
    ['Part 1 – Photographs', 'Review Test', 35, 17, null, 2, 35],
    ['Part 2 – Question-Response', 'Try It Out', 39, 18, null, 2, 36],
    ['Part 2 – Question-Response', 'Wh- Questions: What', 42, 20, ['p2-what'], 3, 36],
    ['Part 2 – Question-Response', 'When / Where', 43, 22, ['p2-whenwhere'], 3, 36],
    ['Part 2 – Question-Response', 'Who / Whose / Why / Which', 44, 24, ['p2-wwww'], 4, 36],
    ['Part 2 – Question-Response', 'How', 45, 26, ['p2-how'], 4, 37],
    ['Part 2 – Question-Response', 'Yes/No Questions', 47, 28, ['p2-yesno'], 5, 37],
    ['Part 2 – Question-Response', 'Choice Questions', 48, 30, ['p2-choice'], 5, 37],
    ['Part 2 – Question-Response', 'Tag Questions', 49, 32, ['p2-tag'], 6, 37],
    ['Part 2 – Question-Response', 'Negative Questions', 50, 34, ['p2-neg'], 6, 38],
    ['Part 2 – Question-Response', 'Embedded Questions', 51, 36, ['p2-embed'], 7, 38],
    ['Part 2 – Question-Response', 'Statements', 52, 38, ['p2-stmt'], 7, 38],
    ['Part 2 – Question-Response', 'Multiple Meanings / Similar Sounds / Homophones', 54, 39, ['p2-trap'], 8, 39],
    ['Part 2 – Question-Response', 'Steps to Success + Review Test', 57, 52, null, 9, 39],
    ['Part 3 – Short Conversations', 'Try It Out', 70, 57, null, 10, 40],
    ['Part 3 – Short Conversations', 'Listening for Main Ideas (Speakers, Topic, Activities, Location)', 73, 59, ['p3-main'], 11, 40],
    ['Part 3 – Short Conversations', 'Mini Test – Main Ideas', 77, 63, null, 12, 41],
    ['Part 3 – Short Conversations', 'Listening for Details (Time, Reasons, Plans, Offers, Suggestions, Opinions)', 80, 66, ['p3-detail'], 12, 41],
    ['Part 3 – Short Conversations', 'Mini Test – Details', 86, 72, null, 14, 42],
    ['Part 3 – Short Conversations', 'Making Inferences + Mini Test', 88, 74, ['p3-infer'], 14, 42],
    ['Part 3 – Short Conversations', 'Conversations Including a Graphic', 93, 77, ['p3-infer'], 15, 43],
    ['Part 3 – Short Conversations', 'Steps to Success + Review Test', 97, 84, null, 17, 43],
    ['Part 4 – Short Talks', 'Try It Out', 112, 87, null, 18, 44],
    ['Part 4 – Short Talks', 'Main Ideas (Speaker, Topic, Audience, Location, Purpose)', 115, 89, ['p4-main'], 18, 45],
    ['Part 4 – Short Talks', 'Mini Test – Main Ideas', 118, 94, null, 19, 45],
    ['Part 4 – Short Talks', 'Details (Numbers, Reasons, People/Places, Problems, Plans)', 121, 97, ['p4-detail'], 19, 45],
    ['Part 4 – Short Talks', 'Mini Test – Details', 126, 102, null, 20, 46],
    ['Part 4 – Short Talks', 'Inferences + Talks Including a Graphic', 128, 104, ['p4-infer'], 21, 46],
    ['Part 4 – Short Talks', 'Steps to Success + Review Test', 135, 113, null, 22, 47],
    ['Listening Comprehension Test', 'Part 1–4 (bài kiểm tra tổng hợp nghe)', 145, 114, null, 23, 48],
    ['Grammar', 'Word Choice (quantifiers)', 160, 0, ['g-quant'], null, 49],
    ['Grammar', 'Auxiliary Verbs', 162, 0, ['g-aux'], null, 50],
    ['Grammar', 'Comparatives and Superlatives', 164, 0, ['g-comp'], null, 50],
    ['Grammar', 'Subject-Verb Agreement', 166, 0, ['g-sva'], null, 50],
    ['Grammar', 'Pronouns', 168, 0, ['g-pron'], null, 50],
    ['Grammar', 'Verb Forms and Tenses', 170, 0, ['g-verb'], null, 50],
    ['Grammar', 'Gerunds and Infinitives', 172, 0, ['g-gerinf'], null, 50],
    ['Vocabulary', 'Word Forms', 176, 0, ['v-forms'], null, 50],
    ['Vocabulary', 'Words with Similar Meanings', 178, 0, ['v-similar'], null, 50],
    ['Vocabulary', 'Word Choice', 180, 0, ['v-choice'], null, 50],
    ['Vocabulary', 'Prepositions – Time and Place', 182, 0, ['v-prep'], null, 50],
    ['Vocabulary', 'Words that Look Alike', 184, 0, ['v-look'], null, 50],
    ['Vocabulary', 'Conjunctions', 186, 0, ['v-conj'], null, 51],
    ['Vocabulary', 'Phrasal Verbs', 188, 0, ['v-phrasal'], null, 51],
    ['Part 5 – Incomplete Sentences', 'Try It Out + Steps to Success', 191, 0, ['p5-a'], null, 51],
    ['Part 5 – Incomplete Sentences', 'Review Test', 200, 0, ['p5-b'], null, 51],
    ['Part 6 – Text Completion', 'Try It Out + Steps to Success', 204, 0, ['p6'], null, 51],
    ['Part 6 – Text Completion', 'Review Test', 214, 0, null, null, 52],
    ['Part 7 – Reading Comprehension', 'Try It Out', 224, 0, null, null, 52],
    ['Part 7 – Reading Comprehension', 'Reading for Main Ideas (+ Mini Test)', 234, 0, ['p7-single'], null, 52],
    ['Part 7 – Reading Comprehension', 'Reading for Details (+ Mini Test)', 240, 0, ['p7-single'], null, 53],
    ['Part 7 – Reading Comprehension', 'Making Inferences (+ Mini Test)', 246, 0, ['p7-single'], null, 53],
    ['Part 7 – Reading Comprehension', 'Double Passages + Triple Passages', 254, 0, ['p7-multi'], null, 54],
    ['Part 7 – Reading Comprehension', 'Steps to Success + Review Test', 268, 0, null, null, 55],
    ['Reading Test', 'Part 5–7 (bài kiểm tra tổng hợp đọc)', 296, 0, null, null, 56],
    ['Accents & Practice Tests', 'Các giọng Anh – Mỹ – Úc – Canada', 335, 0, null, 27, 58],
    ['Accents & Practice Tests', 'Practice Test 1 – Listening (Part 1–4)', 343, 137, null, 27, 58],
    ['Accents & Practice Tests', 'Practice Test 1 – Reading (Part 5–7)', 354, 0, null, null, 60],
    ['Accents & Practice Tests', 'Practice Test 2 – Listening (Part 1–4)', 383, 141, null, 31, 62],
    ['Accents & Practice Tests', 'Practice Test 2 – Reading (Part 5–7)', 394, 0, null, null, 64],
  ];
  R.forEach(([sec, title, page, track, sets, script, ans], i) => ROADMAP.push({ key: 'r' + i + '-' + page, sec, title, page, track, sets: sets || [], script, ans }));

  // Đối chiếu mục lục của bản scan 428 trang. Giữ nguyên key và chỉ số
  // của 66 mục cũ để các link và tiến độ đã lưu tiếp tục hoạt động.
  const corrections = { 20: 66, 21: 72, 23: 78, 25: 87, 26: 92,
    28: 110, 29: 114, 31: 119, 33: 127, 54: 219, 55: 233,
    56: 239, 57: 245, 58: 252, 61: 334 };
  Object.entries(corrections).forEach(([i, page]) => { ROADMAP[i].page = page; });
  ROADMAP[19].title = 'Steps to Success + Strategy Review';
  ROADMAP[27].title = 'Steps to Success + Strategy Review';
  ROADMAP[34].title = 'Steps to Success + Strategy Review';
  ROADMAP[58].title = 'Double Passages';
  ROADMAP[59].title = 'Steps to Success + Strategy Review';
  const extras = [
    ['Giới thiệu', 'Bìa, mục lục & Scope and Sequence', -3],
    ['Giới thiệu', 'Guide to the TOEIC Test', 7],
    ['Giới thiệu', 'About this Course', 8],
    ['Part 1 – Photographs', 'Listening Comprehension – Giới thiệu', 11],
    ['Part 1 – Photographs', 'Part 1 – Giới thiệu', 12],
    ['Part 1 – Photographs', 'Improve Your Performance', 17],
    ['Part 1 – Photographs', 'Strategy Review and Tips', 34],
    ['Part 2 – Question-Response', 'Part 2 – Giới thiệu', 38],
    ['Part 2 – Question-Response', 'Review Test', 64],
    ['Part 3 – Short Conversations', 'Part 3 – Giới thiệu', 65],
    ['Part 3 – Short Conversations', 'Review Test', 104],
    ['Part 4 – Short Talks', 'Part 4 – Giới thiệu', 109],
    ['Part 4 – Short Talks', 'Review Test', 142],
    ['Grammar', 'Reading & Grammar – Giới thiệu', 158],
    ['Vocabulary', 'Vocabulary – Giới thiệu', 175],
    ['Part 5 – Incomplete Sentences', 'Part 5 – Giới thiệu', 190],
    ['Part 6 – Text Completion', 'Part 6 – Giới thiệu', 203],
    ['Part 7 – Reading Comprehension', 'Part 7 – Giới thiệu', 218],
    ['Part 7 – Reading Comprehension', 'Triple Passages', 260],
    ['Part 7 – Reading Comprehension', 'Review Test', 275],
    ['Phụ lục', 'Appendices – Giới thiệu', 324],
    ['Phụ lục', 'Answer Sheets and Score Conversion Chart', 325],
    ['Phụ lục', 'Essential Vocabulary', 329],
    ['Accents & Practice Tests', 'Tips on Taking the TOEIC Test', 338],
    ['Accents & Practice Tests', 'Practice Tests – Giới thiệu', 341],
    ['Accents & Practice Tests', 'Practice Test 2 – Giới thiệu', 382]
  ];
  extras.forEach(([sec, title, page]) => ROADMAP.push({
    key: 'book-' + page, sec, title, page, track: 0, sets: []
  }));
  // Review Tests đã được tách khỏi Steps to Success.
  [[19, 64], [27, 104], [34, 142]].forEach(([index, page]) => {
    const original = ROADMAP[index], review = ROADMAP.find(r => r.page === page);
    Object.assign(review, { track: original.track, script: original.script, ans: original.ans });
    original.track = 0;
  });
  const ordered = [...ROADMAP].sort((a, b) => a.page - b.page);
  ordered.forEach((r, i) => {
    r.endPage = ordered[i + 1] ? ordered[i + 1].page - 1 : 424;
    r.pdfStart = r.page + 4;
    r.pdfEnd = r.endPage + 4;
  });
  window.BOOK_ORDER = ordered;
})();
