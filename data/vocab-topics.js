/* VOCABULARY – bám theo phần Vocabulary của sách (tr. 176–189). Câu hỏi tự soạn. */
addSet({ id: 'v-forms', group: 'vocab', title: 'Word Forms – Từ loại', book: '176–177',
tips: `<ul>
<li><b>Danh từ</b> (-tion, -sion, -ment, -ness, -ity, -ance/-ence, -er/-or/-ee/-ant): sau <i>a/an/the, my/their, adj</i>; làm chủ ngữ/tân ngữ.</li>
<li><b>Tính từ</b> (-ful, -less, -ous, -ive, -able/-ible, -al, -ic, -ent/-ant): trước danh từ; sau <i>be, become, seem, remain, look</i>.</li>
<li><b>Trạng từ</b> (thường -ly): bổ nghĩa động từ, tính từ, trạng từ khác hoặc cả câu; đứng giữa <i>be/have</i> và V3 (<i>has <u>recently</u> opened</i>).</li>
<li><b>Động từ</b> (-ize, -ify, -en, -ate): sau chủ ngữ, sau modal, sau <i>to</i>.</li>
<li>Phân biệt người – vật: <i>employer</i> (chủ) / <i>employee</i> (nhân viên) / <i>employment</i> (việc làm).</li>
<li>Tính từ -ed (cảm thấy) / -ing (gây ra cảm giác): <i>interested / interesting, satisfied / satisfying</i>.</li></ul>`,
items: [
Q('The manager made a ___ to hire two more assistants.', 'decide|decision|decisive|decisively', 'B', 'Sau mạo từ *a* cần **danh từ** → *decision*. (decide: V; decisive: adj; decisively: adv)'),
Q('Our customer service team responded very ___ to the complaint.', 'quick|quickly|quickness|quicker', 'B', 'Bổ nghĩa cho động từ *responded* → **trạng từ** *quickly*.'),
Q('The new software is extremely ___ for small businesses.', 'use|useful|usefully|usefulness', 'B', 'Sau *is extremely* (be + trạng từ) cần **tính từ** → *useful*.'),
Q('All ___ must complete the safety training before starting work.', 'employ|employers|employees|employment', 'C', 'Người phải hoàn thành khoá huấn luyện là **nhân viên** → *employees*. *employers* = chủ lao động.'),
Q('Ms. Lee has ___ completed the first stage of the project.', 'success|successful|successfully|succeed', 'C', 'Đứng giữa *has* và V3 *completed* → **trạng từ** *successfully*.'),
Q('The hotel guests were very ___ with the service.', 'satisfy|satisfying|satisfied|satisfaction', 'C', 'Người **cảm thấy** hài lòng → tính từ **-ed**: *satisfied*. *be satisfied with*.'),
Q('We need to ___ our website to attract more young customers.', 'modern|modernize|modernization|modernly', 'B', 'Sau *need to* cần **động từ nguyên mẫu** → *modernize*.'),
Q('There has been a significant ___ in sales since the advertisement started.', 'increase|increasing|increasingly|increased', 'A', 'Sau *a significant* (mạo từ + tính từ) cần **danh từ** → *increase*.'),
Q('Please read the instructions ___ before using the machine.', 'care|careful|carefully|carefulness', 'C', 'Bổ nghĩa cho động từ *read* → **trạng từ** *carefully*.'),
Q('The ___ of the new factory will create 200 jobs.', 'construct|constructive|construction|constructed', 'C', 'Sau *The* và trước *of* cần **danh từ** → *construction*.'),
Q('The seminar on time management was very ___.', 'inform|information|informative|informatively', 'C', 'Sau *was very* cần **tính từ** → *informative* (bổ ích, nhiều thông tin).'),
] });

