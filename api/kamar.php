<?php
/* ================================================================
   api/kamar.php
   Endpoint GET: mengembalikan daftar kamar aktif dari database.
   Website bisa mengambil data kamar langsung dari DB
   (opsional — saat ini masih hardcode di app.js).
   ================================================================ */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../config/database.php';
$pdo = getDB();

$stmt = $pdo->query('SELECT id, tipe, nama, harga_malam, badge, badge_class, foto_url FROM kamar WHERE aktif = 1 ORDER BY harga_malam ASC');
$kamar = $stmt->fetchAll();

echo json_encode(['sukses' => true, 'data' => $kamar]);
