<?php
/* ================================================================
   config/database.php
   Konfigurasi koneksi ke MySQL.
   EDIT bagian ini sesuai hosting / server kamu.
   ================================================================ */

define('DB_HOST', 'localhost');       // Biasanya 'localhost'
define('DB_NAME', 'the_sapphire_hotel');
define('DB_USER', 'root');            // ← ganti dengan username MySQL kamu
define('DB_PASS', '');                // ← ganti dengan password MySQL kamu
define('DB_CHARSET', 'utf8mb4');

/* ── Fungsi: buat koneksi PDO ── */
function getDB(): PDO {
    static $pdo = null;

    if ($pdo !== null) return $pdo;

    $dsn = sprintf(
        'mysql:host=%s;dbname=%s;charset=%s',
        DB_HOST, DB_NAME, DB_CHARSET
    );

    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];

    try {
        $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
    } catch (PDOException $e) {
        http_response_code(500);
        header('Content-Type: application/json');
        echo json_encode([
            'sukses'  => false,
            'pesan'   => 'Koneksi database gagal. Periksa config/database.php'
        ]);
        exit;
    }

    return $pdo;
}
