/* GRAMMAR – bám theo phần Grammar của sách (tr. 160–173). Câu hỏi tự soạn. */
addSet({ id: 'g-quant', group: 'grammar', title: 'Word Choice – Lượng từ (much, many, few, little…)', book: '160–161',
tips: `<ul>
<li><b>many / few / a few / a number of / several</b> + danh từ <b>đếm được số nhiều</b> (many files, a few days).</li>
<li><b>much / little / a little / a great deal of / an amount of</b> + danh từ <b>không đếm được</b> (much time, little information).</li>
<li><b>few / little</b> = rất ít (ý tiêu cực); <b>a few / a little</b> = một vài/một chút (ý tích cực).</li>
<li><b>each / every</b> + danh từ số ít; <b>each of / one of</b> + the + danh từ số nhiều + động từ số ít.</li>
<li><b>both</b> (2 cái) – <b>all</b> (≥3); <b>either</b> (1 trong 2) – <b>neither</b> (không cái nào trong 2).</li>
<li><b>some</b> dùng trong câu khẳng định & lời mời; <b>any</b> trong câu phủ định/nghi vấn.</li>
<li><b>most</b> + N (đa số nói chung) / <b>most of the</b> + N (đa số trong nhóm cụ thể). <b>almost</b> là trạng từ: almost all.</li>
<li>Danh từ không đếm được hay gặp: information, equipment, furniture, advice, luggage/baggage, money, research, feedback.</li></ul>`,
items: [
Q('We don\'t have ___ time before the presentation, so let\'s be quick.', 'many|much|few|a number of', 'B', '*time* (thời gian) là danh từ **không đếm được**, câu phủ định → dùng **much**. *many / few / a number of* đi với danh từ đếm được số nhiều.'),
Q('There were only ___ seats left, so we booked them immediately.', 'a little|a few|much|little', 'B', '*seats* là danh từ đếm được số nhiều → **a few** (một vài). *a little / much / little* chỉ đi với danh từ không đếm được.'),
Q('___ employee must wear an ID badge in the building.', 'All|Every|Both|Many', 'B', 'Sau chỗ trống là danh từ **số ít** *employee* → **Every**. *All / Both / Many* cần danh từ số nhiều (all employees).'),
Q('The new manager gave us some useful ___ about the project.', 'advices|advice|an advice|advise', 'B', '*advice* là danh từ **không đếm được**: không thêm -s, không đi với *an*. *advise* là động từ.'),
Q('___ of the two candidates has experience in sales, so we will advertise the job again.', 'Neither|None|Either|Both', 'A', '"Two candidates" (2 người) và ý phủ định "sẽ đăng tuyển lại" → **Neither** (không ai trong hai). *None* dùng cho ≥3; *Both* cần động từ số nhiều *have*.'),
Q('Unfortunately, there is very ___ information about the new policy on the website.', 'few|little|many|a few', 'B', '*information* không đếm được; "very ___" + ý tiêu cực (unfortunately) → **little** (rất ít).'),
Q('___ of the staff members attended the training session yesterday.', 'Most|Almost|Mostly|The most', 'A', '**Most of the** + danh từ = phần lớn trong nhóm. *Almost* là trạng từ (phải nói *almost all of*). *Mostly* là trạng từ; *The most* là so sánh nhất.'),
Q('Did you receive ___ messages while I was out?', 'some|any|much|every', 'B', 'Câu **nghi vấn** thông thường → **any**. *much* không dùng với *messages* (đếm được). *every* cần danh từ số ít.'),
Q('Each of the reports ___ checked by the supervisor before it is sent.', 'are|were|is|have', 'C', '**Each of** + danh từ số nhiều nhưng **động từ chia số ít** → *is*. Bẫy: thấy *reports* số nhiều nên chọn *are*.'),
Q('We need to buy a lot of new office ___ for the second floor.', 'furnitures|furniture|furniture pieces of|a furniture', 'B', '*furniture* (đồ nội thất) là danh từ **không đếm được**: không có dạng *furnitures*, không dùng *a*.'),
Q('You can pay ___ by cash or by credit card.', 'both|neither|either|whether', 'C', 'Cấu trúc **either A or B** (hoặc A hoặc B). *both… and*, *neither… nor*, *whether… or (not)* đi với cặp khác.'),
Q('A large ___ of money was spent on the new advertising campaign.', 'number|amount|many|few', 'B', '*money* không đếm được → **a large amount of**. *a large number of* chỉ dùng với danh từ đếm được số nhiều.'),
] });

