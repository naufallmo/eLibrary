/* ===== 1. DATA DUMMY ===== */

// Data buku. tersedia: true/false. kembali: tanggal kembali jika dipinjam.
var BUKU = [
  { id: 0, judul: "The Design of Everyday Things", penulis: "Don Norman", kat: "Desain", isbn: "978-0-465-05065-9", penerbit: "Basic Books", tahun: 2013, tersedia: false, kembali: "03-12-2026", total: 5, ada: 0,
    ringkasan: "Membahas prinsip desain yang berpusat pada manusia: affordance, signifier, dan umpan balik pada benda sehari-hari." },
  { id: 1, judul: "Don't Make Me Think", penulis: "Steve Krug", kat: "Usability", isbn: "978-0-321-96551-6", penerbit: "New Riders", tahun: 2014, tersedia: false, kembali: "10-12-2026", total: 4, ada: 0,
    ringkasan: "Panduan singkat tentang usability web dengan prinsip bahwa halaman harus jelas tanpa perlu banyak berpikir." },
  { id: 2, judul: "Designing the User Interface", penulis: "Ben Shneiderman", kat: "Interaksi Manusia dan Komputer", isbn: "978-0-13-438038-4", penerbit: "Pearson", tahun: 2016, tersedia: false, kembali: "13-12-2026", total: 6, ada: 0,
    ringkasan: "Buku acuan strategi desain antarmuka interaktif, termasuk delapan aturan emas Shneiderman." },
  { id: 3, judul: "Human-Computer Interaction", penulis: "Alan Dix", kat: "Interaksi Manusia dan Komputer", isbn: "978-0-13-046109-4", penerbit: "Pearson", tahun: 2003, tersedia: true, kembali: "", total: 8, ada: 3,
    ringkasan: "Pengantar komprehensif tentang interaksi manusia dan komputer, dari teori kognitif hingga evaluasi sistem." },
  { id: 4, judul: "Interaction Design", penulis: "Jenny Preece", kat: "Interaksi Manusia dan Komputer", isbn: "978-1-119-02075-2", penerbit: "Wiley", tahun: 2015, tersedia: true, kembali: "", total: 7, ada: 2,
    ringkasan: "Membahas proses merancang produk interaktif, mulai dari kebutuhan pengguna sampai evaluasi prototipe." },
  { id: 5, judul: "About Face", penulis: "Alan Cooper", kat: "Desain", isbn: "978-1-118-76657-6", penerbit: "Wiley", tahun: 2014, tersedia: false, kembali: "04-12-2026", total: 3, ada: 0,
    ringkasan: "Memperkenalkan desain berbasis goal dan persona untuk membuat perangkat lunak yang benar-benar berguna." },
  { id: 6, judul: "Usability Engineering", penulis: "Jakob Nielsen", kat: "Usability", isbn: "978-0-12-518406-9", penerbit: "Morgan Kaufmann", tahun: 1993, tersedia: false, kembali: "09-12-2026", total: 4, ada: 0,
    ringkasan: "Metode praktis untuk mengukur dan meningkatkan usability, termasuk sepuluh heuristik Nielsen." },
  { id: 7, judul: "Universal Principles of Design", penulis: "William Lidwell", kat: "Desain", isbn: "978-1-59253-587-3", penerbit: "Rockport", tahun: 2010, tersedia: false, kembali: "29-11-2026", total: 3, ada: 0,
    ringkasan: "Kumpulan 125 prinsip desain yang disusun alfabetis, lengkap dengan contoh visual." },
  { id: 8, judul: "Eloquent JavaScript", penulis: "Marijn Haverbeke", kat: "Pemrograman", isbn: "978-1-59327-950-9", penerbit: "No Starch Press", tahun: 2018, tersedia: true, kembali: "", total: 5, ada: 4,
    ringkasan: "Pengantar JavaScript modern yang menekankan cara berpikir pemrograman dan membangun antarmuka web." }
];

