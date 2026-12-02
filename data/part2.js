/* PART 1 (kỹ năng nhận diện bẫy) & PART 2 (Question–Response). Câu hỏi tự soạn; giọng đọc bằng Text-to-Speech. */

/* ---------- PART 1: mô tả ảnh bằng lời (tiếng Việt), nghe 4 câu tiếng Anh ---------- */
addSet({ id: 'p1-sound', group: 'p1', title: 'Bẫy từ phát âm gần giống', book: '22–23',
tips: `<p>Không có ảnh thật nên trang mô tả bức ảnh bằng tiếng Việt; bạn <b>nghe 4 câu</b> và chọn câu đúng. Mục tiêu: luyện tai phân biệt các cặp âm hay gài bẫy:</p>
<ul><li>copy / coffee · walk / work · cable / table · lamp / ramp · rain / train · glass / grass · sink / think · tire / tired · fan / van · sheet / seat · lock / rock / look</li></ul>
<p>Mẹo: câu sai thường <b>chứa từ nghe giống</b> với một đồ vật có trong ảnh, nhưng nghĩa hoàn toàn khác.</p>`,
items: [
Q('Một người đàn ông đang rót cà phê vào cốc trong phòng nghỉ của văn phòng.', 'He\'s making a copy.|He\'s pouring some coffee.|He\'s putting on a cap.|He\'s cutting a cup of paper.', 'B', 'Đúng: “pouring some coffee” (đang rót cà phê). Bẫy âm: *copy* nghe giống *coffee*, *cap* nghe giống *cup*.'),
Q('Hai người phụ nữ đang đi bộ trên vỉa hè cạnh một công viên.', 'They\'re working in the park.|They\'re walking along a path.|They\'re talking on the phone.|They\'re parking a car.', 'B', 'Đúng: “walking along a path”. Bẫy: *working* ≈ *walking*, *parking* ≈ *park*.'),
Q('Một chiếc bàn tròn nhỏ có đặt một chiếc đèn bàn; dây điện chạy xuống sàn.', 'There\'s a lamp on the table.|There\'s a ramp next to the table.|A cable is tied to the chair.|The lamb is under the table.', 'A', 'Đúng: “a lamp on the table”. Bẫy: *ramp* (dốc) và *lamb* (cừu non) nghe giống *lamp*; có dây cáp (cable) nhưng không buộc vào ghế.'),
Q('Một người phụ nữ đang tưới nước cho bãi cỏ trước nhà.', 'She\'s watering the grass.|She\'s filling a glass.|She\'s washing the glasses.|She\'s crossing the road.', 'A', 'Đúng: “watering the grass”. Bẫy: *glass/glasses* nghe giống *grass*; *crossing* gần âm với *grass*.'),
Q('Một người thợ đang thay lốp cho chiếc xe tải nhỏ (van) trong gara.', 'He\'s turning on a fan.|He\'s changing a tire on a van.|He looks very tired.|He\'s driving a fan to work.', 'B', 'Đúng: “changing a tire on a van”. Bẫy: *fan* ≈ *van*, *tired* ≈ *tire*.'),
Q('Hành khách đang ngồi trên ghế ở sân ga chờ tàu; trời đang mưa.', 'People are waiting for a train.|They\'re training for a race.|It\'s raining inside the station.|They\'re sitting on the rain.', 'A', 'Đúng: “waiting for a train”. Bẫy: *training* lặp âm *train*; *raining inside* sai sự thật (mưa ở ngoài).'),
] });