addSet({ id: 'g-aux', group: 'grammar', title: 'Auxiliary Verbs – Động từ khuyết thiếu', book: '162–163',
tips: `<ul>
<li><b>can / be able to</b>: khả năng; <b>could</b>: khả năng trong quá khứ, lời đề nghị lịch sự (Could you…?).</li>
<li><b>must</b>: bắt buộc (do người nói/quy định); <b>have to</b>: cần thiết do hoàn cảnh; <b>mustn't</b> = cấm; <b>don't have to</b> = không cần.</li>
<li><b>should / ought to</b>: lời khuyên. <b>should have + V3</b>: lẽ ra nên (nhưng đã không).</li>
<li><b>may / might / could</b>: khả năng có thể xảy ra. <b>could not have + V3</b>: không thể nào đã…</li>
<li><b>would</b>: lời mời/yêu cầu lịch sự (Would you like…?), câu điều kiện.</li>
<li>Sau modal luôn là <b>động từ nguyên mẫu không “to”</b>: must <u>submit</u> (không phải must submits/to submit).</li></ul>`,
items: [
Q('All visitors ___ sign in at the front desk before entering the factory.', 'must|might|could|would', 'A', 'Quy định bắt buộc → **must**. *might/could* chỉ khả năng, *would* chỉ ý định/lịch sự.'),
Q('___ you send me a copy of the contract, please?', 'Must|Should|Could|Might', 'C', 'Lời **đề nghị lịch sự** → **Could you…, please?** *Must/Should/Might you…* không dùng để nhờ vả.'),
Q('You ___ bring your laptop tomorrow; we will provide computers for everyone.', 'must|don\'t have to|mustn\'t|can\'t', 'B', 'Vì đã có máy tính được cung cấp → **không cần** mang = **don\'t have to**. *mustn\'t* = bị cấm, sai nghĩa.'),
Q('I\'m sorry, but I ___ attend the meeting tomorrow because I have a dentist appointment.', 'can\'t|mustn\'t|shouldn\'t|needn\'t', 'A', 'Không thể tham dự (không có khả năng do bận) → **can\'t**. *mustn\'t* là cấm đoán.'),
Q('You look tired. You ___ take a few days off.', 'should|must not|would|can\'t', 'A', 'Đưa ra **lời khuyên** → **should**.'),
Q('We ___ have booked the hotel earlier; now all the rooms near the conference center are full.', 'should|must|can|will', 'A', '**should have + V3** = lẽ ra đã nên làm (nhưng không làm) – tiếc nuối về quá khứ.'),
Q('The package ___ arrive today or tomorrow – it depends on the weather.', 'may|must|should have|has to', 'A', 'Khả năng không chắc chắn ("tuỳ thời tiết") → **may**.'),
Q('Before the new software was installed, staff ___ enter all the data by hand.', 'must|had to|have to|should', 'B', 'Sự bắt buộc **trong quá khứ** (was installed) → **had to**. *must* không có dạng quá khứ.'),
Q('Mr. Kim ___ have left the office already – his coat is still here.', 'can\'t|must|should|would', 'A', 'Suy luận chắc chắn điều **không thể** đã xảy ra (áo vẫn còn ở đây) → **can\'t have left**.'),
Q('Passengers are able to ___ their tickets online up to one hour before departure.', 'printing|printed|print|prints', 'C', '*be able to* + **động từ nguyên mẫu** → *print*.'),
Q('___ you like to join us for lunch on Friday?', 'Will|Would|Do|Should', 'B', '**Would you like to…?** là cấu trúc mời lịch sự.'),
] });