addSet({ id: 'v-similar', group: 'vocab', title: 'Words with Similar Meanings – Từ gần nghĩa', book: '178–179',
tips: `<ul>
<li><b>say</b> (say something) / <b>tell</b> (tell someone something) / <b>speak</b> (speak a language, speak to someone) / <b>talk</b> (talk about, talk to).</li>
<li><b>borrow</b> (mượn từ ai) / <b>lend</b> (cho ai mượn).</li>
<li><b>rise</b> (tự tăng, nội động từ) / <b>raise</b> (nâng, tăng cái gì – có tân ngữ).</li>
<li><b>lie</b> (nằm) / <b>lay</b> (đặt cái gì xuống).</li>
<li><b>job</b> (công việc cụ thể, đếm được) / <b>work</b> (công việc nói chung, không đếm được).</li>
<li><b>fare</b> (tiền vé xe) / <b>fee</b> (phí dịch vụ) / <b>fine</b> (tiền phạt) / <b>salary</b> (lương tháng) / <b>wage</b> (lương giờ/tuần).</li>
<li><b>customer</b> (khách mua hàng) / <b>client</b> (khách dịch vụ chuyên môn) / <b>guest</b> (khách khách sạn) / <b>passenger</b> (hành khách).</li></ul>`,
items: [
Q('Could you ___ me how to get to the conference center?', 'say|tell|speak|talk', 'B', '**tell + someone + something** → *tell me how…*. *say* không đi trực tiếp với người (say to me).'),
Q('Can I ___ your pen for a moment?', 'lend|borrow|give|loan', 'B', 'Người nói **mượn** của bạn → *borrow*. *lend* là cho mượn.'),
Q('The company plans to ___ prices by 5% next month.', 'rise|raise|arise|grow', 'B', 'Tăng **cái gì đó** (có tân ngữ *prices*) → *raise*. *rise* là nội động từ (Prices rise).'),
Q('The taxi ___ from the airport to downtown is about $30.', 'fee|fine|fare|wage', 'C', 'Tiền **vé đi xe** → *fare*. *fee* = phí dịch vụ; *fine* = tiền phạt.'),
Q('She found a new ___ at an advertising agency.', 'work|job|career|occupation', 'B', 'Danh từ **đếm được** (*a new ___*) chỉ một công việc cụ thể → *job*. *work* không đếm được.'),
Q('The lawyer meets with her ___ every Tuesday.', 'customers|clients|guests|passengers', 'B', 'Khách của luật sư (dịch vụ chuyên môn) → **clients**.'),
Q('Mr. Ito ___ fluent Japanese and Korean.', 'says|tells|speaks|talks', 'C', 'Nói một **ngôn ngữ** → *speak*.'),
Q('Hotel ___ can use the fitness center free of charge.', 'clients|guests|customers|passengers', 'B', 'Khách **khách sạn** → *guests*.'),
Q('Please ___ the documents on my desk when you are finished.', 'lie|lay|lain|lying', 'B', '**lay** = đặt cái gì xuống (có tân ngữ *the documents*). *lie* = nằm (không có tân ngữ).'),
Q('Unemployment has ___ sharply in the past two years.', 'raised|risen|arisen|lifted', 'B', 'Tự tăng, không có tân ngữ → nội động từ **rise** (V3: *risen*).'),
] });

addSet({ id: 'v-choice', group: 'vocab', title: 'Word Choice – Kết hợp từ (collocations)', book: '180–181',
tips: `<ul>
<li><b>make</b>: a decision, a reservation, an appointment, a profit, a complaint, progress, a mistake, arrangements.</li>
<li><b>do</b>: business, research, a job, your best, damage, a favor.</li>
<li><b>take</b>: a break, a seat, notes, part in, place, responsibility, a look at.</li>
<li><b>place / receive / fill / process</b> an order; <b>meet / miss / extend</b> a deadline; <b>submit / review / approve</b> an application.</li>
<li><b>hold / attend / chair / call</b> a meeting; <b>pay / give / receive</b> attention / a bonus / a raise.</li>
<li>Trong Part 5, khi 4 đáp án là 4 từ khác nghĩa: đọc cả câu, tìm danh từ/giới từ đi kèm để chọn collocation.</li></ul>`,
items: [
Q('I\'d like to ___ a reservation for two people on Saturday.', 'do|make|take|have', 'B', 'Collocation: **make a reservation** (đặt chỗ).'),
Q('Everyone must work hard to ___ the deadline.', 'reach|meet|arrive|catch', 'B', '**meet a deadline** = kịp hạn chót.'),
Q('The annual sales conference will ___ place in Singapore.', 'make|take|have|hold', 'B', '**take place** = diễn ra.'),
Q('We ___ business with several companies in Europe.', 'make|do|take|get', 'B', '**do business with** = làm ăn với.'),
Q('Customers can ___ an order online or by phone.', 'place|put|set|do', 'A', '**place an order** = đặt hàng.'),
Q('Ms. Rossi will ___ the meeting while the director is away.', 'chair|sit|seat|table', 'A', '**chair a meeting** = chủ trì cuộc họp.'),
Q('Please ___ attention to the safety instructions.', 'give|pay|make|take', 'B', '**pay attention to** = chú ý tới.'),
Q('Let\'s ___ a short break and continue in ten minutes.', 'do|make|take|get', 'C', '**take a break** = nghỉ giải lao.'),
Q('Our firm has ___ a lot of progress on the new design.', 'done|made|taken|given', 'B', '**make progress** = tiến bộ, có tiến triển.'),
Q('All applications must be ___ by March 31.', 'submitted|delivered|sent off|handed', 'A', '**submit an application** = nộp đơn; bị động *be submitted by* (hạn chót).'),
] });

