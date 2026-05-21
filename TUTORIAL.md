# 📘 Tutorial Lengkap: Website Hotel The Sapphire
## Belajar HTML + CSS + JavaScript dari Nol

---

## 📁 Struktur Folder Proyek

Sebelum mulai, kenali dulu susunan file dalam proyek ini:

```
hotel-sapphire/
│
├── index.html          ← Halaman utama (struktur/kerangka website)
│
├── css/
│   └── style.css       ← Semua tampilan visual (warna, ukuran, tata letak)
│
└── js/
    └── app.js          ← Semua logika interaktif (hitung harga, validasi, dll)
```

> **Aturan emas:** HTML = struktur, CSS = tampilan, JS = perilaku.  
> Pisahkan ketiganya agar kode mudah dibaca dan dikelola.

---

## 🔰 Bab 1 – Cara Membuka & Menjalankan Website

### Langkah 1: Unduh & Simpan File
Pastikan ketiga file berada di folder yang sama persis seperti struktur di atas.

### Langkah 2: Buka di Browser
- Klik dua kali file **`index.html`**
- Atau klik kanan → *Open with* → **Chrome / Firefox / Edge**

### Langkah 3: Cara Edit Kode
Gunakan teks editor, rekomendasi:
- **VS Code** (gratis, terbaik untuk pemula) → https://code.visualstudio.com
- Notepad++ (ringan, untuk komputer lama)

> ⚠️ Setelah mengedit, simpan file (`Ctrl + S`) lalu **refresh browser** (`F5`).

---

## 🏗️ Bab 2 – Memahami File HTML (`index.html`)

HTML adalah **kerangka** website — seperti tulang pada tubuh manusia.

### Anatomi Dasar HTML

```html
<!DOCTYPE html>          ← Memberitahu browser ini adalah file HTML5
<html lang="id">         ← Elemen akar (root), lang="id" = Bahasa Indonesia
  <head>                 ← Informasi tersembunyi (tidak tampil di layar)
    <title>...</title>   ← Judul di tab browser
    <link rel="stylesheet" href="css/style.css"/>  ← Hubungkan CSS
  </head>
  <body>                 ← Semua yang tampil di layar ada di sini
    ...konten...
    <script src="js/app.js"></script>  ← Hubungkan JS (selalu di bawah!)
  </body>
</html>
```

### Mengapa `<script>` Diletakkan di Bawah?

JavaScript membaca elemen HTML (misal: `getElementById("nama")`).  
Jika JS dijalankan sebelum HTML selesai dibuat, elemen tersebut belum ada → **error**.  
Solusi: letakkan `<script>` sesaat sebelum `</body>`.

### Cara HTML Menghubungkan CSS & JS

```html
<!-- Menghubungkan CSS (di dalam <head>) -->
<link rel="stylesheet" href="css/style.css"/>
<!--                          ↑ Jalur menuju file CSS -->

<!-- Menghubungkan JS (sebelum </body>) -->
<script src="js/app.js"></script>
<!--           ↑ Jalur menuju file JS -->
```

### Tag HTML yang Dipakai di Proyek Ini

| Tag | Kegunaan |
|-----|----------|
| `<nav>` | Navigasi / menu |
| `<section>` | Bagian halaman (beranda, kamar, dll) |
| `<div>` | Kotak pembungkus serbaguna |
| `<h1>` – `<h3>` | Judul (h1 paling besar) |
| `<p>` | Paragraf teks |
| `<ul>` + `<li>` | Daftar tak berurutan |
| `<a>` | Tautan / link |
| `<button>` | Tombol yang bisa diklik |
| `<input>` | Kotak input (teks, angka, tanggal) |
| `<select>` + `<option>` | Dropdown pilihan |
| `<label>` | Label untuk input form |
| `<footer>` | Bagian paling bawah halaman |

---

## 🎨 Bab 3 – Memahami File CSS (`css/style.css`)

CSS adalah **penata penampilan** — seperti pakaian dan riasan.