addSet({ id: 'p1-key', group: 'p1', title: 'Bẫy từ khoá sai (đúng người – sai hành động/đồ vật)', book: '24–25',
tips: `<p>Câu sai thường <b>đúng một phần</b>: đúng người nhưng sai hành động, đúng hành động nhưng sai đồ vật, sai vị trí. Hãy kiểm tra <b>mọi từ khoá</b> trong câu: chủ ngữ – động từ – tân ngữ – vị trí.</p>`,
items: [
Q('Một người phụ nữ tóc ngắn, mặc áo vest và quần âu, đang đứng cạnh máy in, cầm một xấp giấy.', 'She\'s wearing a skirt.|She\'s holding some papers.|She\'s sitting at the printer.|She has long hair.', 'B', 'Đúng: “holding some papers”. Các câu sai có từ khoá sai: *skirt* (cô mặc quần), *sitting* (cô đứng), *long hair* (tóc ngắn).'),
Q('Một người đàn ông ngồi một mình ở bàn trong quán cà phê, đọc báo; trên bàn có một tách cà phê.', 'He\'s reading a newspaper.|He\'s drinking with a friend.|The cup is on the floor.|He\'s writing a letter.', 'A', 'Đúng: “reading a newspaper”. Sai: *with a friend* (anh ngồi một mình), *on the floor* (tách ở trên bàn), *writing* (anh đang đọc).'),
Q('Ba người đang họp quanh bàn; một người đứng chỉ vào biểu đồ trên màn hình.', 'Everyone is sitting down.|A woman is turning off the screen.|Someone is pointing at a chart.|They are leaving the room.', 'C', 'Đúng: “pointing at a chart”. Sai: *Everyone is sitting* (có một người đứng), *turning off the screen*, *leaving the room* (họ đang họp).'),
Q('Một chiếc xe đạp dựng tựa vào tường gạch; giỏ xe trống.', 'A bicycle is leaning against a wall.|A man is riding a bicycle.|The basket is full of flowers.|The bicycle is lying on the ground.', 'A', 'Đúng: “leaning against a wall” (dựng tựa vào tường). Sai: không có người đạp, giỏ trống, xe không nằm dưới đất.'),
Q('Một nhân viên siêu thị đang xếp hộp ngũ cốc lên kệ.', 'She\'s stocking the shelves.|She\'s paying at the counter.|She\'s pushing a shopping cart.|The shelves are empty.', 'A', 'Đúng: “stocking the shelves” (xếp hàng lên kệ). *stock* là từ rất hay gặp trong Part 1. Các câu khác sai hành động hoặc sai trạng thái kệ.'),
Q('Một đầu bếp đang thái rau trên thớt trong bếp nhà hàng.', 'The chef is washing the dishes.|The chef is cutting vegetables.|The chef is serving customers.|The vegetables are in the refrigerator.', 'B', 'Đúng: “cutting vegetables”. Sai hành động: *washing dishes*, *serving customers*; sai vị trí: rau đang ở trên thớt.'),
] });

addSet({ id: 'p1-interp', group: 'p1', title: 'Bẫy diễn giải sai & suy đoán vô căn cứ', book: '26–27',
tips: `<ul><li><b>False account</b>: mô tả trái với những gì có trong ảnh.</li>
<li><b>Unsupported assumption</b>: điều có thể đúng nhưng <b>không nhìn thấy được</b> – cảm xúc, ý định, việc đã/sắp xảy ra (<i>They've just returned from vacation; He's about to leave; She's happy with…</i>).</li>
<li><b>is being + V3</b> chỉ đúng khi có người đang làm; <b>has been + V3 / is + V3</b> mô tả trạng thái.</li></ul>`,
items: [
Q('Một người đàn ông đứng cạnh xe đẩy hành lý chất 3 vali ở sảnh sân bay.', 'He\'s just come back from vacation.|The suitcases are very heavy.|There is luggage on a cart.|He\'s about to board a plane.', 'C', 'Đúng: “There is luggage on a cart” – thấy được. Các câu còn lại là **suy đoán**: không biết anh vừa đi nghỉ về, vali nặng hay sắp lên máy bay.'),
Q('Một phòng họp trống; ghế được xếp ngay ngắn quanh bàn dài.', 'The chairs are being arranged.|The chairs have been arranged around a table.|People are having a meeting.|A man is cleaning the table.', 'B', 'Đúng: “have been arranged” – trạng thái đã xếp xong. *are being arranged* cần có người đang xếp; phòng trống nên không có cuộc họp hay người lau bàn.'),
Q('Một người phụ nữ đang đứng trước máy bán hàng tự động, tay cầm một chai nước.', 'She\'s thirsty after exercising.|She\'s holding a bottle.|She\'s repairing the machine.|She\'s going to drink some juice.', 'B', 'Đúng: “holding a bottle”. *thirsty after exercising* và *going to drink juice* là suy đoán; *repairing the machine* là mô tả sai.'),
Q('Một con thuyền nhỏ neo ở bến; mặt hồ phẳng lặng, không có người.', 'A boat is tied up at a dock.|People are swimming in the lake.|The boat is sailing across the lake.|Fishermen are about to leave.', 'A', 'Đúng: “tied up at a dock” (neo tại bến). Không có người bơi, thuyền không chạy; *about to leave* là suy đoán.'),
Q('Công nhân đội mũ bảo hộ đang sơn bức tường của một toà nhà.', 'The wall is being painted.|The building has been demolished.|The workers are taking a break.|The paint has already dried.', 'A', 'Đúng: “The wall is being painted” – bị động tiếp diễn khi **có người đang làm**. Các câu khác sai sự thật hoặc không thể biết (sơn đã khô?).'),
Q('Một người đàn ông mặc vest đang nhìn đồng hồ đeo tay trên sân ga.', 'He\'s late for an important meeting.|He\'s checking the time.|He\'s buying a new watch.|He\'s annoyed with the train.', 'B', 'Đúng: “checking the time”. *late for a meeting*, *annoyed* là suy đoán cảm xúc/lý do; *buying a watch* là sai.'),
] });

