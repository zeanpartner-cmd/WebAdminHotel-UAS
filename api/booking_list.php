<?php
/* ================================================================
   api/booking_list.php
   Endpoint GET: mengembalikan semua booking untuk halaman admin.
   ================================================================ */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../config/database.php';
$pdo = getDB();

$stmt = $pdo->query('SELECT * FROM v_booking_lengkap');
$data = $stmt->fetchAll();

echo json_encode(['sukses' => true, 'data' => $data]);
