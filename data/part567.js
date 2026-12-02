/* PART 5, 6, 7 – Reading. Câu hỏi & bài đọc tự soạn theo dạng đề TOEIC. */
addSet({ id: 'p5-a', group: 'p5', title: 'Part 5 – Bộ 1 (tổng hợp ngữ pháp + từ vựng)', book: '191–199',
tips: `<p><b>Quy trình 3 bước</b> (Steps to Success): ① Nhìn 4 đáp án → xác định dạng (từ loại / thì / giới-liên từ / từ vựng). ② Tìm "manh mối" quanh chỗ trống. ③ Chọn và chuyển câu – không quá 30 giây.</p>`,
items: [
Q('Please return the ___ form to the reception desk before you leave.', 'complete|completed|completion|completely', 'B', 'Trước danh từ *form* cần tính từ; nghĩa "mẫu đơn **đã được điền**" → quá khứ phân từ *completed* dùng như tính từ.'),
Q('The marketing director will be ___ from the office until next Tuesday.', 'absent|absence|absently|absentee', 'A', 'Sau *will be* cần **tính từ** → *absent* (vắng mặt).'),
Q('___ the train was delayed, most of the participants arrived on time.', 'Despite|Even though|Because of|In spite', 'B', 'Theo sau là mệnh đề + ý tương phản → **Even though**.'),
Q('The new parking rules will ___ effect on the first of next month.', 'take|make|do|give', 'A', 'Collocation **take effect** = có hiệu lực.'),
Q('Mr. Yamamoto ___ the Sydney branch for the past six years.', 'manages|managed|has managed|is managing', 'C', '*for the past six years* → hiện tại hoàn thành **has managed** (đến nay vẫn quản lý).'),
Q('Customers who sign up for the newsletter will receive a ___ discount.', 'special|specially|specialize|specialty', 'A', 'Trước danh từ *discount* → **tính từ** *special*.'),
Q('The conference room is ___ enough for forty people.', 'large|largely|largest|enlarge', 'A', 'Cấu trúc **adj + enough** → *large enough*.'),
Q('All employees are required to attend the safety training, ___ their position.', 'regardless of|instead of|because of|in case', 'A', '**regardless of** = bất kể (vị trí là gì).'),
Q('The shipment was ___ delayed because of a problem at the port.', 'slight|slightly|slighter|slightness', 'B', 'Bổ nghĩa cho V3 *delayed* → trạng từ **slightly**.'),
Q('Ms. Lopez asked her assistant ___ the travel arrangements.', 'confirm|confirming|to confirm|confirmed', 'C', '**ask + O + to V** → *to confirm*.'),
Q('Neither the CEO ___ the vice president was available for comment.', 'or|and|nor|but', 'C', 'Cặp **neither … nor**.'),
Q('The factory has increased ___ by 20 percent this year.', 'produce|productive|production|productively', 'C', 'Sau động từ *increased* cần **danh từ** làm tân ngữ → *production* (sản lượng). *produce* (N) là nông sản.'),
] });

