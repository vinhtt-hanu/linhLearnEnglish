# 📘 TOEIC Intro – Website luyện *Pass the TOEIC Test – Introductory Course*

Website tĩnh (HTML/CSS/JS thuần): không cần database, không cần đăng nhập, không cần build. Tiến độ học được lưu trong `localStorage` của trình duyệt.

## Tính năng
| Mục | Mô tả |
|---|---|
| **Học với sách** | 92 mục / 428 trang đã có sẵn, tìm kiếm và lọc tiến độ, lật trang/thu phóng, tiếp tục bài gần nhất, tải PDF riêng từng mục. Có thể chọn thêm sách/đáp án PDF trên máy. Đề và câu trả lời chia hai khung, chấm 1.758 câu trắc nghiệm / ghép đáp án / đúng-sai trong 188 bài nhỏ; audio gốc và script theo track |
| **Ôn 2 ngày** | Kế hoạch cấp tốc 2 ngày, từng bước có link bài luyện + trang sách + audio gốc, tick để theo dõi |
| **Mẹo thi** | Ngữ pháp 1 trang + chiến lược từng Part |
| **Lộ trình sách** | 92 mục theo mục lục sách, đã đối chiếu với bản scan: số trang, link mở đúng track audio gốc (nhà phát hành), ô tick để đánh dấu đã học |
| **Luyện tập** | 43 chủ đề / 394 câu (tab Đọc & Ngữ pháp / tab Nghe) tự soạn theo từng mục sách (Part 1–7, Grammar, Vocabulary). Mỗi câu có giải thích tiếng Việt: vì sao đúng, vì sao các phương án khác là bẫy. Có chế độ *Luyện* (chấm từng câu) và *Thi* |
| **Nghe** | Trong Học với sách: 144 MP3 gốc từ Nhân Trí Việt, chọn track, đổi tốc độ, lặp track và xem script. Bài luyện tự soạn vẫn dùng giọng đọc của trình duyệt |
| **Flashcard** | 300 từ TOEIC theo 12 chủ đề, lặp lại ngắt quãng (SM-2 kiểu Anki) + chế độ gõ từ |
| **Nghe chép** | Dictation, chấm từng từ (đúng / thừa / thiếu) |
| **Đề thi thử** | Đề trộn có bấm giờ, tranh Part 1, câu hỏi/phương án hiện sẵn (có thể ẩn ở Part 1–2), chấm sau khi nộp; mở trực tiếp Practice Test trong sách với trang đề và audio gốc |
| **Sổ lỗi sai** | Lưu mọi câu làm sai; làm đúng khi ôn thì câu đó được xoá khỏi sổ |
| **Chiến lược / Cách học** | Tóm tắt chiến lược từng Part + phương pháp học có cơ sở nghiên cứu |