/* ---------- PART 2 ---------- */
const P2TIP = (extra) => `<p>Nghe câu hỏi + 3 câu trả lời (không in trong đề thi). Chiến lược chung: <b>nghe kỹ từ để hỏi</b>, loại phương án <b>lặp từ</b>, <b>gần âm</b>, hoặc <b>trả lời một câu hỏi khác</b>.</p>${extra}`;

addSet({ id: 'p2-what', group: 'p2', title: 'Questions with What', book: '42',
tips: P2TIP(`<ul><li><b>What time</b> → giờ; <b>What kind/type</b> → loại; <b>What do you think of…</b> → ý kiến; <b>What … for?</b> → mục đích; <b>What's wrong/the problem</b> → vấn đề.</li><li>Nghe kỹ danh từ sau <i>What</i>: What <u>color</u>, What <u>size</u>, What <u>floor</u>…</li></ul>`),
items: [
Q('What time does the workshop begin?', 'In the main conference room.|At nine thirty.|Yes, it was very useful.', 'B', '*What time* hỏi giờ → “At nine thirty.” Câu “In the main conference room” trả lời *Where*; “Yes…” không trả lời câu hỏi Wh-.'),
Q('What did you think of the new menu?', 'I\'d like the chicken, please.|The dishes are much healthier now.|I think it\'s on the table.', 'B', 'Hỏi **ý kiến** → “The dishes are much healthier now.” Bẫy: lặp từ *think* và nói về món ăn nhưng không phải ý kiến.'),
Q('What\'s the problem with the printer?', 'It\'s out of toner.|I printed twenty copies.|The printer next to the window.', 'A', 'Hỏi **vấn đề** → “It\'s out of toner” (hết mực). Hai câu kia lặp *printer/printed*.'),
Q('What floor is the accounting department on?', 'The account is closed.|It\'s on the seventh.|Yes, the floor is wet.', 'B', '*What floor* → tầng mấy → “the seventh”. Bẫy: *account* gần âm với *accounting*; lặp từ *floor*.'),
Q('What kind of car did you rent?', 'Just a small one.|For three days.|At the airport.', 'A', '*What kind* hỏi loại → “Just a small one.” Hai câu kia trả lời *How long* và *Where*.'),
Q('What is the new intern\'s name?', 'He started on Monday.|I\'m not sure — ask Linda.|Yes, he\'s new.', 'B', 'Câu trả lời **gián tiếp** “Tôi không chắc – hỏi Linda” là đáp án đúng rất phổ biến trong Part 2.'),
] });

