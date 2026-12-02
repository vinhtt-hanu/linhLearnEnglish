/* PART 3 (Short Conversations) & PART 4 (Short Talks). Kịch bản tự soạn, đọc bằng Text-to-Speech. */
const P3TIP = x => `<p>Trước khi bấm nghe, <b>đọc trước 3 câu hỏi</b> và gạch chân từ khoá. Thông tin xuất hiện theo thứ tự câu hỏi. Lời thoại hiện ra sau khi bạn trả lời xong – hãy nghe lại vừa nhìn transcript vừa nhại theo.</p>${x}`;

addSet({ id: 'p3-main', group: 'p3', title: 'Hội thoại – Ý chính (người nói, chủ đề, địa điểm)', book: '73–77',
tips: P3TIP(`<ul><li><b>Speakers</b>: “Who most likely is the man?” – nghe từ vựng nghề nghiệp (patient → dentist/receptionist; order, table → waiter).</li><li><b>Topic</b>: “What are the speakers mainly discussing?” – 1–2 câu đầu.</li><li><b>Location</b>: “Where does the conversation take place?” – từ khoá: <i>check-in, boarding pass</i> (sân bay); <i>aisle, receipt</i> (cửa hàng); <i>prescription</i> (hiệu thuốc).</li></ul>`),
items: [
{ script: [
 ['W', 'Good morning, Dr. Patel\'s office. How can I help you?'],
 ['M', 'Hi, this is Robert Lin. I have an appointment for a dental checkup on Thursday at ten, but something came up at work. Is there any chance I could come in on Friday instead?'],
 ['W', 'Let me check… We have an opening on Friday at two thirty. Would that work for you?'],
 ['M', 'That\'s perfect. Thank you so much.']],
 qs: [
  Q('Who most likely is the woman?', 'A dentist|A receptionist|A pharmacist|A sales clerk', 'B', 'Cô ấy nghe máy “Good morning, Dr. Patel\'s office” và kiểm tra lịch hẹn → **lễ tân** (receptionist). Bẫy: Dr. Patel mới là nha sĩ.'),
  Q('Why is the man calling?', 'To cancel a meeting|To change an appointment|To ask about a bill|To order medicine', 'B', '“Is there any chance I could come in on Friday instead?” → **đổi lịch hẹn** (change an appointment). *checkup* là khám định kỳ.'),
  Q('When will the man visit the office?', 'Thursday at 10:00|Thursday at 2:30|Friday at 10:00|Friday at 2:30', 'D', '“an opening on Friday at two thirty” – “That\'s perfect.” Bẫy: Thursday at ten là lịch cũ.')
 ] },
{ script: [
 ['M', 'Excuse me, I\'m looking for a printer cartridge for this model. I couldn\'t find it in aisle six.'],
 ['W', 'I\'m sorry, we sold out of that one yesterday. We\'re expecting a new shipment on Wednesday, though.'],
 ['M', 'Hmm, I really need it before then. Is there another store nearby that might have it?'],
 ['W', 'Our branch on Elm Street probably does. I can call them and ask them to hold one for you.']],
 qs: [
  Q('Where does the conversation most likely take place?', 'At a print shop|At an office supply store|At a post office|At a warehouse', 'B', '*printer cartridge*, *aisle six*, *sold out*, *branch* → **cửa hàng văn phòng phẩm/thiết bị**.'),
  Q('What problem does the woman mention?', 'An item is out of stock.|A machine is broken.|A store is closing early.|A delivery was damaged.', 'A', '“we sold out of that one” → **hết hàng** (out of stock) – paraphrase.'),
  Q('What does the woman offer to do?', 'Give a discount|Order the item online|Contact another store|Repair the printer', 'C', '“I can call them and ask them to hold one for you” → **liên hệ chi nhánh khác**.')
 ] },
{ script: [
 ['W', 'Hi, Mark. Have you finished the slides for Friday\'s sales presentation?'],
 ['M', 'Almost. I\'m still waiting for the figures from the accounting department. They said they\'d send them this afternoon.'],
 ['W', 'OK. Remember the clients from Brazil are coming, so we should keep it short and clear.'],
 ['M', 'Good point. I\'ll cut a few slides and add more charts.']],
 qs: [
  Q('What are the speakers mainly discussing?', 'A trip to Brazil|A presentation|A job interview|An accounting error', 'B', 'Câu đầu: “the slides for Friday\'s sales presentation” → chủ đề là **bài thuyết trình**.'),
  Q('What is the man waiting for?', 'Some figures|Some clients|A new computer|A plane ticket', 'A', '“I\'m still waiting for the figures from the accounting department.”'),
  Q('What will the man most likely do next?', 'Call the clients|Book a meeting room|Shorten the slides|Visit the accounting department', 'C', '“I\'ll cut a few slides” → **rút gọn** slide (shorten = cut).')
 ] },
{ script: [
 ['M', 'Welcome to the Grand Harbor Hotel. Are you checking in?'],
 ['W', 'Yes, the reservation is under Yuki Sato. I booked a single room for three nights.'],
 ['M', 'Thank you, Ms. Sato. Breakfast is served on the second floor from six to ten. And here\'s the password for the Wi-Fi.'],
 ['W', 'Great. Could you also arrange a taxi to the convention center tomorrow at eight?']],
 qs: [
  Q('Where does the man most likely work?', 'At a restaurant|At a hotel|At a convention center|At a travel agency', 'B', '“Welcome to the Grand Harbor Hotel. Are you checking in?” → **khách sạn**.'),
  Q('How long will the woman stay?', 'One night|Two nights|Three nights|One week', 'C', '“a single room for three nights”.'),
  Q('What does the woman ask the man to do?', 'Change her room|Book a taxi|Recommend a restaurant|Print a document', 'B', '“Could you also arrange a taxi…?” → đặt taxi (book = arrange).')
 ] }
] });

