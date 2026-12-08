/* =========================================================
   PENGATURAN ADMIN
   Isi bagian di bawah ini. Semua halaman mengikuti file ini.
   ========================================================= */
window.APP_CONFIG = {
  name: "Prime Ultraa Cloud",
  brand: "PRIME ULTRAA",
  tagline: "CLOUD PLATFORM",
  version: "v1.0.0",
  currency: "Rp",

  // Akun yang tampil setelah login
  user: { name: "Default User", email: "user@primeultraa.cloud", plan: "max", keyName: "Key Utama" },

  // Paket langganan. requests: Infinity = tanpa batas
  plans: [
    { id: "free", name: "Free", price: 0, requests: 300, custom: false, maxKeys: 1 },
    { id: "pro", name: "Pro", price: 7000, requests: 1000, custom: true, maxKeys: 3 },
    { id: "max", name: "Max", price: 30000, requests: 5000, custom: true, maxKeys: 3 },
    { id: "ultimate", name: "Ultimate", price: 50000, requests: Infinity, custom: true, maxKeys: 5 }
  ],

  // Riwayat transaksi awal. status: "success" | "failed" | "pending"
  transactions: [
    { id: "TRX-20261128-001", plan: "max", date: "2026-11-28T10:20:00", status: "success" },
    { id: "TRX-20261112-014", plan: "pro", date: "2026-11-12T19:45:00", status: "success" },
    { id: "TRX-20261030-009", plan: "ultimate", date: "2026-10-30T08:05:00", status: "failed" }
  ],

  // Bot WhatsApp. mode "simulation" atau "api".
  // Mode api memanggil: POST {endpoint}/pair -> {code}, /qr -> {seed}, /status -> {connected}
  bot: { mode: "simulation", endpoint: "", qrRefresh: 20, maxDevices: 5, deviceName: "Prime Ultraa Bot" },

  // Layanan bantuan AI. mode "simulation" atau "api".
  // Mode api memanggil: POST {endpoint} dengan {message, lang} dan menerima {reply}
  ai: { mode: "simulation", endpoint: "", name: "Prime AI", delay: 900 },

  // Agent Human. Pesan dikirim ke email ini melalui endpoint (form service atau backend)
  // Endpoint menerima JSON: to, subject, id, name, email, topic, msg
  agent: { email: "admin@primeultraa.cloud", endpoint: "" },

  // Pilihan topik: [Bahasa Indonesia, English]
  topics: [["Pembayaran & Langganan", "Payment & Subscription"], ["Kendala API", "API issue"], ["Bot WhatsApp", "WhatsApp Bot"], ["Akun", "Account"], ["Lainnya", "Other"]],

  // Data awal log API (tampilan awal) dan contoh endpoint
  seedLogs: 300,
  paths: ["/api/v1/bot/status", "/api/v1/user/profile", "/api/v1/bot/send-message", "/api/v1/plugins"]
};