addSet({ id: 'p2-whenwhere', group: 'p2', title: 'Questions with When / Where', book: '43',
tips: P2TIP(`<ul><li><b>When</b> → thời điểm: <i>tomorrow, next week, in an hour, not until…, after lunch, as soon as…</i></li><li><b>Where</b> → nơi chốn: <i>in…, on…, next to…, at…</i>, hoặc người (Ask Tom / Ms. Kim has it).</li><li>Bẫy kinh điển: nghe nhầm <b>When ↔ Where</b> – tập trung vào từ đầu tiên!</li></ul>`),
items: [
Q('When will the new software be installed?', 'On all the computers.|Sometime next week.|It was very expensive.', 'B', '*When* → thời gian → “Sometime next week.” “On all the computers” trả lời *Where*.'),
Q('Where can I find the extra paper?', 'In the cabinet by the copier.|At three o\'clock.|Yes, I found it.', 'A', '*Where* → nơi chốn → “In the cabinet by the copier.”'),
Q('When is the report due?', 'It\'s on your desk.|Not until Friday.|I\'ll do it.', 'B', '“Not until Friday” = mãi tới thứ Sáu – cách nói thời gian hay gặp.'),
Q('Where did you put the client\'s file?', 'Mr. Park has it.|Yes, I put it there.|Last Monday.', 'A', 'Trả lời *Where* bằng **người đang giữ** (“Mr. Park has it.”) – kiểu đáp án gián tiếp.'),
Q('When did you last update the website?', 'The site is very popular.|About two weeks ago.|In the IT department.', 'B', '*When* (quá khứ) → “About two weeks ago.” Câu “site” gần âm *website*.'),
Q('Where is the nearest pharmacy?', 'There\'s one across the street.|I\'ll take two tablets.|Near the end of the day.', 'A', '“There\'s one across the street.” Bẫy: *near/nearest* lặp âm; *tablets* liên tưởng tới nhà thuốc.'),
] });

addSet({ id: 'p2-wwww', group: 'p2', title: 'Questions with Who / Whose / Why / Which', book: '44',
tips: P2TIP(`<ul><li><b>Who</b> → tên người, chức danh, phòng ban, công ty (<i>The sales team, Someone from IT</i>).</li><li><b>Whose</b> → của ai (<i>It's Tom's, Mine</i>). Bẫy: <i>Whose</i> ≈ <i>Who's</i>.</li><li><b>Why</b> → lý do; đáp án có thể không có <i>because</i> (<i>To meet a client, The roads were icy</i>). <b>Why don't we…?</b> là lời đề nghị → đáp <i>Good idea / Sure</i>.</li><li><b>Which</b> → lựa chọn cụ thể (<i>The blue one, The one on the left</i>).</li></ul>`),
items: [
Q('Who is in charge of the training program?', 'Ms. Alvarez from Human Resources.|It\'s free of charge.|Next Tuesday.', 'A', '*Who* → người → “Ms. Alvarez from Human Resources.” Bẫy: *charge* lặp lại trong “free of charge”.'),
Q('Why was the flight delayed?', 'Because of the fog.|Gate 12.|Yes, by two hours.', 'A', '*Why* → lý do → “Because of the fog.”'),
Q('Whose umbrella is this?', 'It\'s raining.|I think it\'s Kevin\'s.|Who\'s coming?', 'B', '*Whose* → của ai → “Kevin\'s”. Bẫy: *Who\'s* đồng âm với *Whose*; *raining* liên tưởng tới ô.'),
Q('Which hotel did you stay at in Seoul?', 'The one near the station.|For four nights.|Yes, it was nice.', 'A', '*Which* → lựa chọn cụ thể → “The one near the station.”'),
Q('Why don\'t we order some pizza for lunch?', 'Because I was hungry.|That sounds great.|In the order form.', 'B', '*Why don\'t we…?* là **lời đề nghị**, không hỏi lý do → “That sounds great.” Bẫy: trả lời bằng *Because* và lặp từ *order*.'),
Q('Who will replace Mr. Davis when he retires?', 'They haven\'t decided yet.|He\'s tired.|At the end of the year.', 'A', 'Đáp án gián tiếp “Chưa quyết định” rất hay đúng. Bẫy âm: *tired* ≈ *retires*.'),
] });