var PINJAM = [
  { b: 0, u: "Nama Pengguna", pinjam: "19-11-2026", tempo: "03-12-2026", sisa: 2, st: "dipinjam" },
  { b: 1, u: "Nama Pengguna", pinjam: "26-11-2026", tempo: "10-12-2026", sisa: 9, st: "dipinjam" },
  { b: 2, u: "Nama Pengguna", pinjam: "29-11-2026", tempo: "13-12-2026", sisa: 12, st: "dipinjam" },
  { b: 3, u: "Nama Pengguna", pinjam: "01-11-2026", tempo: "15-11-2026", sisa: 0, st: "kembali" },
  { b: 4, u: "Nama Pengguna", pinjam: "10-10-2026", tempo: "24-10-2026", sisa: 0, st: "kembali" },
  { b: 5, u: "Anggota 1", pinjam: "20-11-2026", tempo: "04-12-2026", sisa: 3, st: "dipinjam" },
  { b: 6, u: "Anggota 2", pinjam: "25-11-2026", tempo: "09-12-2026", sisa: 8, st: "dipinjam" },
  { b: 7, u: "Anggota 3", pinjam: "15-11-2026", tempo: "29-11-2026", sisa: -2, st: "terlambat" }
];

var STAFF = [
  { nama: "Nama Staf 1", jabatan: "Kepala Perpustakaan", foto: "" },
  { nama: "Nama Staf 2", jabatan: "Pustakawan Layanan", foto: "" },
  { nama: "Nama Staf 3", jabatan: "Pustakawan Koleksi", foto: "" },
  { nama: "Nama Staf 4", jabatan: "Staf Administrasi", foto: "" }
];

var KATEGORI = ["Semua", "Interaksi Manusia dan Komputer", "Desain", "Usability", "Pemrograman"];
var TABS = ["Semua", "Sedang Dipinjam", "Akan Jatuh Tempo", "Riwayat"];
var PAGES = ["beranda", "katalog", "detail", "peminjaman", "kartu", "koleksi", "tentang"];

/* STATE */
var role = "anggota";
var loginRole = "anggota";
var kategoriAktif = "Semua";
var tabAktif = 0;
var indexPerpanjang = -1;
var timerToast = null;

/* FUNGSI BANTU */
function $(id) { return document.getElementById(id); }

function ikon(nama) { return '<svg class="ic"><use href="#i-' + nama + '"/></svg>'; }

function pad(n) { return n < 10 ? "0" + n : "" + n; }

function tambah7(tgl) {
  var p = tgl.split("-");
  var d = new Date(p[2], p[1] - 1, parseInt(p[0]) + 7);
  return pad(d.getDate()) + "-" + pad(d.getMonth() + 1) + "-" + d.getFullYear();
}

function statusBuku(b) {
  if (b.tersedia) return '<div class="status"><span class="dot"></span>Tersedia</div>';
  return '<div class="status"><span class="dot sun"></span>Dipinjam s/d ' + b.kembali + '</div>';
}

// Baris peminjaman yang aktif (belum dikembalikan)
function pinjamAktif(semuaAnggota) {
  var hasil = [];
  for (var i = 0; i < PINJAM.length; i++) {
    var p = PINJAM[i];
    if (p.st !== "kembali" && (semuaAnggota || p.u === "Nama Pengguna")) hasil.push(p);
  }
  return hasil;
}

function kartuStat(label, angka, catatan, ikonNama) {
  var ic = ikonNama ? '<span class="stat-icon">' + ikon(ikonNama) + '</span>' : "";
  return '<div class="card hover"><div class="stat-label">' + ic + label + '</div><div class="stat-num">' + angka + '</div><div class="stat-note">' + catatan + '</div></div>';
}

/* LOGIN & LOGOUT */
function pilihPeran(r) {
  loginRole = r;
  $("tab-anggota").classList.toggle("active", r === "anggota");
  $("tab-pustakawan").classList.toggle("active", r === "pustakawan");
}

