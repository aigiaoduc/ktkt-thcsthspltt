/* Cẩm nang số KHKT Kon Tum 2027 — logic giao diện. Dữ liệu sửa ở js/data.js */
(function () {
  "use strict";
  var D = window.KHKT;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d").replace(/\s+/g, " ").trim();
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function telHref(phone) {
    var d = String(phone).replace(/[^\d]/g, "");
    if (d.indexOf("0") === 0 && d.length >= 10 && d.indexOf("0260") !== 0) d = "84" + d.slice(1);
    else if (d.indexOf("0260") === 0) d = "84" + d.slice(1);
    return "tel:+" + d;
  }
  var ICONS = {
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4a3 3 0 0 0 3.2 3M17 6h3a3 3 0 0 1-3.2 3"/>',
    flag: '<path d="M5 21V4m0 1h12l-2.5 3.5L17 12H5"/>',
    bed: '<path d="M3 18v-8m0 4h18v4M3 14h18M6 14v-2.5A1.5 1.5 0 0 1 7.5 10h4A1.5 1.5 0 0 1 13 11.5V14"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/>',
    bowl: '<path d="M3 12h18a9 9 0 0 1-18 0ZM8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>',
    cup: '<path d="M5 4h13l-1.5 16h-10Z"/><path d="M5.8 10h11.4M14 4l2-2"/>',
    coffee: '<path d="M4 9h13v6a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5Z"/><path d="M17 10h2a2.5 2.5 0 0 1 0 5h-2M7 5c0-1.4 1.4-1.4 1.4-2.8M11 5c0-1.4 1.4-1.4 1.4-2.8"/>',
    landmark: '<path d="m3 9 9-6 9 6M5 9v10M10 9v10M14 9v10M19 9v10M3 21h18"/>',
    mountain: '<path d="m3 20 6-11 4 6 3-4 5 9Z"/><circle cx="17.5" cy="5.5" r="1.8"/>',
    camera: '<rect x="3" y="8" width="18" height="12" rx="2.5"/><path d="M8.5 8 10 4.5h4L15.5 8"/><circle cx="12" cy="14" r="3.4"/>',
    print: '<path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="8" rx="2"/><path d="M7 13h10v8H7Z"/>',
    pill: '<path d="m10.5 3.5 10 10a4.95 4.95 0 0 1-7 7l-10-10a4.95 4.95 0 0 1 7-7Z"/><path d="m7 7 10 10"/>',
    cross: '<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7Z"/>',
    gate: '<path d="M4 21V8l8-5 8 5v13"/><path d="M9 21v-6h6v6M2 21h20"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.2"/>',
    poster: '<rect x="5" y="3" width="14" height="12" rx="1.5"/><path d="M3 21h18M8 15v6M16 15v6"/>',
    hall: '<path d="M3 21h18M5 21V10l7-6 7 6v11"/><path d="M10 21v-5a2 2 0 0 1 4 0v5"/>',
    rooms: '<rect x="4" y="4" width="7" height="16" rx="1.5"/><rect x="13" y="9" width="7" height="11" rx="1.5"/><path d="M7.5 8h.2M7.5 12h.2M16.5 13h.2M16.5 17h.2"/>',
    library: '<path d="M5 4a2 2 0 0 1 2-2h13v18H7a2 2 0 0 0-2 2Z"/><path d="M5 20a2 2 0 0 1 2-2h13"/>',
    phone: '<path d="M5 4h4l1.5 4.5L8 10a12 12 0 0 0 6 6l1.5-2.5L20 15v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>'
  };
  function icon(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.info) + "</svg>"; }

  var toastTimer = null;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 3200);
  }
  function copyText(text, okMsg) {
    function done() { toast(okMsg || "Đã sao chép."); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast(text); }
      ta.remove();
    }
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (b) copyText(b.getAttribute("data-copy"), "Đã sao chép địa chỉ.");
  });

  /* ---------- Đếm ngược kiểu đồng hồ lật + mốc gần nhất ---------- */
  var start = new Date(D.contestStart).getTime();
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var flips = {};
  $$("[data-flip]").forEach(function (el) {
    flips[el.getAttribute("data-flip")] = {
      root: el,
      top: $(".flip-top span", el), bottom: $(".flip-bottom span", el),
      leafTop: $(".flip-leaf-top", el), leafBottom: $(".flip-leaf-bottom", el),
      leafTopText: $(".flip-leaf-top span", el), leafBottomText: $(".flip-leaf-bottom span", el),
      value: null, anims: []
    };
  });
  function setFlip(unit, value) {
    var f = flips[unit]; if (!f || f.value === value) return;
    var old = f.value; f.value = value;
    f.anims.forEach(function (a) { a.cancel(); }); f.anims = [];
    f.root.classList.remove("flipping");
    if (old === null || reduceMotion || !f.root.animate) {
      f.top.textContent = value; f.bottom.textContent = value;
      f.leafTopText.textContent = value; f.leafBottomText.textContent = value;
      return;
    }
    /* Lá trên mang số cũ lật xuống, lộ số mới ở nửa trên;
       lá dưới mang số mới rơi xuống nửa dưới — như bảng tỷ số để bàn. */
    f.top.textContent = value;
    f.bottom.textContent = old;
    f.leafTopText.textContent = old;
    f.leafBottomText.textContent = value;
    f.root.classList.add("flipping");
    var half = 270;
    var a1 = f.leafTop.animate(
      [{ transform: "rotateX(0deg)", filter: "brightness(1)" },
       { transform: "rotateX(-90deg)", filter: "brightness(.55)" }],
      { duration: half, easing: "cubic-bezier(.55,.06,.68,.19)", fill: "forwards" });
    var a2 = f.leafBottom.animate(
      [{ transform: "rotateX(90deg)", filter: "brightness(.5)" },
       { transform: "rotateX(0deg)", filter: "brightness(1)" }],
      { duration: half, delay: half, easing: "cubic-bezier(.22,.61,.36,1)", fill: "forwards" });
    f.anims = [a1, a2];
    a2.onfinish = function () {
      f.bottom.textContent = value;
      f.root.classList.remove("flipping");
      f.anims.forEach(function (a) { a.cancel(); }); f.anims = [];
    };
  }
  function tickCountdown() {
    var now = Date.now(), diff = start - now;
    if (diff <= 0) {
      $("#count-label").textContent = now < start + 3 * 864e5 ? "Cuộc thi đang diễn ra tại Kon Tum" : "Cuộc thi đã khép lại — hẹn gặp mùa sau";
      ["d", "h", "m", "s"].forEach(function (u) { setFlip(u, "00"); });
    } else {
      var s = Math.floor(diff / 1000);
      setFlip("d", pad(Math.floor(s / 86400)));
      setFlip("h", pad(Math.floor(s % 86400 / 3600)));
      setFlip("m", pad(Math.floor(s % 3600 / 60)));
      setFlip("s", pad(s % 60));
    }
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var next = null;
    D.milestones.forEach(function (m) {
      var end = new Date((m.end || m.date) + "T23:59:59+07:00").getTime();
      if (!next && end >= today.getTime()) next = m;
    });
    var el = $("#next-milestone");
    if (next) {
      var days = Math.ceil((new Date(next.date + "T00:00:00+07:00").getTime() - today.getTime()) / 864e5);
      var when = days <= 0 ? "đang trong thời gian này" : days === 1 ? "ngày mai" : "còn " + days + " ngày";
      el.innerHTML = "Mốc gần nhất: <b>" + esc(next.label) + "</b> — " + esc(next.title) + " (" + when + ").";
    } else el.textContent = "Chúc các đoàn một mùa thi thật đẹp!";
  }
  tickCountdown(); setInterval(tickCountdown, 1000);

  /* ---------- Checklist lưu trên máy ---------- */
  var TODO = [
    ["Chốt hồ sơ, kiểm tra mốc nộp", "Hạn gửi hồ sơ cấp tỉnh trước 28/12/2026"],
    ["Đặt phòng nghỉ sớm", "21 chỗ nghỉ tham khảo ở mục Tra cứu"],
    ["Hẹn in poster trước chiều 09/01/2027", "Tiệm in nghỉ Chủ nhật 10/01/2027"],
    ["Lưu số lễ tân và y tế", "Cô Hiền 0905 292 202 · Cô Hòa 0947 687 906"],
    ["Chuẩn bị hành trang, kiểm tra sản phẩm", "Tick đủ 8 mục hành trang trước khi lên xe"]
  ];
  function renderChecklist(listEl, items, key, progressEl, labelEl) {
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem("khkt-check-" + key) || "{}"); } catch (e) { saved = {}; }
    listEl.innerHTML = items.map(function (it, i) {
      var id = key + "-" + i;
      return '<li class="' + (saved[i] ? "done" : "") + '"><label for="' + id + '">' +
        '<input type="checkbox" id="' + id + '" data-i="' + i + '"' + (saved[i] ? " checked" : "") + ">" +
        '<span class="check-box" aria-hidden="true"></span>' +
        '<span class="check-text"><strong>' + esc(it[0]) + "</strong>" +
        (it[1] ? "<small>" + esc(it[1]) + "</small>" : "") + "</span></label></li>";
    }).join("");
    function update() {
      var boxes = $$("input[type=checkbox]", listEl);
      var done = boxes.filter(function (b) { return b.checked; }).length;
      var pct = boxes.length ? Math.round(done / boxes.length * 100) : 0;
      if (progressEl) progressEl.style.width = pct + "%";
      if (labelEl) labelEl.textContent = done + "/" + boxes.length + " mục · " + pct + "%" + (pct === 100 ? " — xong rồi, yên tâm!" : "");
      return pct;
    }
    listEl.addEventListener("change", function (e) {
      var b = e.target; if (!b.matches("input[type=checkbox]")) return;
      saved[b.getAttribute("data-i")] = b.checked;
      try { localStorage.setItem("khkt-check-" + key, JSON.stringify(saved)); } catch (err) {}
      b.closest("li").classList.toggle("done", b.checked);
      if (update() === 100) toast("Tuyệt vời — đã tick đủ tất cả các mục!");
    });
    update();
    return { reset: function () {
      saved = {}; try { localStorage.removeItem("khkt-check-" + key); } catch (e) {}
      $$("input[type=checkbox]", listEl).forEach(function (b) { b.checked = false; b.closest("li").classList.remove("done"); });
      update();
    } };
  }
  var checklists = {
    todo: renderChecklist($("#todo-list"), TODO, "todo", $("#todo-progress"), $("#todo-progress-label")),
    dossier: renderChecklist($("#dossier-list"), D.dossierChecklist, "dossier", $("#dossier-progress"), $("#dossier-pct")),
    packing: renderChecklist($("#packing-list"), D.packingChecklist, "packing", $("#packing-progress"), $("#packing-pct"))
  };
  $$("[data-reset-checklist]").forEach(function (b) {
    b.addEventListener("click", function () { checklists[b.getAttribute("data-reset-checklist")].reset(); toast("Đã bỏ tick tất cả."); });
  });

  /* ---------- Lịch 3 ngày ---------- */
  var WD = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  function fmtDay(iso) {
    var p = iso.split("-"), y = +p[0], m = +p[1], d = +p[2];
    var wd = WD[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
    return { wd: wd, dm: pad(d) + "/" + pad(m), full: wd + " " + pad(d) + "/" + pad(m) + "/" + y };
  }
  var dayTabs = $("#day-tabs"), dayPanel = $("#day-panel");
  dayTabs.innerHTML = D.days.map(function (d, i) {
    var f = fmtDay(d.date), p = d.date.split("-");
    return '<button type="button" class="day-tab" role="tab" data-day="' + i + '" aria-selected="' + (i === 0) + '" aria-label="' + f.full + '">' +
      '<span class="day-tab-rings" aria-hidden="true"></span>' +
      "<small>" + f.wd + "</small><strong>" + (+p[2]) + '</strong><span class="day-tab-month">tháng ' + (+p[1]) + "/" + p[0] + "</span></button>";
  }).join("");
  function showDay(i) {
    $$(".day-tab", dayTabs).forEach(function (t, j) { t.setAttribute("aria-selected", String(i === j)); });
    var d = D.days[i], f = fmtDay(d.date), p = d.date.split("-");
    var hasSessions = d.sessions && d.sessions.length;
    var html = '<div class="day-head"><div class="day-date-block" aria-hidden="true"><strong>' + (+p[2]) +
      "</strong><span>/" + p[1] + "/" + p[0] + '</span></div><div class="day-head-text"><h3>' + f.full + "</h3>" +
      '<p class="day-head-sub">Trường THCS THSP Lý Tự Trọng · phường Kon Tum</p></div>' +
      (hasSessions ? '<span class="day-stamp ok">Đã có lịch</span>' : '<span class="day-stamp">Chờ chương trình<br>chính thức</span>') +
      "</div>";
    if (d.sessions && d.sessions.length) {
      html += d.sessions.map(function (s) {
        return '<div class="session"><time>' + esc(s.time) + "</time><div><strong>" + esc(s.title) + "</strong>" +
          (s.place ? '<br><span class="muted">' + esc(s.place) + "</span>" : "") + "</div></div>";
      }).join("");
    } else {
      html += '<div class="waiting"><span aria-hidden="true">⏳</span><div><strong>Chờ chương trình chính thức.</strong>' +
        "<br>Giờ khai mạc, giờ chấm từng buổi và giờ tổng kết sẽ được cập nhật tại đây ngay khi Ban Tổ chức công bố. Các đoàn theo dõi thông báo của Sở và trường đăng cai.</div></div>" +
        "<p><strong>Nội dung trong ba ngày thi</strong> (chưa xếp giờ cụ thể):</p>" +
        '<div class="day-contents">' + D.dayContents.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") + "</div>" +
        '<p class="muted">Hội thảo STEM tích hợp tại Nhà đa năng dành cho giáo viên các đoàn. Học sinh có mặt tại gian trưng bày trong giờ chấm theo lịch sẽ công bố.</p>';
    }
    dayPanel.innerHTML = html;
    dayPanel.classList.remove("panel-in"); void dayPanel.offsetWidth; dayPanel.classList.add("panel-in");
  }
  dayTabs.addEventListener("click", function (e) {
    var t = e.target.closest(".day-tab"); if (t) showDay(+t.getAttribute("data-day"));
  });
  showDay(0);

  /* ---------- Timeline mốc hạn + .ics ---------- */
  function icsDate(iso) { return iso.replace(/-/g, ""); }
  function downloadIcs(m) {
    var remind = new Date(m.date + "T00:00:00+07:00");
    if (/^Trước/.test(m.label)) remind.setDate(remind.getDate() - 1);
    var startD = remind.getFullYear() + pad(remind.getMonth() + 1) + pad(remind.getDate());
    var endD = new Date(remind.getTime() + 864e5);
    var endS = endD.getFullYear() + pad(endD.getMonth() + 1) + pad(endD.getDate());
    var ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cam nang so KHKT Kon Tum 2027//VI", "BEGIN:VEVENT",
      "UID:" + m.date + "-" + norm(m.title).replace(/\s+/g, "-") + "@khkt-kon-tum-2027",
      "DTSTAMP:" + icsDate(new Date().toISOString().slice(0, 10)) + "T000000Z",
      "DTSTART;VALUE=DATE:" + startD, "DTEND;VALUE=DATE:" + endS,
      "SUMMARY:KHKT Kon Tum 2027 — " + m.label + ": " + m.title,
      "DESCRIPTION:Mốc dự kiến theo Kế hoạch 1562/KH-SGDĐT. Thực hiện theo thông báo chính thức của Sở GDĐT Quảng Ngãi.",
      "LOCATION:Trường THCS THSP Lý Tự Trọng\\, 232 Phan Chu Trinh\\, phường Kon Tum\\, tỉnh Quảng Ngãi",
      "BEGIN:VALARM", "TRIGGER:-PT12H", "ACTION:DISPLAY", "DESCRIPTION:Nhắc mốc KHKT Kon Tum 2027", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = "moc-khkt-" + m.date + ".ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    toast("Đã tải file lịch — mở file để thêm vào lịch điện thoại.");
  }
  var today0 = new Date(); today0.setHours(0, 0, 0, 0);
  var nextIdx = -1;
  D.milestones.forEach(function (m, i) {
    if (nextIdx < 0 && new Date((m.end || m.date) + "T23:59:59+07:00").getTime() >= today0.getTime()) nextIdx = i;
  });
  $("#timeline").innerHTML = D.milestones.map(function (m, i) {
    var end = new Date((m.end || m.date) + "T23:59:59+07:00").getTime();
    var past = end < today0.getTime();
    var days = Math.ceil((new Date(m.date + "T00:00:00+07:00").getTime() - today0.getTime()) / 864e5);
    var state = past ? "Đã qua" : days <= 0 ? "Đang diễn ra" : days === 1 ? "Ngày mai" : "Còn " + days + " ngày";
    return '<li class="' + (m.hot ? "hot " : "") + (past ? "past " : "") + (i === nextIdx ? "next" : "") + '">' +
      '<span class="tl-dot">' + (past ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>' : icon(m.icon)) + "</span>" +
      '<div class="tl-body"><span class="when">' + esc(m.label) + '</span><span class="what">' + esc(m.title) + "</span>" +
      '<span class="tl-state' + (!past && days <= 3 ? " soon" : "") + '">' + state + "</span>" +
      '<button type="button" class="ics-btn" data-ics="' + i + '">Thêm vào lịch</button></div></li>';
  }).join("");
  $("#timeline").addEventListener("click", function (e) {
    var b = e.target.closest("[data-ics]"); if (b) downloadIcs(D.milestones[+b.getAttribute("data-ics")]);
  });

  /* ---------- Lĩnh vực + thang điểm ---------- */
  var fieldsEl = $("#fields");
  function renderFields(q) {
    var nq = norm(q), shown = 0;
    fieldsEl.innerHTML = D.fields.map(function (f, i) {
      var ok = !nq || norm(f).indexOf(nq) > -1;
      if (ok) shown++;
      return ok ? '<li><span class="num">' + (i + 1) + "</span>" + esc(f) + "</li>" : "";
    }).join("");
    $("#fields-empty").hidden = shown > 0;
  }
  renderFields("");
  $("#field-search").addEventListener("input", function () { renderFields(this.value); });

  var maxScore = Math.max.apply(null, D.scores.map(function (s) { return s[1]; }));
  $("#score-bars").innerHTML = D.scores.map(function (s) {
    return '<div class="score-row' + (s[1] === maxScore ? " max" : "") + '">' +
      '<div class="score-top"><span>' + esc(s[0]) + '</span><span class="pts">' + s[1] + " điểm</span></div>" +
      '<div class="score-bar"><span style="width:' + (s[1] / maxScore * 100) + '%"></span></div></div>';
  }).join("");

  /* ---------- Khu vực trong trường ---------- */
  var zonesEl = $("#zones");
  function renderZones(q) {
    var nq = norm(q), shown = 0;
    zonesEl.innerHTML = D.zones.map(function (z) {
      var ok = !nq || norm(z[0] + " " + z[1]).indexOf(nq) > -1;
      if (!ok) return "";
      shown++;
      return '<button type="button" class="zone" aria-pressed="false"><span class="zone-ico">' + icon(z[2]) + "</span>" +
        "<span><strong>" + esc(z[0]) + "</strong><p>" + esc(z[1]) + "</p></span></button>";
    }).join("");
    $("#zones-empty").hidden = shown > 0;
  }
  renderZones("");
  $("#zone-search").addEventListener("input", function () { renderZones(this.value); });
  zonesEl.addEventListener("click", function (e) {
    var z = e.target.closest(".zone"); if (!z) return;
    $$(".zone", zonesEl).forEach(function (o) { o.classList.remove("active"); o.setAttribute("aria-pressed", "false"); });
    z.classList.add("active"); z.setAttribute("aria-pressed", "true");
  });

  /* ---------- Tra cứu địa điểm ---------- */
  var catLabel = {}, catIcon = {};
  D.categories.forEach(function (c) { catLabel[c[0]] = c[1]; catIcon[c[0]] = c[2]; });
  var allPlaces = [];
  Object.keys(D.places).forEach(function (cat) {
    D.places[cat].forEach(function (p) {
      allPlaces.push({ cat: cat, name: p[0], addr: p[1] || "", phone: p[2] || "", note: p[3] || "",
        rating: p[4] || null, dist: (p[5] == null ? null : p[5]), hours: p[6] || "", tags: p[8] || "" });
    });
  });
  function fullAddr(p) {
    if (!p.addr) return "";
    if (p.tags.indexOf("far") > -1) return p.addr + ", tỉnh Quảng Ngãi";
    if (/Quảng Ngãi|Kon Tum/.test(p.addr) && /phường|tỉnh/.test(p.addr)) return p.addr;
    return p.addr + ", phường Kon Tum, tỉnh Quảng Ngãi";
  }
  function distText(m) {
    if (m == null) return "";
    return m < 1000 ? "Cách trường ~" + m + " m" : "Cách trường ~" + String(m / 1000).replace(".", ",") + " km";
  }
  var state = { cat: "all", q: "", near: false, late: false };
  var chipsEl = $("#dir-chips");
  function chipHtml(key, label, ico, n) {
    return '<button type="button" class="chip" role="tab" data-cat="' + key + '" aria-selected="' + (state.cat === key) + '">' +
      (ico ? icon(ico) : "") + esc(label) + ' <span class="n">' + n + "</span></button>";
  }
  function renderChips() {
    chipsEl.innerHTML = chipHtml("all", "Tất cả", "search", allPlaces.length) +
      D.categories.map(function (c) { return chipHtml(c[0], c[1], c[2], (D.places[c[0]] || []).length); }).join("");
  }
  function isLate(p) {
    return p.tags.indexOf("late") > -1 || /cả đêm|2:00 sáng|22:30/.test(p.hours + " " + p.note);
  }
  function placeCard(p) {
    var img = /img:([\w.-]+)/.exec(p.tags);
    var meta = "";
    if (p.rating) meta += '<span class="star">★ ' + String(p.rating).replace(".", ",") + "</span>";
    if (p.dist != null && p.dist <= 8000) meta += "<span>" + distText(p.dist) + "</span>";
    if (p.hours) meta += "<span>" + esc(p.hours) + "</span>";
    if (isLate(p)) meta += '<span class="late-tag">Mở muộn</span>';
    var addr = fullAddr(p);
    return '<article class="place">' +
      (img ? '<img class="place-img" src="assets/img/' + img[1] + '" alt="' + esc(p.name) + '" loading="lazy">' : "") +
      '<div class="place-body"><span class="place-cat">' + esc(catLabel[p.cat]) + "</span>" +
      "<h3>" + esc(p.name) + "</h3>" +
      (addr ? '<p class="addr">' + esc(addr) + "</p>" : "") +
      (meta ? '<div class="meta">' + meta + "</div>" : "") +
      (p.note ? '<p class="desc">' + esc(p.note) + "</p>" : "") +
      '<div class="place-actions">' +
      (p.phone ? '<a class="btn btn-orange btn-sm" href="' + telHref(p.phone) + '">Gọi ' + esc(p.phone) + "</a>" : "") +
      (addr ? '<button type="button" class="btn btn-ghost btn-sm" data-copy="' + esc(p.name + ", " + addr) + '">Sao chép địa chỉ</button>' : "") +
      "</div></div></article>";
  }
  function renderPlaces() {
    var nq = norm(state.q);
    var list = allPlaces.filter(function (p) {
      if (state.cat !== "all" && p.cat !== state.cat) return false;
      if (state.near && !(p.dist != null && p.dist <= 700)) return false;
      if (state.late && !isLate(p)) return false;
      if (nq && norm(p.name + " " + p.addr + " " + p.note + " " + catLabel[p.cat]).indexOf(nq) === -1) return false;
      return true;
    });
    if (state.near) list.sort(function (a, b) { return (a.dist || 9e9) - (b.dist || 9e9); });
    $("#places").innerHTML = list.map(placeCard).join("");
    $("#places-empty").hidden = list.length > 0;
    $("#dir-count").textContent = "Đang hiện " + list.length + " địa điểm" +
      (state.cat !== "all" ? " · " + catLabel[state.cat] : "") +
      (state.near ? " · gần trường" : "") + (state.late ? " · mở muộn/cả đêm" : "") + ".";
    renderChips();
  }
  chipsEl.addEventListener("click", function (e) {
    var c = e.target.closest(".chip"); if (!c) return;
    state.cat = c.getAttribute("data-cat"); renderPlaces();
  });
  $("#dir-search").addEventListener("input", function () { state.q = this.value; renderPlaces(); });
  [["#toggle-near", "near"], ["#toggle-late", "late"]].forEach(function (pair) {
    $(pair[0]).addEventListener("click", function () {
      state[pair[1]] = !state[pair[1]];
      this.setAttribute("aria-pressed", String(state[pair[1]]));
      renderPlaces();
    });
  });
  renderPlaces();

  /* ---------- Giai điệu + nghệ sĩ ---------- */
  $("#songs").innerHTML = D.songs.map(function (s) {
    var q = encodeURIComponent(s[0] + " " + s[1].replace(/^(Sáng tác|Thơ|Hát):\s*/, ""));
    return '<li><span class="song-text"><strong>' + esc(s[0]) + "</strong><small>" + esc(s[1]) + "</small></span>" +
      '<a class="play-btn" target="_blank" rel="noopener" aria-label="Nghe ' + esc(s[0]) + ' trên YouTube" href="https://www.youtube.com/results?search_query=' + q + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5Z"/></svg></a></li>';
  }).join("");
  $("#artists").innerHTML = D.artists.map(function (a) {
    return '<li><span class="song-text"><strong>' + esc(a[0]) + "</strong><small>" + esc(a[1]) +
      (a[2] ? " · " + esc(a[2]) + ", phường Kon Tum, tỉnh Quảng Ngãi" : "") + "</small></span></li>";
  }).join("");

  /* ---------- Văn bản + lightbox ---------- */
  $("#docs").innerHTML = D.documents.map(function (d, i) {
    return '<article class="doc' + (d.waiting ? " waiting" : "") + '"><span class="doc-code">' + esc(d.code) + "</span>" +
      "<h3>" + esc(d.title) + "</h3><p>" + esc(d.summary) + "</p>" +
      (d.pages.length
        ? '<button type="button" class="btn btn-teal btn-sm" data-doc="' + i + '">Xem văn bản (' + d.pages.length + " trang)</button>"
        : '<span class="btn btn-ghost btn-sm" aria-disabled="true">' + (d.waiting ? "Chờ cập nhật chính thức" : "Xem bản gốc tại đơn vị/Sở") + "</span>") +
      "</article>";
  }).join("");

  var lb = $("#lightbox"), lbImg = $("#lb-img"), lbCap = $("#lb-caption"), lbPage = $("#lb-page"),
      lbStage = $("#lb-stage"), lbPages = [], lbIndex = 0, lastFocus = null;
  function lbShow() {
    lbImg.src = lbPages[lbIndex].src; lbImg.alt = lbPages[lbIndex].alt || "";
    lbCap.textContent = lbPages[lbIndex].caption || "";
    lbPage.textContent = lbPages.length > 1 ? "Trang " + (lbIndex + 1) + "/" + lbPages.length : "";
    $("#lb-prev").disabled = lbIndex <= 0;
    $("#lb-next").disabled = lbIndex >= lbPages.length - 1;
    $("#lb-prev").style.visibility = $("#lb-next").style.visibility = lbPages.length > 1 ? "visible" : "hidden";
    lbStage.scrollTop = 0; lbStage.scrollLeft = 0;
  }
  function lbOpen(pages, index) {
    lbPages = pages; lbIndex = index || 0; lastFocus = document.activeElement;
    lb.hidden = false; document.body.style.overflow = "hidden";
    lbStage.classList.remove("zoomed"); $("#lb-zoom").textContent = "Phóng to";
    lbShow(); $("#lb-close").focus();
  }
  function lbClose() {
    lb.hidden = true; document.body.style.overflow = ""; lbImg.src = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var docBtn = e.target.closest("[data-doc]");
    if (docBtn) {
      var d = D.documents[+docBtn.getAttribute("data-doc")];
      lbOpen(d.pages.map(function (p, i) {
        return { src: "assets/img/docs/" + p + ".jpg", alt: d.code + " — trang " + (i + 1),
                 caption: d.code + " · " + d.title + " — Ảnh: Cẩm nang Bộ phận Lễ tân Trường THCS THSP Lý Tự Trọng" };
      }), 0);
      return;
    }
    var imgBtn = e.target.closest("[data-lightbox]");
    if (imgBtn) lbOpen([{ src: imgBtn.getAttribute("data-lightbox"), caption: imgBtn.getAttribute("data-caption") || "" }], 0);
  });
  $("#lb-close").addEventListener("click", lbClose);
  $("#lb-prev").addEventListener("click", function () { if (lbIndex > 0) { lbIndex--; lbShow(); } });
  $("#lb-next").addEventListener("click", function () { if (lbIndex < lbPages.length - 1) { lbIndex++; lbShow(); } });
  $("#lb-zoom").addEventListener("click", function () {
    var z = lbStage.classList.toggle("zoomed");
    this.textContent = z ? "Thu nhỏ" : "Phóng to";
  });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target === lbStage) lbClose(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft" && lbIndex > 0) { lbIndex--; lbShow(); }
    if (e.key === "ArrowRight" && lbIndex < lbPages.length - 1) { lbIndex++; lbShow(); }
  });
  var touchX = null;
  lbStage.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lbStage.addEventListener("touchend", function (e) {
    if (touchX == null || lbStage.classList.contains("zoomed")) return;
    var dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (dx < -55 && lbIndex < lbPages.length - 1) { lbIndex++; lbShow(); }
    if (dx > 55 && lbIndex > 0) { lbIndex--; lbShow(); }
  }, { passive: true });

  /* ---------- Album ---------- */
  $("#albums").innerHTML = D.albums.map(function (a) {
    return '<div class="album"><span>' + esc(a.label) + "<small>" +
      (a.url ? "Album đã mở — mời thầy cô xem và tải ảnh" : "Album sẽ mở trong ngày thi") + "</small></span>" +
      (a.url ? '<a class="btn btn-orange btn-sm" target="_blank" rel="noopener" href="' + esc(a.url) + '">Xem album</a>'
             : '<span class="pct">Chờ mở</span>') + "</div>";
  }).join("");

  /* ---------- Liên hệ ---------- */
  $("#contacts").innerHTML = D.contacts.map(function (c) {
    return '<article class="contact' + (c.hot ? " hot" : "") + '"><strong>' + esc(c.name) + "</strong>" +
      '<p class="role">' + esc(c.role) + "</p>" +
      '<div class="contact-actions"><a class="btn btn-orange btn-sm" href="' + telHref(c.phone) + '">Gọi ' + esc(c.phone) + "</a>" +
      (c.phone2 ? '<a class="btn btn-teal btn-sm" href="' + telHref(c.phone2) + '">Gọi ' + esc(c.phone2) + "</a>" : "") +
      (c.address ? '<button type="button" class="btn btn-ghost btn-sm" data-copy="' + esc(c.name + ", " + c.address + ", phường Kon Tum, tỉnh Quảng Ngãi") + '">Sao chép địa chỉ</button>' : "") +
      "</div></article>";
  }).join("");
  function initials(name) {
    var parts = name.trim().split(/\s+/);
    return (parts[parts.length - 2] ? parts[parts.length - 2][0] : "") + parts[parts.length - 1][0];
  }
  $("#companions").innerHTML = D.companions.map(function (c) {
    return '<div class="companion"><span class="avatar" aria-hidden="true">' + esc(initials(c[0])) + "</span>" +
      '<span class="who"><strong>' + esc(c[0]) + "</strong><small>Giáo viên đồng hành · " + esc(c[1]) + "</small></span>" +
      '<a class="call-btn" href="' + telHref(c[1]) + '" aria-label="Gọi ' + esc(c[0]) + " " + esc(c[1]) + '">' + icon("phone") + "Gọi</a></div>";
  }).join("");
  $("#footer-updated").textContent = D.updatedAt;

  /* ---------- Tìm kiếm toàn trang ---------- */
  var index = [];
  function addIndex(title, sub, target, action) { index.push({ title: title, sub: sub, target: target, action: action, key: norm(title + " " + sub) }); }
  addIndex("Lịch ba ngày thi 10–12/01/2027", "Giờ từng buổi chờ chương trình chính thức", "#lich");
  addIndex("Các mốc hạn hồ sơ", "Trước 28/12/2026 gửi hồ sơ cấp tỉnh", "#lich");
  addIndex("Cổng phụ đường Nguyễn Thái Học", "Lối vào của các đoàn, bàn thông tin gần cổng", "#so-do");
  addIndex("Sơ đồ trường, sân pickleball, nhà đa năng", "Khu A B C, thư viện, khu hiệu bộ", "#so-do");
  addIndex("Quy chế: ai được dự thi", "Lớp 8–9 THCS, 10–12 THPT, mỗi đơn vị tối đa 3–5 dự án", "#quy-che");
  addIndex("16 lĩnh vực dự thi", "Robot, năng lượng, khoa học xã hội và hành vi…", "#linh-vuc");
  addIndex("Thang điểm 100", "Thuyết trình, phỏng vấn 25 điểm", "#thang-diem");
  addIndex("Trưng bày bục, poster", "Bục đế 110 × 50 × 70 cm, khung 100 × 150 cm", "#trung-bay");
  addIndex("Checklist hồ sơ dự thi", "Tick lưu trên máy, nộp trực tuyến", "#ho-so");
  addIndex("Hành trang 8 mục", "Áo ấm, thuốc, máy tính, bục trưng bày", "#ho-so");
  addIndex("Album khoảnh khắc ba ngày thi", "Album mở trong ngày thi", "#khoanh-khac");
  addIndex("Khẩn cấp 115 · 113 · 114", "Cấp cứu, công an, cứu hỏa", "#lien-he");
  D.documents.forEach(function (d) { addIndex(d.code + " — " + d.title, d.summary.slice(0, 90) + "…", "#van-ban"); });
  D.contacts.forEach(function (c) { addIndex(c.name + " · " + c.phone, c.role, "#lien-he"); });
  D.companions.forEach(function (c) { addIndex(c[0] + " · " + c[1], "Giáo viên đồng hành", "#lien-he"); });
  allPlaces.forEach(function (p) {
    addIndex(p.name, catLabel[p.cat] + (p.addr ? " · " + fullAddr(p) : "") + (p.phone ? " · " + p.phone : ""),
      "#tra-cuu", function () {
        state.cat = p.cat; state.q = p.name; state.near = state.late = false;
        $("#dir-search").value = p.name;
        $("#toggle-near").setAttribute("aria-pressed", "false");
        $("#toggle-late").setAttribute("aria-pressed", "false");
        renderPlaces();
      });
  });
  var searchInput = $("#global-search"), searchBox = $("#search-results");
  function closeSearch() { searchBox.hidden = true; }
  searchInput.addEventListener("input", function () {
    var q = norm(this.value);
    if (q.length < 2) { closeSearch(); return; }
    var hits = index.filter(function (it) { return it.key.indexOf(q) > -1; }).slice(0, 9);
    searchBox.innerHTML = hits.length
      ? hits.map(function (h) {
          var i = index.indexOf(h);
          return '<button type="button" data-hit="' + i + '"><strong>' + esc(h.title) + "</strong><small>" + esc(h.sub) + "</small></button>";
        }).join("")
      : '<p class="none">Chưa thấy nội dung khớp. Thầy cô thử: “poster”, “khach san”, “nha thuoc”, “lich”, “ho so”.</p>';
    searchBox.hidden = false;
  });
  searchBox.addEventListener("click", function (e) {
    var b = e.target.closest("[data-hit]"); if (!b) return;
    var hit = index[+b.getAttribute("data-hit")];
    closeSearch(); searchInput.value = "";
    if (hit.action) hit.action();
    var target = $(hit.target);
    if (target) {
      target.scrollIntoView({ behavior: "instant", block: "start" });
      target.classList.remove("flash"); void target.offsetWidth; target.classList.add("flash");
    }
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".searchbox")) closeSearch();
  });
  searchInput.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSearch(); });

  /* ---------- Điều hướng dưới: mục đang xem ---------- */
  var navMap = { "hom-nay": 1, "lich": 1, "so-do": 1, "tra-cuu": 1, "lien-he": 1 };
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting || !navMap[en.target.id]) return;
      $$(".bottomnav a").forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("data-nav") === en.target.id);
      });
    });
  }, { rootMargin: "-38% 0px -55% 0px" });
  Object.keys(navMap).forEach(function (id) { var el = document.getElementById(id); if (el) observer.observe(el); });

  /* ---------- Chia sẻ ---------- */
  function share() {
    var data = { title: document.title, text: "Cẩm nang số KHKT Kon Tum 2027 — lịch thi, hồ sơ, sơ đồ, ăn nghỉ, danh bạ cho các đoàn dự thi 10–12/01/2027.", url: location.href };
    if (navigator.share) navigator.share(data).catch(function () {});
    else copyText(location.href, "Đã sao chép link cẩm nang — dán để gửi cho đồng đội.");
  }
  $("#btn-share").addEventListener("click", share);
  $("#btn-share-2").addEventListener("click", share);

  /* ---------- PWA: service worker + báo bản mới (chỉ khi chạy HTTPS hoặc localhost) ---------- */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").then(function (reg) {
        function watch(worker) {
          if (!worker) return;
          worker.addEventListener("statechange", function () {
            if (worker.state === "installed" && navigator.serviceWorker.controller) {
              $("#update-bar").hidden = false;
            }
          });
        }
        if (reg.waiting && navigator.serviceWorker.controller) $("#update-bar").hidden = false;
        reg.addEventListener("updatefound", function () { watch(reg.installing); });
        $("#btn-update").addEventListener("click", function () {
          var w = reg.waiting || reg.installing;
          if (w) w.postMessage({ type: "SKIP_WAITING" });
          setTimeout(function () { location.reload(); }, 350);
        });
        setInterval(function () { reg.update().catch(function () {}); }, 30 * 60 * 1000);
      }).catch(function () { /* không có offline cũng không sao, web vẫn chạy bình thường */ });
      /* Chỉ tải lại khi bản mới thay bản cũ; lần cài đầu tiên không tải lại
         để tránh tốn băng thông khi đông người mở trang cùng lúc. */
      var hadController = !!navigator.serviceWorker.controller;
      var refreshing = false;
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (!hadController || refreshing) return; refreshing = true; location.reload();
      });
    });
  }
})();