addSet({ id: 'p2-how', group: 'p2', title: 'Questions with How', book: '45',
tips: P2TIP(`<ul><li><b>How</b> → cách thức/phương tiện (<i>By bus</i>); <b>How was…?</b> → nhận xét.</li><li><b>How long</b> → khoảng thời gian; <b>How often</b> → tần suất; <b>How far</b> → khoảng cách; <b>How much</b> → giá/lượng; <b>How many</b> → số lượng; <b>How soon</b> → bao lâu nữa.</li><li><b>How about…? / How would you like…?</b> → đề nghị/hỏi ý muốn.</li></ul>`),
items: [
Q('How do you usually get to work?', 'I take the subway.|About forty minutes.|At eight o\'clock.', 'A', '*How* → phương tiện → “I take the subway.” “About forty minutes” trả lời *How long*.'),
Q('How long will the renovation take?', 'Around three months.|It\'s very long.|By the construction company.', 'A', '*How long* → khoảng thời gian → “Around three months.” Bẫy: lặp *long*.'),
Q('How often do you check your e-mail?', 'Several times a day.|Yes, I checked it.|On my phone.', 'A', '*How often* → tần suất → “Several times a day.”'),
Q('How much does the express delivery cost?', 'Twenty dollars extra.|Very quickly.|Two packages.', 'A', '*How much* → giá → “Twenty dollars extra.” “Two packages” trả lời *How many*.'),
Q('How was your business trip to Singapore?', 'Next month.|It went really well.|By plane.', 'B', '*How was…?* hỏi **nhận xét** → “It went really well.”'),
Q('How many people signed up for the seminar?', 'Over fifty so far.|Sign here, please.|It starts at ten.', 'A', '*How many* → số lượng → “Over fifty so far.” Bẫy: *sign* lặp âm *signed*.'),
] });

addSet({ id: 'p2-yesno', group: 'p2', title: 'Yes/No Questions', book: '47',
tips: P2TIP(`<ul><li>Câu hỏi bắt đầu bằng <i>Do/Does/Did/Is/Are/Have/Can/Will…</i>.</li><li>Đáp án có thể là Yes/No + thông tin, hoặc <b>không có Yes/No</b>: <i>I think so / Not yet / Probably / It's been cancelled</i>.</li><li>Phương án có Yes/No nhưng thông tin sau đó không khớp → sai.</li></ul>`),
items: [
Q('Did you send the invoice to the client?', 'Yes, this morning.|The client is here.|No, it\'s invisible.', 'A', '“Yes, this morning.” Bẫy: lặp *client*; *invisible* gần âm *invoice*.'),
Q('Is the cafeteria open on weekends?', 'Only on Saturdays.|Yes, I opened it.|I\'ll have a sandwich.', 'A', 'Trả lời không có Yes/No nhưng đúng nghĩa: “Only on Saturdays.” “Yes, I opened it” lặp từ *open* nhưng sai nghĩa.'),
Q('Have you finished the budget proposal?', 'Not yet, but almost.|It\'s a good budget.|I propose a toast.', 'A', '“Not yet” = chưa. Bẫy: lặp *budget*, gần âm *propose/proposal*.'),
Q('Can you help me move these boxes?', 'Sure, where do they go?|The movie was long.|Yes, they\'re boxes.', 'A', 'Lời nhờ → “Sure, where do they go?” Bẫy: *movie* ≈ *move*; lặp *boxes*.'),
Q('Will Ms. Chen be attending the conference?', 'I believe so.|It\'s at the convention center.|She attended college in Boston.', 'A', '“I believe so” = tôi nghĩ là có. Bẫy lặp *attend*.'),
Q('Do you know if the bank is still open?', 'It closes at five.|I don\'t have an account.|Yes, I know him.', 'A', 'Trả lời gián tiếp “Nó đóng cửa lúc 5 giờ”. “Yes, I know him” trả lời sai đối tượng.'),
] });

