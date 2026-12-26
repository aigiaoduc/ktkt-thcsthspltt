/* ============================================================
   DỮ LIỆU CẨM NANG SỐ KHKT KON TUM 2027 — sửa tại file này.
   Nguồn: Cẩm nang Bộ phận Lễ tân Trường THCS THSP Lý Tự Trọng,
   tổng hợp 26/12/2026. Địa danh Kon Tum nay thuộc tỉnh Quảng Ngãi.
   Khi có chương trình chính thức: điền "sessions" cho từng ngày,
   điền link album vào "albums", cập nhật "updatedAt".
   ============================================================ */
window.KHKT = {
  updatedAt: "26/12/2026",
  version: "1.0.0",
  contestStart: "2027-01-10T00:00:00+07:00",
  school: {
    name: "Trường THCS THSP Lý Tự Trọng",
    address: "232 Phan Chu Trinh, phường Kon Tum, tỉnh Quảng Ngãi",
    gateNote: "Các đoàn vào cổng phụ (cổng sau) đường Nguyễn Thái Học — đường trước cổng chính đang thi công.",
  },
  /* Mốc hạn — date dùng để tự tính "mốc gần nhất" + tạo file lịch .ics */
  milestones: [
    { date: "2026-12-25", label: "Trước 25/12/2026", title: "Hoàn thành chọn dự án, hoàn thiện hồ sơ", icon: "folder" },
    { date: "2026-12-28", label: "Trước 28/12/2026", title: "Các đơn vị gửi hồ sơ dự thi cấp tỉnh", icon: "send", hot: true },
    { date: "2027-01-02", end: "2027-01-06", label: "02–06/01/2027", title: "Thẩm định hồ sơ, thông báo dự án vào vòng đánh giá trực tiếp", icon: "search" },
    { date: "2027-01-10", end: "2027-01-12", label: "10–12/01/2027", title: "Cuộc thi tại Trường THCS THSP Lý Tự Trọng, phường Kon Tum", icon: "trophy", hot: true },
    { date: "2027-01-15", label: "Trước 15/01/2027", title: "Dự án được chọn hoàn thiện hồ sơ thi cấp quốc gia", icon: "flag" }
  ],
  /* Lịch 3 ngày — sessions để trống = "Chờ chương trình chính thức".
     Khi Sở công bố, điền dạng: sessions:[{time:"07:30", title:"Khai mạc", place:"Nhà đa năng"}] */
  days: [
    { date: "2027-01-10", sessions: [] },
    { date: "2027-01-11", sessions: [] },
    { date: "2027-01-12", sessions: [] }
  ],
  dayContents: ["Khai mạc", "Trưng bày và chấm dự án", "Hội thảo STEM tích hợp", "Tổng kết"],
  fields: [
    "Khoa học động vật", "Khoa học thực vật", "Hóa học", "Hóa sinh",
    "Vi sinh", "Y sinh và khoa học sức khỏe", "Khoa học trái đất và môi trường", "Toán học",
    "Vật lý và thiên văn", "Kỹ thuật cơ khí", "Kỹ thuật môi trường", "Năng lượng: hóa học",
    "Năng lượng: vật lý", "Khoa học máy tính và hệ thống nhúng", "Robot và máy thông minh", "Khoa học xã hội và hành vi"
  ],
  scores: [
    ["Câu hỏi, vấn đề nghiên cứu", 10], ["Thiết kế và phương pháp", 15],
    ["Thực hiện, thu thập dữ liệu", 20], ["Sáng tạo, tác động tiềm năng", 20],
    ["Báo cáo kết quả", 10], ["Thuyết trình, phỏng vấn", 25]
  ],
  dossierChecklist: [
    ["Quyết định cử dự án của đơn vị", "Hồ sơ của đơn vị"],
    ["Giấy xác nhận kết quả học tập, rèn luyện của học sinh", "Hồ sơ của đơn vị"],
    ["Thuyết minh tổ chức nghiên cứu, lựa chọn dự án", "Hồ sơ mỗi dự án"],
    ["Kế hoạch nghiên cứu đã duyệt + tờ khai, phiếu phê duyệt", "Hồ sơ mỗi dự án"],
    ["Báo cáo kết quả nghiên cứu + báo cáo tóm tắt tối đa 300 chữ", "Hồ sơ mỗi dự án"],
    ["Cam kết của học sinh và người hướng dẫn", "Hồ sơ mỗi dự án"],
    ["Nhật ký nghiên cứu, minh chứng dữ liệu gốc", "Hồ sơ mỗi dự án"],
    ["Khai báo công nghệ số, AI (nếu thuộc diện phải khai báo)", "Nếu thuộc diện"],
    ["Đánh giá an toàn, ý kiến chuyên gia, văn bản đồng ý (nếu thuộc diện phải có)", "Nếu thuộc diện"]
  ],
  packingChecklist: [
    ["Trang phục giữ ấm", "Áo khoác, khăn mỏng — sáng Kon Tum se lạnh"],
    ["Thuốc cá nhân", "Kèm thuốc say xe"],
    ["Hồ sơ dự thi", "Hồ sơ, nhật ký nghiên cứu, poster"],
    ["Thiết bị trình bày", "Máy tính, sạc, ổ cắm nối dài"],
    ["Bản lưu trực tuyến", "Google Drive mở được từ điện thoại"],
    ["Dụng cụ sửa mô hình", "Băng keo, kéo, đồ sửa nhỏ"],
    ["Vật dụng thường ngày", "Bình nước, mũ"],
    ["Bục trưng bày poster", "Theo bản vẽ của Sở, đế 110 × 50 cm"]
  ],
  zones: [
    ["Cổng phụ — Nguyễn Thái Học", "Lối vào của các đoàn. Đến nơi ghé bàn thông tin gần cổng trước để được hướng dẫn.", "gate"],
    ["Bàn thông tin", "Gần cổng phụ, có học sinh tình nguyện hướng dẫn; bảo vệ và y tế trực 24/24 trong suốt Cuộc thi.", "info"],
    ["Sân pickleball", "Khu trưng bày dự án và poster — nơi Ban giám khảo nghe thuyết trình, phỏng vấn.", "poster"],
    ["Nhà đa năng", "Khai mạc, hội thảo STEM tích hợp và tổng kết.", "hall"],
    ["Khu A · Khu B · Khu C", "Các dãy phòng học của trường.", "rooms"],
    ["Thư viện · Khu hiệu bộ", "Khu vực trung tâm của trường.", "library"]
  ],
  documents: [
    { id: "tt84", code: "Thông tư 84/2026/TT-BGDĐT", title: "Quy chế Cuộc thi cấp quốc gia",
      summary: "Quy chế quốc gia về Cuộc thi nghiên cứu khoa học, kỹ thuật của học sinh trung học. Báo cáo tóm tắt dự án thực hiện theo văn bản của Bộ và Sở. Cẩm nang không kèm ảnh trang của Thông tư — thầy cô xem văn bản gốc do đơn vị/Sở cung cấp.",
      pages: [] },
    { id: "qd3195", code: "Quyết định 3195/QĐ-SGDĐT", title: "Quy định Cuộc thi cấp tỉnh Quảng Ngãi",
      summary: "Quy định tổ chức Cuộc thi KHKT cấp tỉnh: đối tượng lớp 8–9 THCS và 10–12 THPT, số dự án tối đa mỗi đơn vị, 16 lĩnh vực, thang điểm 100, chấm thi và xếp giải Nhất – Nhì – Ba – Tư.",
      pages: ["qd3195-01", "qd3195-02", "qd3195-03", "qd3195-04", "qd3195-05", "qd3195-06", "qd3195-07", "qd3195-08", "qd3195-09", "qd3195-10"] },
    { id: "kh1562", code: "Kế hoạch 1562/KH-SGDĐT", title: "Kế hoạch tổ chức Cuộc thi 2026–2027",
      summary: "Kế hoạch của Sở GDĐT Quảng Ngãi: các mốc dự kiến trước 25/12/2026, trước 28/12/2026, thẩm định 02–06/01/2027, thi 10–12/01/2027 tại Trường THCS THSP Lý Tự Trọng, trước 15/01/2027 hoàn thiện hồ sơ quốc gia.",
      pages: ["kh1562-01", "kh1562-02", "kh1562-03", "kh1562-04", "kh1562-05"] },
    { id: "cv6407", code: "Công văn 6407/SGDĐT-GDTrH", title: "Hướng dẫn trưng bày poster, bục đế",
      summary: "Hướng dẫn bổ sung: mỗi dự án 02 ghế tại vị trí trưng bày; bục trưng bày poster theo bản vẽ kỹ thuật kèm theo — đế 110 × 50 × 70 cm, khung trên 100 × 150 cm, poster cao 150 cm. Đối chiếu bản vẽ của Sở trước khi đặt làm.",
      pages: ["cv6407-01"] },
    { id: "chuongtrinh", code: "Chương trình ba ngày", title: "Giờ và địa điểm từng buổi",
      summary: "Chờ cập nhật khi có chương trình chính thức của Ban Tổ chức. Trang này sẽ bổ sung ngay khi có thông báo — các đoàn không tự suy đoán giờ khai mạc, giờ chấm hay giờ tổng kết.",
      pages: [], waiting: true }
  ],
  albums: [
    { date: "2027-01-10", label: "Chủ nhật 10/01/2027", url: "" },
    { date: "2027-01-11", label: "Thứ Hai 11/01/2027", url: "" },
    { date: "2027-01-12", label: "Thứ Ba 12/01/2027", url: "" }
  ],
  contacts: [
    { name: "Cô Nguyễn Thị Hiền", role: "Trực lễ tân — Trưởng tiểu ban Lễ tân", phone: "0905 292 202", hot: true },
    { name: "Cô Phạm Thị Thu Hòa", role: "Y tế tại trường — trực 24/24", phone: "0947 687 906", hot: true },
    { name: "Công an phường Kon Tum", role: "198 Phan Chu Trinh, phường Kon Tum, tỉnh Quảng Ngãi", phone: "0260 3864 389", address: "198 Phan Chu Trinh" },
    { name: "In, Quảng cáo Tây Nguyên", role: "In poster — 320 Hùng Vương, phường Kon Tum", phone: "0935 529 357", phone2: "0981 510 179", address: "320 Hùng Vương" }
  ],
  companions: [
    ["Lê Thị Tuyết Vinh", "0775 552 626"], ["Nguyễn Trung Tiến", "0964 248 328"],
    ["Nguyễn Thị Hiền", "0905 292 202"], ["Nguyễn Thị Phương Thanh", "0397 772 717"],
    ["Trần Thị Thu Vân", "0905 865 996"], ["Trương Thị Kim Nhu", "0905 002 586"],
    ["Võ Thị Phương Thảo", "0976 959 353"], ["Nguyễn Thị Lan Anh", "0774 446 475"],
    ["Vũ Thị Việt Thanh", "0973 790 999"], ["Phạm Thị Bích Thảo", "0966 098 968"]
  ],
  songs: [
    ["Về Kon Tum", "Sáng tác: Y Jang Tuyn"], ["Chiều Kon Tum", "Sáng tác: Y Vân"],
    ["Kon Tum bản tình ca đại ngàn", "Album 5 ca khúc về Kon Tum"],
    ["Một chút Kon Tum", "Thơ: Tạ Văn Sỹ · Nhạc: Ngọc Minh"],
    ["Đường về Kon Tum", "Thơ: Dương Quyết Thắng · Nhạc: Đình Nghị"],
    ["Tình ca Măng Đen", "Hát: Bùi Thu Huyền"],
    ["Kon Tum mùa xuân về", "Tốp ca nam nữ"],
    ["Kon Tum ơi! Tôi muốn về nhà rồi", "Skieu Music"]
  ],
  artists: [
    ["Y Rum", "Biểu diễn, dạy nhạc, biên đạo; may và cho thuê trang phục thổ cẩm", ""],
    ["Võ Nguyễn Hồng (HaDy Piano)", "Giáo viên của trường — piano, organ, violin", ""],
    ["Nghĩa Piano", "Piano tại Kon Tum", ""],
    ["Vũ Phạm (VP Music)", "Dạy nhạc", "72 Nguyễn Văn Trỗi"]
  ],
  /* Địa điểm tra cứu: [tên, địa chỉ, điện thoại, ghi chú, điểm, cách trường (m), giờ, (để trống), thẻ]
     Địa chỉ hiển thị tự thêm ", phường Kon Tum, tỉnh Quảng Ngãi" trừ khi thẻ có "far" (điểm đi xa). */
  places: {
    nghi: [
      ["ZicZac", "20 Bạch Đằng", "0377 580 805"], ["Indochine", "30 Bạch Đằng", "0918 766 611"],
      ["Ngọc Linh", "718 Trần Phú (nối dài)", "0814 542 579"], ["Hoàng Thịnh", "605 Nguyễn Huệ", "0260 388 7997"],
      ["Hoàng Vân", "01A Hoàng Văn Thụ", "0260 370 2999"], ["Anh Khoa", "270 Lê Hồng Phong", "0260 385 8858"],
      ["Windown 1 và 2", "189 Đoàn Thị Điểm", "0909 099 977"], ["Xà Nu", "370 Trần Hưng Đạo", "0260 388 5555"],
      ["Hào Hoa", "361 Trần Hưng Đạo", "0260 382 2228"], ["An Thái", "39 Lý Thường Kiệt", "0260 381 5555"],
      ["Hội An", "113 Phan Đình Phùng", "0260 386 2593"], ["Thành Thu", "773 Phan Đình Phùng", "0988 420 691"],
      ["Bông Villa Hotel & Apartment", "41 Âu Cơ", "0705 417 417"],
      ["Bông Boutique Hotel", "Khu Sân vận động", "0935 712 347", "", null, null, "", ""],
      ["Bắc Hương", "196 Trần Hưng Đạo", "0935 911 889"], ["Trúc Hoàng Hà", "116 Ngô Quyền", "0260 370 0999"],
      ["Hồng My", "09 Ngô Quyền", "0984 149 118"], ["Thịnh Phát", "624 Nguyễn Huệ", "0983 444 929"],
      ["Minh Thắng", "710 Phan Đình Phùng", "0975 566 920"], ["Hoàng Nhi", "196 Lê Lợi", "0825 671 579"],
      ["SacLy", "202 Lê Lợi", "0905 901 777"]
    ],
    sang: [
      ["Phở khô Gia Lai Hồng", "222 Phan Chu Trinh", "", "Gần trường", 4.4, 150, "Đóng 22:00"],
      ["Phở khô Hoàng", "61 Phan Đình Phùng", "", "", 4.4, null, "Đóng 22:00"],
      ["Bún bò Huế bà Tuyết", "05 Đoàn Thị Điểm", "", "", 4.5, 500, "Đóng 11:30"],
      ["Bún riêu chả cá 9 Hùng", "69 Đoàn Thị Điểm", "", "Bán buổi sáng", 4.7],
      ["Bánh canh cá lóc Anh Đức", "17 Đoàn Thị Điểm", "", "", 4.4, 500, "Đóng 21:00"],
      ["Cháo lòng, cháo sườn cô Thanh", "35 Đoàn Thị Điểm", "", "", null, 500],
      ["Xôi Xéo Kon Tum", "40 Đoàn Thị Điểm", "", "Xôi xéo, xôi mặn — bán buổi sáng", 5.0, null, "Bán buổi sáng", "", "img:xoi-xeo.jpg"]
    ],
    trua: [
      ["Cơm, bún, phở Minh Thư", "260 Phan Chu Trinh", "", "Đối diện trường", null, 80, "Đóng 19:00"],
      ["Quán cơm chay", "27 Lê Lợi", "", "", 4.9, null, "Đóng 19:30"],
      ["Quán Chay Từ Bi", "09 Nguyễn Thiện Thuật", "", "", 4.6],
      ["Cơm gà Ngọc Sương", "81 Đoàn Thị Điểm", "", "", 4.3, null, "Đóng 20:30"],
      ["Quán cơm Phương Dung", "36 Lê Hồng Phong", "", "", 4.3],
      ["Bún Chả Cô Hương", "38 Đoàn Thị Điểm", "0935 832 867", "Bán buổi trưa", 4.5, null, "Bán trưa", "", "img:bun-cha.jpg"],
      ["Bún chả nem rán", "11 Lê Hồng Phong", "", "", 4.5, 700, "Đóng 19:30"]
    ],
    chieu: [
      ["Gỏi lá Yến Vy", "43 Trần Cao Vân", "", "Đặc sản Kon Tum", 4.6, null, "Trưa – 22:00"],
      ["Gỏi lá Sức Sống Mới", "32 Trần Cao Vân", "", "Gỏi lá, gà nướng, cơm lam", 4.8, null, "Trưa – tối"],
      ["Bún mắm cô Phương", "375 Phan Chu Trinh", "", "Bán buổi chiều"],
      ["Lẩu Sâm Kontum", "555 Nguyễn Huệ", "", "", 4.6],
      ["Bò nướng khói Anh Ba", "30 Phan Chu Trinh", "", "", 4.5],
      ["Phở khô, cháo gà Kim", "709 Phan Đình Phùng", "", "Mở tới 2:00 sáng", 4.6, null, "Đến 2:00 sáng", "", "late"],
      ["Quán ăn vặt Bèo", "724 Phan Đình Phùng", "", "", 4.8, null, "Đóng 22:00"]
    ],
    uong: [
      ["Nước ép THÈM", "Phố Ẩm thực Bạch Đằng", "", "", 5.0, null, "Mở 15:00"],
      ["Nước ép, trà trái cây, trà sữa", "99 Lê Hồng Phong", "", "", null, 700, "Đóng 21:00"],
      ["Nước mía Ruby", "161 Trần Hưng Đạo", "", "Có bánh lọc Huế", null, null, "Đóng 18:30"],
      ["Nước mía Tybyxy", "215 Trần Nhân Tông"],
      ["Góc Đẩu", "195 Đoàn Thị Điểm", "", "", 4.1, 400, "Đóng 22:00"]
    ],
    cafe: [
      ["Phố đêm Đăk Bla", "Bờ kè sông Đăk Bla, cạnh Bảo tàng cơ sở 2", "", "Hợp dạo buổi tối", null, null, "Buổi tối", ""],
      ["Gieo Coffee & Roastery", "12 Tăng Bạt Hổ", "", "", 4.8, null, "Đóng 22:00"],
      ["Ly Kàfé", "243 Bà Triệu", "", "", 4.7, null, "Đóng 22:30"],
      ["Phúc Coffee", "466 Trần Phú", "", "", 4.5, null, "Đóng 22:00"],
      ["Maika Tea & Coffee", "344 Hùng Vương", "", "", 4.4, null, "Đóng 22:00"],
      ["Smile Coffee", "288 Trần Nhân Tông", "", "Sân vườn", 4.1, null, "Đóng 22:00"]
    ],
    gan: [
      ["Nhà ngục Kon Tum", "Đường Trương Quang Trọng", "", "Di tích quốc gia đặc biệt", null, null, "Chiều mở 13:30", ""],
      ["Nhà thờ Gỗ Kon Tum", "Đường Nguyễn Huệ", "", "Mặc lịch sự khi tham quan", null, null, "", ""],
      ["Tòa Giám mục Kon Tum", "146 Trần Hưng Đạo", "", "Công trình cổ 1935", null, null, "Chiều mở 14:00"],
      ["Nhà rông Kon Klor", "Làng Kon Klor, đường Trần Hưng Đạo", "", "Nhà rông người Ba Na", null, null, "", ""],
      ["Cầu treo Kon Klor", "Đường Bắc Kạn", "", "Qua sông Đăk Bla", null, null, "", ""],
      ["Bảo tàng Kon Tum", "Đường Nguyễn Huệ", "", "", null, 600, "Chiều mở 13:00", ""],
      ["Làng Kon Kơ Tu", "Cách trung tâm khoảng 8 km", "", "Làng Ba Na bên sông Đăk Bla", null, 8000, "", ""],
      ["Cồng chiêng Tây Nguyên", "Hỏi tại các làng du lịch quanh Kon Tum", "", "Di sản văn hóa phi vật thể UNESCO", null, null, "", ""]
    ],
    xa: [
      ["Măng Đen — thác Pa Sỹ", "Măng Đen, khoảng 60 km theo Quốc lộ 24", "", "Rừng thông, hồ, thác — đi trọn buổi", null, 60000, "", "", "far"],
      ["Chùa Khánh Lâm", "Măng Đen, cách thác Pa Sỹ 3,4 km", "", "", null, 63000, "", "", "far"],
      ["Chiến thắng Đăk Tô – Tân Cảnh", "Đăk Tô, khoảng 40 km", "", "Di tích quốc gia đặc biệt", null, 40000, "", "", "far"],
      ["Cột mốc ba nước Bờ Y", "Bờ Y, khoảng 60 km", "", "Việt Nam – Lào – Campuchia, nhớ mang căn cước", null, 60000, "", "", "far"],
      ["Ngục Đăk Glei", "Đăk Glei, khoảng 95 km", "", "Nơi từng giam nhà thơ Tố Hữu — cần trọn ngày", null, 95000, "", "", "far"]
    ],
    chup: [
      ["Koala Photo Vincom", "02 Phan Đình Phùng", "", "", 4.9],
      ["Photostar Kon Tum", "292 Phan Chu Trinh", "", "", 4.9, 350],
      ["Lephong Wedding Studio", "209 Phan Chu Trinh", "", "Chụp ảnh, quay phim lưu niệm", 5.0],
      ["Vàng Studio", "155 Ngô Quyền", "", "", 5.0],
      ["Hi Studio", "125 Đoàn Thị Điểm", "", "", 5.0, 350],
      ["BIN Studio", "08 Đinh Công Tráng", "", "", 5.0],
      ["Hoàng Tour Măng Đen", "Kon Tum — Măng Đen — Pleiku", "", "Có flycam (bay phải được phép)", null, null, "", ""]
    ],
    in: [
      ["In, Quảng cáo Tây Nguyên", "320 Hùng Vương", "0935 529 357", "Cách trường khoảng 1,6 km · 5 phút đi xe. Chủ nhật 10/01/2027 tiệm nghỉ — hẹn nhận muộn nhất chiều Thứ Bảy 09/01. Số phụ: 0981 510 179.", null, 1600, "7:30–17:30, Thứ Hai–Thứ Bảy", "", "img:tiem-in.jpg"]
    ],
    nhathuoc: [
      ["Nhà thuốc CĐKT", "347 Bà Triệu", "", "Gần trường nhất", null, 400],
      ["FPT Long Châu", "59 Hoàng Văn Thụ", "", "", null, 600, "Đóng 22:00"],
      ["FPT Long Châu", "768 Phan Đình Phùng", "", "", null, 700, "Đóng 22:00"],
      ["Nhà thuốc Hạnh Nguyên", "293 Trần Phú", "", "", null, 1100, "Đóng 21:00"],
      ["Nhà thuốc Quảng Thành", "273 Trần Phú", "", "", null, 1100, "Đóng 22:00"],
      ["Thuốc Tây Danh", "369 Trần Hưng Đạo", "", "Mở cả đêm — nên gọi trước", null, null, "Mở cả đêm", "", "late"]
    ],
    yte: [
      ["Bệnh viện Đa khoa tỉnh Quảng Ngãi 2", "224 Bà Triệu", "", "Bệnh viện tại phường Kon Tum"],
      ["Công an phường Kon Tum", "198 Phan Chu Trinh", "0260 3864 389", "Hỗ trợ an ninh trật tự"]
    ]
  },
  categories: [
    ["nghi", "Chỗ nghỉ", "bed"], ["sang", "Điểm tâm sáng", "sun"], ["trua", "Bữa trưa", "bowl"],
    ["chieu", "Chiều & tối", "moon"], ["uong", "Thức uống", "cup"], ["cafe", "Cà phê & phố đêm", "coffee"],
    ["gan", "Khám phá gần", "landmark"], ["xa", "Đi xa hơn", "mountain"], ["chup", "Chụp ảnh", "camera"],
    ["in", "In poster", "print"], ["nhathuoc", "Nhà thuốc", "pill"], ["yte", "Y tế & an ninh", "cross"]
  ]
};