## Giao diện
Giao diện **TOEIC Giáng sinh** dùng nền hồng–tím, thanh điều hướng hồng/đỏ/xanh và ảnh nhân vật từ [Disney Princess](https://princess.disney.com/). Rapunzel, Cinderella, Pinkie Pie và Twilight Sparkle xuất hiện trong khung Giáng sinh có mũ Noel, tuyết rơi, đèn nhấp nháy và chuyển động CSS. Nội dung trang chủ dùng nhãn học tập, không có quote.

Ảnh Disney nằm trong `assets/disney/`, nguồn gốc tại `assets/disney/sources.json` (© Disney). Hai ảnh pony từ Hasbro Australia qua Wikimedia Commons, giấy phép CC BY 3.0; URL nguồn, tác giả và giấy phép được ghi trong `assets/pony/sources.json` và phần nguồn ảnh ở chân trang. Ảnh đã chuyển sang WebP, phục vụ trực tiếp từ website. Minh họa đề nghe trong `data/images.js` được giữ vì gắn với nội dung câu hỏi.

`css/theme.css` quản lý màu sắc, giao diện sáng/tối, bố cục và keyframe; `data/theme.js` khai báo ảnh và khung Giáng sinh; `js/festive.js` tạo tuyết, dây đèn và điều khiển hiệu ứng. Nút **Hiệu ứng** bật/tắt toàn bộ chuyển động trang trí, lưu lựa chọn trong `settings.festiveEffects`. Mặc định hiệu ứng bật, trừ khi trình duyệt yêu cầu giảm chuyển động. Khi làm bài, tuyết nền được giảm độ đậm.

`js/header.js` giữ header luôn hiện. Khi cuộn quá 120px, header chuyển sang bản gọn 60px; về gần đầu trang thì trở lại kích thước đầy đủ. Menu mở sẽ dùng header đầy đủ. Header có khoảng trống cố định trong bố cục, không trượt ẩn/hiện hay đổi chiều theo từng nhịp cuộn; thanh công cụ đọc sách theo chiều cao header.

## Chạy thử trên máy
Mở `index.html` để học với trang sách, nghe MP3 và làm phiếu trả lời. Để xem tài liệu đáp án/script trực tuyến ngay trong trang, chạy máy chủ cục bộ:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Mở `http://127.0.0.1:4173/#/book`. MP3 và tài liệu script cần kết nối mạng. Khi tài liệu trực tuyến lỗi, có nút thử lại, mở bản gốc và tùy chọn chọn PDF trên máy.

## Host miễn phí (chọn 1 cách)

### Cách 1 – Netlify Drop (nhanh nhất, không cần tài khoản Git)
> Gói web cần `assets/book/` và `data/book-assets.js` để mở sẵn sách. Repo chứa 428 ảnh trang WebP và 92 PDF bài học đã chia (tổng khoảng 230 MiB); `.gitignore` chỉ cho phép các tài nguyên này trong thư mục sách. Bản scan PDF nguồn ở thư mục gốc vẫn được bỏ qua và không cần triển khai.

1. Vào https://app.netlify.com/drop
2. Kéo thả **cả thư mục** `linhLearnEnglish` vào trang.
3. Nhận link dạng `https://ten-ngau-nhien.netlify.app`, gửi cho bạn bè. (Đăng nhập để đổi tên miền con.)

### Cách 2 – GitHub Pages
```bash
cd linhLearnEnglish
git init && git add . && git commit -m "TOEIC study site"
git branch -M main
git remote add origin https://github.com/<tên-bạn>/linhLearnEnglish.git
git push -u origin main
```
Trên GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**. Sau ~1 phút có link `https://<tên-bạn>.github.io/linhLearnEnglish/`.

### Cách 3 – Cloudflare Pages / Vercel
Tạo project mới từ repo GitHub ở trên, *Framework preset: None*, *Build command*: để trống, *Output directory*: `/`.

Với Cloudflare đã liên kết Git, chọn nhánh production `main` và bật tự động triển khai. Tài nguyên sách nằm trong repo nên sẽ được deploy cùng website, không cần tải sách lên thủ công. Có thể đặt *Build command* thành `node scripts/check-book-assets.mjs` để dừng build nếu thiếu trang sách/PDF. Sau khi deploy, kiểm tra `/assets/book/pages/017.webp` trả về ảnh và `/assets/book/lessons/r0-13.pdf` mở được PDF.

## Thêm câu hỏi / từ vựng
Tất cả nội dung nằm trong thư mục `data/`:
- Câu trắc nghiệm: `Q('Câu hỏi ___', 'A|B|C|D', 'B', 'Giải thích')` – chữ cái là **đáp án đúng theo thứ tự bạn viết**. Thứ tự hiển thị sẽ được tự động xáo trộn, nên phần giải thích **không** nên nhắc tới (A)/(B).
- Bài có nhiều câu hỏi (Part 3/4/6/7): `{ script: [['W','...'],['M','...']], qs: [Q(...), ...] }` hoặc `{ passage: '... [1] ...', qs: [...] }`.
- Flashcard: thêm dòng `['word', 'n', 'nghĩa', 'Example sentence.']` vào `data/flashcards.js`. Có thể thêm phần tử thứ 5 `{forms: ['dạng biến đổi']}` để khai báo đáp án hợp lệ, ví dụ `main courses` hoặc `assigned`. Từ thay thế phân tách bằng `/`, dạng ghi trong ngoặc như `shelf (shelves)` cũng được nhận riêng. Không đổi nhãn từ cũ vì tiến độ dùng nhãn đó làm mã thẻ.
- Thêm câu mới **vào cuối** danh sách của một bộ đề để không làm lệch tiến độ đã lưu.

Lộ trình và lịch SRS chỉ gợi ý thứ tự học. Mọi bộ thẻ luôn mở, kể cả khi đã đạt mục tiêu thẻ mới hoặc chưa đến ngày ôn. Phiên gợi ý ưu tiên thẻ đến hạn và mục tiêu thẻ mới; hết phiên có thể học tiếp hoặc ôn lại cả bộ ngay. Ôn đúng trước hạn giữ nguyên lịch SRS; quên sẽ được hẹn lại sớm. Bài gõ từ kiểm tra khả năng nhớ từ vựng, nhận các dạng đã khai báo và nhắc riêng dạng dùng trong câu ví dụ.

Kiểm tra dữ liệu và quy tắc chấm từ vựng bằng `node scripts/check-vocabulary.mjs`.

## Chuẩn bị lại dữ liệu sách

Bản scan nguồn: `Pass the toeic test introductory- student_s  book.pdf` (428 trang, số trang PDF = trang in + 4). Nội dung được chia thành 92 phạm vi liên tục, bao phủ mỗi trang đúng một lần; giữ chỉ số và khóa tiến độ của 66 mục cũ.

```bash
python3 -m venv .venv
.venv/bin/pip install pymupdf pillow
.venv/bin/python scripts/prepare-book.py
```

- `data/roadmap.js`: tên bài, trang đầu/cuối, liên kết bài luyện và audio.
- `data/book-assets.js`: danh sách PDF từng bài, số trang và SHA-256 của file nguồn.
- `assets/book/pages/`: 428 ảnh WebP; trình đọc chỉ tải trang đang xem.
- `assets/book/lessons/`: 92 PDF đã chia và nén, có thể tải riêng từng bài.
- Sau khi sửa phạm vi trang, chạy lại script để đồng bộ tài nguyên. Nếu chỉ sửa nhãn, track hoặc liên kết bài luyện thì không cần tạo lại ảnh/PDF.
- Trước khi commit, chạy `node scripts/check-book-assets.mjs`; sau `git add`, chạy thêm `node scripts/check-book-assets.mjs --tracked` để bảo đảm đủ ảnh/PDF sẽ có trong bản deploy từ Git. Mỗi file phải nhỏ hơn hoặc bằng 25 MiB.

## Làm bài ngay trên web

Chọn **Học với sách → bài học** để mở màn hình làm bài. Các mục chỉ có lý thuyết vẫn mở trình đọc sách.

- Máy tính: khung đề bên trái, khung trả lời bên phải, cuộn độc lập; kéo thanh giữa hoặc dùng phím trái/phải trên thanh để đổi độ rộng.
- Điện thoại: xem đề và câu trả lời theo chiều dọc, hoặc chuyển “Chỉ xem đề” / “Chỉ trả lời”.
- Mỗi bài nhỏ mở sẵn đúng trang bài tập (`workPages`) và track tương ứng. Các trang nhiều câu tải ảnh lần lượt khi cuộn; chọn đáp án không dựng lại trang sách hoặc audio.
- Bấm **Nộp bài & chấm điểm** để xem số đúng/sai/bỏ trống, tỷ lệ đúng và điểm luyện tập trên thang 10. Câu bỏ trống không được tính đúng; không quy đổi sang điểm TOEIC chính thức.
- Có đánh dấu câu để xem lại, lọc câu chưa làm, ôn riêng câu sai/bỏ trống, làm lại toàn bài và chuyển bài kế tiếp. Giữ 10 kết quả gần nhất theo từng bài nhỏ trong trình duyệt.
- Phiếu đã nộp khóa đáp án; chỉ mở lại khi chọn làm lại/ôn tập. Ôn câu sai giữ các câu đúng trước đó và tính điểm trên chính nhóm câu đang ôn.
- `data/book-notes.js` chứa giải thích tiếng Việt tự soạn cho 70 câu Mini Test ngữ pháp và 6 câu Part 1 đầu tiên; các câu còn lại có gợi ý ôn theo dạng bài. Câu 8 tr. 173 chấp nhận cả *having started* và *starting*, đồng thời ghi rõ đáp án sách và lý do.
- Các đáp án đã kiểm tra và điểm số chạy tại máy, không cần tải PDF lời giải để chấm. Audio/script gốc trực tuyến vẫn cần mạng. Bài tự luận/điền câu chưa lập đáp án vẫn xem trong phần lý thuyết, không bị chấm tự động bằng cách đoán.
- Link đọc lý thuyết: `#/book/<chỉ-số-mục>/read`. Link bài nhỏ: `#/book/<chỉ-số-mục>/work/<id-bài>`.

## Đáp án, audio và script

Nguồn chính thức: [Nhân Trí Việt – Pass the TOEIC Test Introductory](https://www.nhantriviet.com/MP3-PTTT-INTRO).

- `data/book-study.json`: 144 URL MP3 lấy từ trang trên, mốc trang script và 1.758 đáp án theo 188 bài nhỏ (A/B/C/D, ghép a–h, True/False, Fact/Assumption). Giữ số câu trong sách: câu 101–200 của phần Reading không đổi thành 1–100; các nhóm A/B và Practice được lưu riêng.
- `data/book-study.js`: dữ liệu dùng trực tiếp bởi web. Sau khi sửa JSON, chạy `node scripts/build-book-study.mjs` rồi `node scripts/check-book-study.mjs`.
- `js/book-study.js`: trình nghe, chuyển script, ẩn/hiện đáp án, chấm đúng/sai/bỏ trống. Tiến độ phiếu chấm tự động nằm trong `bookSheets`; phiếu cũ trong `sheets` vẫn truy cập qua “Phiếu tự do / phiếu cũ”.
- MP3 phát trực tiếp từ máy chủ Nhân Trí Việt; không có autoplay và không tải MP3 trước khi người học bấm nghe. Kiểm tra HTTP của đủ 144 track ngày 02/12/2026 đều trả 200 và kiểu audio.
- Script và lời giải đầy đủ được đọc trực tiếp trong tài liệu Audioscript & Answer Key mà nhà phát hành liên kết. PDF nguồn có 69 trang; số trong dữ liệu là số trang vật lý của PDF. Với các ví dụ có script in sẵn, mở đúng trang sách đã cung cấp. Bài điền từ/tự luận đối chiếu trong tài liệu gốc; chấm tự động áp dụng cho câu trắc nghiệm đã lập chỉ mục.
- `vendor/pdfjs/`: PDF.js 4.10.38, giấy phép Apache 2.0 kèm trong thư mục. `js/key-viewer.js` tải thư viện khi người học yêu cầu mở script/lời giải, rồi hiển thị trang gốc. PDF nhà phát hành được đọc trong bộ nhớ trình duyệt; không sao chép vào gói web.

## Nguồn nội dung
Mục **Học với sách** dùng các trang trích từ PDF người dùng cung cấp: *Pass the TOEIC Test – Introductory Course*, Miles Craven. Các câu hỏi tương tác trong **Luyện tập** vẫn là bài tự soạn. Audio và tài liệu script/lời giải được mở trực tiếp từ nguồn nhà phát hành. Bộ đáp án trắc nghiệm được lập chỉ mục riêng để chấm phiếu; các ghi chú cách học bằng tiếng Việt là nội dung tự soạn.
