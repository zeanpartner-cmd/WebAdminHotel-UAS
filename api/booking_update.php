<?php
/* ================================================================
   api/booking_update.php
   Endpoint POST: mengubah status booking dari halaman admin.
   ================================================================ */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST')    {
    http_response_code(405);
    echo json_encode(['sukses' => false, 'pesan' => 'Method tidak diizinkan']);
    exit;
}

require_once __DIR__ . '/../config/database.php';
$pdo = getDB();

$body = json_decode(file_get_contents('php://input'), true);
$id     = intval($body['id']     ?? 0);
$status = trim($body['status']   ?? '');

$valid = ['pending','dikonfirmasi','checkin','checkout','dibatalkan'];
if (!$id || !in_array($status, $valid)) {
    http_response_code(422);
    echo json_encode(['sukses' => false, 'pesan' => 'Data tidak valid']);
    exit;
}

$stmt = $pdo->prepare('UPDATE booking SET status = ? WHERE id = ?');
$stmt->execute([$status, $id]);

echo json_encode(['sukses' => true, 'pesan' => 'Status berhasil diubah']);