addSet({ id: 'p2-choice', group: 'p2', title: 'Choice Questions (A or B?)', book: '48',
tips: P2TIP(`<ul><li>Câu hỏi có <b>or</b>: chọn một, cả hai (<i>Both</i>), không cái nào (<i>Neither, actually…</i>), hoặc để người kia chọn (<i>Either is fine / I don't mind / Whichever you prefer</i>).</li><li><b>Gần như không bao giờ trả lời Yes/No.</b></li></ul>`),
items: [
Q('Would you like tea or coffee?', 'Yes, please.|Coffee, please.|It\'s too hot.', 'B', 'Câu hỏi lựa chọn → chọn một: “Coffee, please.” “Yes, please” sai vì không phải câu Yes/No.'),
Q('Should we meet in the morning or after lunch?', 'Either is fine with me.|I had a sandwich.|Yes, let\'s meet.', 'A', '“Either is fine” (cái nào cũng được) – đáp án rất hay gặp. Bẫy: *sandwich* liên tưởng tới *lunch*.'),
Q('Are you taking the train or driving to the conference?', 'I\'m getting a ride with Paul.|The train station.|No, I can\'t.', 'A', 'Đáp án thứ ba: đi nhờ xe Paul. Bẫy: lặp *train*.'),
Q('Do you want the report printed or sent by e-mail?', 'E-mail is easier.|Yes, I do.|The printer is broken.', 'A', 'Chọn một trong hai: “E-mail is easier.” Bẫy: *printer* ≈ *printed*.'),
Q('Is the meeting today or tomorrow?', 'It was postponed to Friday.|Yes, it is.|In Room 3.', 'A', 'Đáp án "không cái nào" – họp hoãn đến thứ Sáu.'),
Q('Should I pay by cash or credit card?', 'Whichever you prefer.|It\'s a nice card.|Yes, you should.', 'A', '“Whichever you prefer” = tuỳ bạn.'),
] });

addSet({ id: 'p2-tag', group: 'p2', title: 'Tag Questions (…, isn\'t it?)', book: '49',
tips: P2TIP(`<ul><li>Câu hỏi đuôi (<i>…, isn't it? / …, didn't you?</i>) dùng để xác nhận thông tin. Trả lời như câu Yes/No bình thường, dựa vào <b>sự thật</b>.</li><li>Tập trung vào <b>mệnh đề chính</b>, không phải phần đuôi.</li></ul>`),
items: [
Q('The store opens at nine, doesn\'t it?', 'Yes, every day except Sunday.|I bought nine.|Please open it.', 'A', 'Xác nhận giờ mở cửa → “Yes, every day except Sunday.” Bẫy: lặp *nine*, *open*.'),
Q('You\'ve met Mr. Tanaka before, haven\'t you?', 'Yes, at last year\'s conference.|The meeting is over.|He\'s from Osaka.', 'A', '“Yes, at last year\'s conference.” *meeting* gần âm *met*; câu về Osaka không trả lời.'),
Q('This bus goes to the airport, doesn\'t it?', 'No, you need the number 12.|I go there often.|The airport is new.', 'A', 'Trả lời No + thông tin hữu ích → đúng.'),
Q('The deadline isn\'t until next week, is it?', 'Actually, it\'s this Friday.|A long line.|No, I\'m not weak.', 'A', '“Actually, it\'s this Friday” – đính chính. Bẫy âm: *line/deadline*, *weak/week*.'),
Q('Ms. Ortiz is leading the workshop, isn\'t she?', 'That\'s what I heard.|She\'s leaving at five.|The shop is closed.', 'A', '“That\'s what I heard” = tôi nghe nói vậy. Bẫy: *leaving* ≈ *leading*, *shop* ≈ *workshop*.'),
Q('You didn\'t lock the storage room, did you?', 'I\'m afraid I forgot.|Store it there.|It\'s a large room.', 'A', '“I\'m afraid I forgot” = tôi e là đã quên (khoá). Bẫy: *store* ≈ *storage*, lặp *room*.'),
] });

