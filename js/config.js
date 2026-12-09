// Semua isi acara diubah di sini. Tidak perlu menyentuh HTML.
const CONFIG = {
 
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbzqlr0Yn-1sxVzLIeGSMh370cRMhqADIyJ1WEiIrz9g_XGvfIdPNjLJitg867RfyyUnyg/exec",
  namaHima: "HIMABISDIG X GENTDA",
  tanggalAcara: "2027-01-07T08:00:00+08:00",
  tutupDaftar: "2027-01-06T23:59:00+08:00",
  // tim: null = lomba individu | { min, max } = lomba tim (jumlah anggota termasuk ketua)
  lomba: [
    {
      nama: "Digital Poster Competition",
      tim: { min: 3, max: 3 },
      info: "Poster digital salah satu tenant/produk yang ditentukan panitia",
      hadiah: "Juara 1–3 + sertifikat fisik",
    },
    {
      nama: "Digital Content Creation Competition",
      tim: { min: 2, max: 3 },
      info: "1 video pendek vertikal format reels/tiktik",
      hadiah: "Juara 1–3 + sertifikat fisik",
    },
    {
      nama: "Digital Business Idea Competition",
      tim: { min: 2, max: 3 },
      info: "Dokumen ringkas/pitch deck ide bisnis berbasis teknologi atau kanal digital",
      hadiah: "Juara 1–3 + sertifikat fisik",
    },
  ],
  // ig: isi username (himabisdig) atau link Instagram lengkap. Kosong = tombol Instagram tidak tampil.
  prodi: [
    { nama: "S1 Bisnis Digital", ig: "bisnisdigital.umsr", isi: "Prodi bisnis digital adalah program studi yang menghasilkan lulusan yang mampu mengembangkan dan mengelola bisnis berbasis teknologi digital. Yang dimana berfokus pada pengembangan keterampilan digital dan kewirausahaan. Kalian akan mempelajari dan mempraktikan terkait cara dan bagaimana agar sebuah bisnis bisa berkembang di era digital. Di Bisnis Digital juga ada program magang ketaiwan, yang dimana saat ini ada 6 mahasiswa yang masih magang di Taiwan" },
    { nama: "HIMABISDIG", ig: "himabisdig.febumsr", isi: "HIMABISDIG (Himpunan Mahasiswa Bisnis Digital) adalah organisasi kemahasiswaan yang menaungi mahasiswa Bisnis Digital, melalui seminar, pelatihan, kompetisi, dan kegiatan sosial. HIMBISDIG menjadi wadah pengembangan potensi, jiwa wirausaha, dan literasi digital, sekaligus mempererat kebersamaan antaranggota" },
    { nama: "GEN TDA", ig: "gentda.sidrap", isi: "GenTDA adalah generasi muda TDA (Tangan Di Atas), komunitas pengusaha yang terpercaya memberi lebih baik daripada meminta. Wadah mahasiswa dan anak muda untuk belajar bisnis langsung dari pelakunya. Tempat mencari circel yang positif, supportif dan sama-sama ingin berkembang." },
  ],
  rundown: [
    ["KAMIS", "Pembukaan acara, sambutan dan lomba expo"],
    ["JUM'AT", "Lomba selanjutnya dan penampilan lomba video"],
    ["SABTU", "Pengumuman juara dan penutupan acara expo di rangkaikan MILAD HIMABISDIG"],
    
  ],
  faq: [
    [
      "Siapa yang boleh ikut?",
      "Siswa kelas X–XII SMA, SMK, dan MA di Kabupaten Sidenreng Rappang. Satu sekolah boleh mengirim lebih dari satu peserta atau tim.",
    ],
    ["Apakah ada biaya pendaftaran?", "Tidak ada. Seluruh lomba dan kunjungan expo gratis."],
    [
      "Boleh ikut lebih dari satu lomba?",
      "Boleh, selama jadwal babak penyisihannya tidak bentrok. Daftarkan tiap lomba secara terpisah.",
    ],
    [
      "Apa yang harus dibawa saat hari H?",
      "Kartu pelajar, surat tugas dari sekolah, dan perangkat sendiri untuk lomba konten dan poster.",
    ],
    [
      "Kapan sertifikat diterima?",
      "Juara 1–3 menerima sertifikat fisik saat penutupan acara. Peserta lain menerima sertifikat dalam bentuk PDF yang dikirim panitia lewat WhatsApp setelah acara selesai.",
    ],
  ],
  // Pembuat website: tampil di footer semua halaman publik. Kosong = tidak tampil.
  developer: { nama: "Muh. Yadi Aldiansyah", ig: "ydiii_ee" },
  kontak: [
    { nama: "MUH. RIZAL (Ketua Panitia)", wa: "628524071754" },
    { nama: "Nurul Ramadhani (Sekretaris 1)", wa: "6282312723502" },
    { nama: "Amaliah Ramadhani (Sekretaris 2)", wa: "6285295398482" },
  ],
  kolom: ["ID", "Waktu", "Lomba", "Sekolah", "Nama peserta", "Kelas", "Anggota tim", "WhatsApp peserta", "Pembina", "WhatsApp pembina", "Dikonfirmasi"],
  sampel: [
    [
      "10/11/2026 08.14",
      "Cerdas Cermat Ekonomi",
      "SMAN 1 Sidrap",
      "Nurul Aisyah",
      "XI",
      "Dinda, Fajar",
      "081300000001",
      "Hj. Rahmawati, S.Pd.",
      "081300000011",
    ],
    [
      "10/11/2026 09.40",
      "Business Plan Pelajar",
      "SMKN 2 Sidrap",
      "Muh. Akbar",
      "XII",
      "Reski, Wawan",
      "081300000002",
      "Ir. Sudirman",
      "081300000012",
    ],
    [
      "11/11/2026 13.05",
      "Digital Content Creation Competition",
      "SMA Muhammadiyah Rappang",
      "Salsabila",
      "X",
      "-",
      "081300000003",
      "Nurhayati, S.Pd.",
      "081300000013",
    ],
    [
      "12/11/2026 10.22",
      "Desain Poster Digital",
      "MAN Sidrap",
      "Ahmad Fauzan",
      "XI",
      "-",
      "081300000004",
      "Ust. Hamzah",
      "081300000014",
    ],
    [
      "13/11/2026 16.51",
      "Cerdas Cermat Ekonomi",
      "SMKN 1 Pangkajene",
      "Andi Tenri",
      "XII",
      "Ayu, Basri",
      "081300000005",
      "Dra. Marwiyah",
      "081300000015",
    ],
    [
      "14/11/2026 07.30",
      "Business Plan Pelajar",
      "SMAN 2 Sidrap",
      "Cahya Pratiwi",
      "XI",
      "Lina",
      "081300000006",
      "Syamsul, S.Pd.",
      "081300000016",
    ],
  ].map((r, i) => ["s" + (i + 1), ...r, ["Sudah", "Sudah", "Belum", "Belum", "Sudah", "Belum"][i]])
};
CONFIG.demo = CONFIG.appsScriptUrl.startsWith("GANTI");
CONFIG.barisDari = (d) => [
  "d" + Date.now().toString(36),
  new Date().toLocaleString("id-ID"),
  d.lomba,
  d.sekolah,
  d.nama,
  d.kelas,
  (d.anggota || "").trim() || "-",
  d.wa,
  d.pembina,
  d.wapembina,
  "Belum",
];
CONFIG.demoDb = () => {
  const j = localStorage.getItem("demo_db2");
  return j ? JSON.parse(j) : CONFIG.sampel.map((r) => [...r]);
};
CONFIG.demoSave = (db) => localStorage.setItem("demo_db2", JSON.stringify(db));