addSet({ id: 'p3-detail', group: 'p3', title: 'Hội thoại – Chi tiết (thời gian, lý do, kế hoạch, đề nghị)', book: '80–86',
tips: P3TIP(`<ul><li><b>Time</b>: When…? – nghe số, thứ, giờ; cẩn thận thông tin bị <b>thay đổi</b> giữa chừng.</li><li><b>Reasons</b>: Why…? – <i>because, since, so, that's why</i>.</li><li><b>Plans / next action</b>: <i>I'm going to, I'll, I plan to, Let me</i>.</li><li><b>Offers/requests/suggestions</b>: <i>Would you like me to…, Could you…, Why don't you…, You should…</i>.</li></ul>`),
items: [
{ script: [
 ['W', 'David, the team lunch was planned for Wednesday, but the restaurant just called. They\'re closed that day for repairs.'],
 ['M', 'Oh no. Can we move it to Thursday?'],
 ['W', 'Thursday is fine for everyone except Anna — she\'s visiting a client. How about Friday at noon?'],
 ['M', 'Friday works. Why don\'t you send an e-mail to the team to let them know?']],
 qs: [
  Q('Why was the original plan changed?', 'A client is visiting.|The restaurant will be closed.|The team is too busy.|The weather is bad.', 'B', '“They\'re closed that day for repairs.” → nhà hàng **đóng cửa**.'),
  Q('When will the team lunch probably take place?', 'Wednesday|Thursday|Friday|Next week', 'C', 'Thứ Năm Anna bận → “How about Friday at noon?” – “Friday works.” Thông tin thay đổi giữa chừng: cẩn thận!'),
  Q('What does the man suggest the woman do?', 'Call the restaurant|Visit a client|Inform the team|Choose a new restaurant', 'C', '“Why don\'t you send an e-mail to the team…?” → **thông báo cho nhóm** (inform).')
 ] },
{ script: [
 ['M', 'Hi, I bought this jacket here last week, but it\'s too small. I\'d like to exchange it for a larger size.'],
 ['W', 'Of course. Do you have your receipt?'],
 ['M', 'Yes, here it is.'],
 ['W', 'Thank you. Unfortunately, we don\'t have a large in blue right now. We do have it in black, or I could order a blue one for you. It would arrive in about five days.'],
 ['M', 'I\'ll take the black one, then. I need it for a trip this weekend.']],
 qs: [
  Q('What does the man want to do?', 'Get a refund|Exchange an item|Buy a gift|Repair a jacket', 'B', '“I\'d like to exchange it for a larger size.”'),
  Q('What does the woman offer to do?', 'Give a discount|Order an item|Deliver to his home|Alter the jacket', 'B', '“I could order a blue one for you” → **đặt hàng**.'),
  Q('Why does the man choose the black jacket?', 'He prefers the color.|It is cheaper.|He needs it soon.|It fits better.', 'C', '“I need it for a trip this weekend” → cần **sớm**, không đợi 5 ngày được.')
 ] },
{ script: [
 ['W', 'Kenji, I heard you\'re going to the trade show in Chicago next month.'],
 ['M', 'That\'s right. I\'ll be showing our new line of kitchen appliances. It\'s my first time running the booth, so I\'m a little nervous.'],
 ['W', 'You\'ll be fine. When I went last year, the hardest part was carrying all the brochures. I recommend shipping them to the hotel in advance.'],
 ['M', 'That\'s a great idea. I\'ll contact the shipping department this afternoon.']],
 qs: [
  Q('What will the man do in Chicago?', 'Attend a training course|Show some products|Visit a factory|Interview job candidates', 'B', '“I\'ll be showing our new line of kitchen appliances” → trưng bày **sản phẩm**.'),
  Q('What does the woman recommend?', 'Arriving early|Hiring an assistant|Sending materials ahead of time|Staying at a different hotel', 'C', '“shipping them to the hotel in advance” = **gửi tài liệu trước** (paraphrase).'),
  Q('What will the man do this afternoon?', 'Print brochures|Book a flight|Contact a department|Pack his suitcase', 'C', '“I\'ll contact the shipping department this afternoon.”')
 ] },
{ script: [
 ['M', 'Sarah, what did you think of the candidates we interviewed today?'],
 ['W', 'I was impressed with Ms. Romero. She has ten years of experience in marketing, and her ideas for social media were very creative.'],
 ['M', 'I agree, but she\'s asking for a higher salary than we planned.'],
 ['W', 'True. Let me talk to the finance director tomorrow and see if we have more room in the budget.']],
 qs: [
  Q('What is the woman\'s opinion of Ms. Romero?', 'She is too inexperienced.|She is very creative.|She asked too many questions.|She was late for the interview.', 'B', '“her ideas for social media were very creative”.'),
  Q('What concern does the man mention?', 'The salary request|The start date|The job location|The candidate\'s references', 'A', '“she\'s asking for a higher salary than we planned” → **mức lương**.'),
  Q('What will the woman do tomorrow?', 'Call Ms. Romero|Post a job advertisement|Speak with a director|Interview more candidates', 'C', '“Let me talk to the finance director tomorrow.”')
 ] }
] });

