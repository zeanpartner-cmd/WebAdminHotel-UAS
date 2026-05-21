/* ================================================================
   FILE: js/app.js
   DESKRIPSI: Semua logika JavaScript website The Sapphire Hotel
   DIBUAT UNTUK: Pemula yang ingin belajar HTML + CSS + JS
   ================================================================ */


/* ────────────────────────────────────────────────────────────────
   1. DATA KAMAR
   ─────────────
   Kita simpan data kamar dalam sebuah Array (daftar).
   Setiap item dalam array adalah sebuah Object (objek)
   berisi properti: nama, harga, tipe, foto, fasilitas, dst.
──────────────────────────────────────────────────────────────── */
const dataKamar = [
  {
    nama:       "Standard Room",
    harga:      500000,                 // Harga per malam dalam Rupiah
    tipe:       "Standard",
    badge:      "Hemat",
    badgeClass: "",                     // Kosong = tampilan default (gelap)
    img:        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    fasilitas:  ["🛏️ Kasur Queen", "📶 WiFi", "❄️ AC", "📺 TV 40\""]
  },
  {
    nama:       "Deluxe Room",
    harga:      900000,
    tipe:       "Deluxe",
    badge:      "Terpopuler",
    badgeClass: "popular",              // "popular" = badge berwarna emas
    img:        "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80",
    fasilitas:  ["🛏️ Kasur King", "📶 WiFi", "❄️ AC", "🛁 Bathtub", "🌆 City View"]
  },
  {
    nama:       "Suite Room",
    harga:      1800000,
    tipe:       "Suite",
    badge:      "Premium",
    badgeClass: "",
    img:        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
    fasilitas:  ["🛏️ Kasur Super King", "🛁 Private Jacuzzi", "🍽️ Ruang Makan", "🌃 Panoramic View", "🍾 Welcome Drink"]
  }
];


/* ────────────────────────────────────────────────────────────────
   2. TABEL HARGA
   ──────────────
   Object sederhana: key = nama tipe, value = harga per malam.
   Dipakai untuk mencari harga berdasarkan tipe yang dipilih.
──────────────────────────────────────────────────────────────── */
const hargaMap = {
  Standard: 500000,
  Deluxe:   900000,
  Suite:    1800000
};


/* ────────────────────────────────────────────────────────────────
   3. FUNGSI: formatRupiah
   ───────────────────────
   Mengubah angka biasa menjadi format Rupiah.
   Contoh: 900000 → "Rp 900.000"

   Parameter:
   - angka: number (angka yang ingin diformat)

   Return: string (teks dalam format Rupiah)
──────────────────────────────────────────────────────────────── */
function formatRupiah(angka) {
  // toLocaleString("id-ID") = format penulisan angka gaya Indonesia
  return "Rp " + angka.toLocaleString("id-ID");
}


/* ────────────────────────────────────────────────────────────────
   4. FUNGSI: renderKamar
   ──────────────────────
   Membuat kartu HTML untuk setiap kamar dan memasukkannya
   ke dalam div#kamarGrid di halaman.

   Konsep yang dipakai:
   - Array.map()     : mengubah setiap item array menjadi string HTML
   - Template literal: string dengan backtick ` ` yang bisa menyisipkan
                       variabel menggunakan ${...}
   - Array.join("")  : menggabungkan semua string HTML menjadi satu
   - innerHTML       : menyisipkan HTML ke dalam elemen
──────────────────────────────────────────────────────────────── */
function renderKamar() {
  // Ambil elemen div dengan id="kamarGrid"
  const grid = document.getElementById("kamarGrid");

  // Ubah setiap item di dataKamar menjadi string HTML kartu
  grid.innerHTML = dataKamar.map(function(kamar) {
    return `
      <div class="kamar-card">

        <!-- Foto kamar + badge label -->
        <div class="kamar-img" style="background-image: url('${kamar.img}')">
          <span class="kamar-badge ${kamar.badgeClass}">${kamar.badge}</span>
        </div>

        <!-- Isi kartu -->
        <div class="kamar-body">
          <div class="kamar-nama">${kamar.nama}</div>

          <!-- Harga per malam -->
          <div class="kamar-harga">
            <span class="harga-angka">${formatRupiah(kamar.harga)}</span>
            <span class="harga-label">/ malam</span>
          </div>

          <!-- Daftar fasilitas (chip/tag kecil) -->
          <div class="kamar-fasilitas">
            ${kamar.fasilitas.map(function(f) {
              return `<span class="fasilitas-tag">${f}</span>`;
            }).join("")}
          </div>

          <!-- Tombol pilih → memanggil fungsi pilihKamar() -->
          <button class="btn-pilih" onclick="pilihKamar('${kamar.tipe}')">
            Pilih Kamar Ini
          </button>
        </div>
      </div>
    `;
  }).join(""); // Gabungkan semua HTML kartu menjadi satu string
}