addSet({ id: 'p2-neg', group: 'p2', title: 'Negative Questions (Isn\'t…? Didn\'t…?)', book: '50',
tips: P2TIP(`<ul><li>Câu hỏi phủ định (<i>Aren't you…? Didn't she…? Shouldn't we…?</i>) thường thể hiện sự ngạc nhiên hoặc mong được xác nhận.</li><li>Trả lời theo <b>sự thật</b>: đúng là có → Yes; không có → No. Không bị "đảo" như tiếng Việt.</li></ul>`),
items: [
Q('Isn\'t Mr. Wilson supposed to be here today?', 'He called in sick.|Yes, he\'s supposed.|It\'s a nice day.', 'A', 'Giải thích lý do vắng mặt → “He called in sick.” (gọi báo ốm).'),
Q('Didn\'t you order more envelopes last week?', 'Yes, they should arrive tomorrow.|In alphabetical order.|No, I\'m not weak.', 'A', 'Bẫy đa nghĩa: *order* (đặt hàng / thứ tự). Bẫy âm *weak/week*.'),
Q('Shouldn\'t we leave for the airport now?', 'Let me just get my coat.|The flight was smooth.|Yes, we left it.', 'A', 'Đồng ý gián tiếp: “Để tôi lấy áo khoác đã.”'),
Q('Aren\'t you going to the company picnic?', 'I have to work that day.|The pictures are nice.|Yes, the park.', 'A', 'Giải thích lý do không đi. Bẫy âm: *pictures* ≈ *picnic*.'),
Q('Haven\'t the new chairs been delivered yet?', 'They\'re coming this afternoon.|Please have a seat.|Yes, he is the chair.', 'A', '“They\'re coming this afternoon.” Bẫy liên tưởng *seat*, đa nghĩa *chair* (chủ tịch).'),
Q('Wasn\'t the presentation scheduled for 2 p.m.?', 'It was moved to 3.|A nice present.|Yes, too.', 'A', 'Đính chính thời gian → đúng. Bẫy: *present* ≈ *presentation*.'),
] });

addSet({ id: 'p2-embed', group: 'p2', title: 'Embedded Questions (Do you know where…?)', book: '51',
tips: P2TIP(`<ul><li>Câu hỏi lồng: <i>Do you know where… / Can you tell me when… / I wonder who…</i>. Bản chất là câu hỏi Wh- ở phần sau → nghe <b>từ để hỏi bên trong</b>.</li><li>Đáp án có thể bắt đầu bằng Yes/No hoặc đi thẳng vào thông tin.</li></ul>`),
items: [
Q('Do you know where the staff meeting is?', 'In the conference room on the third floor.|Yes, I know him.|At ten o\'clock.', 'A', 'Câu hỏi lồng *where* → nơi chốn. “At ten o\'clock” trả lời *when*.'),
Q('Can you tell me when the next train leaves?', 'In about fifteen minutes.|Platform 4.|I\'ll tell him.', 'A', 'Câu hỏi lồng *when* → thời gian. “Platform 4” trả lời *where*.'),
Q('Do you know who will be the new manager?', 'It hasn\'t been announced yet.|The manager\'s office.|Yes, it\'s new.', 'A', 'Câu trả lời gián tiếp "chưa được công bố" – rất hay đúng.'),
Q('Could you tell me how to get to the museum?', 'Go straight and turn left at the bank.|It\'s a modern museum.|Yes, I got it.', 'A', 'Hỏi **cách** đến → chỉ đường.'),
Q('I wonder why the store is closed today.', 'It\'s a national holiday.|At 6 p.m.|Close the door, please.', 'A', 'Lý do → “It\'s a national holiday.” Bẫy: *close* (đóng cửa – động từ).'),
Q('Do you know how much the tickets cost?', 'About thirty dollars each.|Two tickets, please.|Yes, I know.', 'A', '*how much* → giá. “Yes, I know” không đưa thông tin – sai.'),
] });