function masuk() {
  role = loginRole;
  $("login").classList.add("hidden");
  $("app").classList.remove("hidden");
  // Atur sidebar sesuai peran
  $("nav-koleksi").classList.toggle("hidden", role === "anggota");
  $("user-sub").textContent = role === "anggota" ? "NIM 2024001" : "Pustakawan";
  showPage("beranda");
}

function keluar() {
  closeAll();
  $("app").classList.add("hidden");
  $("login").classList.remove("hidden");
}

/* NAVIGASI */
function showPage(id) {
  closeAll();
  for (var i = 0; i < PAGES.length; i++) {
    $("page-" + PAGES[i]).classList.add("hidden");
  }
  $("page-" + id).classList.remove("hidden");

  // Tandai menu aktif (halaman detail dianggap bagian dari katalog)
  var aktif = id === "detail" ? "katalog" : id;
  var menu = document.querySelectorAll(".nav-item");
  for (var j = 0; j < menu.length; j++) {
    menu[j].classList.toggle("active", menu[j].getAttribute("data-page") === aktif);
  }

  // Render konten
  if (id === "beranda") renderBeranda();
  if (id === "katalog") renderKatalog();
  if (id === "peminjaman") renderPeminjaman();
  if (id === "kartu") renderKartu();
  if (id === "koleksi") renderKoleksi();
  if (id === "tentang") renderStaff();
  window.scrollTo(0, 0);
}

/* BERANDA */
function renderBeranda() {
  var anggota = role === "anggota";
  $("beranda-anggota").classList.toggle("hidden", !anggota);
  $("beranda-pustakawan").classList.toggle("hidden", anggota);

  if (anggota) {
    var mine = pinjamAktif(false);
    $("b-dipinjam").textContent = mine.length;
    var html = "";
    for (var i = 0; i < mine.length; i++) {
      var b = BUKU[mine[i].b];
      html += '<div class="list-item"><div class="cover">Gambar Buku</div><div class="grow"><b>' + b.judul + '</b><span class="muted">' + b.penulis + '</span></div></div>';
    }
    $("b-list").innerHTML = html || '<p class="muted">Belum ada buku yang dipinjam.</p>';
  } else {
    var aktif = pinjamAktif(true);
    var terlambat = 0;
    for (var k = 0; k < aktif.length; k++) { if (aktif[k].st === "terlambat") terlambat++; }
    $("p-stats").innerHTML =
      kartuStat("Peminjaman Hari Ini", 4, "transaksi") +
      kartuStat("Menunggu Pengembalian", aktif.length - terlambat, "buku") +
      kartuStat("Terlambat", terlambat, "buku") +
      kartuStat("Anggota Aktif", 128, "anggota");
    // Urutkan berdasarkan jatuh tempo terdekat
    var urut = aktif.slice().sort(function (a, c) { return a.sisa - c.sisa; });
    var h = "";
    for (var m = 0; m < urut.length && m < 4; m++) {
      var bk = BUKU[urut[m].b];
      h += '<div class="list-item"><div class="cover">Gambar Buku</div><div class="grow"><b>' + bk.judul + '</b><span class="muted">' + urut[m].u + '</span></div><div class="muted">Jatuh tempo ' + urut[m].tempo + '</div></div>';
    }
    $("p-list").innerHTML = h;
  }
}

/* KATALOG */
function cariDariTopbar() {
  if ($("page-katalog").classList.contains("hidden")) showPage("katalog");
  else renderKatalog();
}

function pilihKategori(k) {
  kategoriAktif = k;
  renderKatalog();
}

function resetFilter() {
  $("search").value = "";
  kategoriAktif = "Semua";
  renderKatalog();
}