### Cara CSS Bekerja: Selektor & Properti

```css
/* Ini adalah komentar CSS */

selektor {
  properti: nilai;
}
```

Contoh nyata:
```css
/* Pilih semua elemen <h1> dan ubah warnanya */
h1 {
  color: red;
  font-size: 32px;
}

/* Pilih elemen dengan class "kotak" */
.kotak {
  background: blue;
  padding: 20px;
}

/* Pilih elemen dengan id "navbar" */
#navbar {
  position: fixed;
  top: 0;
}
```

### Tiga Jenis Selektor Utama

```css
/* 1. TAG SELECTOR — memilih semua elemen dengan tag tersebut */
p { color: gray; }          /* Semua <p> */

/* 2. CLASS SELECTOR — memilih elemen dengan class tertentu */
.btn-hero { color: gold; }  /* Semua elemen ber-class="btn-hero" */

/* 3. ID SELECTOR — memilih satu elemen unik */
#navbar { height: 68px; }   /* Elemen dengan id="navbar" */
```

### CSS Variables (Variabel CSS)

Kita definisikan warna sekali, lalu pakai di mana saja:

```css
/* Definisikan di :root (berlaku global) */
:root {
  --navy:    #0b1f3a;
  --emas:    #c9a84c;
}

/* Pakai dengan var() */
nav {
  background: var(--navy);   /* = #0b1f3a */
}

.btn-hero {
  color: var(--emas);        /* = #c9a84c */
}
```

**Keuntungan:** Ingin ganti warna tema? Cukup ubah di satu tempat!

### Flexbox — Tata Letak Horizontal/Vertikal

```css
.container {
  display: flex;             /* Aktifkan flexbox */
  align-items: center;       /* Rata tengah secara vertikal */
  justify-content: space-between;  /* Sebar item ke kiri & kanan */
  gap: 1rem;                 /* Jarak antar item */
}
```

Dipakai di: navbar, hero-stats, sidebar-item.

### CSS Grid — Tata Letak Dua Dimensi

```css
.kamar-grid {
  display: grid;
  /* Buat kolom otomatis, minimal 300px per kolom */
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}
```

Dipakai di: grid kamar, grid kontak, form-row.

### Transition & Hover — Animasi Halus

```css
.kamar-card {
  transition: transform 0.3s, box-shadow 0.3s;
  /* ↑ Animasikan properti ini selama 0.3 detik */
}

.kamar-card:hover {
  transform: translateY(-6px);  /* Naik 6px saat di-hover */
  box-shadow: 0 20px 60px rgba(0,0,0,0.18);
}
```

### Media Queries — Responsif untuk HP

```css
/* Aturan ini HANYA berlaku di layar ≤ 768px (HP) */
@media (max-width: 768px) {
  .nav-links {
    display: none;   /* Sembunyikan menu di HP */
  }

  .hamburger {
    display: flex;   /* Tampilkan tombol hamburger di HP */
  }
}
```

---

## ⚡ Bab 4 – Memahami File JavaScript (`js/app.js`)

JavaScript adalah **otak** website — menangani semua interaksi.

### Cara JavaScript Menemukan Elemen HTML

```javascript
// Cari elemen berdasarkan id
const el = document.getElementById("nama");

// Cari elemen berdasarkan selektor CSS
const link = document.querySelector(".nav-links a");
```

### Cara Membaca & Mengubah Nilai Input

```javascript
// Membaca nilai input
const nama = document.getElementById("nama").value;

// Mengubah teks dalam elemen
document.getElementById("previewDetail").textContent = "3 malam";

// Mengubah HTML dalam elemen
document.getElementById("modalDetail").innerHTML = "<p>Isi HTML</p>";
```

### Cara Menambah/Hapus Class CSS

```javascript
// Tambahkan class
elemen.classList.add("aktif");

// Hapus class
elemen.classList.remove("aktif");

// Toggle: tambah jika belum ada, hapus jika sudah ada
elemen.classList.toggle("buka");
```