addSet({ id: 'p3-infer', group: 'p3', title: 'Hội thoại – Suy luận & câu hỏi có bảng biểu', book: '88–96',
tips: P3TIP(`<ul><li><b>“What does the man mean when he says, '…'?”</b> – hiểu câu đó trong ngữ cảnh: <i>“I've got a lot on my plate”</i> = rất bận; <i>“That's out of the question”</i> = không thể.</li><li><b>Câu có hình</b>: xem bảng trước khi nghe. Người nói thường nói thông tin <b>khác cột</b> với câu hỏi (nói tên → hỏi giá; nói giờ → hỏi phòng).</li></ul>`),
items: [
{ graphic: `<b>Room Booking – Tuesday</b>\nRoom 101 …… 9:00 – 11:00\nRoom 102 …… 11:00 – 1:00\nRoom 201 …… 1:00 – 3:00\nRoom 202 …… 3:00 – 5:00`,
 script: [
 ['W', 'Paul, I need to book a meeting room for the budget review on Tuesday. I was going to take the morning slot, but the finance manager can\'t come until after lunch.'],
 ['M', 'Then how about the one o\'clock slot? It\'s the only free time before three.'],
 ['W', 'That works. The managers will be there for the whole two hours, so I\'ll order some coffee and snacks too.'],
 ['M', 'Good idea. I\'ll set up the projector for you.']],
 qs: [
  Q('Look at the graphic. Which room will the woman probably book?', 'Room 101|Room 102|Room 201|Room 202', 'C', 'Họ chọn khung “one o\'clock” → theo bảng là **Room 201** (1:00–3:00). Đây là kiểu câu nối thông tin nghe được với hình.'),
  Q('Why can\'t the woman use the morning slot?', 'The room is too small.|A manager is unavailable.|The projector is broken.|It is already booked.', 'B', '“the finance manager can\'t come until after lunch” → quản lý **không rảnh**.'),
  Q('What does the man offer to do?', 'Order snacks|Contact the manager|Prepare some equipment|Change the date', 'C', '“I\'ll set up the projector for you” → chuẩn bị **thiết bị**. Bẫy: người phụ nữ mới là người đặt đồ ăn.')
 ] },
{ script: [
 ['M', 'Jenny, could you take over the Henderson account while I\'m on vacation next week?'],
 ['W', 'I\'d like to help, but I\'ve got a lot on my plate right now. I\'m preparing the annual report, and it\'s due on Monday.'],
 ['M', 'I understand. Maybe I\'ll ask Tom, then. He just finished his project.'],
 ['W', 'That\'s a good idea. I can still answer quick questions if Mr. Henderson calls, though.']],
 qs: [
  Q('What does the woman mean when she says, "I\'ve got a lot on my plate right now"?', 'She is eating lunch.|She is very busy.|She needs more information.|She has finished her work.', 'B', 'Thành ngữ *a lot on my plate* = **có nhiều việc phải làm**. Bẫy nghĩa đen: *plate* (cái đĩa) → ăn trưa.'),
  Q('Why is the man going to be away?', 'He will be on vacation.|He is attending a conference.|He is visiting a client.|He is moving to a new office.', 'A', '“while I\'m on vacation next week”.'),
  Q('What can be inferred about Tom?', 'He is Mr. Henderson\'s manager.|He has time available.|He is preparing a report.|He is going on vacation.', 'B', '“He just finished his project” → suy ra Tom **đang rảnh** (có thời gian). Câu suy luận: thông tin không nói thẳng.')
 ] },
{ graphic: `<b>Riverside Café – Catering Menu</b>\nSandwich platter ………… $45\nSalad bowl ……………… $30\nFruit tray ……………… $25\nPastry box ……………… $20`,
 script: [
 ['W', 'Hi, I\'d like to order some food for a training session at our office tomorrow. We\'ll have about fifteen people.'],
 ['M', 'Sure. Most of our customers get the sandwich platter for groups that size.'],
 ['W', 'Actually, we\'ll have lunch afterward, so I\'d just like something light. I\'ll take the fruit tray.'],
 ['M', 'No problem. We can deliver it by nine. Could I have your office address?']],
 qs: [
  Q('Look at the graphic. How much will the woman pay?', '$45|$30|$25|$20', 'C', 'Cô chọn **fruit tray** → theo bảng là **$25**. Bẫy: người bán gợi ý sandwich platter ($45) nhưng cô không chọn.'),
  Q('Why does the woman want something light?', 'Some participants are on a diet.|Lunch will be served later.|The budget is limited.|The session is very short.', 'B', '“we\'ll have lunch afterward” → sẽ có **bữa trưa sau đó**.'),
  Q('What does the man ask for?', 'A phone number|A payment method|An address|The number of guests', 'C', '“Could I have your office address?”')
 ] }
] });