function renderKatalog() {
  var chips = "";
  for (var i = 0; i < KATEGORI.length; i++) {
    var cls = KATEGORI[i] === kategoriAktif ? "chip active" : "chip";
    chips += '<button class="' + cls + '" onclick="pilihKategori(\'' + KATEGORI[i] + '\')">' + KATEGORI[i] + '</button>';
  }
  $("chips").innerHTML = chips;

  // Filter
  var kata = $("search").value.toLowerCase();
  var html = "";
  var jumlah = 0;
  for (var j = 0; j < BUKU.length; j++) {
    var b = BUKU[j];
    var cocokKata = (b.judul + " " + b.penulis + " " + b.isbn).toLowerCase().indexOf(kata) !== -1;
    var cocokKat = kategoriAktif === "Semua" || b.kat === kategoriAktif;
    if (cocokKata && cocokKat) {
      jumlah++;
      html += '<div class="card book-card hover" onclick="bukaDetail(' + b.id + ')">' +
        '<div class="book-cover">Gambar Buku</div>' +
        '<div class="book-title">' + b.judul + '</div>' +
        '<div class="book-author">' + b.penulis + '</div>' + statusBuku(b) + '</div>';
    }
  }
  $("book-grid").innerHTML = html;
  $("book-grid").classList.toggle("hidden", jumlah === 0);
  $("katalog-empty").classList.toggle("hidden", jumlah !== 0);
}

/* DETAIL BUKU */
function bukaDetail(id) {
  var b = BUKU[id];
  var badge = b.tersedia ? '<span class="pill pill-mint">Tersedia</span>' : '<span class="pill pill-sun">Kembali tgl ' + b.kembali.substring(0, 2) + '</span>';
  var tombol = b.tersedia
    ? '<button class="btn btn-primary" onclick="showToast(\'Buku berhasil dipinjam\')">Pinjam Buku</button>'
    : '<button class="btn btn-primary" onclick="showToast(\'Reservasi berhasil ditambahkan\')">Reservasi</button>';
  $("detail-box").innerHTML =
    '<div class="book-cover">Gambar Buku</div>' +
    '<div>' + badge + '<h1>' + b.judul + '</h1><div>' + b.penulis + '</div>' +
    '<div class="meta"><div><span>ISBN</span><b>' + b.isbn + '</b></div><div><span>Kategori</span><b>' + b.kat + '</b></div>' +
    '<div><span>Penerbit</span><b>' + b.penerbit + '</b></div><div><span>Tahun</span><b>' + b.tahun + '</b></div></div>' +
    '<h3>Ringkasan</h3><p class="sum">' + b.ringkasan + '</p>' +
    '<div class="actions">' + tombol + '<button class="btn btn-outline" onclick="showToast(\'Buku disimpan\')">Simpan</button></div></div>';
  showPage("detail");
}

/* PEMINJAMAN AKTIF */
function barisPinjam(tab) {
  var hasil = [];
  for (var i = 0; i < PINJAM.length; i++) {
    var p = PINJAM[i];
    if (role === "anggota" && p.u !== "Nama Pengguna") continue;
    var aktif = p.st !== "kembali";
    var cocok = tab === 0 || (tab === 1 && aktif) || (tab === 2 && aktif && p.sisa <= 3) || (tab === 3 && !aktif);
    if (cocok) hasil.push(i);
  }
  return hasil;
}

function setTab(n) {
  tabAktif = n;
  renderPeminjaman();
}

