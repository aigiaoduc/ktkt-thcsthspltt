# Cẩm nang số KHKT Kon Tum 2027

Web cẩm nang cho các đoàn dự **Cuộc thi nghiên cứu khoa học, kỹ thuật cấp tỉnh Quảng Ngãi năm học 2026–2027**
(10–12/01/2027, Trường THCS THSP Lý Tự Trọng, 232 Phan Chu Trinh, phường Kon Tum, tỉnh Quảng Ngãi).

Nguồn nội dung và ảnh: **Cẩm nang Bộ phận Lễ tân Trường THCS THSP Lý Tự Trọng**, tổng hợp ngày 26/12/2026.
Bản web số do Thầy Trần Hồng Quân tổng hợp, thiết kế — không phải trang chính thức của Sở GDĐT hay Ban Tổ chức.
Lịch trình, quy định chính thức thực hiện theo thông báo của Sở GDĐT Quảng Ngãi và Ban Tổ chức.

## Vì sao đăng GitHub Pages (không dùng InfinityFree)

Cả tỉnh đi thi, mỗi trường ít nhất chục người mở web, ngày thi có thể lên hàng chục nghìn lượt.
InfinityFree giới hạn khoảng **50.000 hits/ngày** (mỗi file tải về tính 1 hit, trang này mở lần đầu
đã hơn chục file) và chạm trần là khóa trang 24 giờ — đúng ngày thi thì rất nguy hiểm.
GitHub Pages không có trần hits kiểu đó, chạy qua CDN của GitHub, HTTPS sẵn, hợp với web tĩnh này.

## Đăng lên GitHub Pages bằng GitHub Desktop (từng bước)

Tên repo đề xuất: **`khkt-kon-tum-2027`** trên tài khoản **aigiaoduc**.
Link dự kiến sau khi đăng: **https://aigiaoduc.github.io/khkt-kon-tum-2027/**

1. Vào github.com, đăng nhập tài khoản **aigiaoduc**, bấm **New repository**.
   Đặt tên `khkt-kon-tum-2027`, chọn **Public**, không tick thêm README/.gitignore/license
   (gói này đã có sẵn), bấm **Create repository**.
2. Mở **GitHub Desktop** → **File → Clone repository** → chọn `aigiaoduc/khkt-kon-tum-2027`
   → chọn thư mục lưu trên máy → **Clone**.
3. Giải nén file zip của gói này, **chép toàn bộ nội dung bên trong** vào thư mục repo vừa clone
   (chép cả file ẩn `.nojekyll`). Sau khi chép, `index.html` phải nằm **ngay gốc repo**,
   cạnh các thư mục `css/`, `js/`, `assets/`. Không chép cả thư mục bọc ngoài vào.
4. Trong GitHub Desktop: ghi nội dung commit (ví dụ `Đăng cẩm nang số KHKT Kon Tum 2027`)
   → **Commit to main** → **Push origin**.
5. Quay lại github.com, mở repo → **Settings → Pages** → mục **Build and deployment**:
   Source chọn **Deploy from a branch**, Branch chọn **main**, thư mục **/ (root)** → **Save**.
6. Chờ 1–3 phút, mở **https://aigiaoduc.github.io/khkt-kon-tum-2027/** kiểm tra trên điện thoại
   và máy tính: logo trường ở đầu trang, đếm ngược, Lịch, Sơ đồ, Tra cứu, nút Gọi, checklist.
7. Gửi link thật cho mu để kiểm tra bản live, làm QR và bài đăng chia sẻ cho các đoàn.

Lưu ý: repo phải để **Public** thì GitHub Pages mới chạy miễn phí. Toàn bộ nội dung trong repo
là thông tin cẩm nang công khai, không có mật khẩu hay dữ liệu riêng tư.

## Logo trường và ảnh khi chia sẻ link

Logo chính của web là **logo Trường THCS-THSP Lý Tự Trọng** tại
`assets/img/logo-truong-ly-tu-trong.png` — dùng ở đầu trang, cuối trang, biểu tượng trình duyệt,
biểu tượng khi cài lên màn hình chính điện thoại và ảnh hiện khi chia sẻ link Facebook/Zalo.

Ảnh chia sẻ (`og:image` / `twitter:image` trong `index.html`) đã đặt sẵn địa chỉ tuyệt đối theo
repo đề xuất:

```html
<meta property="og:url" content="https://aigiaoduc.github.io/khkt-kon-tum-2027/">
<meta property="og:image" content="https://aigiaoduc.github.io/khkt-kon-tum-2027/assets/img/logo-truong-ly-tu-trong.png">
<meta name="twitter:image" content="https://aigiaoduc.github.io/khkt-kon-tum-2027/assets/img/logo-truong-ly-tu-trong.png">
```

**Nếu đổi tên repo hoặc tài khoản khác**, sửa cả 3 dòng trên theo link thật
(`https://<tài-khoản>.github.io/<tên-repo>/...`), tăng `VERSION` trong `sw.js`, commit + push lại.
Facebook/Zalo có thể giữ ảnh cũ trong bộ nhớ đệm một thời gian; dán link kèm `?v=2` ở cuối
khi chia sẻ lần đầu để các nền tảng đọc lại ảnh mới.

## Cập nhật nội dung sau này

- Mọi dữ liệu (lịch, mốc hạn, địa điểm, số điện thoại, album) nằm trong **`js/data.js`** — sửa tại đó,
  không cần đụng giao diện.
- Khi có **chương trình chính thức**: điền giờ từng buổi vào mục `days` → `sessions`
  (có ví dụ mẫu trong chú thích đầu file). Phần "Chờ chương trình chính thức" sẽ tự biến mất.
- Khi có **album ảnh**: điền link vào mục `albums` → `url`, nút "Xem album" sẽ tự hiện.
- Sau mỗi lần sửa, tăng số `VERSION` trong **`sw.js`** (ví dụ `v1.2.1`)
  và sửa `updatedAt` trong `js/data.js`. Người dùng đang mở web sẽ thấy thanh
  "Có bản cẩm nang mới hơn — Cập nhật ngay", không bị kẹt bản cũ.
- Đưa bản mới lên: chép file đã sửa vào thư mục repo → GitHub Desktop **Commit** → **Push**.
  GitHub Pages tự cập nhật sau 1–3 phút.

## Tối ưu cho đông người truy cập

- Trang chủ mở lần đầu chỉ tải phần thiết yếu (HTML/CSS/JS, font, ảnh cổng trường, logo) —
  khoảng dưới 1 MB. Ảnh sơ đồ, từng trang văn bản, ảnh quán xá tải lười (lazy-load)
  khi cuộn hoặc bấm tới, không tải thừa ngay từ đầu.
- Service worker (`sw.js`) lưu cache sau lần mở đầu: mở lại gần như không tốn băng thông
  và xem được khi mất mạng; HTML/JS/CSS luôn hỏi bản mới trước nên không kẹt bản cũ.
- File `.nojekyll` để GitHub Pages phục vụ nguyên trạng, không qua Jekyll.
  Gói GitHub không còn `.htaccess` (GitHub Pages không dùng file này).

## Cấu trúc gói

```
index.html              Trang chính (nằm ở gốc repo, mở là chạy)
.nojekyll               Tắt Jekyll của GitHub Pages
css/style.css           Giao diện
js/data.js              Toàn bộ dữ liệu — sửa nội dung tại đây
js/app.js               Logic: đếm ngược, tìm kiếm, lọc, checklist, xem văn bản
assets/img/             Ảnh thật từ cẩm nang (cổng trường, sơ đồ, bục poster…)
assets/img/docs/        Ảnh từng trang văn bản QĐ 3195, KH 1562, CV 6407
assets/fonts/           Font Be Vietnam Pro (đủ dấu tiếng Việt, chạy offline)
assets/img/logo-truong-ly-tu-trong.png  Logo trường — logo chính + ảnh chia sẻ link
assets/icons/           Biểu tượng trình duyệt + khi cài lên màn hình chính điện thoại
manifest.webmanifest    Khai báo cài như ứng dụng (PWA)
sw.js                   Mở offline sau lần đầu + báo bản mới
README.md               File hướng dẫn này
```

## Lưu ý nội dung

- Giờ từng buổi của 3 ngày thi đang ghi **"Chờ chương trình chính thức"** — không tự suy đoán.
- Địa chỉ ghi theo tỉnh mới **Quảng Ngãi** (phường Kon Tum). Biển hiệu, giấy tờ cũ có thể vẫn ghi
  tỉnh Kon Tum — vẫn là cùng địa điểm.
- Chỗ nghỉ, ẩm thực, in poster, chụp ảnh là thông tin **tham khảo**, không phải giới thiệu của
  Ban Tổ chức; gọi đặt trước và hỏi giá, giờ mở cửa trước khi đi.
- Checklist tick được lưu ngay trên máy người dùng (không gửi đi đâu, không tài khoản, không theo dõi).
