-- ================================================================
--  DATABASE: the_sapphire_hotel
--  Jalankan file ini SEKALI untuk membuat semua tabel + data awal.
--
--  Cara import:
--    Via phpMyAdmin : Import → pilih file ini → Go
--    Via terminal   : mysql -u root -p < database.sql
-- ================================================================

CREATE DATABASE IF NOT EXISTS the_sapphire_hotel
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE the_sapphire_hotel;

-- ── Tabel: kamar ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS kamar (
  id            INT           UNSIGNED NOT NULL AUTO_INCREMENT,
  tipe          VARCHAR(50)   NOT NULL,
  nama          VARCHAR(100)  NOT NULL,
  harga_malam   DECIMAL(12,2) NOT NULL,
  badge         VARCHAR(50)   DEFAULT NULL,
  badge_class   VARCHAR(30)   DEFAULT NULL,
  foto_url      TEXT          DEFAULT NULL,
  stok_kamar    INT           UNSIGNED NOT NULL DEFAULT 10,
  aktif         TINYINT(1)    NOT NULL DEFAULT 1,
  PRIMARY KEY (id),
  UNIQUE KEY uq_tipe (tipe)
) ENGINE=InnoDB;

-- ── Tabel: tamu ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tamu (
  id          INT          UNSIGNED NOT NULL AUTO_INCREMENT,
  nama        VARCHAR(150) NOT NULL,
  email       VARCHAR(200) DEFAULT NULL,
  telepon     VARCHAR(20)  DEFAULT NULL,
  dibuat_pada DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_nama (nama)
) ENGINE=InnoDB;

-- ── Tabel: booking ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS booking (
  id                INT           UNSIGNED NOT NULL AUTO_INCREMENT,
  kode_booking      VARCHAR(20)   NOT NULL,
  tamu_id           INT           UNSIGNED NOT NULL,
  kamar_id          INT           UNSIGNED NOT NULL,
  tanggal_checkin   DATE          NOT NULL,
  tanggal_checkout  DATE          NOT NULL,
  jumlah_malam      TINYINT       UNSIGNED NOT NULL,
  jumlah_kamar      TINYINT       UNSIGNED NOT NULL DEFAULT 1,
  harga_per_malam   DECIMAL(12,2) NOT NULL,
  total_harga       DECIMAL(14,2) NOT NULL,
  status            ENUM('pending','dikonfirmasi','checkin','checkout','dibatalkan')
                    NOT NULL DEFAULT 'pending',
  dibuat_pada       DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_kode (kode_booking),
  KEY idx_checkin (tanggal_checkin),
  KEY idx_tamu    (tamu_id),
  KEY idx_kamar   (kamar_id),
  CONSTRAINT fk_booking_tamu  FOREIGN KEY (tamu_id)  REFERENCES tamu  (id) ON DELETE RESTRICT,
  CONSTRAINT fk_booking_kamar FOREIGN KEY (kamar_id) REFERENCES kamar (id) ON DELETE RESTRICT,
  CONSTRAINT chk_tanggal      CHECK (tanggal_checkout > tanggal_checkin),
  CONSTRAINT chk_jumlah       CHECK (jumlah_kamar BETWEEN 1 AND 10)
) ENGINE=InnoDB;

-- ── View: laporan booking lengkap ────────────────────────────
CREATE OR REPLACE VIEW v_booking_lengkap AS
SELECT
  b.id,
  b.kode_booking,
  b.dibuat_pada         AS waktu_pesan,
  t.nama                AS nama_tamu,
  t.email,
  t.telepon,
  k.tipe                AS tipe_kamar,
  k.nama                AS nama_kamar,
  b.tanggal_checkin,
  b.tanggal_checkout,
  b.jumlah_malam,
  b.jumlah_kamar,
  b.harga_per_malam,
  b.total_harga,
  b.status
FROM  booking b
JOIN  tamu    t ON t.id = b.tamu_id
JOIN  kamar   k ON k.id = b.kamar_id
ORDER BY b.dibuat_pada DESC;

-- ── Data awal kamar (sesuai dataKamar di app.js) ─────────────
INSERT INTO kamar (tipe, nama, harga_malam, badge, badge_class, foto_url, stok_kamar)
VALUES
(
  'Standard', 'Standard Room', 500000, 'Hemat', '',
  'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
  30
),
(
  'Deluxe', 'Deluxe Room', 900000, 'Terpopuler', 'popular',
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
  20
),
(
  'Suite', 'Suite Room', 1800000, 'Premium', '',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
  10
)
ON DUPLICATE KEY UPDATE harga_malam = VALUES(harga_malam);
