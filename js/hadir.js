/* hadir.js: absen cepat lewat QR. Pengunjung dibuat "optimistis": layar sukses tampil seketika,
   data dikirim di latar belakang dan diulang otomatis kalau jaringan gagal. */
const $ = s => document.querySelector(s);
const layar = id => ["pilih", "fPeserta", "fUmum", "ok"].forEach(x => $("#" + x).hidden = x !== id);
const galat = t => { $("#galat").textContent = t || ""; $("#galat").hidden = !t; };
const kirim = d => CONFIG.demo ? Promise.resolve({ok: true, nama: d.nama || "Peserta"})
  : fetch(CONFIG.appsScriptUrl, {method: "POST", body: JSON.stringify(d), keepalive: true}).then(r => r.json());
const antre = () => JSON.parse(localStorage.getItem("antre_hadir") || "[]");
const simpan = a => localStorage.setItem("antre_hadir", JSON.stringify(a));
const selesai = (nama, ulang, info) => {
  galat(""); $("#keUmum").hidden = true; $("#okNama").textContent = "Selamat datang, " + nama;
  const ket = info ? "Anda terdaftar sebagai peserta " + info.lomba + " dari " + info.sekolah + ". " : "";
  $("#okTeks").textContent = ket + (ulang ? "Kehadiranmu hari ini sudah tercatat. Silakan masuk." : "Kehadiran tercatat. Silakan masuk.");
  layar("ok");
};

antre().forEach(d => kirim(d).then(j => { if (j.ok) simpan(antre().filter(x => x.t !== d.t)); }).catch(() => {}));

document.querySelectorAll("[data-pilih]").forEach(b => b.onclick = () => {
  layar(b.dataset.pilih); $("#" + b.dataset.pilih).querySelector("input").focus();
});

$("#fPeserta").onsubmit = async e => {
  e.preventDefault(); const f = e.target, b = e.submitter;
  if (f.cari.value.trim().length < 3) return galat("Isi nomor WhatsApp atau nama lengkap Anda.");
  b.disabled = true; b.textContent = "Memeriksa…"; galat("");
  try {
    const j = await kirim({action: "hadir", tipe: "peserta", cari: f.cari.value, catatan: f.catatan.value});
    if (!j.ok) throw new Error(j.error || "Gagal mencatat.");
    selesai(j.nama, j.ulang, j);
  } catch (x) {
    galat(x.message === "Failed to fetch" ? "Koneksi bermasalah. Coba lagi." : x.message);
    $("#keUmum").hidden = !/tidak ditemukan/.test(x.message);
    b.disabled = false; b.textContent = "Masuk";
  }
};

$("#fUmum").onsubmit = e => {
  e.preventDefault(); const f = e.target;
  const d = {action: "hadir", tipe: "umum", nama: f.nama.value.trim(), asal: f.asal.value.trim(), pekerjaan: f.pekerjaan.value.trim(), catatan: f.catatan.value, t: Date.now()};
  selesai(d.nama);
  kirim(d).catch(() => simpan([...antre(), d]));
};

$("#keUmum").onclick = () => { layar("fUmum"); $("#fUmum").querySelector("input").focus(); $("#keUmum").hidden = true; galat(""); };