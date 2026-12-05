/* tenant.js: formulir pendaftaran tenant UMKM. */
const $ = s => document.querySelector(s);
$("#form").addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target, b = f.querySelector("button"), g = $("#galat");
  const d = Object.fromEntries(new FormData(f)); d.action = "tenant"; d.catatan = d.website; // "catatan" di server = kolom jebakan bot
  const fail = !d.usaha.trim() || !d.pemilik.trim() ? "Isi nama usaha dan nama pemilik."
    : !/^(\+62|62|0)8\d{8,11}$/.test(d.wa.replace(/[\s-]/g, "")) ? "Nomor WhatsApp harus diawali 08 atau +62 (10 sampai 13 digit)."
    : !d.produk ? "Pilih jenis produk." : "";
  if (fail) { g.textContent = fail; g.hidden = false; return; }
  g.hidden = true; b.disabled = true; b.textContent = "Mengirim…";
  try {
    const j = CONFIG.demo ? {ok: true} : await (await fetch(CONFIG.appsScriptUrl, {method: "POST", body: JSON.stringify(d)})).json();
    if (!j.ok) throw new Error(j.error || "Gagal mengirim.");
    f.hidden = true; $("#ok").hidden = false;
  } catch (x) {
    g.textContent = x.message === "Failed to fetch" ? "Koneksi bermasalah. Coba lagi." : x.message; g.hidden = false;
    b.disabled = false; b.textContent = "Kirim pendaftaran tenant";
  }
});