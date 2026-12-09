/* footer.js: pembantu tautan Instagram dan kredit developer di footer.
   Datanya diisi di js/config.js (CONFIG.developer dan kolom ig di CONFIG.prodi).
   Di index.html file ini harus dimuat SEBELUM main.js. */
const IG_IKON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>';
// Menerima "himabisdig", "@himabisdig", atau link instagram.com/... lalu mengambil username-nya saja.
const igHandle = (v) => String(v || "").trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/[/?#].*$/, "").replace(/^@/, "").replace(/[^A-Za-z0-9._]/g, "");
(function () {
  const el = document.getElementById("kreditDev");
  const d = typeof CONFIG !== "undefined" && CONFIG.developer;
  if (!el || !d) return;
  const h = igHandle(d.ig);
  if (!d.nama && !h) return;
  el.append("Website dibuat oleh " + (d.nama || ""));
  if (h) {
    const a = document.createElement("a");
    a.href = "https://instagram.com/" + h; a.target = "_blank"; a.rel = "noopener"; a.textContent = "@" + h;
    el.append(d.nama ? " (" : "", a, d.nama ? ")" : "");
  }
})();