<?php
/* ================================================================
   api/booking.php
   Endpoint POST: menerima data booking dari website,
   menyimpan tamu + booking ke database, mengembalikan JSON.

   Dipanggil oleh fungsi prosesBooking() di js/app.js
   Method : POST
   Body   : JSON { nama, checkin, checkout, tipe, jumlah }
   Respon : JSON { sukses, kode_booking, pesan, data }
   ================================================================ */

/* ── 1. Header CORS + Content-Type ── */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

/* Tangani preflight request (browser kirim OPTIONS sebelum POST) */
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

/* ── 2. Hanya terima POST ── */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['sukses' => false, 'pesan' => 'Method tidak diizinkan']);
    exit;
}

/* ── 3. Ambil & decode body JSON ── */
$body = file_get_contents('php://input');
$data = json_decode($body, true);

if (json_last_error() !== JSON_ERROR_NONE || !$data) {
    http_response_code(400);
    echo json_encode(['sukses' => false, 'pesan' => 'Format JSON tidak valid']);
    exit;
}

/* ── 4. Load koneksi database ── */
require_once __DIR__ . '/../config/database.php';
$pdo = getDB();

/* ── 5. Validasi input server-side ── */
$errors = [];

$nama    = trim($data['nama']    ?? '');
$checkin = trim($data['checkin'] ?? '');
$checkout= trim($data['checkout']?? '');
$tipe    = trim($data['tipe']    ?? '');
$jumlah  = intval($data['jumlah']?? 0);

if (strlen($nama) < 2)        $errors[] = 'Nama terlalu pendek';
if (!$checkin)                $errors[] = 'Tanggal check-in wajib diisi';
if (!$checkout)               $errors[] = 'Tanggal check-out wajib diisi';
if ($checkout <= $checkin)    $errors[] = 'Check-out harus setelah check-in';
if (!in_array($tipe, ['Standard','Deluxe','Suite']))
                              $errors[] = 'Tipe kamar tidak valid';
if ($jumlah < 1 || $jumlah > 10)
                              $errors[] = 'Jumlah kamar harus antara 1–10';

if ($errors) {
    http_response_code(422);
    echo json_encode(['sukses' => false, 'pesan' => implode('. ', $errors)]);
    exit;
}

/* ── 6. Cari data kamar berdasarkan tipe ── */
$stmtKamar = $pdo->prepare('SELECT id, harga_malam FROM kamar WHERE tipe = ? AND aktif = 1');
$stmtKamar->execute([$tipe]);
$kamar = $stmtKamar->fetch();

if (!$kamar) {
    http_response_code(404);
    echo json_encode(['sukses' => false, 'pesan' => 'Tipe kamar tidak ditemukan']);
    exit;
}

/* ── 7. Hitung jumlah malam & total harga ── */
$dtCi   = new DateTime($checkin);
$dtCo   = new DateTime($checkout);
$malam  = (int) $dtCi->diff($dtCo)->days;
$total  = $kamar['harga_malam'] * $malam * $jumlah;

/* ── 8. Generate kode booking unik ── */
do {
    $kode = 'SPH-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
    $cek  = $pdo->prepare('SELECT id FROM booking WHERE kode_booking = ?');
    $cek->execute([$kode]);
} while ($cek->fetch()); // Ulangi jika kode sudah ada (sangat jarang)

/* ── 9. Simpan ke database dalam satu transaksi ── */
try {
    $pdo->beginTransaction();

    /* 9a. Simpan atau temukan data tamu */
    $stmtTamu = $pdo->prepare(
        'INSERT INTO tamu (nama) VALUES (?) ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)'
    );
    // Karena tamu tidak punya unique key selain id, kita selalu insert baru
    $stmtTamuInsert = $pdo->prepare('INSERT INTO tamu (nama) VALUES (?)');
    $stmtTamuInsert->execute([$nama]);
    $tamuId = $pdo->lastInsertId();

    /* 9b. Simpan data booking */
    $stmtBooking = $pdo->prepare('
        INSERT INTO booking
          (kode_booking, tamu_id, kamar_id, tanggal_checkin, tanggal_checkout,
           jumlah_malam, jumlah_kamar, harga_per_malam, total_harga, status)
        VALUES
          (?, ?, ?, ?, ?, ?, ?, ?, ?, \'pending\')
    ');
    $stmtBooking->execute([
        $kode,
        $tamuId,
        $kamar['id'],
        $checkin,
        $checkout,
        $malam,
        $jumlah,
        $kamar['harga_malam'],
        $total
    ]);
    $bookingId = $pdo->lastInsertId();

    $pdo->commit();

} catch (Exception $e) {
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode([
        'sukses' => false,
        'pesan'  => 'Gagal menyimpan booking. Silakan coba lagi.'
    ]);
    exit;
}

/* ── 10. Kembalikan response sukses ke website ── */
http_response_code(201);
echo json_encode([
    'sukses'       => true,
    'pesan'        => 'Booking berhasil disimpan',
    'kode_booking' => $kode,
    'data' => [
        'booking_id'  => $bookingId,
        'nama'        => $nama,
        'tipe'        => $tipe,
        'checkin'     => $checkin,
        'checkout'    => $checkout,
        'malam'       => $malam,
        'jumlah'      => $jumlah,
        'harga_malam' => (float) $kamar['harga_malam'],
        'total'       => (float) $total,
    ]
]);