addSet({ id: 'g-comp', group: 'grammar', title: 'Comparatives & Superlatives – So sánh', book: '164–165',
tips: `<ul>
<li>Tính từ 1 âm tiết (và 2 âm tiết tận cùng -y): <b>-er / the -est</b> (cheaper, the busiest).</li>
<li>Tính từ ≥2 âm tiết: <b>more / the most</b> (more expensive, the most reliable).</li>
<li>Bất quy tắc: good → better → the best; bad → worse → the worst; far → farther/further; little → less; many/much → more.</li>
<li>So sánh hơn đi với <b>than</b>; so sánh nhất đi với <b>the</b> + phạm vi (in the company, of the year).</li>
<li>So sánh bằng: <b>as + adj/adv + as</b>; phủ định: <b>not as/so … as</b>. <b>the same as</b>.</li>
<li>Nhấn mạnh so sánh hơn: <b>much / far / even / a lot</b> + comparative (không dùng <i>very</i>).</li>
<li><b>The + so sánh hơn…, the + so sánh hơn…</b>: càng… càng… (The sooner, the better).</li></ul>`,
items: [
Q('This printer is much ___ than the old one we used to have.', 'fast|faster|fastest|more fast', 'B', 'Có **than** và *much* (nhấn mạnh so sánh hơn) → **faster**. *fast* 1 âm tiết nên không dùng *more fast*.'),
Q('Ms. Tanaka is the ___ experienced engineer in our department.', 'more|most|much|very', 'B', 'Có **the** + phạm vi "in our department" → so sánh nhất **the most experienced**.'),
Q('The new model is not as ___ as the previous one.', 'heavy|heavier|heaviest|more heavy', 'A', 'Cấu trúc **(not) as + tính từ nguyên dạng + as** → *heavy*.'),
Q('Sales this quarter were ___ than we had expected.', 'good|well|better|best', 'C', 'Có **than** → so sánh hơn của *good* là **better** (bất quy tắc).'),
Q('Of all the applicants, Mr. Lopez gave the ___ impressive interview.', 'most|more|much|many', 'A', '"Of all the applicants" (trong tất cả) → so sánh nhất **the most impressive**.'),
Q('The traffic today is ___ worse than it was yesterday.', 'very|more|far|most', 'C', 'Nhấn mạnh so sánh hơn dùng **far/much/even** – không dùng *very* trước *worse*.'),
Q('The ___ you submit your application, the sooner you will hear from us.', 'early|earlier|earliest|more early', 'B', 'Cấu trúc **the + so sánh hơn…, the + so sánh hơn…** (càng… càng…) → *earlier* (*early* tận cùng -y → -ier).'),
Q('Our hotel is the ___ to the airport of any hotel in the city.', 'close|closer|closest|most close', 'C', '*the* + "of any hotel in the city" → so sánh nhất của *close* là **closest**.'),
Q('This year\'s conference was ___ successful than last year\'s.', 'much more|more much|most|the more', 'A', 'Trật tự đúng: **much more + tính từ dài + than**.'),
Q('Her salary is the same ___ mine.', 'than|as|like|that', 'B', 'Cấu trúc cố định **the same as**.'),
Q('Of the two proposals, the second one is ___.', 'the most practical|the more practical|most practical|more practicaler', 'B', 'So sánh giữa **hai** đối tượng với *of the two* thường dùng **the + so sánh hơn** (the more practical).'),
] });

