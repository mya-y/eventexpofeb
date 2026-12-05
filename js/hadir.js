/* hadir.js: absen cepat lewat QR. Pengunjung dibuat "optimistis": layar sukses tampil seketika,
   data dikirim di latar belakang dan diulang otomatis kalau jaringan gagal. */
const $ = s => document.querySelector(s);
const layar = id => ["pilih", "fPeserta", "fUmum", "ok"].forEach(x => $("#" + x).hidden = x !== id);
const galat = t => { $("#galat").textContent = t || ""; $("#galat").hidden = !t; };
const kirim = d => CONFIG.demo ? Promise.resolve({ok: true, nama: d.nama || "Peserta"})
  : fetch(CONFIG.appsScriptUrl, {method: "POST", body: JSON.stringify(d), keepalive: true}).then(r => r.json());
const antre = () => JSON.parse(localStorage.getItem("antre_hadir") || "[]");
const simpan = a => localStorage.setItem("antre_hadir", JSON.stringify(a));
const selesai = (nama, ulang) => {
  galat(""); $("#okNama").textContent = "Selamat datang, " + nama;
  $("#okTeks").textContent = ulang ? "Kehadiranmu hari ini sudah tercatat. Silakan masuk." : "Kehadiran tercatat. Silakan masuk.";
  layar("ok");
};

antre().forEach(d => kirim(d).then(j => { if (j.ok) simpan(antre().filter(x => x.t !== d.t)); }).catch(() => {}));

document.querySelectorAll("[data-pilih]").forEach(b => b.onclick = () => {
  layar(b.dataset.pilih); $("#" + b.dataset.pilih).querySelector("input").focus();
});

$("#fPeserta").onsubmit = async e => {
  e.preventDefault(); const f = e.target, b = e.submitter;
  if (f.wa.value.replace(/\D/g, "").length < 9) return galat("Nomor WhatsApp belum benar.");
  b.disabled = true; b.textContent = "Memeriksa…"; galat("");
  try {
    const j = await kirim({action: "hadir", tipe: "peserta", wa: f.wa.value, catatan: f.catatan.value});
    if (!j.ok) throw new Error(j.error || "Gagal mencatat.");
    selesai(j.nama, j.ulang);
  } catch (x) {
    galat(x.message === "Failed to fetch" ? "Koneksi bermasalah. Coba lagi." : x.message);
    b.disabled = false; b.textContent = "Masuk";
  }
};

$("#fUmum").onsubmit = e => {
  e.preventDefault(); const f = e.target;
  const d = {action: "hadir", tipe: "umum", nama: f.nama.value.trim(), asal: f.asal.value.trim(), pekerjaan: f.pekerjaan.value.trim(), catatan: f.catatan.value, t: Date.now()};
  selesai(d.nama);
  kirim(d).catch(() => simpan([...antre(), d]));
};