addSet({ id: 'p2-stmt', group: 'p2', title: 'Statements (câu trần thuật)', book: '52–53',
tips: P2TIP(`<ul><li>Không có câu hỏi – người nói thông báo, than phiền, đề nghị. Chọn phản hồi <b>tự nhiên nhất</b> trong hội thoại.</li><li>Ví dụ: “The printer's jammed again.” → “I'll call the technician.” / “I'll be working late tonight.” → “Don't forget to lock up.”</li><li>Dạng khó nhất của Part 2 – luyện bằng cách tự hỏi: <i>Người kia muốn gì khi nói câu này?</i></li></ul>`),
items: [
Q('I can\'t find my security badge anywhere.', 'Did you check your car?|It\'s a secure building.|Yes, I found it.', 'A', 'Phản hồi tự nhiên: gợi ý tìm trong xe. Bẫy: *secure* ≈ *security*; *found* lặp *find*.'),
Q('The air conditioner in my office isn\'t working.', 'I\'ll let maintenance know.|It\'s very cool.|She works in this office.', 'A', 'Than phiền về hỏng hóc → báo bộ phận bảo trì.'),
Q('We\'re running low on printer paper.', 'I\'ll order some more today.|He runs every morning.|The print is too small.', 'A', 'Thông báo sắp hết giấy → đặt thêm. Bẫy: *runs*, *print*.'),
Q('The new restaurant downtown is getting great reviews.', 'Let\'s try it this weekend.|I reviewed the report.|Downstairs, on the left.', 'A', 'Phản hồi tự nhiên: rủ đi ăn thử. Bẫy: *reviewed*, *downstairs* ≈ *downtown*.'),
Q('I\'ll be out of the office tomorrow.', 'Who should I contact while you\'re away?|The office is on Main Street.|I was out yesterday.', 'A', 'Hỏi người liên hệ thay khi vắng – hợp lý nhất.'),
Q('Ms. Lee\'s flight has been cancelled.', 'Then she\'ll have to reschedule the meeting.|The flight attendant was helpful.|Cancel my order.', 'A', 'Hệ quả hợp lý: phải dời cuộc họp. Hai câu kia lặp *flight*, *cancel*.'),
] });

addSet({ id: 'p2-trap', group: 'p2', title: 'Bẫy: từ đa nghĩa, gần âm, đồng âm', book: '54–56',
tips: P2TIP(`<ul><li><b>Đa nghĩa</b>: <i>check</i> (kiểm tra / séc / hoá đơn), <i>book</i> (sách / đặt), <i>change</i> (thay đổi / tiền thừa), <i>fine</i> (ổn / tiền phạt), <i>park</i> (công viên / đỗ xe), <i>present</i> (quà / trình bày / hiện tại), <i>order</i> (đặt hàng / thứ tự / ra lệnh).</li><li><b>Gần âm</b>: <i>copy/coffee, meeting/seating, called/cold, contact/contract, fax/facts</i>.</li><li><b>Đồng âm</b>: <i>week/weak, fare/fair, sale/sail, write/right, hire/higher, mail/male, wait/weight</i>.</li></ul>`),
items: [
Q('Could I have the check, please?', 'Sure, I\'ll bring it right away.|I checked it twice.|The bank is closed.', 'A', 'Ở nhà hàng, *check* = **hoá đơn**. Bẫy: *checked* (kiểm tra), *bank* (liên tưởng séc).'),
Q('Have you booked a room for the training session?', 'Yes, Room 204 is reserved.|I\'m reading a good book.|The train is late.', 'A', '*book* = **đặt chỗ**. Bẫy: *book* (sách); *train* ≈ *training*.'),
Q('What\'s the fare to the city center?', 'It\'s two dollars fifty.|That\'s not fair.|The fair is in the city center.', 'A', '*fare* (tiền vé) đồng âm *fair* (công bằng / hội chợ).'),
Q('When are you going to hire the new receptionist?', 'As soon as we finish the interviews.|The prices are higher.|At the reception desk.', 'A', '*hire* (thuê) đồng âm *higher* (cao hơn). *reception* ≈ *receptionist*.'),
Q('Did you get the contract signed?', 'Yes, it\'s on your desk.|I\'ll contact him.|Turn left at the sign.', 'A', 'Bẫy gần âm: *contact* ≈ *contract*; đa nghĩa *sign* (ký / biển báo).'),
Q('Where can I park my car?', 'In the lot behind the building.|The park is beautiful.|Yes, I can.', 'A', '*park* = **đỗ xe**; bẫy *park* = công viên.'),
Q('Is there a sale at the department store this week?', 'Yes, everything is 30% off.|I like sailing.|I\'m feeling weak.', 'A', 'Đồng âm *sale/sail*, *week/weak*.'),
] });

/* gắn hình minh hoạ cho bộ Part 1 đầu tiên */
SETS.find(s => s.id === 'p1-sound').items.forEach((it, i) => { it.img = IMG[['coffee', 'walking', 'lamp', 'watering', 'tire', 'train'][i]]; });
