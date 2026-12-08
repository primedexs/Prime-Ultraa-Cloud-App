(() => {
  const C = window.APP_CONFIG;
  const DAY = 864e5, KEY = "pu_state", CODE = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const PREF = { theme: document.documentElement.getAttribute("data-theme") || "light", lang: localStorage.getItem("pu_lang") || "id" };
  const T = (id, en) => PREF.lang === "en" ? en : id;
  const LOC = () => PREF.lang === "en" ? "en-US" : "id-ID";
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const rand = (n, ch = "abcdef0123456789") => Array.from({ length: n }, () => ch[Math.random() * ch.length | 0]).join("");
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const num = n => n.toLocaleString(LOC());
  const rp = n => C.currency + num(n);
  const reqTxt = n => n === Infinity ? T("Tanpa batas", "Unlimited") : num(n);
  const fdate = t => new Date(t).toLocaleString(LOC(), { dateStyle: "medium", timeStyle: "short" });
  const ftime = t => new Date(t).toLocaleString(LOC(), { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const mask = k => k.slice(0, 10) + "•".repeat(18) + k.slice(-4);
  const pctOf = (u, lim) => lim === Infinity ? undefined : Math.min(100, Math.round(u / lim * 100));

  const ICON = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 14h.01M15 14h.01M9.5 17.5h5"/>',
    layers: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
    receipt: '<path d="M5 2h14v20l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',
    activity: '<path d="M22 12h-4l-3 8L9 4l-3 8H2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    "life-buoy": '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M4.9 4.9l4.2 4.2M19.1 4.9l-4.2 4.2M4.9 19.1l4.2-4.2M19.1 19.1l-4.2-4.2"/>',
    server: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    menu: '<path d="M3 12h18M3 6h18M3 18h18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c3 3.5 3 16.5 0 20M12 2c-3 3.5-3 16.5 0 20"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v3M14 20h6"/>',
    star: '<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>'
  };
  const ic = n => `<svg viewBox="0 0 24 24">${ICON[n]}</svg>`;

  const UI = { side: false, menu: false };
  let botTab = "qr", helpTab = "ai", chatBusy = false, revealed = null, modalRes = null, tt = 0;

  /* ---------- State ---------- */
  const seed = () => {
    const now = Date.now();
    return {
      v: 2, session: false, plan: C.user.plan, active: 1, nextKey: 2, ticketNo: 1,
      user: { name: C.user.name, email: C.user.email, avatar: "", joined: now - 90 * DAY },
      keys: [{ id: 1, name: C.user.keyName, key: "pk_live_" + rand(32) }],
      trx: [], tickets: [], ai: [],
      logs: Array.from({ length: C.seedLogs }, (_, i) => ({ t: now - Math.random() ** 2 * 365 * DAY, p: C.paths[i % C.paths.length], c: Math.random() < 0.97 ? 200 : 429, ms: 60 + (Math.random() * 380 | 0), k: C.user.keyName })).sort((a, b) => a.t - b.t),
      bot: { phone: "", pair: { status: "idle", code: "" }, qr: { status: "idle", seed: "", exp: 0 }, con: { pair: [], qr: [] }, devices: [] }
    };
  };
  const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 2) return s; } catch (e) {} return seed(); };
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast(T("Penyimpanan penuh", "Storage is full")); } };

  /* ---------- Helpers ---------- */
  const plan = () => C.plans.find(p => p.id === S.plan) || C.plans[0];
  const planOf = id => C.plans.find(p => p.id === id);
  const activeKey = () => S.keys.find(k => k.id === S.active) || S.keys[0];
  const keyOf = id => (S.keys.find(k => k.id === id) || {}).key || "";
  const page = () => location.hash.slice(1) || "dashboard";
  const TITLES = () => ({ dashboard: T("Ringkasan", "Overview"), bot: "WhatsApp Bot", plans: T("Langganan", "Subscription"), trx: T("Transaksi", "Transactions"), keys: "API Keys", logs: "API Logs", settings: T("Pengaturan", "Settings"), help: T("Pusat Bantuan", "Help Center"), profile: T("Profil", "Profile") });
  const usage = () => {
    const n = new Date(), now = Date.now(), at = (...a) => new Date(...a).getTime();
    const cnt = t => S.logs.filter(l => l.t >= t).length;
    return { day: cnt(at(n.getFullYear(), n.getMonth(), n.getDate())), month: cnt(at(n.getFullYear(), n.getMonth(), 1)), year: cnt(at(n.getFullYear(), 0, 1)), h24: cnt(now - DAY), d30: cnt(now - 30 * DAY) };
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
    return `<div class="chart">${d.map(x => `<div class="col" title="${x.v}"><div class="bv"><span style="height:${Math.max(4, x.v / max * 100)}%"></span></div><small>${x.d}</small></div>`).join("")}</div>`;
  };
  const stat = (l, v, s, pct) => `<article class="stat"><label>${l}</label><strong>${v}</strong><small>${s}</small>${pct === undefined ? "" : `<div class="progress"><i style="width:${pct}%"></i></div>`}</article>`;
  const avatarInner = u => u.avatar ? `<img src="${u.avatar}" alt="">` : esc((u.name || "U").charAt(0).toUpperCase());
  const badge = s => `<span class="pill ${s === "wait" ? "amber" : s === "idle" ? "mut" : ""}">${{ idle: T("Belum terhubung", "Not connected"), wait: T("Menunggu", "Waiting"), ok: T("Terhubung", "Connected") }[s]}</span>`;
  const head = (eb, title, desc, right = "") => `<div class="page-head"><div><small class="eyebrow">${esc(eb)}</small><h1>${esc(title)}</h1><p>${esc(desc)}</p></div>${right}</div>`;
  const conHtml = k => S.bot.con[k].map(l => `<div><span class="t">[${ftime(l.t)}]</span> <span class="${l.c}">${esc(l.m)}</span></div>`).join("") || `<div class="t">${T("Konsol siap. Menunggu aktivitas…", "Console ready. Waiting for activity…")}</div>`;
  const logHtml = () => S.logs.slice(-80).map(l => `<div><span class="t">${ftime(l.t)}</span> <span class="i">POST</span> ${esc(l.p)} <span class="${l.c < 300 ? "ok" : "e"}">${l.c}</span> <span class="t">${l.ms}ms</span> <span class="t">${esc(l.k)}</span></div>`).join("") || `<div class="t">${T("Belum ada aktivitas.", "No activity yet.")}</div>`;
  const qrSvg = seed => {
    let s = [...seed].reduce((a, c) => (Math.imul(a, 31) + c.charCodeAt(0)) >>> 0, 7);
    const rnd = () => (s = (Math.imul(s, 1103515245) + 12345) >>> 0) / 4294967296;
    const inF = (x, y) => (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
    const fin = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" rx="1"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
    let cells = "";
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) if (!inF(x, y) && rnd() > 0.5) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    return `<svg viewBox="-2 -2 29 29" class="qr"><rect x="-2" y="-2" width="29" height="29" fill="#fff"/><g fill="#0b0d14">${cells}${fin(0, 0)}${fin(18, 0)}${fin(0, 18)}</g></svg>`;
  };
  const keyRow = k => `<div class="key-row">
    <span class="tic">${ic("key")}</span>
    <div class="info"><b>${esc(k.name)} ${k.id === S.active ? `<span class="pill">${T("Aktif", "Active")}</span>` : ""}</b><code>${revealed === k.id ? esc(k.key) : mask(k.key)}</code></div>
    <div class="acts">
      <button class="icon-btn" data-act="show" data-id="${k.id}" title="${T("Tampilkan", "Show")}">${ic("eye")}</button>
      <button class="icon-btn" data-act="copy" data-id="${k.id}" title="${T("Salin", "Copy")}">${ic("copy")}</button>
      <button class="icon-btn" data-act="active" data-id="${k.id}" title="${T("Jadikan aktif", "Set active")}">${ic("check")}</button>
      <button class="icon-btn danger-ico" data-act="delkey" data-id="${k.id}" title="${T("Hapus", "Delete")}">${ic("trash")}</button>
    </div></div>`;
  const ticketRow = t => {
    const ahead = S.tickets.filter(x => x.status === "pending" && x.no < t.no).length;
    const info = t.status === "pending" ? (ahead ? T(`${ahead} antrian di depan`, `${ahead} ahead in queue`) : T("giliran berikutnya", "next in line")) : "";
    return `<div class="trx"><span class="tic">${ic("msg")}</span><div class="info"><b>${esc(t.id)} · ${esc(t.topic)}</b><small>${fdate(t.at)}${info ? " · " + info : ""}</small></div><span class="pill ${t.status === "pending" ? "amber" : ""}">${t.status === "pending" ? T("Menunggu", "Pending") : T("Selesai", "Done")}</span></div>`;
  };

  /* ---------- AI help ---------- */
  const chips = () => [T("Cara hubungkan WhatsApp?", "How do I connect WhatsApp?"), T("Cara membuat API Key?", "How do I create an API key?"), T("Pembayaran gagal?", "My payment failed"), T("Cek kuota saya", "Check my quota")];
  const aiSim = q => {
    const s = q.toLowerCase(), p = plan();
    if (/bot|whatsapp|wa|qr|pair/.test(s)) return T("Buka menu WhatsApp Bot, pilih QR Code atau Pairing Code, lalu masukkan nomor WhatsApp dengan kode negara tanpa tanda +.", "Open WhatsApp Bot, choose QR Code or Pairing Code, then enter your WhatsApp number with the country code and without the + sign.");
    if (/key|api/.test(s)) return T("Buat API Key dari menu API Keys. Paket Free memakai nama otomatis, sedangkan paket Pro ke atas bisa memberi nama sendiri.", "Create keys from the API Keys menu. Free uses automatic names, while Pro and above can name their own keys.");
    if (/bayar|pay|trx|transaksi|invoice|gagal|failed/.test(s)) return T("Riwayat pembayaran ada di menu Transaksi. Jika pembayaran gagal, kirim ID transaksi ke Agent Human agar ditangani tim.", "Payment history is in Transactions. If a payment failed, send the transaction ID to Agent Human so the team can handle it.");
    if (/kuota|quota|limit|request/.test(s)) return T(`Paket ${p.name} memberi ${reqTxt(p.requests)} request per 24 jam. Pemakaian Anda bisa dipantau di API Logs.`, `The ${p.name} plan includes ${reqTxt(p.requests)} requests per 24 hours. You can monitor usage in API Logs.`);
    if (/paket|plan|langganan|subscription/.test(s)) return T("Pilihan paket ada di menu Langganan. Setiap paket berbeda pada kuota request dan jumlah API Key.", "Plans are in the Subscription menu. Each plan differs in request quota and number of API keys.");
    return T("Saya asisten AI. Saya bisa membantu soal WhatsApp Bot, API Key, langganan, dan transaksi. Untuk masalah khusus, gunakan tab Agent Human.", "I'm the AI assistant. I can help with WhatsApp Bot, API keys, subscriptions, and transactions. For specific issues, use the Agent Human tab.");
  };
  async function aiApi(q) {
    const r = await fetch(C.ai.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: q, lang: PREF.lang }) });
    if (!r.ok) throw new Error("ai");
    return (await r.json()).reply;
  }
  const chatHtml = () => {
    const greet = `<div class="msg b"><span class="ai-av">AI</span><div class="bubble">${esc(T("Halo! Ada yang bisa saya bantu hari ini?", "Hi! How can I help you today?"))}</div></div>`;
    const list = S.ai.map(m => m.r === "u" ? `<div class="msg u"><div class="bubble">${esc(m.m)}</div></div>` : `<div class="msg b"><span class="ai-av">AI</span><div class="bubble">${esc(m.m)}</div></div>`).join("");
    const typing = chatBusy ? `<div class="msg b"><span class="ai-av">AI</span><div class="bubble typing"><i></i><i></i><i></i></div></div>` : "";
    return (S.ai.length ? list : greet) + typing;
  };
  const chatUpdate = () => { const el = $("#chatLog"); if (el) { el.innerHTML = chatHtml(); el.scrollTop = el.scrollHeight; } };
  async function chatSend(q) {
    q = String(q || "").trim();
    if (!q || chatBusy) return;
    S.ai.push({ r: "u", m: q }); chatBusy = true; save(); chatUpdate();
    let reply;
    try {
      if (C.ai.mode === "api") reply = await aiApi(q);
      else { await wait(C.ai.delay); reply = aiSim(q); }
    } catch (e) {
      reply = T("Maaf, layanan AI sedang tidak tersedia. Silakan gunakan Agent Human.", "Sorry, the AI service is unavailable right now. Please use Agent Human.");
    }
    S.ai.push({ r: "b", m: reply }); S.ai = S.ai.slice(-60);
    chatBusy = false; save(); chatUpdate();
  }

  /* ---------- Shell ---------- */
  const NAVG = () => [
    [T("Ruang kerja", "Workspace"), [["dashboard", "grid", T("Ringkasan", "Overview")], ["bot", "bot", "WhatsApp Bot"], ["plans", "layers", T("Langganan", "Subscription")], ["trx", "receipt", T("Transaksi", "Transactions")]]],
    [T("Manajemen", "Management"), [["keys", "key", "API Keys"], ["logs", "activity", "API Logs"], ["settings", "gear", T("Pengaturan", "Settings")], ["help", "life-buoy", T("Pusat Bantuan", "Help Center")]]]
  ];
  const tools = () => `<button class="icon-btn" data-act="theme" title="${T("Ganti tema", "Toggle theme")}">${ic(PREF.theme === "dark" ? "sun" : "moon")}</button>
    <button class="lang-btn" data-act="lang" title="${T("Ganti bahasa", "Change language")}">${ic("globe")}<b>${PREF.lang === "id" ? "ID" : "EN"}</b><span>/ ${PREF.lang === "id" ? "EN" : "ID"}</span></button>`;
  const sidebar = pg => `<a href="#dashboard" class="brand"><span class="brand-mark">${esc(C.brand.charAt(0))}</span><div><b>${esc(C.brand)}</b><small>${esc(C.tagline)}</small></div></a>
    ${NAVG().map(([label, items]) => `<div class="nav-label">${esc(label)}</div><nav class="nav">${items.map(([id, icn, txt]) => `<a href="#${id}" class="${pg === id ? "active" : ""}">${ic(icn)}<span>${esc(txt)}</span></a>`).join("")}</nav>`).join("")}
    <div class="side-foot"><div class="support"><b>${T("Butuh bantuan?", "Need assistance?")}</b><p>${T("Kunjungi pusat bantuan untuk panduan dan dukungan.", "Visit the help center for guides and support.")}</p><button data-act="go" data-v="help">${T("Buka pusat bantuan", "Open help center")} →</button></div><small class="side-ver">${esc(C.name)} · ${esc(C.version)}</small></div>`;
  const topbar = pg => `<header class="topbar">
    <button class="icon-btn mobile-toggle" data-act="side" aria-label="Menu">${ic("menu")}</button>
    <div class="crumb">${T("Ruang kerja", "Workspace")} <span>/</span> <b>${esc(TITLES()[pg])}</b></div>
    <div class="top-actions">${tools()}
      <div class="profile-wrap">
        <button class="profile-trigger" data-act="menu"><span class="avatar">${avatarInner(S.user)}</span><span class="pt-text"><b>${esc(S.user.name)}</b><small>${T("Anggota Premium", "Premium member")}</small></span>${ic("chev")}</button>
        ${UI.menu ? `<div class="profile-menu">
          <div class="pm-hd"><b>${esc(S.user.name)}</b><small>${esc(S.user.email)}</small></div>
          <button data-act="go" data-v="profile">${ic("user")}${T("Profil", "Profile")}</button>
          <button data-act="go" data-v="settings">${ic("gear")}${T("Pengaturan", "Settings")}</button>
          <button class="out" data-act="logout">${ic("out")}${T("Log Out", "Log Out")}</button>
        </div>` : ""}
      </div>
    </div></header>`;
  const footer = () => `<footer><span>© 2026 ${esc(C.name)}</span><span>${T("Ruang kerja otomatisasi yang aman", "Secure automation workspace")}</span></footer>`;
  const authHtml = () => `<div class="auth"><div class="auth-tools">${tools()}</div>
    <form class="auth-card" data-form="login">
      <div class="brand"><span class="brand-mark">${esc(C.brand.charAt(0))}</span><div><b>${esc(C.brand)}</b><small>${esc(C.tagline)}</small></div></div>
      <h2>${T("Masuk ke dashboard", "Sign in to dashboard")}</h2>
      <p>${T("Gunakan email dan password Anda.", "Use your email and password.")}</p>
      <label>Email</label><input class="input" name="email" type="email" placeholder="nama@email.com" required>
      <label>Password</label><input class="input" name="pass" type="password" placeholder="••••••••" required>
      <button class="btn primary wide">${T("Masuk", "Sign in")}</button>
    </form></div>`;

  /* ---------- Pages ---------- */
  const PAGES = {
    dashboard() {
      const p = plan(), u = usage(), ok = S.logs.filter(l => l.c < 300).length;
      const rate = S.logs.length ? (ok / S.logs.length * 100).toFixed(1) : "100.0";
      const d7 = daily(7), m7 = Math.max(1, ...d7.map(x => x.v));
      const bars = d7.map(x => `<i style="height:${Math.max(12, x.v / m7 * 100)}%"></i>`).join("");
      const dev = S.bot.devices.length, recent = S.logs.slice(-5).reverse();
      return head(T("Ringkasan ruang kerja", "Workspace overview"), T("Ringkasan", "Overview"), T("Pantau bot dan aktivitas API Anda dalam satu tempat.", "Monitor your bot infrastructure and API activity in one place."), `<button class="btn primary" data-act="refresh">${ic("refresh")}${T("Segarkan data", "Refresh data")}</button>`) + `
        <div class="hero"><div><span class="tag">PRIME ULTRAA CLOUD</span>
          <h2>${T("Ruang kerja otomatisasi Anda,<br>siap untuk berkembang.", "Your automation workspace,<br>built to scale.")}</h2>
          <p>${T("Kelola koneksi WhatsApp, akses API, dan alat otomatisasi dari satu dashboard.", "Manage WhatsApp connections, API access, and automation tools from one dashboard.")}</p>
          <button class="btn light" data-act="go" data-v="bot">${T("Atur bot Anda", "Configure your bot")} ${ic("arrow")}</button></div>
          <div class="hero-graphic"><div class="orb"></div>${ic("server")}<span>SECURE CLOUD</span></div></div>
        <div class="section-head"><div><h2>${T("Ringkasan penggunaan", "Usage summary")}</h2><p>${T("Performa langganan saat ini", "Current subscription performance")}</p></div><span class="pill">● ${T("30 hari terakhir", "Last 30 days")}</span></div>
        <div class="stats">
          <article class="stat"><label>${T("Request API", "API requests")}</label><strong>${num(u.d30)}</strong><small>${T("Total 30 hari terakhir", "Total in the last 30 days")}</small><div class="bars">${bars}</div></article>
          <article class="stat"><label>${T("Bot aktif", "Active bots")}</label><strong>${String(dev).padStart(2, "0")} <em>/ ${C.bot.maxDevices}</em></strong><small>${T("Sesi WhatsApp tersambung", "Connected WhatsApp sessions")}</small><div class="progress"><i style="width:${dev / C.bot.maxDevices * 100}%"></i></div></article>
          <article class="stat"><label>API Key</label><strong>${String(S.keys.length).padStart(2, "0")} <em>/ ${p.maxKeys}</em></strong><small>${T("Tersedia di paket Anda", "Available on your current plan")}</small><div class="progress"><i style="width:${S.keys.length / p.maxKeys * 100}%"></i></div></article>
          <article class="stat"><label>${T("Tingkat sukses", "Success rate")}</label><strong>${rate}<em>%</em></strong><small>${T("Keandalan layanan", "Service reliability")}</small><div class="progress"><i style="width:${rate}%"></i></div></article>
        </div>
        <div class="columns">
          <article class="panel"><div class="panel-head"><div><h3>${T("Aktivitas API terbaru", "Recent API activity")}</h3><p>${T("Request terakhir di ruang kerja Anda", "Latest requests across your workspace")}</p></div><a data-act="go" data-v="logs">${T("Lihat semua", "View all")} →</a></div>
            <div class="table-scroll"><table><thead><tr><th>Endpoint</th><th>Status</th><th>${T("Waktu", "Time")}</th></tr></thead><tbody>${recent.map(l => `<tr><td><code>${esc(l.p)}</code></td><td><span class="status ${l.c < 300 ? "ok" : "bad"}">${l.c}</span></td><td>${ftime(l.t)}</td></tr>`).join("") || `<tr><td colspan="3" class="muted">${T("Belum ada aktivitas", "No activity yet")}</td></tr>`}</tbody></table></div></article>
          <article class="panel"><div class="panel-head"><div><h3>${T("Paket saat ini", "Current plan")}</h3><p>${T("Detail langganan Anda", "Your subscription details")}</p></div><span class="pill blue">${esc(p.name.toUpperCase())}</span></div>
            <div class="price">${p.price ? rp(p.price) : "Rp0"} <small>${p.price ? T("/ bulan", "/ month") : T("gratis", "free")}</small></div>
            <div class="detail"><span>${T("Kuota 24 jam", "24-hour quota")}</span><b>${num(u.h24)} / ${reqTxt(p.requests)}</b></div>
            <div class="detail"><span>${T("Max create API", "Max create API")}</span><b>${p.maxKeys}</b></div>
            <div class="progress"><i style="width:${pctOf(u.h24, p.requests) ?? 0}%"></i></div>
            <button class="btn outline wide" style="margin-top:18px" data-act="go" data-v="plans">${T("Kelola langganan", "Manage subscription")}</button></article>
        </div>`;
    },
    bot() {
      const b = S.bot, kind = botTab, st = b[kind].status;
      const pane = kind === "qr" ? `<div class="tab-pane">
          <form data-form="qr"><label>${T("Nomor WhatsApp", "WhatsApp phone number")}</label>
            <div class="row"><input class="input" name="phone" inputmode="numeric" placeholder="6281234567890" value="${esc(b.phone)}" required><button class="btn primary" ${st === "wait" && !b.qr.seed ? "disabled" : ""}>${T("Buat QR", "Generate QR")}</button></div>
          </form>
          <div class="qr-frame">${b.qr.seed ? qrSvg(b.qr.seed) : `<span class="muted">${T("QR belum dibuat", "QR not generated yet")}</span>`}</div>
          <small class="muted" id="qrCount"></small>
          <div class="term" id="con-qr">${conHtml("qr")}</div>
        </div>` : `<div class="tab-pane">
          <form data-form="pair"><label>${T("Nomor WhatsApp", "WhatsApp phone number")}</label>
            <div class="row"><input class="input" name="phone" inputmode="numeric" placeholder="6281234567890" value="${esc(b.phone)}" required><button class="btn primary" ${st === "wait" ? "disabled" : ""}>${T("Minta kode", "Request code")}</button></div>
          </form>
          <div class="codebox ${b.pair.code ? "" : "empty"}">${b.pair.code ? esc(b.pair.code) : "XXXX-XXXX"}</div>
          <div class="term" id="con-pair">${conHtml("pair")}</div>
        </div>`;
      return head(T("Manajemen koneksi", "Connection management"), "WhatsApp Bot", T("Hubungkan dan kelola sesi WhatsApp Anda.", "Connect and manage your WhatsApp sessions."), `<span class="pill amber">${T("MODE SIMULASI", "SIMULATION MODE")}</span>`) + `
        <div class="columns">
          <article class="panel">
            <div class="panel-head"><div><h3>${T("Hubungkan perangkat baru", "Connect a new device")}</h3><p>${T("Pilih metode koneksi.", "Choose a connection method.")}</p></div>${badge(st)}</div>
            <div class="tabs"><button class="tab ${kind === "qr" ? "active" : ""}" data-act="tab" data-v="qr">${ic("qr")}QR Code</button><button class="tab ${kind === "pair" ? "active" : ""}" data-act="tab" data-v="pair">${ic("phone")}Pairing Code</button></div>
            ${pane}
          </article>
          <article class="panel">
            <div class="panel-head"><div><h3>${T("Sesi perangkat", "Device sessions")}</h3><p>${T("Bot yang sedang tersambung.", "Connected bot instances.")}</p></div><span class="pill blue">${b.devices.length}</span></div>
            ${b.devices.map(d => `<div class="dev"><span class="tic">${ic("phone")}</span><div><b>${esc(d.name)}</b><small>${esc(d.phone)}</small><span class="connected">${T("Tersambung", "Connected")}</span></div></div>`).join("") || `<p>${T("Belum ada perangkat tersambung.", "No devices connected yet.")}</p>`}
            <div class="notice">${T("Mode simulasi aktif. Belum ada sesi WhatsApp asli yang dibuat.", "Simulation mode is on. No real WhatsApp session is created.")}</div>
          </article>
        </div>`;
    },
    plans() {
      const cur = plan();
      return head(T("Harga sederhana dan transparan", "Simple, transparent pricing"), T("Langganan", "Subscription"), T("Pilih kapasitas yang dibutuhkan alur otomatisasi Anda.", "Choose the capacity your automation workflow needs.")) + `
        <div class="pricing-grid">${C.plans.map(p => {
          const on = p.id === cur.id;
          return `<article class="price-card ${on ? "on" : ""}">
            <div class="pc-top"><b>${esc(p.name)}</b>${on ? `<span class="pill">${T("Aktif", "Current")}</span>` : ""}</div>
            <div class="price">${p.price ? rp(p.price) : "Rp0"}</div>
            <small class="muted">${p.price ? T("per bulan", "per month") : T("gratis selamanya", "free forever")}</small>
            <ul>
              <li>${ic("check")}${reqTxt(p.requests)} ${T("request / 24 jam", "requests / 24 hours")}</li>
              <li>${ic("check")}${p.custom ? T("Custom API Key (nama sendiri)", "Custom API Key (own name)") : T("API Key standar", "Standard API Key")}</li>
              <li>${ic("check")}Max create API ${p.maxKeys}</li>
            </ul>
            <button class="btn ${on ? "outline" : "primary"} wide" data-act="buy" data-id="${p.id}" ${on ? "disabled" : ""}>${on ? T("Paket aktif", "Current plan") : p.price ? T("Pilih paket", "Choose plan") : T("Pakai paket ini", "Use this plan")}</button>
          </article>`;
        }).join("")}</div>
        <p class="muted">${T("Pembayaran belum tersambung. Mode simulasi.", "Payment is not connected. Simulation mode.")}</p>`;
    },
    trx() {
      const all = [...S.trx, ...C.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
      const ok = all.filter(x => x.status === "success"), total = ok.reduce((s, x) => s + (planOf(x.plan)?.price || 0), 0);
      const st = { success: [T("Berhasil", "Success"), ""], failed: [T("Gagal", "Failed"), "bad"], pending: [T("Menunggu", "Pending"), "amber"] };
      return head(T("Tagihan", "Billing"), T("Transaksi", "Transactions"), T("Riwayat pembayaran langganan Anda.", "Review your subscription payment history.")) + `
        <div class="stats">${stat(T("Total transaksi", "Total transactions"), all.length, T("tercatat", "recorded"))}${stat(T("Berhasil", "Successful"), ok.length, T("pembayaran sukses", "successful payments"))}${stat(T("Total pengeluaran", "Total spent"), rp(total), T("dari paket berhasil", "from successful plans"))}</div>
        <article class="panel trx-list">${all.map(x => {
          const p = planOf(x.plan) || { name: x.plan, price: 0 }, s = st[x.status] || st.pending;
          return `<div class="trx"><span class="tic">${ic("receipt")}</span><div class="info"><b>${T("Langganan", "Subscription")} ${esc(p.name)}</b><small class="code">${esc(x.id)} · ${fdate(x.date)}</small></div><div class="amt">${rp(p.price)}</div><span class="pill ${s[1]}">${s[0]}</span></div>`;
        }).join("") || `<p>${T("Belum ada transaksi.", "No transactions yet.")}</p>`}</article>`;
    },
    keys() {
      const p = plan(), full = S.keys.length >= p.maxKeys;
      return head(T("Akses developer", "Developer access"), "API Keys", T("Kelola kredensial untuk aplikasi Anda.", "Manage credentials used by your applications.")) + `
        <article class="panel">
          <div class="panel-head"><div><h3>${T("Buat API Key", "Create API Key")}</h3><p>${T(`Paket ${p.name} · ${S.keys.length} dari ${p.maxKeys} API Key terpakai`, `${p.name} plan · ${S.keys.length} of ${p.maxKeys} API keys used`)}</p></div></div>
          <form class="row" data-form="key">
            <input class="input" name="name" maxlength="32" ${p.custom ? "" : "disabled"} placeholder="${p.custom ? T("Nama API Key, contoh: Website Toko", "API key name, e.g. Shop Website") : T("Paket ini memakai nama otomatis", "This plan uses automatic names")}">
            <button class="btn primary" ${full ? "disabled" : ""}>${ic("plus")}Generate Custom API Key</button>
          </form>
          ${full ? `<p style="margin-top:12px">${T(`Batas pembuatan API Key paket ${p.name} sudah tercapai.`, `The ${p.name} plan has reached its API key limit.`)}</p>` : ""}
        </article>
        <article class="panel"><div class="panel-head"><div><h3>${T("API Key kustom", "Custom API Keys")}</h3><p>${T("Key disimpan di browser ini saja.", "Keys are stored in this browser only.")}</p></div></div>${S.keys.map(keyRow).join("")}</article>`;
    },
    logs() {
      const p = plan(), u = usage();
      return head(T("Observabilitas", "Observability"), "API Logs", T("Pantau aktivitas request API.", "Inspect recent API request activity."), `<button class="btn outline" data-act="ping">${ic("zap")}${T("Kirim request uji", "Send test request")}</button>`) + `
        <div class="stats">
          ${stat(T("Hari ini", "Today"), num(u.day), T("request sejak 00:00", "requests since 00:00"))}
          ${stat(T("Bulan ini", "This month"), num(u.month), T("request bulan berjalan", "requests this month"))}
          ${stat(T("Tahun ini", "This year"), num(u.year), T("request tahun berjalan", "requests this year"))}
          ${stat(T("24 jam terakhir", "Last 24 hours"), num(u.h24), `${T("dari limit", "of limit")} ${reqTxt(p.requests)}`, pctOf(u.h24, p.requests))}
        </div>
        <article class="panel"><div class="panel-head"><div><h3>${T("Grafik 14 hari", "14-day chart")}</h3><p>${T("Jumlah request per hari", "Requests per day")}</p></div></div>${chart()}</article>
        <article class="panel"><div class="panel-head"><div><h3>${T("Konsol API", "API console")}</h3><p>${T("Log terbaru ada di bawah.", "Latest logs are at the bottom.")}</p></div></div><div class="term" id="con-api">${logHtml()}</div></article>`;
    },
    help() {
      const aiPane = `<article class="panel chat-panel">
          <div class="chat-head"><span class="ai-av">AI</span><div class="grow"><b>${esc(C.ai.name)}</b><small class="online">● ${T("Online", "Online")}</small></div><span class="pill blue">${T("Layanan bantuan AI", "AI support")}</span></div>
          <div class="chat-log" id="chatLog">${chatHtml()}</div>
          <div class="chips">${chips().map(c => `<button class="chip" data-act="chip" data-v="${esc(c)}">${esc(c)}</button>`).join("")}</div>
          <form class="chat-form" data-form="chat"><input class="input" name="q" autocomplete="off" placeholder="${T("Tulis pertanyaan Anda…", "Type your question…")}"><button class="btn primary">${ic("send")}</button></form>
        </article>`;
      const agentPane = `<div class="columns">
          <article class="panel">
            <div class="panel-head"><div><h3>Agent Human</h3><p>${T(`Pesan masuk antrian dan diteruskan ke ${C.agent.email}.`, `Messages join the queue and are forwarded to ${C.agent.email}.`)}</p></div></div>
            <form class="form-grid" data-form="agent">
              <div><label>${T("Nama", "Name")}</label><input class="input" name="name" value="${esc(S.user.name)}" required></div>
              <div><label>Email</label><input class="input" name="email" type="email" value="${esc(S.user.email)}" required></div>
              <div class="full"><label>${T("Topik", "Topic")}</label><select class="select" name="topic">${C.topics.map(([i, e]) => `<option value="${esc(T(i, e))}">${esc(T(i, e))}</option>`).join("")}</select></div>
              <div class="full"><label>${T("Pesan", "Message")}</label><textarea class="area" name="msg" required></textarea></div>
              <div class="full"><button class="btn primary">${ic("msg")}${T("Kirim ke antrian", "Send to queue")}</button></div>
            </form>
          </article>
          <article class="panel">
            ${S.tickets[0] ? `<div class="ticket"><small class="muted">${T("Nomor antrian terakhir", "Latest queue number")}</small><div class="tno">${esc(S.tickets[0].id)}</div><span class="muted">${esc(S.tickets[0].topic)}</span></div>` : ""}
            <div class="panel-head"><h3>${T("Riwayat antrian", "Queue history")}</h3></div>
            ${S.tickets.map(ticketRow).join("") || `<p>${T("Belum ada pesan terkirim.", "No messages sent yet.")}</p>`}
          </article>
        </div>`;
      return head(T("Dukungan", "Support"), T("Pusat Bantuan", "Help Center"), T("Panduan dan bantuan untuk ruang kerja Anda.", "Guides and assistance for your workspace.")) +
        `<div class="tabs"><button class="tab ${helpTab === "ai" ? "active" : ""}" data-act="htab" data-v="ai">${ic("msg")}${T("Asisten AI", "AI Assistant")}</button><button class="tab ${helpTab === "agent" ? "active" : ""}" data-act="htab" data-v="agent">${ic("user")}Agent Human</button></div>` +
        (helpTab === "ai" ? aiPane : agentPane);
    },
    settings() {
      const u = S.user, p = plan(), k = activeKey();
      return head(T("Preferensi ruang kerja", "Workspace preferences"), T("Pengaturan", "Settings"), T("Kelola profil dan preferensi aplikasi.", "Manage profile details and application preferences.")) + `
        <article class="panel"><div class="row">
          <div class="avatar xl">${avatarInner(u)}</div>
          <div class="grow"><h2>${esc(u.name)}</h2><p>${esc(u.email)}</p></div>
          <label class="btn outline sm" style="cursor:pointer">${ic("edit")}${T("Ganti foto", "Change photo")}<input type="file" accept="image/*" data-change="avatar" hidden></label>
        </div></article>
        <div class="columns">
          <article class="panel">
            <h3>${T("Informasi akun", "Account details")}</h3>
            <form class="stack" data-form="username" style="margin-top:14px"><div><label>Username</label><input class="input" name="name" maxlength="32" value="${esc(u.name)}" required></div><button class="btn primary" style="justify-self:start">${T("Simpan username", "Save username")}</button></form>
            <form class="stack" data-form="email" style="margin-top:22px"><div><label>${T("Alamat email", "Email address")}</label><input class="input" name="email" type="email" value="${esc(u.email)}" required></div><button class="btn outline" style="justify-self:start">${T("Simpan email", "Save email")}</button></form>
          </article>
          <article class="panel">
            <h3>${T("Langganan", "Subscription")}</h3>
            <div class="banner ${p.id}"><span class="plogo">${ic("star")}</span><div class="grow"><small>${T("Paket aktif", "Active plan")}</small><h3>${esc(p.name)}</h3><p>${reqTxt(p.requests)} ${T("request / 24 jam", "requests / 24 hours")} · Max create API ${p.maxKeys}</p></div><button class="btn sm" data-act="go" data-v="plans">${T("Kelola", "Manage")}</button></div>
          </article>
        </div>
        <article class="panel"><h3>${T("API Key yang digunakan", "Current API key")}</h3>${k ? `<div class="key-row" style="margin-top:10px"><span class="tic">${ic("key")}</span><div class="info"><b>${esc(k.name)}</b><code>${mask(k.key)}</code></div><button class="icon-btn" data-act="copy" data-id="${k.id}" title="${T("Salin", "Copy")}">${ic("copy")}</button></div>` : `<p>${T("Belum ada API Key aktif.", "No active API key yet.")}</p>`}</article>
        <article class="panel"><h3>${T("Akun", "Account")}</h3>
          <div class="action"><div><b>Log Out</b><p>${T("Tutup sesi di perangkat ini.", "Close the session on this device.")}</p></div><button class="btn outline" data-act="logout">${ic("out")}Log Out</button></div>
          <div class="action"><div><b>${T("Hapus akun", "Delete account")}</b><p>${T("Semua data akun akan dihapus permanen.", "All account data will be permanently deleted.")}</p></div><button class="btn danger" data-act="delacc">${ic("trash")}${T("Hapus akun", "Delete account")}</button></div>
        </article>`;
    },
    profile() {
      const u = S.user, p = plan();
      return `<article class="panel" style="padding:0;overflow:hidden">
          <div class="cover"></div>
          <div class="pwrap">
            <div class="avatar xl">${avatarInner(u)}</div>
            <div class="grow" style="padding-bottom:4px"><h2>${esc(u.name)}</h2><p>${esc(u.email)}</p></div>
            <div class="row"><span class="pill blue">${T("Paket", "Plan")} ${esc(p.name)}</span><button class="btn outline sm" data-act="go" data-v="settings">${ic("edit")}${T("Edit profil", "Edit profile")}</button></div>
          </div></article>
        <div class="stats">${stat(T("Bergabung", "Joined"), new Date(u.joined).toLocaleDateString(LOC(), { dateStyle: "long" }), T("akun aktif", "active account"))}${stat(T("Total request", "Total requests"), num(S.logs.length), T("sepanjang waktu", "all time"))}${stat(T("Transaksi", "Transactions"), S.trx.length + C.transactions.length, T("tercatat", "recorded"))}${stat("API Key", S.keys.length, T("terdaftar", "registered"))}</div>`;
    }
  };

  /* ---------- Actions ---------- */
  const ACT = {
    side: () => { UI.side = !UI.side; render(); },
    menu: () => { UI.menu = !UI.menu; render(); },
    theme: () => { PREF.theme = PREF.theme === "dark" ? "light" : "dark"; localStorage.setItem("pu_theme", PREF.theme); document.documentElement.setAttribute("data-theme", PREF.theme); render(); },
    lang: () => { PREF.lang = PREF.lang === "id" ? "en" : "id"; localStorage.setItem("pu_lang", PREF.lang); render(); },
    go: el => { location.hash = el.dataset.v; },
    refresh: () => render(),
    tab: el => { botTab = el.dataset.v; render(); },
    htab: el => { helpTab = el.dataset.v; render(); },
    chip: el => chatSend(el.dataset.v),
    buy: el => buy(planOf(el.dataset.id)),
    ping: () => ping(),
    copy: el => copy(keyOf(+el.dataset.id)),
    show: el => { revealed = revealed === +el.dataset.id ? null : +el.dataset.id; render(); },
    active: el => { S.active = +el.dataset.id; save(); toast(T("API Key aktif diperbarui", "Active API key updated")); render(); },
    delkey: el => delKey(+el.dataset.id),
    logout: () => { S.session = false; save(); toast(T("Anda telah keluar", "You have logged out")); render(); },
    delacc: () => deleteAccount(),
    mYes: () => { const f = $("#mField"); closeModal(f ? f.value.trim() : true); },
    mNo: () => closeModal(false)
  };

  /* ---------- UI helpers ---------- */
  function toast(m) {
    const el = $("#toast");
    el.textContent = m; el.classList.add("show");
    clearTimeout(tt); tt = setTimeout(() => el.classList.remove("show"), 2400);
  }
  function ask({ title, body, ok, danger = false, field = "" }) {
    return new Promise(res => {
      modalRes = res;
      $("#modalBox").innerHTML = `<h3>${esc(title)}</h3><p>${esc(body)}</p>${field ? `<input class="input" id="mField" placeholder="${esc(field)}" autocomplete="off">` : ""}
        <div class="row end"><button class="btn outline" data-act="mNo">${T("Batal", "Cancel")}</button><button class="btn ${danger ? "danger" : "primary"}" data-act="mYes">${esc(ok)}</button></div>`;
      $("#modal").classList.remove("hidden");
      if (field) setTimeout(() => $("#mField").focus(), 60);
    });
  }
  function closeModal(v) {
    $("#modal").classList.add("hidden");
    if (modalRes) modalRes(v);
    modalRes = null;
  }
  function render() {
    document.documentElement.lang = PREF.lang;
    if (!S.session) { $("#root").innerHTML = authHtml(); return; }
    const pg = PAGES[page()] ? page() : "dashboard";
    $("#root").innerHTML = `<div class="layout">
      <aside class="sidebar ${UI.side ? "open" : ""}">${sidebar(pg)}</aside>
      ${UI.side ? '<div class="overlay" data-act="side"></div>' : ""}
      <main class="main">${topbar(pg)}<div class="content">${PAGES[pg]()}</div>${footer()}</main>
    </div>`;
    document.querySelectorAll(".term").forEach(t => { t.scrollTop = t.scrollHeight; });
  }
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
    if (!r.ok) throw new Error(T("server bot tidak merespons", "bot server did not respond"));
    return r.json();
  }
  function watch(k, ms = 5000) {
    setTimeout(async () => {
      if (S.bot[k].status !== "wait") return;
      let up = C.bot.mode === "simulation";
      if (!up) { try { up = !!(await botApi("status", { kind: k })).connected; } catch (e) {} }
      if (up) {
        if (S.bot.devices.length < C.bot.maxDevices) S.bot.devices.push({ name: C.bot.deviceName, phone: S.bot.phone ? "+" + S.bot.phone : "—" });
        setBot(k, { status: "ok" });
        cLog(k, "✔ " + T("Sesi WhatsApp tersambung", "WhatsApp session connected"), "ok");
      } else watch(k, 3000);
    }, ms);
  }
  async function pairFlow() {
    setBot("pair", { status: "wait", code: "" });
    cLog("pair", T("Menghubungkan ke server bot…", "Connecting to bot server…"), "i");
    try {
      const r = await botApi("pair", { phone: S.bot.phone });
      setBot("pair", { code: r.code });
      cLog("pair", `${T("Kode pairing", "Pairing code")}: ${r.code}`, "ok");
      cLog("pair", T("Buka WhatsApp › Perangkat tertaut › Tautkan dengan nomor telepon, lalu masukkan kode.", "Open WhatsApp › Linked devices › Link with phone number, then enter the code."));
      watch("pair");
    } catch (e) {
      setBot("pair", { status: "idle" });
      cLog("pair", T("Gagal: ", "Failed: ") + e.message, "e");
    }
  }
  async function qrFlow() {
    setBot("qr", { status: "wait", seed: "", exp: 0 });
    cLog("qr", T("Membuat QR code…", "Generating QR code…"), "i");
    try {
      const r = await botApi("qr", { phone: S.bot.phone });
      setBot("qr", { seed: r.seed, exp: Date.now() + C.bot.qrRefresh * 1000 });
      cLog("qr", T("QR siap dipindai. Buka WhatsApp › Perangkat tertaut.", "QR ready to scan. Open WhatsApp › Linked devices."));
      watch("qr");
    } catch (e) {
      setBot("qr", { status: "idle" });
      cLog("qr", T("Gagal: ", "Failed: ") + e.message, "e");
    }
  }
  function phoneOk(raw) {
    const n = String(raw || "").replace(/\D/g, "").replace(/^0/, "62");
    return n.length >= 9 ? n : "";
  }
  setInterval(() => {
    const q = S.bot.qr, el = $("#qrCount");
    if (!el || q.status !== "wait" || !q.exp) return;
    const left = Math.ceil((q.exp - Date.now()) / 1000);
    if (left > 0) el.textContent = T(`QR diperbarui otomatis dalam ${left} detik`, `QR refreshes automatically in ${left}s`);
    else qrFlow();
  }, 1000);

  /* ---------- Data actions ---------- */
  function login(d) {
    if (!d.email || !d.pass) return toast(T("Lengkapi email dan password", "Please fill in email and password"));
    S.user.email = d.email.trim();
    S.session = true; save();
    toast(T(`Selamat datang, ${S.user.name}`, `Welcome, ${S.user.name}`));
    render();
  }
  function createKey(name) {
    const p = plan();
    if (S.keys.length >= p.maxKeys) return toast(T("Batas API Key paket tercapai", "API key limit reached for this plan"));
    const id = S.nextKey++;
    S.keys.push({ id, name: p.custom && name.trim() ? name.trim() : `API Key ${id}`, key: "pk_live_" + rand(32) });
    if (!S.keys.some(k => k.id === S.active)) S.active = id;
    save(); toast(T("API Key berhasil dibuat", "API key created")); render();
  }
  async function delKey(id) {
    if (!(await ask({ title: T("Hapus API Key?", "Delete API key?"), body: T("API Key ini akan dihapus dan tidak bisa dipulihkan.", "This API key will be deleted and cannot be restored."), ok: T("Hapus", "Delete"), danger: true }))) return;
    S.keys = S.keys.filter(k => k.id !== id);
    if (S.active === id) S.active = S.keys[0] ? S.keys[0].id : null;
    save(); toast(T("API Key dihapus", "API key deleted")); render();
  }
  async function buy(p) {
    if (!p) return;
    const ok = await ask({
      title: T(`Pilih paket ${p.name}?`, `Choose ${p.name} plan?`),
      body: p.price ? T(`Tagihan ${rp(p.price)} / bulan. Paket langsung aktif setelah pembayaran berhasil.`, `Bill ${rp(p.price)} / month. The plan activates once payment succeeds.`) : T("Paket ini tidak dikenakan biaya.", "This plan has no charge."),
      ok: p.price ? T("Bayar sekarang", "Pay now") : T("Pakai paket", "Use plan")
    });
    if (!ok) return;
    S.plan = p.id;
    if (p.price) S.trx.unshift({ id: "TRX-" + rand(8, CODE), plan: p.id, date: new Date().toISOString(), status: "success" });
    save(); toast(T(`Paket ${p.name} aktif`, `${p.name} plan is active`)); render();
  }
  function ping() {
    const p = plan();
    if (usage().h24 >= p.requests) return toast(T("Limit 24 jam sudah tercapai", "24-hour limit reached"));
    S.logs.push({ t: Date.now(), p: C.paths[0], c: 200, ms: 90 + (Math.random() * 300 | 0), k: (activeKey() || {}).name || "-" });
    save(); render(); toast(T("Request uji tercatat", "Test request logged"));
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const t = document.createElement("textarea"); t.value = text; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
    toast(T("Disalin ke clipboard", "Copied to clipboard"));
  }
  async function sendAgent(d) {
    if (!d.msg || d.msg.trim().length < 5) return toast(T("Tulis pesan minimal 5 karakter", "Write at least 5 characters"));
    const no = S.ticketNo, id = "AG-" + String(no).padStart(4, "0");
    const t = { no, id, name: d.name, email: d.email, topic: d.topic, msg: d.msg.trim(), status: "pending", at: Date.now() };
    try {
      if (C.agent.endpoint) {
        const r = await fetch(C.agent.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ to: C.agent.email, subject: `[${id}] ${t.topic}`, ...t }) });
        if (!r.ok) throw new Error();
      } else await wait(700);
      S.ticketNo++; S.tickets.unshift(t); save();
      toast(T(`Pesan masuk antrian · ${id}`, `Message queued · ${id}`)); render();
    } catch (e) { toast(T("Gagal mengirim pesan, coba lagi", "Failed to send, please try again")); }
  }
  async function deleteAccount() {
    const word = T("HAPUS", "DELETE");
    const v = await ask({ title: T("Hapus akun permanen?", "Delete account permanently?"), body: T(`Semua data akun, API Key, transaksi, dan antrian agent akan dihapus. Ketik ${word} untuk melanjutkan.`, `All account data, API keys, transactions, and agent queue will be deleted. Type ${word} to continue.`), ok: T("Hapus akun", "Delete account"), danger: true, field: word });
    if (v === false) return;
    if (v !== word) return toast(T("Teks konfirmasi tidak sesuai", "Confirmation text does not match"));
    localStorage.removeItem(KEY);
    S = seed(); revealed = null;
    toast(T("Akun telah dihapus", "Account deleted")); render();
  }
  function saveUser(patch) {
    S.user = { ...S.user, ...patch };
    save(); toast(T("Perubahan disimpan", "Changes saved")); render();
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-act]");
    const closeMenu = UI.menu && !e.target.closest(".profile-wrap");
    if (closeMenu) UI.menu = false;
    if (el && ACT[el.dataset.act]) return ACT[el.dataset.act](el);
    if (closeMenu) render();
  });
  document.addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f)), t = f.dataset.form;
    if (t === "login") return login(d);
    if (t === "qr" || t === "pair") {
      const n = phoneOk(d.phone);
      if (!n) return toast(T("Nomor WhatsApp tidak valid", "Invalid WhatsApp number"));
      S.bot.phone = n; save();
      return t === "qr" ? qrFlow() : pairFlow();
    }
    if (t === "key") return createKey(d.name || "");
    if (t === "chat") { f.reset(); return chatSend(d.q); }
    if (t === "agent") return sendAgent(d);
    if (t === "username") return d.name.trim() ? saveUser({ name: d.name.trim() }) : toast(T("Username tidak boleh kosong", "Username cannot be empty"));
    if (t === "email") return /^\S+@\S+\.\S+$/.test(d.email) ? saveUser({ email: d.email.trim() }) : toast(T("Format email tidak valid", "Invalid email format"));
  });
  document.addEventListener("change", e => {
    const f = e.target.files && e.target.files[0];
    if (e.target.dataset.change !== "avatar" || !f) return;
    if (f.size > 1.5e6) return toast(T("Ukuran foto maksimal 1,5 MB", "Maximum photo size is 1.5 MB"));
    const r = new FileReader();
    r.onload = () => { S.user.avatar = r.result; save(); toast(T("Foto profil diperbarui", "Profile photo updated")); render(); };
    r.readAsDataURL(f);
  });
  window.addEventListener("hashchange", () => { UI.side = false; UI.menu = false; render(); });

  /* ---------- Boot ---------- */
  render();
})();
