CREATE DATABASE IF NOT EXISTS warung_id;
USE warung_id;

CREATE TABLE IF NOT EXISTS barang (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_barang VARCHAR(100) NOT NULL,
    kategori VARCHAR(50) NOT NULL,
    deskripsi TEXT,
    harga DECIMAL(12,2) NOT NULL DEFAULT 0,
    stok INT NOT NULL DEFAULT 0,
    status ENUM('Tersedia', 'Habis') NOT NULL DEFAULT 'Tersedia',
    tanggal_masuk TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