addSet({ id: 'p5-b', group: 'p5', title: 'Part 5 – Bộ 2 (Review Test)', book: '200–203',
tips: `<p>Bộ này trộn đều các chủ điểm: từ loại, thì, đại từ, giới từ, liên từ, từ vựng. Làm ở chế độ <b>Thi</b> và bấm giờ: mục tiêu <b>12 câu trong 6 phút</b>.</p>`,
items: [
Q('If you have any questions about your order, please contact ___ customer service team.', 'we|us|our|ours', 'C', 'Trước cụm danh từ *customer service team* → **tính từ sở hữu** *our*.'),
Q('The hotel offers free shuttle service ___ the airport and the city center.', 'among|between|from|across', 'B', '**between A and B**.'),
Q('Applicants should have at least three years of ___ experience.', 'relevant|relevance|relevantly|relevancy', 'A', 'Trước danh từ *experience* → **tính từ** *relevant* (liên quan).'),
Q('The budget meeting has been ___ until the director returns from Paris.', 'postponed|canceled|delayed off|put', 'A', '"Hoãn **cho đến khi**" → *postponed until*. *canceled* (huỷ) không hợp với *until*.'),
Q('The renovation will be completed ___ the end of the month.', 'by|until|since|during', 'A', 'Hạn hoàn thành → **by** (trước/muộn nhất).'),
Q('Ms. Chang is the ___ qualified candidate for the position.', 'more|most|much|very', 'B', 'So sánh nhất (*the ___ qualified … for the position*) → **most**.'),
Q('Each department manager ___ a copy of the new policy last week.', 'receives|received|has received|will receive', 'B', '*last week* → quá khứ đơn **received**.'),
Q('The software update will ___ improve the speed of your computer.', 'significant|significantly|significance|signify', 'B', 'Đứng giữa *will* và động từ *improve* → **trạng từ** *significantly*.'),
Q('We are pleased to announce that Mr. Ford has ___ the position of sales director.', 'accepted|excepted|expected|accessed', 'A', '**accept a position** = nhận chức. *except* (ngoại trừ) là từ dễ nhầm.'),
Q('Visitors must show photo identification ___ entering the building.', 'before|until|during|since', 'A', '**before + V-ing** = trước khi.'),
Q('The workshop was so popular ___ we had to add another session.', 'that|than|which|as', 'A', 'Cấu trúc **so + adj + that** (quá… đến nỗi).'),
Q('___ wishing to attend the banquet should reply by Friday.', 'Those|They|Whoever|Anyone who', 'A', '**Those (who are) wishing to…** = những ai muốn… *Anyone who* cần động từ chia (Anyone who wishes).'),
] });

addSet({ id: 'p6', group: 'p6', title: 'Part 6 – Hoàn thành đoạn văn', book: '204–220',
tips: `<ul><li>Đọc lướt cả đoạn để biết loại văn bản và mốc thời gian (thì!).</li><li>Câu từ nối: xác định quan hệ giữa câu trước và câu sau.</li><li>Câu chèn câu: câu được chọn phải nối mạch với câu trước và câu sau.</li></ul>`,
items: [
{ passage: `To: All Staff
From: Facilities Department
Subject: Elevator maintenance

Please be aware that the elevators in the east wing [1] on Saturday, June 12, from 8:00 a.m. to 4:00 p.m. During this time, staff working on the weekend should use the stairs or the elevators in the west wing. [2], the east entrance will remain open.

We understand that this may cause some [3]. [4] Thank you for your patience and cooperation.`,
 qs: [
  Q('[1]', 'inspected|will be inspected|were inspecting|have inspected', 'B', 'Thông báo về việc **sắp diễn ra** (Saturday, June 12) và thang máy **bị** kiểm tra → tương lai bị động *will be inspected*.'),
  Q('[2]', 'However|Therefore|For example|Instead', 'A', 'Thang máy phía đông ngừng chạy, **nhưng** lối vào phía đông vẫn mở → quan hệ **tương phản**: *However*.'),
  Q('[3]', 'inconvenience|inconvenient|inconveniently|convenient', 'A', 'Sau *some* cần **danh từ** → *inconvenience* (sự bất tiện).'),
  Q('[4]', 'The new elevators were installed last year.|If you have any questions, please call extension 214.|The west wing will be closed on Saturday.|Staff are not allowed to work on weekends.', 'B', 'Câu kết lịch sự trước lời cảm ơn – cung cấp liên hệ hỏi đáp. Các câu khác mâu thuẫn với nội dung (cánh tây vẫn dùng được, nhân viên có làm cuối tuần).')
 ] },
{ passage: `Dear Ms. Nguyen,

Thank you for your recent order from Pinewood Books. Unfortunately, one of the items you ordered, *The Art of Negotiation*, is currently out of stock. We [1] to receive more copies within two weeks.

The other two books in your order were shipped this morning and should arrive [2] three to five business days. [3]. Alternatively, you may cancel this item and receive a full refund.

Please let us know which option you [4].

Sincerely,
Customer Service Team`,
 qs: [
  Q('[1]', 'expect|expecting|expectation|expected', 'A', 'Chủ ngữ *We* + động từ chính ở hiện tại → *expect* (chúng tôi dự kiến).'),
  Q('[2]', 'within|until|since|along', 'A', '**within** + khoảng thời gian = trong vòng.'),
  Q('[3]', 'We will send the remaining book as soon as it becomes available.|The book was written by a famous author.|Our store is open seven days a week.|Your payment has been declined.', 'A', 'Câu sau bắt đầu bằng *Alternatively* (hoặc là) → câu trước phải là **một lựa chọn khác**: gửi sách khi có hàng.'),
  Q('[4]', 'prefer|preference|preferable|preferably', 'A', 'Mệnh đề *which option you ___* cần **động từ** → *prefer*.')
 ] },
{ passage: `FOR IMMEDIATE RELEASE

Riverside City is pleased to announce the opening of its new public library on Oak Street. The three-story building [1] a children's reading room, a café, and over 100 computers for public use.

"We wanted to create a space where everyone can learn and relax," said Mayor Helen Brooks. [2]. Construction took 18 months and was completed under budget.

The library will be open from 9 a.m. to 8 p.m. daily. Library cards are free for all [3]. Visitors can register online or at the front desk. A grand opening ceremony will be held on Saturday, and the first 200 visitors will receive a free tote bag. [4] early is recommended.`,
 qs: [
  Q('[1]', 'features|featuring|is featured|featured by', 'A', 'Câu cần **động từ chính** ở hiện tại cho chủ ngữ số ít → *features* (có, nổi bật với).'),
  Q('[2]', 'The library replaces an older building that was too small for the growing city.|The mayor was elected four years ago.|Many people prefer reading e-books.|The café serves coffee and sandwiches.', 'A', 'Câu chèn nối tiếp ý mục đích xây thư viện và trước thông tin xây dựng → giải thích **lý do xây mới** hợp lý nhất.'),
  Q('[3]', 'residents|residence|residential|reside', 'A', 'Sau *all* cần danh từ chỉ **người** → *residents* (cư dân).'),
  Q('[4]', 'Arrive|Arriving|Arrived|To arriving', 'B', 'Chủ ngữ của câu là danh động từ: **Arriving** early is recommended.')
 ] }
] });