addSet({ id: 'g-sva', group: 'grammar', title: 'Subject–Verb Agreement – Hoà hợp chủ ngữ – động từ', book: '166–167',
tips: `<ul>
<li>Xác định <b>chủ ngữ chính</b>, bỏ qua cụm giới từ ở giữa: <i>The list <u>of new products</u> <b>is</b>…</i></li>
<li><b>One of / Each of / Every / Either / Neither</b> + … → động từ <b>số ít</b>.</li>
<li><b>Everyone, somebody, nobody, nothing, each</b> → số ít.</li>
<li>Danh từ không đếm được (information, money, equipment) → số ít. Khoảng thời gian/tiền/khoảng cách như một khối (<i>Two hours is…</i>) → số ít.</li>
<li><b>A number of</b> + N số nhiều → động từ số nhiều; <b>The number of</b> + N → số ít.</li>
<li><b>Both A and B</b> → số nhiều; <b>Either A or B / Neither A nor B / Not only A but also B</b> → chia theo B (gần động từ nhất).</li>
<li>Tên công ty/tổ chức dù có -s (<i>General Motors</i>) → thường số ít. Danh động từ làm chủ ngữ (<i>Recycling paper</i>) → số ít.</li></ul>`,
items: [
Q('The list of new suppliers ___ on the manager\'s desk.', 'are|is|were|have been', 'B', 'Chủ ngữ chính là **The list** (số ít); *of new suppliers* chỉ là cụm bổ nghĩa → **is**.'),
Q('One of our sales representatives ___ in Tokyo this week.', 'are|is|be|were', 'B', '**One of** + danh từ số nhiều → động từ **số ít**.'),
Q('Everyone in the accounting department ___ to attend the workshop.', 'need|needs|are needing|have needed', 'B', '**Everyone** là đại từ số ít → *needs*.'),
Q('A number of customers ___ complained about the delay.', 'has|have|is|was', 'B', '**A number of** (nhiều) + N số nhiều → động từ **số nhiều** *have*.'),
Q('The number of applicants this year ___ higher than expected.', 'are|were|is|have been', 'C', '**The number of** (con số) → chủ ngữ số ít → *is*.'),
Q('Neither the manager nor the assistants ___ aware of the change.', 'was|is|were|has been', 'C', '**Neither A nor B** → động từ chia theo B (*the assistants*, số nhiều) → *were*.'),
Q('The new equipment ___ installed in the lab last week.', 'were|was|have|are', 'B', '*equipment* không đếm được → số ít; *last week* → quá khứ bị động **was installed**.'),
Q('Twenty dollars ___ too much to pay for a sandwich.', 'are|is|were|have', 'B', 'Số tiền được xem như **một khối** → động từ số ít *is*.'),
Q('Both the director and her assistant ___ going to the trade fair.', 'is|are|was|has', 'B', '**Both A and B** → chủ ngữ số nhiều → *are*.'),
Q('Reducing paper waste ___ one of the company\'s main goals this year.', 'are|is|were|be', 'B', 'Danh động từ (V-ing) làm chủ ngữ → **số ít** → *is*.'),
Q('The information you requested ___ attached to this e-mail.', 'are|is|were|have been', 'B', '*information* không đếm được → số ít → *is*.'),
] });

addSet({ id: 'g-pron', group: 'grammar', title: 'Pronouns – Đại từ', book: '168–169',
tips: `<table>
<tr><th>Chủ ngữ</th><th>Tân ngữ</th><th>TT sở hữu</th><th>ĐT sở hữu</th><th>Phản thân</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td><td>yourself/-selves</td></tr>
<tr><td>he / she / it</td><td>him / her / it</td><td>his / her / its</td><td>his / hers / —</td><td>himself / herself / itself</td></tr>
<tr><td>we / they</td><td>us / them</td><td>our / their</td><td>ours / theirs</td><td>ourselves / themselves</td></tr></table>
<ul><li><b>Tính từ sở hữu</b> + danh từ (their office); <b>đại từ sở hữu</b> đứng một mình (the office is theirs).</li>
<li>Phản thân: chủ ngữ và tân ngữ là một (He introduced himself); nhấn mạnh (I did it myself); <b>by + oneself</b> = một mình.</li>
<li><b>its</b> (của nó) ≠ <b>it's</b> (it is). <b>whose</b> (của ai) ≠ <b>who's</b> (who is).</li>
<li>Đại từ quan hệ: <b>who</b> (người), <b>which</b> (vật), <b>that</b> (cả hai, không sau dấu phẩy), <b>whose</b> + N (sở hữu).</li></ul>`,
items: [
Q('Please send the report to Ms. Rivera and ___ by Friday.', 'I|me|my|mine', 'B', 'Sau động từ/giới từ (*to … and ___*) cần **tân ngữ** → *me*.'),
Q('The marketing team presented ___ new ideas at the meeting.', 'they|them|their|theirs', 'C', 'Trước danh từ *new ideas* → **tính từ sở hữu** *their*.'),
Q('That umbrella isn\'t mine. I think it\'s ___.', 'her|hers|she|herself', 'B', 'Đứng một mình, không có danh từ theo sau → **đại từ sở hữu** *hers*.'),
Q('Mr. Chen prefers to check all the figures ___.', 'him|his|himself|he', 'C', 'Nhấn mạnh "tự mình kiểm tra" → **đại từ phản thân** *himself*.'),
Q('The company changed ___ logo last year.', 'it\'s|its|it|their', 'B', 'Tính từ sở hữu của *company* (số ít, vật) là **its**. *it\'s* = it is.'),
Q('The consultant ___ we hired last month has already made several suggestions.', 'which|whose|who|what', 'C', 'Thay cho người (*consultant*) → **who**. *which* cho vật; *whose* cần danh từ theo sau.'),
Q('Employees ___ contracts end this month should contact Human Resources.', 'who|whose|which|their', 'B', 'Hợp đồng **của** nhân viên → **whose** + danh từ (contracts).'),
Q('The new printer, ___ was delivered yesterday, is not working properly.', 'that|which|who|whose', 'B', 'Mệnh đề không xác định (có dấu phẩy) chỉ vật → **which**; không dùng *that* sau dấu phẩy.'),
Q('Ms. Park worked on the design by ___ because her partner was ill.', 'her|she|herself|hers', 'C', '**by oneself** = một mình → *by herself*.'),
Q('Our prices are lower than ___.', 'they|them|their|theirs', 'D', 'So sánh *our prices* với *their prices* → dùng **đại từ sở hữu** *theirs* để thay cho "their prices".'),
Q('If you have any questions, please don\'t hesitate to contact ___.', 'we|us|our|ourselves', 'B', 'Sau động từ *contact* cần **tân ngữ** → *us*.'),
] });