/* ────────────────────────────────────────────────────────────────
   5. FUNGSI: pilihKamar
   ─────────────────────
   Dipanggil saat tombol "Pilih Kamar Ini" diklik.
   Tugasnya:
   1. Mengisi dropdown tipe kamar di form booking
   2. Menghitung harga preview
   3. Scroll halaman ke bagian booking

   Parameter:
   - tipe: string ("Standard" / "Deluxe" / "Suite")
──────────────────────────────────────────────────────────────── */
function pilihKamar(tipe) {
  // Set nilai dropdown select ke tipe yang dipilih
  document.getElementById("tipeKamar").value = tipe;

  // Perbarui preview harga
  hitungHarga();

  // Scroll ke section booking dengan animasi halus
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}


/* ────────────────────────────────────────────────────────────────
   6. FUNGSI: hitungHarga
   ──────────────────────
   Menghitung total harga dan menampilkan preview secara real-time.
   Dipanggil setiap kali pengguna mengubah: tipe kamar, tanggal,
   atau jumlah kamar.

   Rumus: total = harga_per_malam × jumlah_malam × jumlah_kamar
──────────────────────────────────────────────────────────────── */
function hitungHarga() {
  // Ambil nilai dari setiap input
  const tipe    = document.getElementById("tipeKamar").value;
  const checkin = document.getElementById("checkin").value;
  const checkout= document.getElementById("checkout").value;
  const jumlah  = parseInt(document.getElementById("jumlahKamar").value) || 0;

  // Ambil elemen tampilan preview
  const elDetail = document.getElementById("previewDetail");
  const elTotal  = document.getElementById("previewTotal");

  // Hanya hitung jika semua field sudah diisi
  if (tipe && checkin && checkout && jumlah > 0) {

    // Konversi string tanggal menjadi milidetik (timestamp)
    const msCi = new Date(checkin).getTime();
    const msCo = new Date(checkout).getTime();

    // Validasi: checkout harus setelah checkin
    if (msCo <= msCi) {
      elDetail.textContent = "⚠️ Check-out harus setelah check-in";
      elTotal.textContent  = "—";
      return; // Hentikan fungsi di sini
    }

    // Hitung jumlah malam
    // 1 hari = 1000ms × 60s × 60mnt × 24jam = 86.400.000 ms
    const malam = Math.ceil((msCo - msCi) / (1000 * 60 * 60 * 24));

    // Hitung total harga
    const total = hargaMap[tipe] * malam * jumlah;

    // Tampilkan detail dan total
    elDetail.textContent = tipe + " · " + malam + " malam · " + jumlah + " kamar";
    elTotal.textContent  = formatRupiah(total);

  } else {
    // Jika ada field yang belum diisi, tampilkan placeholder
    elDetail.textContent = "Lengkapi form untuk melihat harga";
    elTotal.textContent  = "—";
  }
}