addSet({ id: 'p7-single', group: 'p7', title: 'Part 7 – Bài đọc đơn (ý chính, chi tiết, suy luận)', book: '234–251',
tips: `<ul><li>Đọc câu hỏi trước → scan tìm từ khoá.</li><li><b>Main idea / purpose</b>: đoạn đầu. <b>Detail</b>: paraphrase. <b>NOT true</b>: loại trừ. <b>Inference</b>: chỉ chọn điều chắc chắn suy ra.</li></ul>`,
items: [
{ passage: `**NOTICE TO ALL TENANTS**

The water supply to the building will be shut off on Thursday, May 8, from 10:00 a.m. to 2:00 p.m. while plumbers replace the main pipe in the basement. We recommend that you store some water in advance for drinking and cooking.

The parking garage will also be closed during this time, as the work vehicles will need access. Tenants may park on Hill Street at no charge.

We apologize for any inconvenience. Questions may be directed to the building manager, Carlos Ruiz, at 555-0147.`,
 qs: [
  Q('What is the purpose of the notice?', 'To announce a rent increase|To inform tenants about maintenance work|To introduce a new building manager|To advertise a parking service', 'B', 'Cả thông báo nói về việc thay ống nước → **công việc bảo trì**.'),
  Q('What are tenants advised to do?', 'Leave the building|Keep some water ready|Contact a plumber|Move their cars to the basement', 'B', '“We recommend that you store some water in advance” → **chuẩn bị sẵn nước** (paraphrase).'),
  Q('What is indicated about parking on Hill Street?', 'It is free.|It is only for work vehicles.|It is closed on Thursday.|It requires a permit.', 'A', '“at no charge” = **miễn phí**.')
 ] },
{ passage: `From: Grace Kim <gkim@sunrisetravel.com>
To: Daniel Moore <dmoore@moorelaw.com>
Subject: Your trip to Lisbon

Dear Mr. Moore,

Thank you for booking your business trip with Sunrise Travel. Your flight to Lisbon departs on October 14 at 7:20 a.m. Please arrive at the airport at least two hours before departure.

As requested, I have reserved a room at the Hotel Avenida for four nights. The hotel is a ten-minute walk from the conference center where you will be speaking. Breakfast is included in the room rate.

I have attached your e-ticket and hotel confirmation. Please let me know if you would like me to arrange transportation from the airport.

Best regards,
Grace Kim`,
 qs: [
  Q('Who most likely is Ms. Kim?', 'A hotel manager|A travel agent|A lawyer|A conference organizer', 'B', 'E-mail từ *sunrisetravel.com*, đặt vé và khách sạn cho khách → **nhân viên đại lý du lịch**.'),
  Q('Why is Mr. Moore going to Lisbon?', 'To take a vacation|To give a talk at a conference|To meet a client|To look for a new office', 'B', '“the conference center where you will be speaking” → **phát biểu tại hội nghị** (suy luận từ chi tiết).'),
  Q('What is NOT mentioned about the hotel?', 'It includes breakfast.|It is near the conference center.|It has a swimming pool.|It has been booked for four nights.', 'C', 'Bài có nói bữa sáng, gần hội nghị, 4 đêm – **không nhắc** bể bơi.'),
  Q('What does Ms. Kim offer to do?', 'Change the flight time|Book airport transportation|Send a paper ticket|Upgrade the room', 'B', '“let me know if you would like me to arrange transportation from the airport”.')
 ] },
{ passage: `**Helen Park** [9:02 A.M.]
Hi Victor, are you coming to the 10 o'clock client meeting?

**Victor Sandoval** [9:04 A.M.]
I'm stuck in traffic on the highway. There was an accident. I might be about 20 minutes late.

**Helen Park** [9:05 A.M.]
No problem. I'll start with the product demonstration, then.

**Victor Sandoval** [9:06 A.M.]
That works. The sales figures are in the shared folder if you need them.

**Helen Park** [9:07 A.M.]
Got it.`,
 qs: [
  Q('Why will Mr. Sandoval be late?', 'He missed his train.|He is delayed by traffic.|He has another meeting.|He forgot about the meeting.', 'B', '“I\'m stuck in traffic on the highway.”'),
  Q('At 9:07 A.M., what does Ms. Park most likely mean when she writes, "Got it"?', 'She has received a package.|She understands where to find the information.|She has finished the presentation.|She has called the client.', 'B', 'Đáp lại tin nhắn “The sales figures are in the shared folder” → *Got it* = **tôi hiểu rồi / biết chỗ lấy rồi**.'),
  Q('What will Ms. Park do first at the meeting?', 'Present sales figures|Introduce Mr. Sandoval|Give a product demonstration|Discuss a contract', 'C', '“I\'ll start with the product demonstration”.')
 ] },
{ passage: `**JOB OPENING – Assistant Store Manager**
Fresh Market, a growing chain of grocery stores, is looking for an assistant manager for our new location in Westfield.

Responsibilities:
• Supervise a team of 15 employees
• Manage inventory and place orders with suppliers
• Handle customer complaints

Requirements:
• At least two years of retail experience
• Ability to work evenings and weekends
• Management experience preferred but not required

To apply, send your résumé to jobs@freshmarket.com by July 31. Interviews will be held in the first week of August.`,
 qs: [
  Q('What is suggested about Fresh Market?', 'It is opening a new store.|It only sells organic food.|It is looking for 15 employees.|It is closing its Westfield store.', 'A', '“our new location in Westfield” → suy ra công ty đang **mở cửa hàng mới**. Bẫy: 15 là số nhân viên cần giám sát.'),
  Q('What is NOT a requirement for the position?', 'Retail experience|Management experience|Weekend availability|Evening availability', 'B', '“Management experience preferred but **not required**” → không bắt buộc.'),
  Q('When will interviews take place?', 'In late July|In early August|In late August|In September', 'B', '“the first week of August” = **đầu tháng Tám**.')
 ] }
] });