Teknik ini dipakai untuk:
- Menampilkan modal (`classList.add("tampil")`)
- Menu hamburger (`classList.toggle("buka")`)
- Highlight navbar aktif (`classList.add("aktif")`)

### Fungsi (Function)

```javascript
// Definisi fungsi
function sapa(nama) {
  return "Halo, " + nama + "!";
}

// Memanggil fungsi
const pesan = sapa("Budi");  // = "Halo, Budi!"
```

### Event Listener — Bereaksi terhadap Aksi Pengguna

```javascript
// Bereaksi saat pengguna mengubah nilai input
document.getElementById("checkin").addEventListener("change", function() {
  hitungHarga(); // Panggil fungsi hitung harga
});

// Bereaksi saat halaman di-scroll
window.addEventListener("scroll", function() {
  // ... kode update navbar aktif
});

// Bereaksi saat elemen diklik
document.getElementById("tombol").addEventListener("click", function() {
  // ...
});
```

### Array & Object — Menyimpan Banyak Data

```javascript
// Object: kumpulan properti (seperti kartu identitas)
const kamar = {
  nama:  "Deluxe Room",
  harga: 900000,
  tipe:  "Deluxe"
};

// Akses properti dengan titik (dot notation)
console.log(kamar.nama);   // "Deluxe Room"
console.log(kamar.harga);  // 900000

// Array: daftar berurutan
const daftarKamar = [
  { nama: "Standard", harga: 500000 },
  { nama: "Deluxe",   harga: 900000 },
  { nama: "Suite",    harga: 1800000 }
];

// Akses item berdasarkan indeks (mulai dari 0)
console.log(daftarKamar[0].nama); // "Standard"
console.log(daftarKamar[1].harga); // 900000
```

### Template Literal — String dengan Variabel

```javascript
const nama  = "Budi";
const harga = 900000;

// Cara lama (sulit dibaca)
const pesan = "Halo " + nama + "! Total: " + harga;

// Template literal dengan backtick ` ` (lebih mudah)
const pesan = `Halo ${nama}! Total: ${harga}`;
// Hasil: "Halo Budi! Total: 900000"
```

### Hitung Jumlah Malam (Logika Inti)

```javascript
// Konversi string tanggal ke milidetik
const msCi = new Date("2025-06-10").getTime(); // = 1749513600000
const msCo = new Date("2025-06-13").getTime(); // = 1749772800000

// Selisih dalam milidetik → bagi untuk dapat hari
// 1 hari = 1000ms × 60s × 60mnt × 24jam
const malam = Math.ceil((msCo - msCi) / (1000 * 60 * 60 * 24));
// = Math.ceil(259200000 / 86400000) = Math.ceil(3) = 3 malam

// Hitung total
const total = 900000 * 3 * 1; // harga × malam × jumlah kamar
// = 2.700.000
```

---

## 🔧 Bab 5 – Cara Memodifikasi Website

### Mengubah Nama & Informasi Hotel

Buka `index.html`, cari dan ubah:
```html
<!-- Di navbar -->
<div class="nav-nama">The <span>Sapphire</span></div>

<!-- Di hero -->
<h1 class="hero-judul">The <span>Sapphire</span><br/>Hotel &amp; Resort</h1>
<div class="hero-tag">⭐ Bintang 5 · Jakarta Selatan</div>
```

### Mengubah Harga Kamar

Buka `js/app.js`, cari bagian ini:
```javascript
// Tabel harga — ubah angkanya sesuai kebutuhan
const hargaMap = {
  Standard: 500000,    // ← ubah di sini
  Deluxe:   900000,    // ← ubah di sini
  Suite:    1800000    // ← ubah di sini
};
```

Lalu juga ubah teks di `index.html` (bagian `<select>`):
```html
<option value="Standard">Standard – Rp 500.000/malam</option>
```

### Menambah Tipe Kamar Baru