addSet({ id: 'g-verb', group: 'grammar', title: 'Verb Forms & Tenses – Thì và dạng động từ', book: '170–171',
tips: `<ul>
<li><b>Hiện tại đơn</b>: thói quen, lịch trình (every day, usually, The train leaves at 8).</li>
<li><b>Hiện tại tiếp diễn</b>: đang xảy ra / kế hoạch gần (now, currently, this week).</li>
<li><b>Hiện tại hoàn thành</b> (have/has + V3): <i>since, for, already, yet, just, recently, so far</i>.</li>
<li><b>Quá khứ đơn</b>: <i>yesterday, last…, ago, in 2019</i>. <b>Quá khứ hoàn thành</b> (had V3): xảy ra trước một hành động quá khứ khác.</li>
<li><b>Tương lai</b>: will / be going to / be + V-ing. Mệnh đề thời gian (<i>when, before, after, as soon as, until</i>) dùng <b>hiện tại</b> cho nghĩa tương lai: <i>When he <u>arrives</u>, I will call you.</i></li>
<li><b>Bị động</b>: be + V3 (chủ ngữ chịu tác động: The reports <u>are checked</u>). Dấu hiệu: <i>by…</i>, không có tân ngữ sau chỗ trống.</li>
<li>Câu điều kiện: loại 1 <i>If + hiện tại, will + V</i>; loại 2 <i>If + quá khứ, would + V</i>.</li></ul>`,
items: [
Q('The shuttle bus ___ every 20 minutes from the hotel to the airport.', 'leave|leaves|is leaving|left', 'B', 'Lịch trình cố định → **hiện tại đơn**; chủ ngữ số ít → *leaves*.'),
Q('Mr. Hassan ___ for this company since 2015.', 'works|worked|has worked|is working', 'C', 'Có **since + mốc thời gian** → hiện tại hoàn thành *has worked*.'),
Q('We ___ the new office last month.', 'open|have opened|opened|will open', 'C', '**last month** → quá khứ đơn *opened*.'),
Q('I will call you as soon as the shipment ___.', 'arrives|will arrive|arrived|arriving', 'A', 'Mệnh đề thời gian (*as soon as*) chỉ tương lai dùng **hiện tại đơn** → *arrives*, không dùng *will*.'),
Q('The conference room ___ at the moment, so please use Room B.', 'cleans|is cleaning|is being cleaned|cleaned', 'C', 'Phòng **bị** dọn (bị động) + đang diễn ra (*at the moment*) → **is being cleaned**.'),
Q('All orders ___ within three business days.', 'ship|are shipped|shipping|are shipping', 'B', 'Đơn hàng **được** gửi đi → bị động hiện tại đơn **are shipped**.'),
Q('By the time we arrived at the station, the train ___.', 'already left|has already left|had already left|leaves', 'C', 'Hành động xảy ra **trước** một hành động quá khứ khác (*arrived*) → quá khứ hoàn thành **had left**.'),
Q('If the weather is good tomorrow, we ___ the picnic in the park.', 'hold|will hold|would hold|held', 'B', 'Điều kiện loại 1: *If + hiện tại, **will** + V* → *will hold*.'),
Q('Ms. Wong is not available right now; she ___ with a client.', 'meets|met|is meeting|has met', 'C', '*right now* → hiện tại tiếp diễn *is meeting*.'),
Q('Have you ___ the budget report yet?', 'finish|finished|finishing|to finish', 'B', '*Have you* + **V3/quá khứ phân từ** → *finished* (hiện tại hoàn thành, dấu hiệu *yet*).'),
Q('The new branch ___ next spring, according to the CEO.', 'opened|has opened|will open|was opening', 'C', '*next spring* → tương lai **will open**.'),
Q('The documents must ___ by a manager before they are sent.', 'sign|signing|be signed|signed', 'C', 'Tài liệu **được** ký → bị động sau modal: **must be + V3** → *be signed*.'),
] });