/* ---------- PART 4 ---------- */
const P4TIP = x => `<p>Một người nói: thông báo, tin nhắn thoại, quảng cáo, giới thiệu diễn giả, bản tin, hướng dẫn tham quan… <b>Câu đầu</b> thường cho biết loại bài nói, người nói và người nghe.</p>${x}`;

addSet({ id: 'p4-main', group: 'p4', title: 'Bài nói – Ý chính (người nói, người nghe, mục đích)', book: '115–118',
tips: P4TIP(`<ul><li><b>Audience</b>: “Who is the talk intended for?” – <i>Attention passengers / Welcome, new employees / Dear shoppers</i>.</li><li><b>Purpose</b>: “Why is the speaker calling?” – <i>I'm calling to… / The purpose of today's meeting is…</i>.</li><li><b>Location</b>: <i>flight, gate</i> (sân bay); <i>aisle, checkout</i> (siêu thị); <i>exhibit, gallery</i> (bảo tàng).</li></ul>`),
items: [
{ script: [
 ['N', 'Attention, passengers on Flight 286 to Vancouver. Due to strong winds, this flight has been delayed by approximately forty-five minutes. The new departure time is 4:15. Boarding will now take place at Gate 22 instead of Gate 18. We apologize for the inconvenience and thank you for your patience.']],
 qs: [
  Q('Where is the announcement being made?', 'At a train station|At an airport|On a ship|At a bus terminal', 'B', '*Flight 286, boarding, Gate* → **sân bay**.'),
  Q('What has caused the delay?', 'Mechanical problems|The weather|A late crew member|Heavy traffic', 'B', '“Due to strong winds” → **thời tiết**.'),
  Q('What are listeners asked to do?', 'Go to a different gate|Show their tickets|Collect their luggage|Wait for another announcement', 'A', '“Boarding will now take place at Gate 22 instead of Gate 18” → ra **cổng khác**.')
 ] },
{ script: [
 ['W', 'Hello, this message is for Mr. Grant. This is Laura Simmons from Brightway Office Supplies. I\'m calling about the order you placed on Monday for twenty office chairs. Unfortunately, the model you chose is no longer being made. We do have a similar model in stock at the same price. I\'ve e-mailed you a picture of it. Please call me back at 555-0192 to let me know if that\'s acceptable.']],
 qs: [
  Q('Who most likely is the speaker?', 'A furniture designer|A supplier\'s employee|A delivery driver|An office manager', 'B', '“This is Laura Simmons from Brightway Office Supplies” → **nhân viên công ty cung cấp**.'),
  Q('What is the purpose of the call?', 'To confirm a delivery date|To report a problem with an order|To request a payment|To advertise a sale', 'B', '“I\'m calling about the order… Unfortunately, the model… is no longer being made.” → báo **vấn đề** với đơn hàng.'),
  Q('What has the speaker sent to Mr. Grant?', 'An invoice|A catalog|A photograph|A contract', 'C', '“I\'ve e-mailed you a picture of it” → picture = **photograph**.')
 ] },
{ script: [
 ['M', 'Good morning, everyone, and welcome to your first day at Norton Engineering. I\'m Ray Fields, the human resources manager. This morning, you\'ll get a tour of the building and receive your employee ID cards. After lunch, you\'ll meet your team leaders, who will show you your workstations. Before we start, please make sure you\'ve signed the forms in your welcome packet.']],
 qs: [
  Q('Who is the talk intended for?', 'New employees|Clients|Team leaders|Engineering students', 'A', '“welcome to your first day at Norton Engineering” → **nhân viên mới**.'),
  Q('What will listeners do this morning?', 'Meet their team leaders|Take a tour|Attend a lecture|Have lunch with the director', 'B', '“This morning, you\'ll get a tour of the building”. Gặp trưởng nhóm là **sau bữa trưa**.'),
  Q('What does the speaker ask listeners to do first?', 'Sign some forms|Take a photograph|Choose a workstation|Read a manual', 'A', '“Before we start, please make sure you\'ve signed the forms”.')
 ] }
] });

