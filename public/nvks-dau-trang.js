/*
 * Dấu trang "KSV – Tải văn bản mới" (chạy trên trang nvks.vksndtc.gov.vn do người dùng tự bấm).
 * Nguồn dễ đọc; /quan-tri dùng đúng đoạn mã này (rút gọn) để tạo nút kéo vào thanh dấu trang.
 * Đọc cả danh mục (/data/catalog.json) nên bấm ở trang nào cũng thấy đủ văn bản mới, không bị chia 10 mục mỗi trang.
 * Không chứa mật khẩu, mã hay địa chỉ riêng nào. Chỉ đọc các trang mà người dùng đang xem được,
 * tải file về thư mục Tải xuống, và nhớ mục đã tải trong localStorage của chính trình duyệt đó.
 */
(function () {
  if (location.hostname !== "nvks.vksndtc.gov.vn") {
    alert("Hãy mở trang nvks.vksndtc.gov.vn (mục Văn bản mới) rồi bấm lại dấu trang này.");
    return;
  }
  var KEY = "ksv_nvks_da_tai";
  /* Văn bản nvks cập nhật trước ngày này đã được rà xong (đăng hoặc chủ ý bỏ). */
  var MOC = "2026-12-11";
  var LINH_VUC = ["Hình sự", "Tạm giữ, tạm giam và thi hành án hình sự"];
  var seen = new Set();
  try { JSON.parse(localStorage.getItem(KEY) || "[]").forEach(function (s) { seen.add(s); }); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(Array.from(seen))); } catch (e) {} }
  function slugOf(h) { return (h || "").split("#")[0].split("?")[0].replace(/\/+$/, "").split("/").pop(); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* Danh sách văn bản đang hiện trên trang (trang danh sách hoặc một trang chi tiết). */
  var items = [];
  document.querySelectorAll("li.vb a.t").forEach(function (a) {
    var slug = slugOf(a.getAttribute("href"));
    if (!slug) return;
    var li = a.closest("li.vb"), no = "", yr = "";
    if (li) li.querySelectorAll(".mk").forEach(function (m) {
      var k = (m.querySelector("dt") || {}).textContent || "", v = (m.querySelector("dd") || {}).textContent || "";
      if (/Số hiệu/i.test(k)) no = v.trim();
      if (/Ban hành/i.test(k)) yr = (v.match(/\d{4}/) || [""])[0];
    });
    items.push({ slug: slug, title: a.textContent.trim(), href: a.getAttribute("href").split("#")[0], no: no, yr: yr });
  });
  if (!items.length && /^\/van-ban\/[^/]+/.test(location.pathname)) {
    var h = document.querySelector("h1");
    items.push({ slug: slugOf(location.pathname), title: h ? h.textContent.trim() : document.title, href: location.pathname });
  }
  function norm(t) {
    return (t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
      .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }
  var onWeb = 0, checkNote = "";
  var fresh = items.filter(function (it) { return !seen.has(it.slug); });

  var old = document.getElementById("ksv-nvks-panel");
  if (old) old.remove();
  var box = document.createElement("div");
  box.id = "ksv-nvks-panel";
  box.style.cssText = "position:fixed;top:12px;right:12px;z-index:2147483647;width:420px;max-width:calc(100vw - 24px);max-height:86vh;overflow:auto;background:#fff;color:#111;border:2px solid #b4232a;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.35);font:14px/1.4 'Segoe UI',Arial,sans-serif;padding:12px";
  document.body.appendChild(box);

  function btn(text, bg, fn) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = text;
    b.style.cssText = "margin:6px 6px 0 0;padding:7px 12px;border:0;border-radius:6px;cursor:pointer;font:inherit;font-weight:600;color:#fff;background:" + bg;
    b.onclick = fn;
    return b;
  }
  function head(txt) {
    var p = document.createElement("div");
    p.style.cssText = "font-weight:700;color:#b4232a;margin-bottom:6px";
    p.textContent = txt;
    return p;
  }

  var rows = [];
  function render(msg) {
    box.innerHTML = "";
    box.appendChild(head("KSV – Tải văn bản mới từ nvks"));
    if (msg) {
      var m = document.createElement("div");
      m.style.cssText = "margin:4px 0 8px;white-space:pre-wrap";
      m.textContent = msg;
      box.appendChild(m);
    }
    if (!fresh.length) {
      var n = document.createElement("div");
      n.textContent = "Không có văn bản hình sự mới.";
      box.appendChild(n);
    } else {
      var c = document.createElement("div");
      c.textContent = "Có " + fresh.length + " văn bản mới. Bỏ tick mục không cần:";
      c.style.marginBottom = "6px";
      box.appendChild(c);
      rows = fresh.map(function (it) {
        var l = document.createElement("label");
        l.style.cssText = "display:flex;gap:8px;align-items:flex-start;padding:4px 0;border-top:1px solid #e3e3e3;cursor:pointer";
        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = true;
        cb.style.marginTop = "3px";
        var s = document.createElement("span");
        s.textContent = it.title.length > 140 ? it.title.slice(0, 137) + "…" : it.title;
        l.appendChild(cb);
        l.appendChild(s);
        box.appendChild(l);
        return { it: it, cb: cb };
      });
      box.appendChild(btn("Tải các mục đã chọn", "#b4232a", run));
      box.appendChild(btn("Đánh dấu tất cả là đã biết", "#555", function () {
        fresh.forEach(function (it) { seen.add(it.slug); });
        save();
        fresh = [];
        render("Đã đánh dấu. Lần sau chỉ hiện văn bản mới hơn.");
      }));
    }
    box.appendChild(btn("Đóng", "#777", function () { box.remove(); }));
  }

  function download(blob, name) {
    var u = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = u;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 20000);
  }

  async function run() {
    var chosen = rows.filter(function (r) { return r.cb.checked; }).map(function (r) { return r.it; });
    if (!chosen.length) return;
    var manifest = [];
    var failed = [];
    for (var i = 0; i < chosen.length; i++) {
      var it = chosen[i];
      box.innerHTML = "";
      box.appendChild(head("Đang tải " + (i + 1) + "/" + chosen.length));
      var d = document.createElement("div");
      d.textContent = it.title;
      box.appendChild(d);
      try {
        var html = await (await fetch(it.href, { credentials: "same-origin" })).text();
        var doc = new DOMParser().parseFromString(html, "text/html");
        var meta = {};
        doc.querySelectorAll("dt").forEach(function (dt) {
          var dd = dt.nextElementSibling;
          if (dd && dd.tagName === "DD") meta[dt.textContent.trim().replace(/:$/, "")] = dd.textContent.trim();
        });
        var links = Array.from(doc.querySelectorAll("#tai-ve a.dl")).map(function (a) { return a.getAttribute("href"); });
        var pdf = links.filter(function (h) { return /\.pdf($|\?)/i.test(h); })[0];
        var docx = links.filter(function (h) { return /\.docx?($|\?)/i.test(h); })[0];
        var main = pdf || docx;
        if (!main) throw new Error("không thấy file tải về");
        var blob = await (await fetch(main, { credentials: "same-origin" })).blob();
        var ext = pdf ? ".pdf" : (/\.docx$/i.test(docx) ? ".docx" : ".doc");
        var fname = "nvks__" + it.slug + ext;
        download(blob, fname);
        manifest.push({
          slug: it.slug, tieuDe: it.title, soHieu: meta["Số hiệu"] || "", loai: meta["Loại"] || "",
          ngayBanHanh: meta["Ban hành"] || "", nguoiKy: meta["Người ký"] || "", coQuan: meta["Cơ quan"] || "",
          trangGoc: location.origin + it.href, file: fname
        });
        seen.add(it.slug);
        save();
        await sleep(900);
      } catch (e) {
        failed.push(it.title + " (" + (e && e.message ? e.message : e) + ")");
      }
    }
    if (manifest.length) {
      var stamp = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 16);
      download(new Blob([JSON.stringify(manifest, null, 2)], { type: "application/json" }), "nvks__danh-sach__" + stamp + ".json");
    }
    fresh = items.filter(function (it) { return !seen.has(it.slug); });
    render("Đã tải " + manifest.length + " văn bản vào thư mục Tải xuống." + (failed.length ? "\nLỗi " + failed.length + " mục:\n- " + failed.join("\n- ") : "") + "\nBước tiếp: bấm đúp Dang-van-ban.bat để đăng lên web.");
  }

  function docDanhMuc() {
    return fetch("/data/catalog.json", { credentials: "same-origin", cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        items = j.docs.filter(function (d) {
          return (d.cap_nhat || "") >= MOC && (d.linh_vuc || []).some(function (l) { return LINH_VUC.indexOf(l) >= 0; });
        }).sort(function (a, b) { return (b.ngay || "").localeCompare(a.ngay || ""); }).map(function (d) {
          return { slug: d.slug, title: d.title, href: "/van-ban/" + d.slug + ".html", no: d.so_hieu || "", yr: (d.ngay || "").slice(0, 4) };
        });
        fresh = items.filter(function (it) { return !seen.has(it.slug); });
      })
      .catch(function () { /* không đọc được danh mục thì dùng danh sách trên trang đang mở */ });
  }

  render("Đang đọc danh mục và đối chiếu với kho ksvtools.io.vn…");
  docDanhMuc().then(function () { return fetch("https://ksvtools.io.vn/da-co.json", { cache: "no-store" }); })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (list) {
      var have = new Set(list);
      var before = fresh.length;
      fresh = fresh.filter(function (it) { return !(it.no && it.yr && have.has(norm(it.no) + "|" + it.yr)); });
      onWeb = before - fresh.length;
      render(onWeb ? onWeb + " văn bản web đã có, không hiện lại." : "");
    })
    .catch(function () {
      render("Không đối chiếu được với kho web (mạng hoặc web chưa cập nhật). Đang hiện tất cả mục chưa tải; script đăng sẽ tự bỏ mục trùng.");
    });
})();