function renderPeminjaman() {
  var anggota = role === "anggota";
  $("policy").classList.toggle("hidden", !anggota);

  // Kartu statistik
  var aktif = pinjamAktif(!anggota);
  var terlambat = 0;
  for (var k = 0; k < aktif.length; k++) { if (aktif[k].st === "terlambat") terlambat++; }
  if (anggota) {
    $("pj-stats").innerHTML = kartuStat("Sedang Dipinjam", aktif.length, "dari 5 kuota", "book") +
      kartuStat("Reservasi", 1, "menunggu antrean", "queue") +
      kartuStat("Terlambat", terlambat, terlambat === 0 ? "tidak ada keterlambatan" : "buku", terlambat === 0 ? "check" : "alert");
  } else {
    $("pj-stats").innerHTML = kartuStat("Total Dipinjam", aktif.length, "buku", "book") +
      kartuStat("Menunggu Pengembalian", aktif.length - terlambat, "buku", "clock") +
      kartuStat("Terlambat", terlambat, "buku", "alert");
  }

  var tabs = "";
  for (var t = 0; t < TABS.length; t++) {
    tabs += '<button class="tab' + (t === tabAktif ? " active" : "") + '" onclick="setTab(' + t + ')">' + TABS[t] + '<span class="count">' + barisPinjam(t).length + '</span></button>';
  }
  $("pj-tabs").innerHTML = tabs;

  var baris = barisPinjam(tabAktif);
  if (baris.length === 0) {
    $("pj-table").innerHTML = "";
    $("pj-empty").classList.remove("hidden");
    return;
  }
  $("pj-empty").classList.add("hidden");
  var h = "<table><tr><th>Koleksi Buku &amp; Penulis</th>" + (anggota ? "" : "<th>Peminjam</th>") +
    "<th>Tanggal Pinjam</th><th>Jatuh Tempo</th><th>Status Sirkulasi</th><th>Aksi</th></tr>";
  for (var i = 0; i < baris.length; i++) {
    var idx = baris[i];
    var p = PINJAM[idx];
    var b = BUKU[p.b];

    // Jatuh tempo
    var tempo = p.tempo;
    if (p.st !== "kembali" && p.sisa < 0) tempo = '<span class="late">' + p.tempo + " (terlambat " + (-p.sisa) + " hari)</span>";
    else if (p.st !== "kembali" && p.sisa <= 3) tempo = '<span class="late">' + p.tempo + " (" + p.sisa + " hari lagi)</span>";

    var pill = '<span class="pill pill-sun">Dipinjam</span>';
    if (p.st === "terlambat") pill = '<span class="pill pill-danger">Terlambat</span>';
    if (p.st === "kembali") pill = '<span class="pill pill-mint">Dikembalikan</span>';

    var aksi = "-";
    if (p.st !== "kembali") {
      aksi = anggota
        ? '<button class="btn btn-outline btn-small" onclick="bukaPerpanjang(' + idx + ')">Perpanjang</button>'
        : '<button class="btn btn-primary btn-small" onclick="konfirmasiKembali(' + idx + ')">Konfirmasi Kembali</button>';
    }

    h += '<tr><td><div class="cell-book"><div class="cover">Gambar Buku</div><div><b>' + b.judul + '</b><span class="muted">' + b.penulis + '</span></div></div></td>' +
      (anggota ? "" : "<td>" + p.u + "</td>") +
      "<td>" + p.pinjam + "</td><td>" + tempo + "</td><td>" + pill + "</td><td>" + aksi + "</td></tr>";
  }
  $("pj-table").innerHTML = h + "</table>";
}

// Modal perpanjang
function bukaPerpanjang(idx) {
  indexPerpanjang = idx;
  $("modal-tanggal").textContent = tambah7(PINJAM[idx].tempo);
  $("modal-bd").classList.remove("hidden");
}

function konfirmasiPerpanjang() {
  var p = PINJAM[indexPerpanjang];
  p.tempo = tambah7(p.tempo);
  p.sisa = p.sisa + 7;
  p.st = "dipinjam";
  BUKU[p.b].kembali = p.tempo;
  closeAll();
  renderPeminjaman();
  showToast("Peminjaman diperpanjang");
}

// Pustakawan mengonfirmasi buku kembali
function konfirmasiKembali(idx) {
  var p = PINJAM[idx];
  p.st = "kembali";
  BUKU[p.b].tersedia = true;
  renderPeminjaman();
  showToast("Pengembalian dikonfirmasi");
}