addSet({ id: 'p4-detail', group: 'p4', title: 'Bài nói – Chi tiết (số liệu, lý do, kế hoạch)', book: '121–126',
tips: P4TIP(`<ul><li>Nghe kỹ <b>con số</b>: 15 / 50, 13 / 30 (fifteen / fifty – trọng âm khác nhau).</li><li>Câu hỏi “What will happen next / What will listeners do next?” → cuối bài.</li><li>Đáp án thường <b>paraphrase</b>: “half price” = 50% off; “free of charge” = no cost.</li></ul>`),
items: [
{ script: [
 ['W', 'Shoppers, don\'t miss this weekend\'s special event at Green Valley Market! All fresh fruit and vegetables are fifteen percent off through Sunday. And if you spend more than fifty dollars, you\'ll receive a free reusable shopping bag. Also, our new bakery section is now open, offering fresh bread every morning starting at seven. Visit our customer service desk to sign up for our rewards card.']],
 qs: [
  Q('How much is the discount on fresh produce?', '5 percent|15 percent|50 percent|70 percent', 'B', '“fifteen percent off” – phân biệt **fifteen** (nhấn âm sau) và **fifty** (nhấn âm đầu).'),
  Q('How can customers get a free bag?', 'By signing up for a card|By spending over $50|By shopping before 7 a.m.|By visiting the bakery', 'B', '“if you spend more than fifty dollars, you\'ll receive a free reusable shopping bag”.'),
  Q('What is new at the store?', 'A bakery section|A parking lot|A delivery service|A café', 'A', '“our new bakery section is now open”.')
 ] },
{ script: [
 ['M', 'Hi team, I have a quick update about the office move. Originally, we planned to move to the new building on March 3, but the painting isn\'t finished yet, so the move has been pushed back to March 10. Please pack your personal items by the eighth. The moving company will provide boxes, and they\'ll be delivered to each floor on Monday. If you have any questions, contact Linda in Facilities.']],
 qs: [
  Q('Why has the move been delayed?', 'The moving company is busy.|Painting work is not complete.|The boxes have not arrived.|The lease has not been signed.', 'B', '“the painting isn\'t finished yet” → sơn **chưa xong**.'),
  Q('By when should employees pack their items?', 'March 3|March 8|March 10|Next Monday', 'B', '“Please pack your personal items by the eighth.” Ngày chuyển là 10, cẩn thận nhầm.'),
  Q('Who should listeners contact with questions?', 'The moving company|Their manager|Linda|The painter', 'C', '“contact Linda in Facilities”.')
 ] },
{ script: [
 ['W', 'Welcome to the Harbor City Museum. I\'m Ana, and I\'ll be your guide today. Our tour will last about ninety minutes. We\'ll start with the history of the port on the first floor, then move up to the modern art gallery. Please note that photography is not allowed in the art gallery. At the end of the tour, you\'re welcome to visit our gift shop, where tour members receive ten percent off.']],
 qs: [
  Q('How long will the tour last?', '30 minutes|60 minutes|90 minutes|2 hours', 'C', '“about ninety minutes”.'),
  Q('What are listeners told about the art gallery?', 'It is closed today.|Photos are not permitted.|It is on the first floor.|Admission costs extra.', 'B', '“photography is not allowed” → **không được chụp ảnh** (not permitted).'),
  Q('What will tour members receive at the gift shop?', 'A free poster|A discount|A guidebook|A coffee', 'B', '“receive ten percent off” → **giảm giá**.')
 ] }
] });

