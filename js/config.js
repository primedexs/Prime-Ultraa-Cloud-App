/* =========================================================
   PENGATURAN ADMIN
   Cukup isi bagian di bawah ini. Semua menu mengikuti file ini.
   ========================================================= */
window.APP_CONFIG = {
  brand: "Prime Ultra Cloud",
  version: "v1.0.0",
  currency: "Rp",
  period: "bulan",                       // satuan harga paket berbayar

  // Akun yang tampil setelah login
  user: { name: "Nama Pengguna", email: "email@anda.com", plan: "max", keyName: "Key Utama" },

  // Paket langganan. requests: Infinity = unlimited
  plans: [
    { id: "free",     name: "Free",     price: 0,     requests: 300,      custom: false, maxKeys: 1 },
    { id: "pro",      name: "Pro",      price: 7000,  requests: 1000,     custom: true,  maxKeys: 3 },
    { id: "max",      name: "Max",      price: 30000, requests: 5000,     custom: true,  maxKeys: 3 },
    { id: "ultimate", name: "Ultimate", price: 50000, requests: Infinity, custom: true,  maxKeys: 5 }
  ],

  // Riwayat transaksi awal. status: "Berhasil" | "Gagal" | "Menunggu"
  transactions: [
    { id: "TRX-8F3A9C21", plan: "max", date: "2026-11-28T10:20:00", status: "Berhasil" },
    { id: "TRX-2B7D4E90", plan: "pro", date: "2026-11-12T19:45:00", status: "Berhasil" },
    { id: "TRX-6C1E0A57", plan: "ultimate", date: "2026-10-30T08:05:00", status: "Gagal" }
  ],

  // Bot WhatsApp. mode "simulation" atau "api".
  // Mode api memanggil: POST {endpoint}/pair -> {code}, POST {endpoint}/qr -> {seed}, POST {endpoint}/status -> {connected}
  bot: { mode: "simulation", endpoint: "", qrRefresh: 20 },

  // Agent Human. Pesan dikirim ke email ini melalui endpoint (form service atau backend sendiri)
  // Endpoint menerima JSON berisi field: to, subject, id, name, email, topic, msg
  agent: { email: "admin@email.com", endpoint: "" },
  topics: ["Pembayaran & Langganan", "Kendala API", "Bot WhatsApp", "Akun", "Lainnya"],

  // Data awal log API (tampilan awal) dan jalur endpoint yang dipakai
  seedLogs: 300,
  paths: ["/v1/chat/completions", "/v1/images", "/v1/embeddings", "/v1/audio"]
};