/* ────────────────────────────────────────────────────────────────
   7. FUNGSI: validasiForm
   ───────────────────────
   Memeriksa apakah semua field form sudah diisi dengan benar.
   Jika ada yang kosong/salah, tampilkan pesan error di bawah input.

   Return: true (semua valid) atau false (ada yang belum valid)
──────────────────────────────────────────────────────────────── */
function validasiForm() {
  let semuaValid = true; // Anggap valid dulu, ubah ke false jika ada error

  // Ambil semua elemen input
  const elNama   = document.getElementById("nama");
  const elCi     = document.getElementById("checkin");
  const elCo     = document.getElementById("checkout");
  const elTipe   = document.getElementById("tipeKamar");
  const elJumlah = document.getElementById("jumlahKamar");

  // ── Reset semua error terlebih dahulu ──
  // Hilangkan kelas "error" dari semua input
  [elNama, elCi, elCo, elTipe, elJumlah].forEach(function(el) {
    el.classList.remove("error");
  });

  // Sembunyikan semua pesan error
  ["err-nama", "err-checkin", "err-checkout", "err-kamar", "err-jumlah"].forEach(function(id) {
    document.getElementById(id).style.display = "none";
  });

  // ── Periksa setiap field ──

  // Cek nama (tidak boleh kosong setelah spasi dihapus)
  if (!elNama.value.trim()) {
    elNama.classList.add("error");
    document.getElementById("err-nama").style.display = "block";
    semuaValid = false;
  }

  // Cek checkin
  if (!elCi.value) {
    elCi.classList.add("error");
    document.getElementById("err-checkin").style.display = "block";
    semuaValid = false;
  }

  // Cek checkout
  if (!elCo.value) {
    elCo.classList.add("error");
    document.getElementById("err-checkout").style.display = "block";
    semuaValid = false;
  }

  // Cek urutan tanggal (hanya jika keduanya sudah diisi)
  if (elCi.value && elCo.value) {
    const msCi = new Date(elCi.value).getTime();
    const msCo = new Date(elCo.value).getTime();

    if (msCo <= msCi) {
      elCo.classList.add("error");
      document.getElementById("err-checkout").textContent = "Check-out harus setelah check-in";
      document.getElementById("err-checkout").style.display = "block";
      semuaValid = false;
    }
  }

  // Cek tipe kamar
  if (!elTipe.value) {
    elTipe.classList.add("error");
    document.getElementById("err-kamar").style.display = "block";
    semuaValid = false;
  }

  // Cek jumlah kamar (harus 1–10)
  const jml = parseInt(elJumlah.value);
  if (!jml || jml < 1 || jml > 10) {
    elJumlah.classList.add("error");
    document.getElementById("err-jumlah").style.display = "block";
    semuaValid = false;
  }

  return semuaValid;
}


/* ────────────────────────────────────────────────────────────────
   8. FUNGSI: prosesBooking  (terhubung ke database)
   ────────────────────────
   Dipanggil saat tombol "Pesan Sekarang" diklik.
   Tugasnya:
   1. Jalankan validasi form
   2. Kirim data ke api/booking.php via fetch (POST)
   3. PHP menyimpan ke MySQL dan mengembalikan kode booking
   4. Tampilkan modal konfirmasi dengan data dari server
──────────────────────────────────────────────────────────────── */
async function prosesBooking() {
  // Jika validasi gagal, hentikan proses
  if (!validasiForm()) return;

  // Ambil nilai dari semua input
  const nama   = document.getElementById("nama").value.trim();
  const ci     = document.getElementById("checkin").value;
  const co     = document.getElementById("checkout").value;
  const tipe   = document.getElementById("tipeKamar").value;
  const jumlah = parseInt(document.getElementById("jumlahKamar").value);

  // Format tanggal ke bahasa Indonesia
  function formatTanggal(tglStr) {
    return new Date(tglStr).toLocaleDateString("id-ID", {
      day: "numeric", month: "long", year: "numeric"
    });
  }

  // ── Tampilkan tombol loading ──
  const btnPesan = document.querySelector(".btn-pesan");
  const teksAsli = btnPesan.textContent;
  btnPesan.textContent = "⏳ Menyimpan...";
  btnPesan.disabled = true;

  try {
    // ── Kirim data ke API PHP ──────────────────────────────────
    // fetch() mengirim HTTP POST ke file api/booking.php
    // dengan body berisi data booking dalam format JSON.
    const response = await fetch("api/booking.php", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ nama, checkin: ci, checkout: co, tipe, jumlah })
    });

    const hasil = await response.json();

    // ── Jika server mengembalikan error ──
    if (!hasil.sukses) {
      alert("Gagal menyimpan booking:\n" + hasil.pesan);
      return;
    }

    // ── Sukses: ambil data dari respons server ──
    const d = hasil.data;

    // Isi konten modal dengan data yang dikembalikan server
    document.getElementById("modalDetail").innerHTML = `
      <div class="modal-row">
        <span class="key">Kode Booking</span>
        <span class="val" style="color: var(--biru-mid)">${hasil.kode_booking}</span>
      </div>
      <div class="modal-row">
        <span class="key">Nama Pemesan</span>
        <span class="val">${d.nama}</span>
      </div>
      <div class="modal-row">
        <span class="key">Tipe Kamar</span>
        <span class="val">${d.tipe} Room</span>
      </div>
      <div class="modal-row">
        <span class="key">Check-in</span>
        <span class="val">${formatTanggal(d.checkin)}</span>
      </div>
      <div class="modal-row">
        <span class="key">Check-out</span>
        <span class="val">${formatTanggal(d.checkout)}</span>
      </div>
      <div class="modal-row">
        <span class="key">Lama Menginap</span>
        <span class="val">${d.malam} Malam · ${d.jumlah} Kamar</span>
      </div>
      <div class="modal-row">
        <span class="key">Total Pembayaran</span>
        <span class="val total">${formatRupiah(d.total)}</span>
      </div>
      <div class="modal-row" style="margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.15)">
        <span class="key" style="color:var(--emas-muda)">✅ Tersimpan di database</span>
      </div>
    `;

    // Tampilkan modal
    document.getElementById("modalOverlay").classList.add("tampil");

  } catch (err) {
    // ── Gagal koneksi (server mati / PHP tidak jalan) ──
    alert(
      "Tidak dapat terhubung ke server.\n\n" +
      "Pastikan:\n" +
      "• XAMPP / Laragon sudah aktif\n" +
      "• File ada di folder htdocs\n" +
      "• Database sudah diimport\n\n" +
      "Error: " + err.message
    );
  } finally {
    // Kembalikan tombol ke kondisi semula
    btnPesan.textContent = teksAsli;
    btnPesan.disabled = false;
  }
}