addSet({ id: 'p7-multi', group: 'p7', title: 'Part 7 – Bài đọc đôi / ba', book: '252–267',
tips: `<ul><li>Đọc bài 1 cho câu hỏi đầu; câu hỏi cuối thường cần <b>kết hợp 2 bài</b>.</li><li>Gạch chân những thông tin "khớp nối": tên, ngày, mã đơn hàng, giá.</li></ul>`,
items: [
{ passage: `**[Text 1] Advertisement**
**Bayside Conference Center – Room Rental Rates (per day)**
Harbor Room (up to 20 people) ……… $300
Sunset Room (up to 50 people) ……… $550
Ocean Hall (up to 150 people) ……… $1,200
Catering is available for an additional fee. Bookings made 60 days in advance receive a 10% discount.

**[Text 2] E-mail**
To: events@baysidecc.com
From: Priya Shah
Date: March 2
Subject: Booking request

Hello,
I would like to book a room for our company's training seminar on May 20. We expect around 40 participants. We will also need lunch for everyone. Could you please send me the catering menu?
Thank you,
Priya Shah, Lumina Software`,
 qs: [
  Q('What is the purpose of the e-mail?', 'To cancel a reservation|To make a booking request|To complain about a service|To ask for a refund', 'B', 'Subject “Booking request” + “I would like to book a room”.'),
  Q('Which room will Ms. Shah most likely book?', 'Harbor Room|Sunset Room|Ocean Hall|The cafeteria', 'B', 'Bài 2: khoảng **40 người**; bài 1: Sunset Room chứa tới 50 người → phù hợp nhất (Harbor chỉ 20, Ocean Hall quá lớn). Câu kết hợp 2 bài.'),
  Q('Why will Ms. Shah probably receive a discount?', 'She is booking more than one room.|She is booking far in advance.|She is a returning customer.|She does not need catering.', 'B', 'Gửi e-mail ngày **2/3** cho sự kiện **20/5** → hơn 60 ngày trước → được giảm 10% theo bài 1.'),
  Q('What does Ms. Shah request?', 'A list of food options|A map of the center|A discount code|A larger room', 'A', '“Could you please send me the catering menu?” → **danh sách món ăn**.')
 ] },
{ passage: `**[Text 1] Memo**
To: All employees
From: Human Resources
Re: Annual health check

This year's free health check will be held in the second-floor meeting room. Please sign up for one of the following time slots by April 5:
• April 12: 9:00–12:00 (Sales, Marketing)
• April 13: 9:00–12:00 (Accounting, IT)
• April 14: 13:00–16:00 (all other departments)
If you cannot attend on your department's day, contact Maria Lopez in HR.

**[Text 2] E-mail**
To: Maria Lopez
From: Kevin Wu, IT Department
Date: April 3
Subject: Health check

Hi Maria,
I will be at a client's office all morning on my scheduled day. Would it be possible to join the afternoon session instead?
Thanks,
Kevin`,
 qs: [
  Q('What is the main purpose of the memo?', 'To announce a new HR manager|To give information about a health check|To introduce a new department|To change working hours', 'B', 'Memo về “Annual health check” – thời gian, địa điểm, cách đăng ký.'),
  Q('When was Mr. Wu originally scheduled to attend?', 'April 12|April 13|April 14|April 15', 'B', 'Kevin thuộc **IT** (bài 2) → theo bài 1 lịch của IT là **April 13**.'),
  Q('Which session does Mr. Wu want to attend?', 'April 12 morning|April 13 afternoon|April 14 afternoon|April 5 morning', 'C', 'Buổi chiều duy nhất trong lịch là **April 14, 13:00–16:00**.'),
  Q('What is indicated about Mr. Wu\'s e-mail?', 'It was sent before the sign-up deadline.|It was sent to the IT manager.|It was sent after the health check.|It includes a doctor\'s note.', 'A', 'Gửi ngày **April 3**, hạn đăng ký **April 5** → gửi **trước hạn**.')
 ] }
] });
