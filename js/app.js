(() => {
  const C = window.APP_CONFIG;
  const DAY = 864e5, KEY = "puc_state", CODE = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const rand = (n, chars = "abcdef0123456789") => Array.from({ length: n }, () => chars[Math.random() * chars.length | 0]).join("");
  const num = n => n.toLocaleString("id-ID");
  const rp = n => C.currency + num(n);
  const reqTxt = n => n === Infinity ? "Unlimited" : num(n);
  const fdate = t => new Date(t).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
  const ftime = t => new Date(t).toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const mask = k => k.slice(0, 10) + "•".repeat(18) + k.slice(-4);
  const pctOf = (u, lim) => lim === Infinity ? undefined : Math.min(100, Math.round(u / lim * 100));

  const ICON = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    star: '<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
    receipt: '<path d="M5 2h14v20l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',
    activity: '<path d="M22 12h-4l-3 8L9 4l-3 8H2"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    menu: '<path d="M3 12h18M3 6h18M3 18h18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'
  };
  const ic = n => `<svg viewBox="0 0 24 24">${ICON[n]}</svg>`;
  const NAV = [["dashboard", "Dashboard", "grid"], ["bot", "Hubungkan Bot", "phone"], ["langganan", "Langganan", "star"], ["transaksi", "Transaksi", "receipt"], ["apikey", "API Key", "key"], ["log", "Log API", "activity"], ["agent", "Agent Human", "msg"], ["profil", "Profil", "user"], ["pengaturan", "Pengaturan", "gear"]];
  const TITLE = Object.fromEntries(NAV.map(n => [n[0], n[1]]));

  /* ---------- State ---------- */
  const seed = () => {
    const now = Date.now();
    return {
      v: 1, session: false, plan: C.user.plan, active: 1, nextKey: 2, ticketNo: 1,
      user: { name: C.user.name, email: C.user.email, avatar: "", joined: now - 90 * DAY },
      keys: [{ id: 1, name: C.user.keyName, key: "pk_live_" + rand(32) }],
      trx: [], tickets: [],
      logs: Array.from({ length: C.seedLogs }, (_, i) => ({ t: now - Math.random() ** 2 * 365 * DAY, m: "POST", p: C.paths[i % C.paths.length], c: Math.random() < 0.97 ? 200 : 429, ms: 60 + (Math.random() * 380 | 0), k: C.user.keyName })).sort((a, b) => a.t - b.t),
      bot: { pair: { status: "idle", phone: "", code: "" }, qr: { status: "idle", seed: "", exp: 0 }, con: { pair: [], qr: [] } }
    };
  };
  const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return s; } catch (e) {} return seed(); };
  let S = load(), revealed = null, modalRes = null, tt = 0;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Penyimpanan penuh, kurangi ukuran foto"); } };

  /* ---------- Helpers ---------- */
  const plan = () => C.plans.find(p => p.id === S.plan) || C.plans[0];
  const planOf = id => C.plans.find(p => p.id === id);
  const activeKey = () => S.keys.find(k => k.id === S.active) || S.keys[0];
  const keyOf = id => (S.keys.find(k => k.id === id) || {}).key || "";
  const page = () => location.hash.slice(1) || "dashboard";
  const usage = () => {
    const n = new Date(), now = Date.now();
    const from = (...a) => new Date(...a).getTime();
    const cnt = t => S.logs.filter(l => l.t >= t).length;
    return { day: cnt(from(n.getFullYear(), n.getMonth(), n.getDate())), month: cnt(from(n.getFullYear(), n.getMonth(), 1)), year: cnt(from(n.getFullYear(), 0, 1)), h24: cnt(now - DAY) };
  };
  const daily = (n = 14) => {
    const base = new Date(); base.setHours(0, 0, 0, 0);
    return Array.from({ length: n }, (_, i) => {
      const a = base.getTime() - (n - 1 - i) * DAY, b = a + DAY;
      return { d: new Date(a).getDate(), v: S.logs.filter(l => l.t >= a && l.t < b).length };
    });
  };
  const chart = () => {
    const d = daily(), max = Math.max(1, ...d.map(x => x.v));
    return `<div class="chart">${d.map(x => `<div class="col" title="${x.v} request"><div class="bv"><span style="height:${Math.max(4, x.v / max * 100)}%"></span></div><small>${x.d}</small></div>`).join("")}</div>`;
  };
  const stat = (l, v, s, pct) => `<div class="card stat"><small>${l}</small><div class="v">${v}</div><span class="muted">${s}</span>${pct === undefined ? "" : `<div class="bar"><i style="width:${pct}%"></i></div>`}</div>`;
  const avatarInner = u => u.avatar ? `<img src="${u.avatar}" alt="">` : esc((u.name || "U").charAt(0).toUpperCase());
  const badge = s => `<span class="pill ${s === "wait" ? "wait" : s === "idle" ? "mut" : ""}">${{ idle: "Belum terhubung", wait: "Menunggu", ok: "Terhubung" }[s]}</span>`;
  const conHtml = k => S.bot.con[k].map(l => `<div><span class="t">[${ftime(l.t)}]</span> <span class="${l.c}">${esc(l.m)}</span></div>`).join("") || '<div class="t">Konsol siap. Menunggu aktivitas…</div>';
  const logHtml = () => S.logs.slice(-80).map(l => `<div><span class="t">${ftime(l.t)}</span> <span class="i">${l.m}</span> ${esc(l.p)} <span class="${l.c < 300 ? "ok" : "e"}">${l.c}</span> <span class="t">${l.ms}ms</span> <span class="t">${esc(l.k)}</span></div>`).join("") || '<div class="t">Belum ada aktivitas.</div>';
  const qrSvg = seed => {
    let s = [...seed].reduce((a, c) => (Math.imul(a, 31) + c.charCodeAt(0)) >>> 0, 7);
    const rnd = () => (s = (Math.imul(s, 1103515245) + 12345) >>> 0) / 4294967296;
    const inF = (x, y) => (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
    const fin = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" rx="1"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
    let cells = "";
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) if (!inF(x, y) && rnd() > 0.5) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    return `<svg viewBox="-2 -2 29 29" class="qr"><rect x="-2" y="-2" width="29" height="29" fill="#fff"/><g fill="#0b0d14">${cells}${fin(0, 0)}${fin(18, 0)}${fin(0, 18)}</g></svg>`;
  };
  const pairPanel = () => {
    const p = S.bot.pair;
    return `<div class="card">
      <div class="sec-h"><h2>Pairing Code</h2>${badge(p.status)}</div>
      <p class="muted" style="margin-top:6px">Masukkan nomor WhatsApp, lalu masukkan kode yang muncul di WhatsApp Anda.</p>
      <form class="row" data-form="pair" style="margin-top:16px">
        <input class="input" name="phone" inputmode="numeric" placeholder="Contoh: 628123456789" value="${esc(p.phone)}" required>
        <button class="btn primary" ${p.status === "wait" ? "disabled" : ""}>Minta Kode</button>
      </form>
      <div class="codebox ${p.code ? "" : "empty"}">${p.code ? esc(p.code) : "XXXX-XXXX"}</div>
      <div class="term" id="con-pair">${conHtml("pair")}</div>
    </div>`;
  };
  const qrPanel = () => {
    const q = S.bot.qr;
    return `<div class="card">
      <div class="sec-h"><h2>QR Code</h2>${badge(q.status)}</div>
      <p class="muted" style="margin-top:6px">Buka WhatsApp › Perangkat tertaut › Tautkan perangkat, lalu pindai QR di bawah.</p>
      <div class="qrbox">${q.seed ? qrSvg(q.seed) : '<span class="muted">QR belum dibuat</span>'}</div>
      <div class="row between" style="margin-top:14px"><small class="muted" id="qrCount"></small><button class="btn ghost sm" data-act="qr" ${q.status === "wait" && !q.seed ? "disabled" : ""}>${ic("refresh")} Buat QR</button></div>
      <div class="term" id="con-qr">${conHtml("qr")}</div>
    </div>`;
  };
  const keyRow = k => `<div class="trx">
    <div class="ico">${ic("key")}</div>
    <div class="info"><b>${esc(k.name)}${k.id === S.active ? ' <span class="pill">Aktif</span>' : ""}</b><span class="code muted">${revealed === k.id ? esc(k.key) : mask(k.key)}</span></div>
    <div class="acts">
      <button class="ico" data-act="show" data-id="${k.id}" title="Tampilkan">${ic("eye")}</button>
      <button class="ico" data-act="copy" data-id="${k.id}" title="Salin">${ic("copy")}</button>
      <button class="ico" data-act="active" data-id="${k.id}" title="Jadikan aktif">${ic("check")}</button>
      <button class="ico danger-ico" data-act="delkey" data-id="${k.id}" title="Hapus">${ic("trash")}</button>
    </div></div>`;
  const ticketHtml = t => {
    const ahead = S.tickets.filter(x => x.status === "Menunggu" && x.no < t.no).length;
    const info = t.status === "Menunggu" ? (ahead ? `${ahead} antrian di depan` : "giliran berikutnya") : "";
    return `<div class="trx"><div class="ico">${ic("msg")}</div>
      <div class="info"><b>${esc(t.id)} · ${esc(t.topic)}</b><span class="muted">${fdate(t.at)}${info ? " · " + info : ""}</span></div>
      <span class="pill ${t.status === "Menunggu" ? "wait" : ""}">${esc(t.status)}</span></div>`;
  };

  /* ---------- Pages ---------- */
  const PAGES = {
    dashboard() {
      const p = plan(), u = usage();
      return `<div class="grid">
          ${stat("Paket aktif", esc(p.name), p.price ? `${rp(p.price)} / ${esc(C.period)}` : "Gratis")}
          ${stat("Request 24 jam", num(u.h24), `dari ${reqTxt(p.requests)} request`, pctOf(u.h24, p.requests))}
          ${stat("API Key", S.keys.length, `maks. ${p.maxKeys} key`)}
          ${stat("Antrian Agent", S.tickets.length, "pesan terkirim")}
        </div>
        <div class="split">
          <div class="card"><div class="sec-h"><h2>Penggunaan 14 hari</h2><span class="muted">${num(u.month)} request bulan ini</span></div>${chart()}</div>
          <div class="card"><h2>Akses Cepat</h2><div class="quick" style="margin-top:14px">
            <a href="#bot">${ic("phone")}<span>Hubungkan Bot WhatsApp</span></a>
            <a href="#apikey">${ic("key")}<span>Kelola API Key</span></a>
            <a href="#log">${ic("activity")}<span>Lihat Log API</span></a>
            <a href="#langganan">${ic("star")}<span>Lihat Paket Langganan</span></a>
          </div></div>
        </div>`;
    },
    bot() {
      return `<div class="sec-h"><div><h2>Hubungkan Bot WhatsApp</h2><p class="muted" style="margin-top:4px">Tautkan nomor WhatsApp dengan kode pairing atau QR code.</p></div></div>
        <div class="split">${pairPanel()}${qrPanel()}</div>`;
    },
    langganan() {
      const cur = plan();
      return `<div class="plans">${C.plans.map(p => {
        const on = p.id === cur.id;
        return `<div class="card plan ${on ? "on" : ""}">
          <div class="sec-h"><b class="pname">${esc(p.name)}</b>${on ? '<span class="pill">Paket Aktif</span>' : ""}</div>
          <div><div class="price">${rp(p.price)}</div><small class="muted">${p.price ? "per " + esc(C.period) : "selamanya"}</small></div>
          <ul>
            <li>${ic("check")}<span>${reqTxt(p.requests)} request / 24 jam</span></li>
            <li>${ic("check")}<span>${p.custom ? "Custom API Key (nama sendiri)" : "API Key standar"}</span></li>
            <li>${ic("check")}<span>Max create API ${p.maxKeys}</span></li>
          </ul>
          <button class="btn ${on ? "ghost" : "primary"}" data-act="buy" data-id="${p.id}" ${on ? "disabled" : ""}>${on ? "Sedang Digunakan" : p.price ? "Pilih Paket" : "Pakai Paket Ini"}</button>
        </div>`;
      }).join("")}</div>`;
    },
    transaksi() {
      const all = [...S.trx, ...C.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
      const okTrx = all.filter(x => x.status === "Berhasil");
      const total = okTrx.reduce((s, x) => s + (planOf(x.plan)?.price || 0), 0);
      return `<div class="grid">
          ${stat("Total transaksi", all.length, "tercatat")}
          ${stat("Berhasil", okTrx.length, "pembayaran sukses")}
          ${stat("Total pengeluaran", rp(total), "dari paket berhasil")}
        </div>
        <div class="card list">${all.map(x => {
          const p = planOf(x.plan) || { name: x.plan, price: 0 };
          return `<div class="trx">
            <div class="ico">${ic("receipt")}</div>
            <div class="info"><b>Langganan ${esc(p.name)}</b><span class="muted code">${esc(x.id)} · ${fdate(x.date)}</span></div>
            <div class="amt">${rp(p.price)}</div>
            <span class="pill ${x.status === "Berhasil" ? "" : "bad"}">${esc(x.status)}</span>
          </div>`;
        }).join("") || '<p class="muted" style="padding:14px 8px">Belum ada transaksi.</p>'}</div>`;
    },
    apikey() {
      const p = plan(), full = S.keys.length >= p.maxKeys;
      return `<div class="card">
          <div class="sec-h"><div><h2>Buat API Key</h2><p class="muted" style="margin-top:4px">Paket ${esc(p.name)} · ${S.keys.length} dari ${p.maxKeys} API Key terpakai</p></div></div>
          <form class="row" data-form="key" style="margin-top:16px">
            <input class="input" name="name" maxlength="32" ${p.custom ? "" : "disabled"} placeholder="${p.custom ? "Nama API Key, contoh: Website Toko" : "Paket ini memakai nama otomatis"}">
            <button class="btn primary" ${full ? "disabled" : ""}>${ic("plus")} Buat API Key</button>
          </form>
          ${full ? `<p class="muted" style="margin-top:12px">Batas pembuatan API Key paket ${esc(p.name)} sudah tercapai.</p>` : ""}
        </div>
        <div class="card"><h2>Daftar API Key</h2><div class="list" style="margin-top:12px">${S.keys.map(keyRow).join("") || '<p class="muted">Belum ada API Key.</p>'}</div></div>`;
    },
    log() {
      const p = plan(), u = usage();
      return `<div class="grid">
          ${stat("Hari ini", num(u.day), "request sejak 00:00")}
          ${stat("Bulan ini", num(u.month), "request bulan berjalan")}
          ${stat("Tahun ini", num(u.year), "request tahun berjalan")}
          ${stat("24 jam terakhir", num(u.h24), `dari limit ${reqTxt(p.requests)}`, pctOf(u.h24, p.requests))}
        </div>
        <div class="card"><div class="sec-h"><h2>Grafik 14 hari</h2></div>${chart()}</div>
        <div class="card">
          <div class="sec-h"><h2>Konsol API</h2><button class="btn primary sm" data-act="ping">${ic("zap")} Kirim Request Uji</button></div>
          <div class="term" style="margin-top:14px" id="con-api">${logHtml()}</div>
        </div>`;
    },
    agent() {
      const last = S.tickets[0], u = S.user;
      return `<div class="split">
          <div class="card">
            <h2>Hubungi Agent</h2>
            <p class="muted" style="margin:6px 0 18px">Pesan Anda masuk ke antrian dan diteruskan ke email ${esc(C.agent.email)}.</p>
            <form class="form" data-form="agent">
              <div class="field"><label>Nama</label><input class="input" name="name" value="${esc(u.name)}" required></div>
              <div class="field"><label>Email</label><input class="input" name="email" type="email" value="${esc(u.email)}" required></div>
              <div class="field full"><label>Topik</label><select class="select" name="topic">${C.topics.map(t => `<option>${esc(t)}</option>`).join("")}</select></div>
              <div class="field full"><label>Pesan</label><textarea class="area" name="msg" required></textarea></div>
              <div class="full"><button class="btn primary">${ic("msg")} Kirim ke Antrian</button></div>
            </form>
          </div>
          <div class="stack">
            ${last ? `<div class="card ticket"><small class="muted">Nomor antrian terakhir Anda</small><div class="tno">${esc(last.id)}</div><span class="muted">${esc(last.status)} · ${esc(last.topic)}</span></div>` : ""}
            <div class="card"><h2>Riwayat Antrian</h2><div class="list" style="margin-top:12px">${S.tickets.map(ticketHtml).join("") || '<p class="muted">Belum ada pesan terkirim.</p>'}</div></div>
          </div>
        </div>`;
    },
    profil() {
      const u = S.user, p = plan();
      return `<div class="card profile">
          <div class="cover"></div>
          <div class="pwrap">
            <div class="avatar xl">${avatarInner(u)}</div>
            <div class="grow"><h2>${esc(u.name)}</h2><span class="muted">${esc(u.email)}</span></div>
            <div class="row"><span class="pill">Paket ${esc(p.name)}</span><button class="btn ghost sm" data-act="go" data-v="pengaturan">${ic("edit")} Edit Profil</button></div>
          </div>
        </div>
        <div class="grid">
          ${stat("Bergabung", new Date(u.joined).toLocaleDateString("id-ID", { dateStyle: "long" }), "akun aktif")}
          ${stat("Total request", num(S.logs.length), "sepanjang waktu")}
          ${stat("Transaksi", S.trx.length + C.transactions.length, "tercatat")}
          ${stat("API Key", S.keys.length, "terdaftar")}
        </div>`;
    },
    pengaturan() {
      const u = S.user, p = plan(), k = activeKey();
      return `<div class="card">
          <div class="row">
            <div class="avatar xl">${avatarInner(u)}</div>
            <div class="grow"><h2>${esc(u.name)}</h2><span class="muted">${esc(u.email)}</span></div>
            <label class="btn ghost sm">${ic("edit")} Ganti Foto<input type="file" accept="image/*" data-change="avatar" hidden></label>
          </div>
        </div>
        <div class="split">
          <div class="card">
            <h2>Informasi Akun</h2>
            <form class="stack" data-form="username" style="margin-top:16px">
              <div class="field"><label>Username</label><input class="input" name="name" value="${esc(u.name)}" maxlength="32" required></div>
              <button class="btn primary">Simpan Username</button>
            </form>
            <form class="stack" data-form="email" style="margin-top:22px">
              <div class="field"><label>Email</label><input class="input" name="email" type="email" value="${esc(u.email)}" required></div>
              <button class="btn ghost">Simpan Email</button>
            </form>
          </div>
          <div class="card">
            <h2>Langganan</h2>
            <div class="banner ${p.id}" style="margin-top:16px">
              <div class="plogo">${ic("star")}</div>
              <div class="grow"><small>Paket aktif</small><h3>${esc(p.name)}</h3><p>${reqTxt(p.requests)} request / 24 jam · Max create API ${p.maxKeys}</p></div>
              <button class="btn sm" data-act="go" data-v="langganan">Kelola</button>
            </div>
          </div>
        </div>
        <div class="card">
          <h2>API Key yang Digunakan</h2>
          <div class="trx" style="margin-top:8px;padding-left:0;padding-right:0">${k ? `
            <div class="ico">${ic("key")}</div>
            <div class="info"><b>${esc(k.name)}</b><span class="code muted">${mask(k.key)}</span></div>
            <button class="ico" data-act="copy" data-id="${k.id}" title="Salin">${ic("copy")}</button>` : '<p class="muted">Belum ada API Key aktif.</p>'}
          </div>
        </div>
        <div class="card">
          <h2>Akun</h2>
          <div class="action"><div><b>Log Out</b><p class="muted">Keluar dari akun di perangkat ini.</p></div><button class="btn ghost" data-act="logout">${ic("out")} Log Out</button></div>
          <div class="action"><div><b>Hapus Akun</b><p class="muted">Semua data akun akan dihapus permanen.</p></div><button class="btn danger" data-act="delacc">${ic("trash")} Hapus Akun</button></div>
        </div>`;
    }
  };

  /* ---------- Actions ---------- */
  const ACT = {
    side: () => $("#app").classList.toggle("open"),
    avatar: () => $("#dropdown").classList.toggle("hidden"),
    go: el => { location.hash = el.dataset.v; },
    buy: el => buy(planOf(el.dataset.id)),
    qr: () => qrFlow(),
    ping: () => ping(),
    copy: el => copy(keyOf(+el.dataset.id)),
    show: el => { revealed = revealed === +el.dataset.id ? null : +el.dataset.id; render(); },
    active: el => { S.active = +el.dataset.id; save(); toast("API Key aktif diperbarui"); render(); },
    delkey: el => delKey(+el.dataset.id),
    logout: () => { S.session = false; save(); toast("Anda telah keluar"); render(); },
    delacc: () => deleteAccount(),
    mYes: () => { const f = $("#mField"); closeModal(f ? f.value.trim() : true); },
    mNo: () => closeModal(false)
  };

  function toast(m) {
    const el = $("#toast");
    el.textContent = m; el.classList.add("show");
    clearTimeout(tt); tt = setTimeout(() => el.classList.remove("show"), 2400);
  }
  function ask({ title, body, ok = "OK", danger = false, field = "" }) {
    return new Promise(res => {
      modalRes = res;
      $("#modalBox").innerHTML = `<h3>${esc(title)}</h3><p class="muted">${esc(body)}</p>
        ${field ? `<input class="input" id="mField" placeholder="${esc(field)}" autocomplete="off">` : ""}
        <div class="row end"><button class="btn ghost" data-act="mNo">Batal</button><button class="btn ${danger ? "danger" : "primary"}" data-act="mYes">${esc(ok)}</button></div>`;
      $("#modal").classList.remove("hidden");
      if (field) setTimeout(() => $("#mField").focus(), 60);
    });
  }
  function closeModal(v) {
    $("#modal").classList.add("hidden");
    if (modalRes) modalRes(v);
    modalRes = null;
  }
  function authView() {
    $("#auth").innerHTML = `<form class="card auth-card" data-form="login">
      <div class="brand"><span class="logo">${esc(C.brand.charAt(0))}</span><div><b>${esc(C.brand)}</b><small>Masuk untuk melanjutkan</small></div></div>
      <div class="field"><label>Email</label><input class="input" name="email" type="email" placeholder="nama@email.com" required></div>
      <div class="field"><label>Password</label><input class="input" name="pass" type="password" placeholder="••••••••" required></div>
      <button class="btn primary">Masuk</button>
    </form>`;
  }
  function render() {
    $("#auth").classList.toggle("hidden", S.session);
    $("#app").classList.toggle("hidden", !S.session);
    if (!S.session) return authView();
    const pg = PAGES[page()] ? page() : "dashboard";
    document.querySelectorAll(".nav a").forEach(a => a.classList.toggle("on", a.dataset.nav === pg));
    $("#pageTitle").textContent = TITLE[pg];
    $("#view").innerHTML = PAGES[pg]();
    $("#avatarBtn").innerHTML = avatarInner(S.user);
    $("#dropdown").innerHTML = `<div class="dd-hd"><b>${esc(S.user.name)}</b><small class="muted">${esc(S.user.email)}</small></div>
      <button data-act="go" data-v="profil">${ic("user")} Profil</button>
      <button data-act="go" data-v="pengaturan">${ic("gear")} Pengaturan</button>
      <button class="dd-out" data-act="logout">${ic("out")} Keluar</button>`;
    $("#app").classList.remove("open");
    document.querySelectorAll(".term").forEach(t => { t.scrollTop = t.scrollHeight; });
  }

  /* ---------- Bot WhatsApp ---------- */
  function setBot(k, patch) {
    S.bot[k] = { ...S.bot[k], ...patch };
    save();
    if (page() === "bot") render();
  }
  function cLog(k, m, c = "") {
    const a = S.bot.con[k];
    a.push({ t: Date.now(), m, c });
    if (a.length > 80) a.shift();
    save();
    const el = $("#con-" + k);
    if (el) { el.innerHTML = conHtml(k); el.scrollTop = el.scrollHeight; }
  }
  async function botApi(kind, body = {}) {
    if (C.bot.mode === "simulation") {
      await wait(900);
      if (kind === "pair") { const c = rand(8, CODE); return { code: c.slice(0, 4) + "-" + c.slice(4) }; }
      return { seed: rand(12) };
    }
    const r = await fetch(`${C.bot.endpoint}/${kind}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error("server bot tidak merespons");
    return r.json();
  }
  function watch(k, ms = 5000) {
    setTimeout(async () => {
      if (S.bot[k].status !== "wait") return;
      let up = C.bot.mode === "simulation";
      if (!up) { try { up = !!(await botApi("status", { kind: k })).connected; } catch (e) {} }
      if (up) { setBot(k, { status: "ok" }); cLog(k, "✔ Sesi WhatsApp tersambung", "ok"); }
      else watch(k, 3000);
    }, ms);
  }
  async function pairFlow(phone) {
    setBot("pair", { status: "wait", phone, code: "" });
    cLog("pair", "Menghubungkan ke server bot…", "i");
    try {
      const r = await botApi("pair", { phone });
      setBot("pair", { code: r.code });
      cLog("pair", `Kode pairing: ${r.code}`, "ok");
      cLog("pair", "Buka WhatsApp › Perangkat tertaut › Tautkan dengan nomor telepon, lalu masukkan kode.");
      watch("pair");
    } catch (e) {
      setBot("pair", { status: "idle" });
      cLog("pair", "Gagal: " + e.message, "e");
    }
  }
  async function qrFlow() {
    setBot("qr", { status: "wait", seed: "", exp: 0 });
    cLog("qr", "Membuat QR code…", "i");
    try {
      const r = await botApi("qr");
      setBot("qr", { seed: r.seed, exp: Date.now() + C.bot.qrRefresh * 1000 });
      cLog("qr", "QR siap dipindai. Buka WhatsApp › Perangkat tertaut.");
      watch("qr");
    } catch (e) {
      setBot("qr", { status: "idle" });
      cLog("qr", "Gagal: " + e.message, "e");
    }
  }
  function pairSubmit(raw) {
    const n = String(raw || "").replace(/\D/g, "").replace(/^0/, "62");
    if (n.length < 9) return toast("Nomor WhatsApp tidak valid");
    pairFlow(n);
  }
  setInterval(() => {
    const q = S.bot.qr, el = $("#qrCount");
    if (!el || q.status !== "wait" || !q.exp) return;
    const left = Math.ceil((q.exp - Date.now()) / 1000);
    if (left > 0) el.textContent = `QR diperbarui otomatis dalam ${left} detik`;
    else qrFlow();
  }, 1000);

  /* ---------- Data actions ---------- */
  function login(d) {
    if (!d.email || !d.pass) return toast("Lengkapi email dan password");
    S.user.email = d.email.trim();
    S.session = true; save();
    toast(`Selamat datang, ${S.user.name}`);
    render();
  }
  function createKey(name) {
    const p = plan();
    if (S.keys.length >= p.maxKeys) return toast("Batas API Key paket tercapai");
    const id = S.nextKey++;
    S.keys.push({ id, name: p.custom && name.trim() ? name.trim() : `API Key ${id}`, key: "pk_live_" + rand(32) });
    if (!S.keys.some(k => k.id === S.active)) S.active = id;
    save(); toast("API Key berhasil dibuat"); render();
  }
  async function delKey(id) {
    if (!(await ask({ title: "Hapus API Key?", body: "API Key ini akan dihapus dan tidak bisa dipulihkan.", ok: "Hapus", danger: true }))) return;
    S.keys = S.keys.filter(k => k.id !== id);
    if (S.active === id) S.active = S.keys[0] ? S.keys[0].id : null;
    save(); toast("API Key dihapus"); render();
  }
  async function buy(p) {
    if (!p) return;
    const ok = await ask({ title: `Pilih paket ${p.name}?`, body: p.price ? `Tagihan ${rp(p.price)} / ${C.period}. Paket langsung aktif setelah pembayaran berhasil.` : "Paket ini tidak dikenakan biaya.", ok: p.price ? "Bayar Sekarang" : "Pakai Paket" });
    if (!ok) return;
    S.plan = p.id;
    if (p.price) S.trx.unshift({ id: "TRX-" + rand(8, CODE), plan: p.id, date: new Date().toISOString(), status: "Berhasil" });
    save(); toast(`Paket ${p.name} aktif`); render();
  }
  function ping() {
    const p = plan();
    if (usage().h24 >= p.requests) return toast("Limit 24 jam sudah tercapai");
    S.logs.push({ t: Date.now(), m: "POST", p: C.paths[0], c: 200, ms: 90 + (Math.random() * 300 | 0), k: (activeKey() || {}).name || "-" });
    save(); render(); toast("Request uji tercatat");
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const t = document.createElement("textarea"); t.value = text; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
    toast("Disalin ke clipboard");
  }
  async function sendAgent(d) {
    if (!d.msg || d.msg.trim().length < 5) return toast("Tulis pesan minimal 5 karakter");
    const no = S.ticketNo, id = "AG-" + String(no).padStart(4, "0");
    const t = { no, id, name: d.name, email: d.email, topic: d.topic, msg: d.msg.trim(), status: "Menunggu", at: Date.now() };
    try {
      if (C.agent.endpoint) {
        const r = await fetch(C.agent.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ to: C.agent.email, subject: `[${id}] ${t.topic}`, ...t }) });
        if (!r.ok) throw new Error();
      } else await wait(700);
      S.ticketNo++; S.tickets.unshift(t); save();
      toast(`Pesan masuk antrian · ${id}`); render();
    } catch (e) { toast("Gagal mengirim pesan, coba lagi"); }
  }
  async function deleteAccount() {
    const v = await ask({ title: "Hapus akun permanen?", body: "Semua data akun, API Key, transaksi, dan antrian agent akan dihapus. Ketik HAPUS untuk melanjutkan.", ok: "Hapus Akun", danger: true, field: "Ketik HAPUS" });
    if (v === false) return;
    if (v !== "HAPUS") return toast("Teks konfirmasi tidak sesuai");
    localStorage.removeItem(KEY);
    S = seed(); revealed = null;
    toast("Akun telah dihapus"); render();
  }
  function saveUser(patch) {
    S.user = { ...S.user, ...patch };
    save(); toast("Perubahan disimpan"); render();
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", e => {
    if (!e.target.closest(".profile-wrap")) $("#dropdown").classList.add("hidden");
    const el = e.target.closest("[data-act]");
    if (el && ACT[el.dataset.act]) ACT[el.dataset.act](el);
  });
  document.addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f)), t = f.dataset.form;
    if (t === "login") return login(d);
    if (t === "pair") return pairSubmit(d.phone);
    if (t === "key") return createKey(d.name || "");
    if (t === "agent") return sendAgent(d);
    if (t === "username") return d.name.trim() ? saveUser({ name: d.name.trim() }) : toast("Username tidak boleh kosong");
    if (t === "email") return /^\S+@\S+\.\S+$/.test(d.email) ? saveUser({ email: d.email.trim() }) : toast("Format email tidak valid");
  });
  document.addEventListener("change", e => {
    const f = e.target.files && e.target.files[0];
    if (e.target.dataset.change !== "avatar" || !f) return;
    if (f.size > 1.5e6) return toast("Ukuran foto maksimal 1,5 MB");
    const r = new FileReader();
    r.onload = () => { S.user.avatar = r.result; save(); toast("Foto profil diperbarui"); render(); };
    r.readAsDataURL(f);
  });

  /* ---------- Boot ---------- */
  $("#logo").textContent = C.brand.charAt(0);
  $("#brandName").textContent = C.brand;
  $("#brandVer").textContent = C.version;
  $("#nav").innerHTML = NAV.map(([id, label, icn]) => `<a href="#${id}" data-nav="${id}">${ic(icn)}<span>${label}</span></a>`).join("");
  $("#menuBtn").innerHTML = ic("menu");
  window.addEventListener("hashchange", render);
  render();
})();