addSet({ id: 'g-gerinf', group: 'grammar', title: 'Gerunds & Infinitives – V-ing hay to V', book: '172–173',
tips: `<ul>
<li><b>+ to V</b>: agree, decide, plan, hope, expect, want, need, offer, promise, refuse, fail, manage, afford, intend, would like.</li>
<li><b>+ V-ing</b>: enjoy, avoid, finish, consider, suggest, recommend, mind, keep, delay, postpone, practice, deny, appreciate.</li>
<li><b>Động từ + O + to V</b>: ask, tell, allow, permit, encourage, require, remind, advise, invite, forbid, persuade.</li>
<li>Sau <b>giới từ</b> luôn dùng V-ing: <i>interested in <u>joining</u>, before <u>leaving</u>, look forward to <u>meeting</u>, be used to <u>working</u>, instead of, without</i>.</li>
<li><b>to V</b> chỉ mục đích (in order to): <i>She called <u>to confirm</u> the booking.</i></li>
<li>Khác nghĩa: <b>stop doing</b> (dừng việc đang làm) / <b>stop to do</b> (dừng lại để làm); <b>remember/forget doing</b> (nhớ đã làm) / <b>to do</b> (nhớ phải làm); <b>try doing</b> (thử) / <b>try to do</b> (cố gắng).</li>
<li><b>make / let / have</b> + O + V nguyên mẫu: <i>The manager let us <u>leave</u> early.</i></li></ul>`,
items: [
Q('The company has decided ___ a new branch in Hanoi.', 'opening|to open|open|opened', 'B', '**decide + to V** → *to open*.'),
Q('Would you mind ___ the window? It\'s cold in here.', 'close|to close|closing|closed', 'C', '**mind + V-ing** → *closing*.'),
Q('We look forward to ___ you at the opening ceremony.', 'see|seeing|be seen|saw', 'B', '*look forward to* — **to** ở đây là **giới từ** → V-ing: *seeing*.'),
Q('Staff are not allowed ___ in the building.', 'smoke|smoking|to smoke|smoked', 'C', '**be allowed + to V** → *to smoke*.'),
Q('Mr. Brown suggested ___ the meeting until next week.', 'to postpone|postponing|postpone|postponed', 'B', '**suggest + V-ing** → *postponing*. (Không dùng *suggest to do*.)'),
Q('Please remember ___ off the lights when you leave.', 'turn|turning|to turn|turned', 'C', '**remember to do** = nhớ **phải** làm (việc chưa làm) → *to turn*.'),
Q('She went to the bank ___ some money.', 'withdraw|to withdraw|withdrawing|withdrew', 'B', '**to V** chỉ **mục đích** (để rút tiền) → *to withdraw*.'),
Q('Thank you for ___ the survey.', 'complete|completing|to complete|completed', 'B', 'Sau **giới từ** *for* → V-ing *completing*.'),
Q('The manager let the employees ___ early on Friday.', 'leave|to leave|leaving|left', 'A', '**let + O + V nguyên mẫu (không to)** → *leave*.'),
Q('We can\'t afford ___ any more mistakes on this project.', 'make|making|to make|made', 'C', '**afford + to V** → *to make*.'),
Q('The supervisor reminded everyone ___ their timesheets by noon.', 'submit|submitting|to submit|submitted', 'C', '**remind + O + to V** → *to submit*.'),
Q('He is used to ___ long hours during the busy season.', 'work|working|worked|be working', 'B', '**be used to + V-ing** (quen với việc…) → *working*. (Khác *used to + V*: đã từng.)'),
] });
