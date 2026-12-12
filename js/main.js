const $ = (s) => document.querySelector(s);
const toast = (t) => {
  const el = $("#toast");
  el.textContent = t;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 3500);
};
// Popup di tengah layar dengan tombol "Mengerti" dan kontak panitia khusus peserta
const popup = (judul, pesan) => {
  let d = $("#popup");
  if (!d) {
    d = document.createElement("dialog");
    d.id = "popup";
    d.className = "popup";
    d.setAttribute("aria-labelledby", "popupJudul");
    d.innerHTML = '<h3 id="popupJudul"></h3><p id="popupPesan"></p><p class="popup-tanya">Ada yang ingin ditanyakan? Hubungi panitia khusus peserta.</p><form method="dialog"><button class="btn">Mengerti</button></form><a class="btn btn-out" id="popupWa" target="_blank" rel="noopener">Chat panitia peserta</a>';
    document.body.append(d);
  }
  const k = CONFIG.kontak.find((x) => /peserta/i.test(x.nama));
  $("#popupWa").hidden = !k;
  if (k) $("#popupWa").href = "https://wa.me/" + k.wa.replace(/^0/, "62");
  $("#popupJudul").textContent = judul;
  $("#popupPesan").textContent = pesan;
  d.showModal();
};
// Pesan galat di dekat tombol kirim, supaya tidak terlewat seperti toast kecil
const galatForm = (t) => {
  const g = $("#galatDaftar");
  g.textContent = t;
  g.hidden = false;
  popup("Pendaftaran belum terkirim", t);
};
const C = CONFIG;
const fmtTim = (t) => (t ? (t.min === t.max ? `Tim ${t.min} orang` : `Tim ${t.min}–${t.max} orang`) : "Individu");
const cariLomba = () => C.lomba.find((l) => l.nama === $("#selLomba").value);

$("#namaHima").textContent = C.namaHima;
$("#infoTgl").textContent = new Date(C.tanggalAcara).toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

$("#listLomba").innerHTML = C.lomba
  .map(
    (l) =>
      `<a href="#daftar" data-lomba="${l.nama}"><div><h3>${l.nama}</h3><p>${fmtTim(l.tim)} · ${l.info}</p></div><span class="chip">${l.hadiah} →</span></a>`,
  )
  .join("");
const igTombol = (v) => { const h = igHandle(v); return h ? `<a class="ig-link" href="https://instagram.com/${h}" target="_blank" rel="noopener">${IG_IKON}@${h}</a>` : ""; };
$("#listProdi").innerHTML = C.prodi.map((p) => `<article><h3>${p.nama}</h3><p>${p.isi}</p>${igTombol(p.ig)}</article>`).join("");
$("#listRundown").innerHTML = C.rundown.map((r) => `<article><h3>${r[0]}</h3><p>${r[1]}</p></article>`).join("");
if ($("#listKontak")) $("#listKontak").innerHTML = C.kontak
  .map(
    (k) =>
      `<li><strong>${k.nama}</strong><a class="btn btn-sm" href="https://wa.me/${k.wa}" target="_blank" rel="noopener">Chat WhatsApp</a></li>`,
  )
  .join("");
$("#listFaq").innerHTML = C.faq.map((f) => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("");
$("#selLomba").innerHTML =
  '<option value="">Pilih lomba</option>' + C.lomba.map((l) => `<option>${l.nama}</option>`).join("");

// Form menyesuaikan jenis lomba: kolom anggota hanya untuk lomba tim
const gantiLomba = () => {
  const t = (cariLomba() || {}).tim;
  $("#boxTim").hidden = !t;
  $("[name=anggota]").required = !!t;
  $("#lblNama").textContent = t ? "Nama ketua tim" : "Nama lengkap peserta";
  $("#hintTim").textContent = t ? `${fmtTim(t)}. Tulis nama anggota selain ketua, pisahkan dengan koma.` : "";
};
$("#selLomba").addEventListener("change", gantiLomba);
$("#listLomba").addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;
  $("#selLomba").value = a.dataset.lomba;
  gantiLomba();
});
gantiLomba();

// Asal daerah dan sekolah: pilihan bertingkat
const SEKOLAH_LAIN = "__lain";
const ubahSekolah = () => {
  const lain = $("#selSekolah").value === SEKOLAH_LAIN;
  $("#boxSekolahLain").hidden = !lain;
  $("[name=sekolahLain]").required = lain;
};
const ubahDaerah = () => {
  const d = $("#selDaerah").value, s = $("#selSekolah");
  s.innerHTML = d
    ? '<option value="">Pilih sekolah</option>' + (C.daerah[d] || []).map((x) => `<option>${x}</option>`).join("") + `<option value="${SEKOLAH_LAIN}">Sekolah lainnya (ketik sendiri)</option>`
    : '<option value="">Pilih daerah dulu</option>';
  s.disabled = !d;
  ubahSekolah();
};
$("#selDaerah").innerHTML = '<option value="">Pilih asal daerah</option>' + Object.keys(C.daerah).map((k) => `<option>${k}</option>`).join("");
$("#selDaerah").addEventListener("change", ubahDaerah);
$("#selSekolah").addEventListener("change", ubahSekolah);

const tick = () => {
  const s = Math.max(0, new Date(C.tanggalAcara) - new Date());
  const p = (n) => String(n).padStart(2, "0");
  $("#cdH").textContent = p(Math.floor(s / 864e5));
  $("#cdJ").textContent = p(Math.floor(s / 36e5) % 24);
  $("#cdM").textContent = p(Math.floor(s / 6e4) % 60);
  $("#cdD").textContent = p(Math.floor(s / 1e3) % 60);
};
tick();
setInterval(tick, 1000);