addSet({ id: 'v-prep', group: 'vocab', title: 'Prepositions – Giới từ thời gian & nơi chốn', book: '182–183',
tips: `<ul>
<li><b>at</b> + giờ (at 9 a.m.), at noon/night, at the weekend (BrE); <b>on</b> + thứ/ngày (on Monday, on May 5); <b>in</b> + tháng/năm/mùa/buổi (in July, in 2025, in the morning).</li>
<li><b>for</b> + khoảng thời gian (for two weeks); <b>since</b> + mốc (since 2018); <b>during</b> + danh từ (during the meeting); <b>within</b> (trong vòng); <b>by</b> (trước/muộn nhất là); <b>until</b> (cho đến khi – kéo dài).</li>
<li><b>at</b> + điểm (at the reception desk, at the bus stop); <b>in</b> + không gian kín/thành phố (in the office, in Tokyo); <b>on</b> + bề mặt/tầng (on the table, on the third floor).</li>
<li><b>next to / beside</b> (cạnh), <b>opposite / across from</b> (đối diện), <b>between</b> (giữa 2), <b>among</b> (giữa nhiều), <b>above/over</b>, <b>below/under</b>, <b>in front of</b>, <b>behind</b>.</li></ul>`,
items: [
Q('The meeting will start ___ 10 a.m.', 'in|on|at|by', 'C', 'Trước **giờ cụ thể** dùng *at*.'),
Q('Our office is closed ___ Sundays.', 'in|at|on|during', 'C', 'Trước **thứ trong tuần** dùng *on*.'),
Q('Ms. Garcia has been the director ___ 2019.', 'for|since|from|during', 'B', '**since + mốc thời gian** (dùng với hiện tại hoàn thành).'),
Q('Please submit your report ___ Friday at the latest.', 'until|by|since|in', 'B', '**by** = trước hoặc muộn nhất vào thời điểm đó (hạn chót). *until* chỉ trạng thái kéo dài.'),
Q('The store will be open ___ 9 p.m. tonight.', 'by|until|since|at', 'B', 'Mở cửa **kéo dài đến** 9 giờ → *until*.'),
Q('Please don\'t use your phone ___ the presentation.', 'while|during|for|since', 'B', '**during + danh từ**. *while* + mệnh đề (while she is presenting).'),
Q('The accounting department is ___ the fifth floor.', 'in|at|on|over', 'C', 'Tầng nhà dùng **on** (on the fifth floor).'),
Q('The bank is ___ the post office and the library.', 'among|between|across|beside', 'B', 'Ở giữa **hai** địa điểm → **between… and…**.'),
Q('We received over 200 applications ___ the first week.', 'within|among|since|by', 'A', '**within** = trong vòng (khoảng thời gian).'),
Q('The pharmacy is directly ___ from the train station.', 'opposite|across|front|next', 'B', '**across from** = đối diện. (*opposite* không đi với *from*; *in front of*, *next to*.)'),
Q('Mr. Adams will be on vacation ___ two weeks.', 'since|for|during|while', 'B', '**for + khoảng thời gian** (two weeks).'),
] });

