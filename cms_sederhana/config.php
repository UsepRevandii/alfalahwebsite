<?php
// Pengaturan zona waktu
date_default_timezone_set('Asia/Jakarta');

// Koneksi ke database
$host = 'localhost';
$user = 'sekolah_af'; // Sesuaikan dengan username database Anda
$pass = '';     // Sesuaikan dengan password database Anda
$db   = 'cms_sederhana'; // Sesuaikan dengan nama database Anda

$koneksi = mysqli_connect($host, $user, $pass, $db);

if (!$koneksi) {
    die("Koneksi database gagal: " . mysqli_connect_error());
}

// Mulai sesi
session_start();
?>