const kunciForm = (tutup) => {
  $("#formWrap").classList.toggle("tertutup", tutup);
  $("#tutupBox").hidden = !tutup;
  const lewat = new Date() > new Date(C.tutupDaftar);
  const judul = lewat ? "Pendaftaran Sudah Ditutup" : "Pendaftaran Belum Dibuka";
  const k = C.kontak.find((x) => /peserta/i.test(x.nama));
  $("#tutupBox h3").textContent = judul;
  $("#tutupBox p").textContent = "Ada pertanyaan? Hubungi panitia khusus peserta.";
  if (k && !$("#tutupWa")) $("#tutupBox > div").insertAdjacentHTML("beforeend", `<a class="btn" id="tutupWa" target="_blank" rel="noopener" href="https://wa.me/${k.wa.replace(/^0/, "62")}">Chat panitia peserta</a>`);
  $("#form").querySelectorAll("input,select,textarea,button").forEach((el) => (el.disabled = tutup));
  $("#stDaftar").textContent = tutup
    ? `${judul}. Hubungi panitia khusus peserta jika ada kendala.`
    : "Khusus siswa kelas XII. Satu sekolah hanya boleh mendaftarkan satu peserta atau tim per lomba. Semua kolom wajib diisi. Konfirmasi dikirim lewat WhatsApp.";
};
// Info batas pendaftaran, mengikuti tutupDaftar di config.js
const batasTeks = new Date(C.tutupDaftar).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Makassar" });
const barisBatas = document.querySelector(".tiket dl");
if (barisBatas) {
  const [dt, dd] = [barisBatas.querySelector("dt:last-of-type"), barisBatas.querySelector("dd:last-of-type")];
  dt.textContent = "Batas daftar";
  dd.textContent = batasTeks;
}
$("#stDaftar").textContent += ` Pendaftaran ditutup ${batasTeks} pukul 23.59 WITA.`;
if (C.demo) {
  if (new Date() > new Date(C.tutupDaftar)) kunciForm(true);
} else {
  fetch(C.appsScriptUrl + "?status=1")
    .then((r) => r.json())
    .then((j) => { if (j.ok && j.buka === false) kunciForm(true); })
    .catch(() => {});
}

const noHpOk = (v) => /^(\+62|62|0)8\d{8,11}$/.test(v.replace(/[\s-]/g, ""));
$("#form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target;
  $("#galatDaftar").hidden = true;
  if (!f.checkValidity()) {
    f.reportValidity();
    return;
  }
  if (!noHpOk(f.elements.wa.value) || !noHpOk(f.elements.wapembina.value)) {
    galatForm("Nomor WhatsApp peserta dan pembina harus benar.");
    return;
  }
  const t = (cariLomba() || {}).tim;
  if (t) {
    const n = f.elements.anggota.value
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean).length;
    if (n < t.min - 1 || n > t.max - 1) {
      galatForm(`Isi ${t.min - 1}${t.max > t.min ? "–" + (t.max - 1) : ""} nama anggota, pisahkan dengan koma.`);
      return;
    }
  }
  const btn = $("#kirim");
  btn.disabled = true;
  btn.textContent = "Mengirim...";
  try {
    const data = Object.fromEntries(new FormData(f));
    data.action = "daftar";
    data.kabupaten = data.daerah;
    data.sekolah = (data.sekolahPilih === SEKOLAH_LAIN ? data.sekolahLain : data.sekolahPilih || "").trim();
    if (!t) data.anggota = "";
    if (C.demo) {
      const db = C.demoDb();
      db.unshift(C.barisDari(data));
      C.demoSave(db);
    } else {
      const r = await fetch(C.appsScriptUrl, { method: "POST", body: JSON.stringify(data) });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error);
    }
    simpanSekolah(data);
    f.reset();
    gantiLomba();
    ubahDaerah();
    // Layar sukses yang jelas (menggantikan toast kecil yang mudah terlewat)
    f.hidden = true;
    $("#okDaftar").hidden = false;
    $("#okDaftar").scrollIntoView({ block: "center" });
    popup("Pendaftaran terkirim", "Panitia akan menghubungi lewat WhatsApp untuk konfirmasi. Pastikan nomor yang kamu isi aktif.");
    } catch (err) {
    galatForm(err.message && err.message !== "Failed to fetch" ? err.message : "Gagal mengirim. Periksa koneksi lalu coba lagi.");
    }
  btn.disabled = false;
  btn.textContent = "Kirim pendaftaran";
});

// Daftar lomba lain: hanya daerah dan sekolah yang diisi otomatis
let sekolahTerakhir = {};
const simpanSekolah = (d) => (sekolahTerakhir = d);
const lagi = document.createElement("button");
lagi.type = "button";
lagi.className = "btn";
lagi.textContent = "Daftarkan lomba lain";
$("#okDaftar a").before(lagi);
lagi.addEventListener("click", () => {
  const f = $("#form"), d = sekolahTerakhir;
  $("#selDaerah").value = d.daerah;
  ubahDaerah();
  $("#selSekolah").value = d.sekolahPilih;
  ubahSekolah();
  f.elements.sekolahLain.value = d.sekolahLain || "";
  $("#okDaftar").hidden = true;
  f.hidden = false;
  f.scrollIntoView();
});

// Menu hamburger (HP)
const menuBtn = $("#menuBtn");
const nav = $("#nav");
const tutupMenu = () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
};
menuBtn.addEventListener("click", () => {
  const buka = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(buka));
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") tutupMenu();
});