addSet({ id: 'v-look', group: 'vocab', title: 'Words that Look Alike – Từ dễ nhầm', book: '184–185',
tips: `<ul>
<li><b>affect</b> (V: ảnh hưởng) / <b>effect</b> (N: kết quả, tác động).</li>
<li><b>advice</b> (N) / <b>advise</b> (V). <b>practice</b> (N) / <b>practise</b> (V, BrE).</li>
<li><b>personal</b> (cá nhân) / <b>personnel</b> (nhân sự). <b>moral</b> (đạo đức) / <b>morale</b> (tinh thần làm việc).</li>
<li><b>accept</b> (chấp nhận) / <b>except</b> (ngoại trừ). <b>loose</b> (lỏng) / <b>lose</b> (mất).</li>
<li><b>economic</b> (thuộc kinh tế) / <b>economical</b> (tiết kiệm). <b>sensible</b> (hợp lý) / <b>sensitive</b> (nhạy cảm).</li>
<li><b>stationary</b> (đứng yên) / <b>stationery</b> (văn phòng phẩm). <b>complement</b> (bổ sung) / <b>compliment</b> (khen).</li></ul>`,
items: [
Q('The bad weather may ___ flight schedules this weekend.', 'effect|affect|afford|effort', 'B', '**affect** (động từ) = ảnh hưởng. *effect* là danh từ.'),
Q('The new policy had a positive ___ on productivity.', 'affect|effect|effort|afford', 'B', 'Sau *a positive* cần **danh từ** → *effect* (have an effect on).'),
Q('Please contact the ___ department about vacation requests.', 'personal|personnel|person|personality', 'B', '**personnel** = phòng nhân sự. *personal* = thuộc về cá nhân.'),
Q('Staff ___ improved after the bonus was announced.', 'moral|morale|mortal|model', 'B', '**morale** = tinh thần, nhuệ khí làm việc.'),
Q('Everyone ___ Mr. Davis attended the training.', 'accept|except|expect|excess', 'B', '**except** = ngoại trừ.'),
Q('This small car is very ___ to run.', 'economic|economical|economy|economist', 'B', '**economical** = tiết kiệm (tiền, nhiên liệu). *economic* = thuộc nền kinh tế.'),
Q('We need to order more ___, such as pens and envelopes.', 'stationary|stationery|station|statement', 'B', '**stationery** = văn phòng phẩm. *stationary* = đứng yên.'),
Q('The consultant ___ us to reduce our spending.', 'adviced|advised|advice|advisory', 'B', 'Cần **động từ** quá khứ → *advised*. *advice* là danh từ.'),
Q('Be careful not to ___ your boarding pass.', 'loose|lose|loss|lost', 'B', '**lose** = làm mất (động từ). *loose* = lỏng (tính từ).'),
Q('The customer paid the chef a ___ on the excellent meal.', 'complement|compliment|complain|complete', 'B', '**pay someone a compliment** = khen ngợi.'),
] });

addSet({ id: 'v-conj', group: 'vocab', title: 'Conjunctions – Liên từ', book: '186–187',
tips: `<ul>
<li>Liên từ + <b>mệnh đề</b> (S + V): <i>although, even though, because, since, as, while, whereas, unless, if, once, as soon as, so that</i>.</li>
<li>Giới từ + <b>cụm danh từ / V-ing</b>: <i>despite, in spite of, because of, due to, owing to, during, instead of</i>.</li>
<li>Trạng từ liên kết (thường sau dấu chấm/chấm phẩy): <i>However, Therefore, Moreover, Otherwise, Nevertheless</i>.</li>
<li>Cặp liên từ: <b>both … and</b>, <b>either … or</b>, <b>neither … nor</b>, <b>not only … but also</b>, <b>whether … or</b>.</li>
<li><b>unless</b> = if … not. <b>so</b> (vì vậy – kết quả) vs <b>so that</b> (để – mục đích).</li></ul>`,
items: [
Q('___ it was raining, the outdoor concert continued as planned.', 'Despite|Although|Because|However', 'B', 'Sau chỗ trống là **mệnh đề** (it was raining) + ý tương phản → **Although**. *Despite* + danh từ; *However* không nối 2 mệnh đề trong một câu như vậy.'),
Q('___ the heavy traffic, Ms. Ruiz arrived on time.', 'Although|Despite|Even though|Because', 'B', 'Sau chỗ trống là **cụm danh từ** (the heavy traffic) → giới từ **Despite**.'),
Q('You will not receive a refund ___ you keep the receipt.', 'if|unless|because|so', 'B', '**unless** = nếu không. "Sẽ không được hoàn tiền nếu không giữ hoá đơn".'),
Q('The flight was delayed ___ bad weather.', 'because|because of|although|so', 'B', 'Sau chỗ trống là **cụm danh từ** (bad weather) → **because of**.'),
Q('Please call me ___ you arrive at the hotel.', 'as soon as|despite|so that|unless', 'A', '**as soon as** = ngay khi.'),
Q('The training is ___ informative but also enjoyable.', 'both|either|not only|neither', 'C', 'Cặp liên từ **not only … but also**.'),
Q('We can meet ___ on Tuesday or on Thursday.', 'both|either|neither|whether', 'B', '**either … or** = hoặc… hoặc.'),
Q('The store was closed, ___ we went to another one.', 'so|because|although|unless', 'A', 'Kết quả → **so** (vì vậy).'),
Q('She saved money every month ___ she could buy a new car.', 'so that|because|although|unless', 'A', 'Chỉ **mục đích** + mệnh đề → **so that**.'),
Q('I\'m not sure ___ the manager will approve the plan.', 'whether|unless|despite|either', 'A', '**whether** = liệu (có… hay không), đi sau *not sure / ask / wonder*.'),
] });

