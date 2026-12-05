/* qr.js: membuat QR menuju halaman hadir.html. Koreksi kesalahan level H agar tetap terbaca di banner besar. */
const u = document.getElementById("url");
u.value = new URL("hadir.html", location.href).href;
const gambar = () => {
  document.getElementById("qr").innerHTML = "";
  new QRCode(document.getElementById("qr"), {text: u.value, width: 1024, height: 1024, correctLevel: QRCode.CorrectLevel.H});
};
u.addEventListener("input", gambar); gambar();
document.getElementById("unduh").onclick = () => {
  const c = document.querySelector("#qr canvas"), a = document.createElement("a");
  a.href = c.toDataURL("image/png"); a.download = "qr-hadir-digitek-expo.png"; a.click();
};