Di `js/app.js`, tambahkan ke array `dataKamar`:
```javascript
{
  nama:       "Family Room",
  harga:      1200000,
  tipe:       "Family",
  badge:      "Keluarga",
  badgeClass: "",
  img:        "URL_FOTO_KAMAR",
  fasilitas:  ["🛏️ 2 Kasur Queen", "👨‍👩‍👧 Untuk 4 Orang", "📶 WiFi", "❄️ AC"]
}
```

Tambahkan juga ke `hargaMap` dan ke dropdown `<select>` di HTML:
```javascript
const hargaMap = {
  Standard: 500000,
  Deluxe:   900000,
  Suite:    1800000,
  Family:   1200000   // ← tambahkan ini
};
```

```html
<option value="Family">Family – Rp 1.200.000/malam</option>
```

### Mengubah Warna Tema

Buka `css/style.css`, cari bagian `:root` paling atas:
```css
:root {
  --navy:      #0b1f3a;   /* ← ganti kode warna di sini */
  --emas:      #c9a84c;   /* ← aksen utama */
  --biru-mid:  #2563a8;   /* ← warna sekunder */
}
```

Gunakan https://colorpicker.me untuk memilih kode warna (#RRGGBB).

### Mengubah Foto Hotel (Hero Background)

Di `css/style.css`, cari:
```css
#beranda {
  background:
    linear-gradient(...),
    url('https://images.unsplash.com/...')  /* ← ganti URL foto di sini */
    center / cover no-repeat;
}
```

---

## 🐛 Bab 6 – Pemecahan Masalah Umum (Troubleshooting)

### Website tidak muncul tampilannya (polos tanpa CSS)
- Pastikan file `css/style.css` ada di folder `css/`
- Pastikan path di HTML benar: `href="css/style.css"` (bukan `href="style.css"`)

### JavaScript tidak bekerja
- Pastikan file `js/app.js` ada di folder `js/`
- Pastikan path di HTML benar: `src="js/app.js"`
- Buka browser → tekan `F12` → tab **Console** → lihat pesan error merah

### Harga tidak terhitung
- Pastikan tipe kamar yang ditambahkan sudah ada di `hargaMap`
- Pastikan nilai di `<option value="...">` sama persis dengan key di `hargaMap`

### Google Fonts tidak muncul
- Periksa koneksi internet (font diambil dari server Google)
- Atau unduh font dan simpan secara lokal

---

## 📚 Bab 7 – Langkah Belajar Selanjutnya

Setelah memahami proyek ini, kamu bisa lanjut mempelajari:

1. **CSS Flexbox & Grid** secara mendalam → https://css-tricks.com/snippets/css/a-guide-to-flexbox
2. **JavaScript DOM** lebih lengkap → https://javascript.info/document
3. **Responsive Design** & Mobile First approach
4. **Local Storage** → menyimpan data booking di browser tanpa server
5. **Fetch API** → menghubungkan ke backend / database nyata
6. **Framework CSS** seperti Tailwind CSS atau Bootstrap
7. **Framework JS** seperti Vue.js atau React untuk proyek lebih besar

---

## 🎯 Ringkasan Konsep Kunci

| Konsep | File | Kegunaan |
|--------|------|----------|
| `<link rel="stylesheet">` | HTML | Hubungkan CSS |
| `<script src="...">` | HTML | Hubungkan JS |
| CSS Variables `--nama` | CSS | Simpan nilai warna/ukuran |
| `display: flex` | CSS | Tata letak horizontal |
| `display: grid` | CSS | Tata letak dua dimensi |
| `@media` | CSS | Aturan khusus per ukuran layar |
| `getElementById()` | JS | Cari elemen HTML |
| `classList.add/remove` | JS | Ubah class CSS via JS |
| `addEventListener` | JS | Dengarkan aksi pengguna |
| `innerHTML` | JS | Sisipkan HTML dinamis |
| `new Date()` | JS | Operasi tanggal/waktu |

---

*Tutorial ini dibuat untuk pemula. Jangan takut bereksperimen — ubah angka, warna, atau teks, lalu lihat hasilnya! Belajar coding paling efektif dengan mencoba sendiri.* 🚀