addSet({ id: 'p4-infer', group: 'p4', title: 'Bài nói – Suy luận & có bảng biểu', book: '128–134',
tips: P4TIP(`<ul><li>“What does the speaker imply when she says…?” – hiểu ý ngầm.</li><li>Câu có hình: đọc tiêu đề, các cột, tìm điểm "đặc biệt" (thay đổi, huỷ, giá khác).</li></ul>`),
items: [
{ graphic: `<b>Weekly Schedule – Fitness Center</b>\nMonday ……… Yoga\nTuesday ……… Spinning\nWednesday …… Pilates\nThursday …… Boxing`,
 script: [
 ['M', 'Hello members. I want to let you know about a change to this week\'s class schedule. Our Pilates instructor, Maria, is attending a training course, so her class is cancelled this week. Instead, we\'ll offer a free stretching workshop at the same time. Spaces are limited to twenty people, so please sign up at the front desk as soon as possible.']],
 qs: [
  Q('Look at the graphic. On which day will the free workshop be held?', 'Monday|Tuesday|Wednesday|Thursday', 'C', 'Workshop thay cho lớp **Pilates** “at the same time” → theo lịch là **Wednesday**.'),
  Q('Why is a class cancelled?', 'The room is being repaired.|An instructor is unavailable.|Not enough people signed up.|The center is closing early.', 'B', 'Maria đi học khoá đào tạo → giáo viên **không có mặt**.'),
  Q('Why should listeners register soon?', 'The price will increase.|Space is limited.|The deadline is today.|The class is very popular online.', 'B', '“Spaces are limited to twenty people”.')
 ] },
{ script: [
 ['W', 'Hi, Tom, it\'s Rachel. I just looked at the design for the new company brochure. The photos look great, and I like the new logo. But the text on page three is very small. Our customers are mostly older people, you know. Can you send me a revised version by Thursday? The printer needs the final files on Friday morning.']],
 qs: [
  Q('What does the speaker imply when she says, "Our customers are mostly older people, you know"?', 'The photos should show older people.|The text should be larger.|The brochure is too long.|The logo should be changed.', 'B', 'Ngay trước đó cô nói chữ ở trang 3 quá nhỏ → ý ngầm: khách lớn tuổi khó đọc, nên **phóng to chữ**.'),
  Q('What does the speaker like about the design?', 'The colors|The photos|The paper|The price', 'B', '“The photos look great, and I like the new logo.”'),
  Q('When does the printer need the files?', 'Wednesday|Thursday|Friday morning|Friday afternoon', 'C', '“The printer needs the final files on Friday morning.” Thứ Năm là hạn gửi bản sửa cho Rachel.')
 ] }
] });