addSet({ id: 'v-phrasal', group: 'vocab', title: 'Phrasal Verbs – Cụm động từ', book: '188–189',
tips: `<table>
<tr><td><b>put off</b> = postpone (hoãn)</td><td><b>call off</b> = cancel (huỷ)</td></tr>
<tr><td><b>look into</b> = investigate (điều tra)</td><td><b>look over</b> = review (xem qua)</td></tr>
<tr><td><b>fill out / fill in</b> = complete a form (điền)</td><td><b>hand in</b> = submit (nộp)</td></tr>
<tr><td><b>set up</b> = establish/arrange (thiết lập)</td><td><b>carry out</b> = perform (thực hiện)</td></tr>
<tr><td><b>turn down</b> = reject (từ chối)</td><td><b>take over</b> = assume control (tiếp quản)</td></tr>
<tr><td><b>run out of</b> = use up (hết)</td><td><b>deal with</b> = handle (xử lý)</td></tr>
<tr><td><b>hold up</b> = delay (làm chậm trễ)</td><td><b>pick up</b> = collect (đón, lấy)</td></tr>
<tr><td><b>work out</b> = solve/understand; exercise</td><td><b>get along with</b> = have a good relationship</td></tr>
<tr><td><b>keep on</b> = continue</td><td><b>check in / check out</b> (khách sạn, sân bay)</td></tr></table>`,
items: [
Q('The meeting has been ___ until next Monday because the director is sick.', 'put off|put on|put up|put out', 'A', '**put off** = hoãn lại (postpone).'),
Q('Please ___ this form and return it to the front desk.', 'fill out|fill up|fill on|fill with', 'A', '**fill out (a form)** = điền vào mẫu đơn.'),
Q('We have ___ paper for the printer. Could you order some more?', 'run out of|run into|run over|run after', 'A', '**run out of** = hết (cái gì).'),
Q('The technician will ___ the problem with the air conditioner.', 'look into|look after|look up|look like', 'A', '**look into** = điều tra, xem xét nguyên nhân.'),
Q('Our flight was ___ for three hours because of the snowstorm.', 'held up|held on|held off|held out', 'A', '**hold up** = làm chậm trễ (delay).'),
Q('Ms. Kim ___ the job offer because the salary was too low.', 'turned down|turned up|turned on|turned in', 'A', '**turn down** = từ chối.'),
Q('Who will ___ the department when Mr. Hall retires?', 'take over|take after|take off|take in', 'A', '**take over** = tiếp quản.'),
Q('The outdoor festival was ___ because of the storm.', 'called off|called on|called for|called up', 'A', '**call off** = huỷ bỏ (cancel).'),
Q('I\'ll ___ you ___ at the airport at 6 p.m.', 'pick … up|take … off|get … on|put … away', 'A', '**pick someone up** = đón ai.'),
Q('She ___ very well with all her colleagues.', 'gets along|gets over|gets off|gets by', 'A', '**get along (with)** = hoà hợp, có quan hệ tốt.'),
Q('The customer service manager will ___ your complaint personally.', 'deal with|deal in|deal out|deal off', 'A', '**deal with** = xử lý, giải quyết.'),
] });
