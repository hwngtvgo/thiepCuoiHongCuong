(function () {
  const W = window.WEDDING;
  // Thêm ?v=… vào link ảnh để khi thay ảnh (cùng tên file) khách thấy ảnh mới ngay
  const IV = W.imageVersion ? "?v=" + encodeURIComponent(W.imageVersion) : "";
  // Trang con (vd. nhagai/index.html) đặt window.__ROOT = "../" để tìm đúng ảnh / nhạc
  const ROOT = window.__ROOT || "";
  const abs = (src) => (src && ROOT && !/^([a-z]+:|\/)/i.test(src)) ? ROOT + src : src;
  const u = (src) => { src = abs(src); return (src && IV && !/^(https?:|data:)/.test(src) && !src.includes("?")) ? src + IV : src; };
  const $ = (id) => document.getElementById(id);
  const DAYS = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const timeText = (d) => `${d.getHours()} giờ ${pad(d.getMinutes())} phút`;

  // Gắn ảnh nền; nếu file không tồn tại thì giữ khung màu thay thế
  function photo(el, src) {
    if (!el || !src) return;
    src = u(src);
    const img = new Image();
    img.onload = () => { el.style.backgroundImage = `url("${src}")`; el.dataset.loaded = src; };
    img.src = src;
  }

  // Link nhà gái: nhagai/ (trang đó đặt window.__BEN = "gai")
  // ?ben=gai → thiệp nhà gái (link cũ, vẫn giữ); ?ben=trai hoặc không ghi → thiệp nhà trai
  // Dự phòng: cũng nhận #gai / #nha-gai (phòng khi app nhắn tin cắt mất phần ?ben=gai)
  const benGai = window.__BEN === "gai" ||
                 /^(gai|nha-?gai)$/i.test(new URLSearchParams(location.search).get("ben") || "") ||
                 /^#(ben=)?(gai|nha-?gai)$/i.test(location.hash);
  if (benGai && W.brideEvents && W.brideEvents.length) W.events = W.brideEvents;

  const wd = new Date(W.events[0].time || W.weddingDate);
  const petals = setupPetals();
  const opened = setupEnvelope();
  opened.then(() => petals.afterOpen());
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
    return `<article class="event">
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
  $("story").innerHTML = W.story.map((s, i) => `<div class="st">
      <div class="ph" id="stp${i}"></div>
      <div><time>${esc(s.date)}</time><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div></div>`).join("");
  W.story.forEach((s, i) => photo($("stp" + i), s.photo));

  // Album: ảnh có thật thì hiện đúng tỉ lệ, chưa có thì hiện khung
  const album = $("album"), lb = $("lightbox");
  const open = (src) => { lb.querySelector("img").src = src; lb.showModal(); };
  W.album.map(u).forEach((src) => {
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
  setupRsvp();

  // Xác nhận tham dự: gửi thẳng vào Google Biểu mẫu (no-cors, không đọc được phản hồi)
  function setupRsvp() {
    const R = W.rsvp;
    if (!R || !R.formUrl) { $("rsvp").remove(); return; }
    const form = $("rsvpForm"), done = $("rsvpDone"), err = $("rsvpErr"), btn = $("rsvpSubmit");
    $("rsvpTitle").textContent = R.title;
    $("rsvpNameLabel").textContent = R.name.label;
    $("rsvpAttendLabel").textContent = R.attend.label;
    $("rsvpWishLabel").textContent = R.wish.label;
    $("rsvpOptions").innerHTML = R.attend.options.map((o, i) =>
      `<label class="opt"><input type="radio" name="attend" value="${i}" required><span>${esc((R.attend.display || [])[i] || o)}</span></label>`).join("");

    const KEY = "rsvp-sent";
    const showDone = (name, i) => {
      $("rsvpDoneText").textContent = i === 0
        ? `${name} ơi, tụi mình rất vui được gặp bạn trong ngày trọng đại!`
        : `${name} ơi, tiếc quá! Cảm ơn bạn đã báo cho tụi mình và gửi lời chúc nhé.`;
      form.hidden = true; done.hidden = false;
    };
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) showDone(s.name, s.attend); } catch (e) {}
    $("rsvpAgain").onclick = () => { done.hidden = true; form.hidden = false; };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = form.name.value.trim(), pick = form.querySelector("input[name=attend]:checked");
      if (!name) { err.textContent = "Bạn nhập tên giúp tụi mình nhé."; form.name.focus(); return; }
      if (!pick) { err.textContent = "Bạn chọn có tham dự hay không giúp tụi mình nhé."; return; }
      err.textContent = ""; btn.disabled = true; btn.textContent = "Đang gửi…";
      const i = +pick.value;
      const body = new URLSearchParams();
      body.append(R.name.entry, name);
      body.append(R.attend.entry, R.attend.options[i]);
      const wish = form.wish.value.trim();
      if (wish) body.append(R.wish.entry, wish);
      try {
        await fetch(R.formUrl, { method: "POST", mode: "no-cors", body });
        localStorage.setItem(KEY, JSON.stringify({ name, attend: i }));
        form.reset(); showDone(name, i);
      } catch (e2) {
        err.textContent = "Gửi chưa được, bạn kiểm tra mạng rồi thử lại nhé.";
      } finally { btn.disabled = false; btn.textContent = "Gửi xác nhận"; }
    });
  }

  // Hộp quà
  $("gifts").innerHTML = W.gifts.map((g, i) => `<div class="gift">
      <h4>${esc(g.who)}</h4><div class="ph" id="qr${i}"></div>
      <p><b>${esc(g.bank)}</b><br>${esc(g.account)}<br>${esc(g.holder)}</p>
      <button class="btn" data-copy="${esc(g.account)}">Sao chép số tài khoản</button></div>`).join("");
  W.gifts.forEach((g, i) => photo($("qr" + i), g.qr));
  $("gifts").addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const ok = () => { b.textContent = "Đã sao chép ✓"; };
    const legacy = () => {   // dự phòng cho trình duyệt trong Zalo / Messenger
      const t = document.createElement("textarea");
      t.value = b.dataset.copy; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;opacity:0;top:0";
      document.body.appendChild(t); t.select(); t.setSelectionRange(0, 99);
      let done = false; try { done = document.execCommand("copy"); } catch (e2) {}
      t.remove();
      if (done) ok(); else prompt("Sao chép số tài khoản:", b.dataset.copy);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(b.dataset.copy).then(ok, legacy);
    else legacy();
  });
  const openGift = () => $("giftDlg").showModal();
  $("giftBtn").onclick = openGift;
  $("giftBtn2").onclick = openGift;

  // Nhạc nền: trình duyệt chỉ cho phát sau lần chạm đầu tiên
  const bgm = $("bgm"), mb = $("musicBtn");
  if (W.music) {
    bgm.src = abs(W.music);
    const sync = () => mb.classList.toggle("on", !bgm.paused);
    bgm.onplay = bgm.onpause = sync;
    mb.onclick = (e) => { e.stopPropagation(); bgm.paused ? bgm.play().catch(() => {}) : bgm.pause(); };
    document.addEventListener("pointerdown", function first(e) {
      document.removeEventListener("pointerdown", first);
      if (e.target !== mb && bgm.paused) bgm.play().catch(() => {});
    });
  } else mb.remove();

  setupAutoScroll();

  // Tự lăn trang
  function setupAutoScroll() {
    const A = W.autoScroll, sb = $("scrollBtn");
    if (!A || !A.enabled) { sb.remove(); return; }
    const speed = A.speed || 45, resumeMs = (A.resumeAfter ?? 4) * 1000;
    let on = true, running = false, last = 0, pos = 0, timer = null, raf = 0;
    const atBottom = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const busy = () => document.querySelector("dialog[open]") ||
      (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName));
    const ui = () => { sb.classList.toggle("on", on && running); sb.setAttribute("aria-pressed", on); sb.classList.toggle("off", !on); };

    function step(t) {
      if (!running) return;
      if (busy()) { pause(); return; }
      const dt = last ? Math.min(t - last, 100) : 16; last = t;
      // Giữ vị trí dạng số thực, làm tròn theo điểm ảnh thật của màn hình → lăn mượt, không giật 1px/2px
      if (Math.abs(scrollY - pos) > 3) pos = scrollY;   // trang bị cuộn chỗ khác (vd bấm link) → bám theo
      pos += speed * dt / 1000;
      const dpr = window.devicePixelRatio || 1;
      window.scrollTo(0, Math.round(pos * dpr) / dpr);
      if (atBottom()) { running = false; ui(); return; }
      raf = requestAnimationFrame(step);
    }
    function start() {
      clearTimeout(timer);
      if (!on || running || atBottom() || busy()) return;
      running = true; last = 0; pos = scrollY; ui(); raf = requestAnimationFrame(step);
    }
    function pause() {
      running = false; cancelAnimationFrame(raf); ui();
      clearTimeout(timer);
      if (on) timer = setTimeout(start, resumeMs);
    }
    // Khách tự cuộn/chạm → dừng, để yên thì lăn tiếp
    for (const ev of ["wheel", "touchstart", "mousedown", "keydown"]) {
      addEventListener(ev, (e) => { if (e.target === sb) return; if (running || timer) pause(); }, { passive: true });
    }
    sb.onclick = (e) => {
      e.stopPropagation();
      on = !on;
      if (on) { if (atBottom()) window.scrollTo({ top: 0, behavior: "auto" }); start(); }
      else { running = false; cancelAnimationFrame(raf); clearTimeout(timer); timer = null; ui(); }
    };
    ui();
    opened.then(() => { timer = setTimeout(start, (A.startAfter ?? 2) * 1000); });
  }

  // Cánh hoa rơi (chỉ trang trí, không chặn bấm)
  function setupPetals() {
    const P = W.petals, noop = { burst() {}, afterOpen() {} };
    if (!P || !P.enabled || matchMedia("(prefers-reduced-motion: reduce)").matches) return noop;
    const box = document.createElement("div");
    box.className = "petals";
    box.setAttribute("aria-hidden", "true");
    document.body.appendChild(box);
    const COLORS = ["#c8283a", "#9b1c26", "#e0566a", "#f2a3ae", "#b71c2e"];
    const rnd = (a, b) => a + Math.random() * (b - a);
    function drop(delay = 0) {
      const p = document.createElement("i");
      const dur = rnd(7, 12);
      p.style.cssText = `left:${rnd(-5, 100)}%;--d:${dur}s;--dl:${delay}s;--sw:${rnd(20, 70) * (Math.random() < .5 ? -1 : 1)}px;` +
        `--s:${rnd(.6, 1.15)};--r:${rnd(0, 360)}deg;--c:${COLORS[Math.floor(Math.random() * COLORS.length)]};--o:${rnd(.7, 1)}`;
      box.appendChild(p);
      setTimeout(() => p.remove(), (dur + delay) * 1000 + 200);
    }
    let timer = setInterval(() => drop(), 700);           // rơi nhẹ khi đang ở phong bì
    for (let i = 0; i < 8; i++) drop(rnd(0, 3));
    return {
      burst() { for (let i = 0; i < 26; i++) drop(rnd(0, 1.2)); },
      afterOpen() {
        clearInterval(timer);
        const keep = P.keepFalling ?? 12;
        if (keep <= 0) return;
        timer = setInterval(() => drop(), 1300);           // thưa dần trên thiệp
        setTimeout(() => clearInterval(timer), keep * 1000);
      },
    };
  }

  // Phong bì lúc mới vào: chạm để mở → lá thư trồi lên → hiện thiệp
  function setupEnvelope() {
    const E = W.envelope, root = document.documentElement;
    root.classList.remove("env-wait");
    if (!E || !E.enabled) return Promise.resolve();
    const t = new Date(W.events[0].time || W.weddingDate);
    const el = document.createElement("div");
    el.className = "env";
    el.setAttribute("role", "button");
    el.tabIndex = 0;
    el.setAttribute("aria-label", E.hint || "Mở thiệp");
    el.innerHTML = `<div class="env-box">
        <p class="env-greet">${esc(E.greeting || "")}</p>
        <div class="envelope">
          <div class="env-back"></div>
          <div class="env-letter">
            <div class="ph env-photo"></div>
            <p class="script env-names">${esc(W.groom.name)} <em>&amp;</em> ${esc(W.bride.name)}</p>
            <p class="env-date">${pad(t.getDate())} · ${pad(t.getMonth() + 1)} · ${t.getFullYear()}</p>
          </div>
          <div class="env-front"></div>
          <div class="env-flap"></div>
          <span class="env-seal script">${esc(W.groom.name.trim().split(/\s+/).pop()[0])}&amp;${esc(W.bride.name.trim().split(/\s+/).pop()[0])}</span>
        </div>
        <p class="env-hint">${esc(E.hint || "")}</p>
      </div>`;
    document.body.appendChild(el);
    photo(el.querySelector(".env-photo"), E.photo);
    root.classList.add("env-on");
    return new Promise((resolve) => {
      const quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const openIt = () => {
        if (el.classList.contains("open")) return;
        el.classList.add("open");
        petals.burst();
        setTimeout(() => {
          scrollTo(0, 0);
          el.classList.add("gone");
          root.classList.remove("env-on");
          resolve();
          setTimeout(() => el.remove(), 800);
        }, quick ? 200 : 2300);
      };
      el.addEventListener("click", openIt);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openIt(); } });
    });
  }
})();
