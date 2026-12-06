(function () {
  const W = window.WEDDING;
  const $ = (id) => document.getElementById(id);
  const DAYS = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const timeText = (d) => `${d.getHours()} giờ ${pad(d.getMinutes())} phút`;

  // Gắn ảnh nền; nếu file không tồn tại thì giữ khung màu thay thế
  function photo(el, src) {
    if (!el || !src) return;
    const img = new Image();
    img.onload = () => { el.style.backgroundImage = `url("${src}")`; el.dataset.loaded = src; };
    img.src = src;
  }

  // ?ben=gai → thiệp nhà gái; ?ben=trai hoặc không ghi → thiệp nhà trai
  const benGai = new URLSearchParams(location.search).get("ben") === "gai";
  if (benGai && W.brideEvents && W.brideEvents.length) W.events = W.brideEvents;

  const wd = new Date(W.events[0].time || W.weddingDate);
  document.documentElement.dataset.ben = benGai ? "gai" : "trai";
  document.title = `Thiệp cưới ${W.groom.name} & ${W.bride.name}`;

  // Bìa
  W.heroPhotos.forEach((src, i) => photo($("h" + i), src));
  $("dd").textContent = pad(wd.getDate());
  $("mm").textContent = pad(wd.getMonth() + 1);
  $("yy").textContent = String(wd.getFullYear()).slice(-2);

  // Thẻ Save the date (dùng sự kiện đầu tiên)
  const e0 = W.events[0];
  const t0 = new Date(e0.time);
  $("gName").textContent = W.groom.name;
  $("bName").textContent = W.bride.name;
  $("dow").textContent = DAYS[t0.getDay()];
  $("dm").textContent = `${pad(t0.getDate())} / ${pad(t0.getMonth() + 1)}`;
  $("hm").textContent = timeText(t0);
  $("ev0Title").textContent = e0.title;
  $("ev0Addr").textContent = `${e0.place} - ${e0.address}`;
  if (e0.map) $("mapBtn").href = e0.map; else $("mapBtn").remove();

  // Giới thiệu
  for (const [k, p] of [["g", W.groom], ["b", W.bride]]) {
    $(k + "Name2").textContent = p.name;
    $(k + "Year").textContent = p.year;
    if (p.bio) $(k + "Bio").textContent = p.bio; else $(k + "Bio").remove();
    photo($(k + "Photo"), p.photo);
  }

  // Đếm ngược
  function tick() {
    let s = Math.max(0, Math.floor((wd - Date.now()) / 1000));
    $("cdD").textContent = pad(Math.floor(s / 86400)); s %= 86400;
    $("cdH").textContent = pad(Math.floor(s / 3600)); s %= 3600;
    $("cdM").textContent = pad(Math.floor(s / 60));
    $("cdS").textContent = pad(s % 60);
  }
  tick(); setInterval(tick, 1000);

  // Sự kiện
  $("events").innerHTML = W.events.map((e, i) => {
    const d = new Date(e.time);
    return `<article class="event reveal">
      <div class="ph arch" id="evp${i}"></div>
      <h3>${esc(e.title).toUpperCase()}</h3>
      <p class="addr">${esc(e.place)} - ${esc(e.address)}</p>
      <div class="at">Vào lúc ${timeText(d)}</div>
      <div class="row"><span>${DAYS[d.getDay()]}</span><b>${pad(d.getDate())} / ${pad(d.getMonth() + 1)}</b><span>${d.getFullYear()}</span></div>
      <div class="lunar">${esc(e.lunar)}</div>
      ${e.map ? `<a class="ic" href="${esc(e.map)}" target="_blank" rel="noopener" aria-label="Bản đồ">📍</a>` : ""}
    </article>`;
  }).join("");
  W.events.forEach((e, i) => photo($("evp" + i), e.photo));

  // Chuyện tình
  $("story").innerHTML = W.story.map((s, i) => `<div class="st reveal">
      <div class="ph" id="stp${i}"></div>
      <div><time>${esc(s.date)}</time><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div></div>`).join("");
  W.story.forEach((s, i) => photo($("stp" + i), s.photo));

  // Album: ảnh có thật thì hiện đúng tỉ lệ, chưa có thì hiện khung
  const album = $("album"), lb = $("lightbox");
  const open = (src) => { lb.querySelector("img").src = src; lb.showModal(); };
  W.album.forEach((src) => {
    const box = document.createElement("div");
    box.className = "ph";
    album.appendChild(box);
    const img = new Image();
    img.onload = () => { img.alt = ""; img.onclick = () => open(src); box.replaceWith(img); };
    img.src = src;
  });

  // Kết
  photo($("closePhoto"), W.closingPhoto);
  $("thanks").textContent = W.thanks;
  for (const id of ["rsvpBtn", "rsvpTop"]) { if (W.rsvpLink) $(id).href = W.rsvpLink; else $(id).remove(); }

  // Hộp quà
  $("gifts").innerHTML = W.gifts.map((g, i) => `<div class="gift">
      <h4>${esc(g.who)}</h4><div class="ph" id="qr${i}"></div>
      <p><b>${esc(g.bank)}</b><br>${esc(g.account)}<br>${esc(g.holder)}</p>
      <button class="btn" data-copy="${esc(g.account)}">Sao chép số tài khoản</button></div>`).join("");
  W.gifts.forEach((g, i) => photo($("qr" + i), g.qr));
  $("gifts").addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (b) navigator.clipboard?.writeText(b.dataset.copy).then(() => { b.textContent = "Đã sao chép ✓"; });
  });
  const openGift = () => $("giftDlg").showModal();
  $("giftBtn").onclick = openGift;
  $("giftBtn2").onclick = openGift;

  // Nhạc nền: trình duyệt chỉ cho phát sau lần chạm đầu tiên
  const bgm = $("bgm"), mb = $("musicBtn");
  if (W.music) {
    bgm.src = W.music;
    const sync = () => mb.classList.toggle("on", !bgm.paused);
    bgm.onplay = bgm.onpause = sync;
    mb.onclick = (e) => { e.stopPropagation(); bgm.paused ? bgm.play().catch(() => {}) : bgm.pause(); };
    document.addEventListener("pointerdown", function first(e) {
      document.removeEventListener("pointerdown", first);
      if (e.target !== mb && bgm.paused) bgm.play().catch(() => {});
    });
  } else mb.remove();

  // Hiện dần khi cuộn
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