/* ────────────────────────────────────────────────────────────────
   9. FUNGSI: tutupModal
   ─────────────────────
   Menutup modal konfirmasi dan mereset form kembali ke kondisi awal.
──────────────────────────────────────────────────────────────── */
function tutupModal() {
  // Hapus class "tampil" → modal tersembunyi kembali
  document.getElementById("modalOverlay").classList.remove("tampil");

  // Reset semua field form
  const fieldIds = ["nama", "checkin", "checkout", "tipeKamar", "jumlahKamar"];

  fieldIds.forEach(function(id) {
    const el = document.getElementById(id);

    if (el.tagName === "SELECT") {
      el.selectedIndex = 0;       // Kembali ke pilihan pertama
    } else if (id === "jumlahKamar") {
      el.value = "1";             // Reset ke 1 kamar
    } else {
      el.value = "";              // Kosongkan input teks/tanggal
    }

    el.classList.remove("error"); // Hapus tampilan error
  });

  // Reset preview harga
  document.getElementById("previewDetail").textContent = "Lengkapi form untuk melihat harga";
  document.getElementById("previewTotal").textContent  = "—";
}


/* ────────────────────────────────────────────────────────────────
   10. FUNGSI: toggleMenu & tutupMenu
   ───────────────────────────────────
   Untuk menu hamburger di tampilan HP.
   toggleMenu() : buka/tutup menu
   tutupMenu()  : paksa tutup menu (dipanggil saat link diklik)
──────────────────────────────────────────────────────────────── */
function toggleMenu() {
  // classList.toggle() = tambahkan class jika belum ada, hapus jika sudah ada
  document.getElementById("navLinks").classList.toggle("buka");
}

function tutupMenu() {
  document.getElementById("navLinks").classList.remove("buka");
}


/* ────────────────────────────────────────────────────────────────
   11. EVENT LISTENER: Highlight Menu Aktif Saat Scroll
   ──────────────────────────────────────────────────────
   Setiap kali pengguna scroll, cek section mana yang sedang
   terlihat dan tandai link navbar yang sesuai dengan class "aktif".
──────────────────────────────────────────────────────────────── */
window.addEventListener("scroll", function() {
  // Daftar id section yang ingin dipantau
  const sections = ["beranda", "kamar", "booking", "kontak"];

  // Posisi scroll + sedikit offset agar highlight muncul lebih awal
  const scrollPos = window.scrollY + 100;

  sections.forEach(function(id) {
    const section = document.getElementById(id);
    const link    = document.querySelector('.nav-links a[href="#' + id + '"]');

    if (section && link) {
      const atas  = section.offsetTop;               // Posisi atas section
      const bawah = atas + section.offsetHeight;     // Posisi bawah section

      // Jika posisi scroll ada di dalam section ini
      if (scrollPos >= atas && scrollPos < bawah) {
        link.classList.add("aktif");
      } else {
        link.classList.remove("aktif");
      }
    }
  });
});