/* KARTU */
function renderKartu() {
  var anggota = role === "anggota";
  $("kartu-judul").textContent = anggota ? "Kartu Anggota" : "Kartu Staf";
  $("kartu-label-no").textContent = anggota ? "Nomor Kartu" : "ID Staf";
  $("kartu-no").textContent = anggota ? "2024 0001 0035" : "STF 0007";
  if (anggota) {
    var n = pinjamAktif(false).length;
    $("kartu-stats").innerHTML =
      '<div class="card"><div class="stat-label">Dipinjam</div><div class="stat-num">' + n + '</div></div>' +
      '<div class="card"><div class="stat-label">Sisa Kuota</div><div class="stat-num">' + (5 - n) + '</div></div>' +
      '<div class="card"><div class="stat-label">Denda</div><div class="stat-num">Rp 0</div></div>';
  } else {
    $("kartu-stats").innerHTML = "";
  }
}

/* KELOLA KOLEKSI */
function renderKoleksi() {
  var kata = $("koleksi-search").value.toLowerCase();
  var h = "<table><tr><th>Judul Buku &amp; Penulis</th><th>Kategori</th><th>Total</th><th>Tersedia</th><th>Status</th></tr>";
  for (var i = 0; i < BUKU.length; i++) {
    var b = BUKU[i];
    if ((b.judul + " " + b.penulis + " " + b.kat).toLowerCase().indexOf(kata) === -1) continue;
    var pill = b.tersedia ? '<span class="pill pill-mint">Tersedia</span>' : '<span class="pill pill-sun">Dipinjam</span>';
    h += '<tr><td><div class="cell-book"><div class="cover">Gambar Buku</div><div><b>' + b.judul + '</b><span class="muted">' + b.penulis + '</span></div></div></td>' +
      "<td>" + b.kat + "</td><td>" + b.total + "</td><td>" + b.ada + "</td><td>" + pill + "</td></tr>";
  }
  $("koleksi-table").innerHTML = h + "</table>";
}

/* TENTANG KAMI */
function renderStaff() {
  var h = "";
  for (var i = 0; i < STAFF.length; i++) {
    var s = STAFF[i];
    var foto = s.foto ? '<img src="' + s.foto + '" alt="' + s.nama + '">' : "Foto";
    h += '<div class="card staff-card hover"><div class="staff-photo">' + foto + '</div><div class="book-title">' + s.nama + '</div><div class="muted">' + s.jabatan + '</div></div>';
  }
  $("staff-grid").innerHTML = h;
}

/* OVERLAY */
function toggleProfile(e) {
  e.stopPropagation();
  var buka = $("profile-menu").classList.contains("hidden");
  closeAll();
  if (buka) $("profile-menu").classList.remove("hidden");
}

function toggleNotif(e) {
  e.stopPropagation();
  var buka = $("notif-panel").classList.contains("hidden");
  closeAll();
  if (buka) $("notif-panel").classList.remove("hidden");
}

function openDrawer() {
  $("sidebar").classList.add("open");
  $("drawer-bd").classList.remove("hidden");
}

function closeAll() {
  $("profile-menu").classList.add("hidden");
  $("notif-panel").classList.add("hidden");
  $("modal-bd").classList.add("hidden");
  $("sidebar").classList.remove("open");
  $("drawer-bd").classList.add("hidden");
}

function showToast(pesan) {
  var t = $("toast");
  t.textContent = pesan;
  t.classList.remove("hidden");
  clearTimeout(timerToast);
  timerToast = setTimeout(function () { t.classList.add("hidden"); }, 2500);
}

document.addEventListener("click", function (e) {
  if (!e.target.closest("#profile-menu") && !e.target.closest("#notif-panel")) {
    $("profile-menu").classList.add("hidden");
    $("notif-panel").classList.add("hidden");
  }
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeAll();
});