/* ────────────────────────────────────────────────────────────────
   12. FUNGSI: setMinDate
   ──────────────────────
   Mencegah pengguna memilih tanggal yang sudah lewat.
   Caranya: set atribut "min" pada input date ke tanggal hari ini.
──────────────────────────────────────────────────────────────── */
function setMinDate() {
  // Ambil tanggal hari ini dalam format YYYY-MM-DD
  const today = new Date().toISOString().split("T")[0];

  document.getElementById("checkin").min  = today;
  document.getElementById("checkout").min = today;
}


/* ────────────────────────────────────────────────────────────────
   13. EVENT LISTENER: Sinkronisasi Tanggal Check-in & Check-out
   ──────────────────────────────────────────────────────────────
   Saat pengguna memilih check-in, secara otomatis atur minimum
   check-out menjadi satu hari setelah check-in.
──────────────────────────────────────────────────────────────── */
document.getElementById("checkin").addEventListener("change", function() {
  // Buat objek Date dari nilai check-in yang dipilih
  const tanggalBesok = new Date(this.value);

  // Tambahkan 1 hari
  tanggalBesok.setDate(tanggalBesok.getDate() + 1);

  // Set minimum checkout = hari setelah checkin
  document.getElementById("checkout").min = tanggalBesok.toISOString().split("T")[0];

  // Perbarui preview harga
  hitungHarga();
});

// Hitung ulang harga saat checkout diubah
document.getElementById("checkout").addEventListener("change", hitungHarga);


/* ────────────────────────────────────────────────────────────────
   14. EVENT LISTENER: Tutup Modal Klik di Luar Kotak
   ────────────────────────────────────────────────────
   Jika pengguna klik area gelap di luar kotak modal, tutup modal.
──────────────────────────────────────────────────────────────── */
document.getElementById("modalOverlay").addEventListener("click", function(event) {
  // event.target = elemen yang diklik
  // "this" = elemen yang memasang event listener (overlay)
  // Jika yang diklik adalah overlay itu sendiri (bukan isi modal di dalamnya)
  if (event.target === this) {
    tutupModal();
  }
});


/* ────────────────────────────────────────────────────────────────
   16. FUNGSI: renderPreviewKamar  (TAMBAHAN BARU)
   ─────────────────────────────────────────────────
   Menampilkan strip preview kamar di section beranda.
   Mirip renderKamar(), tapi desain kartu berbeda (horizontal strip)
   dan harga ditampilkan di atas foto.
──────────────────────────────────────────────────────────────── */
function renderPreviewKamar() {
  const strip = document.getElementById("previewStrip");
  if (!strip) return; // Keluar jika elemen tidak ditemukan

  strip.innerHTML = dataKamar.map(function(kamar) {
    // Batasi tampilan fasilitas hanya 3 item agar ringkas
    const fasilitasTampil = kamar.fasilitas.slice(0, 3);

    return `
      <div class="preview-card" onclick="pilihKamar('${kamar.tipe}')">

        <!-- Foto + badge + harga di atas foto -->
        <div class="preview-foto" style="background-image: url('${kamar.img}')">
          <span class="preview-badge ${kamar.badgeClass}">${kamar.badge}</span>
          <div class="preview-harga-foto">
            <div class="preview-harga-angka">${formatRupiah(kamar.harga)}</div>
            <div class="preview-harga-label">/ malam</div>
          </div>
        </div>

        <!-- Nama + fasilitas + tombol -->
        <div class="preview-body">
          <div class="preview-nama">${kamar.nama}</div>

          <div class="preview-fasilitas">
            ${fasilitasTampil.map(function(f) {
              return `<span class="preview-tag">${f}</span>`;
            }).join("")}
          </div>

          <button class="preview-btn">Pilih &amp; Reservasi →</button>
        </div>

      </div>
    `;
  }).join("");
}




// Render kartu kamar ke halaman (section #kamar)
renderKamar();

// Render preview kamar di beranda (section #kamar-preview) — TAMBAHAN BARU
renderPreviewKamar();

// Set tanggal minimum agar tidak bisa pilih tanggal lampau
setMinDate();
