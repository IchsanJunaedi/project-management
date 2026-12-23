# Test Scenario NFR-VKPM-002-PERFORMA

Status: DRAF. Data uji memakai data sintetis.

## NFR-P1: Waktu Respons Operasi Utama

**Kriteria lulus:** p95 <= 2 detik untuk membuka layar dan menyimpan data (tanpa unggah foto) pada beban normal.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-P1-01 | Positif | 10.000 data sintetis, beban normal | Ukur waktu buka layar dan simpan data 100 kali | p95 <= 2 detik | | Belum diuji |

## NFR-P2: Kapasitas Data dan Pengguna Bersamaan

**Kriteria lulus:** 10.000 data penerima dan 50 pengguna bersamaan dengan NFR-P1 tetap terpenuhi (angka asumsi, perlu konfirmasi BMTZ).

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-P2-01 | Positif | 10.000 data sintetis | Jalankan uji beban 50 pengguna bersamaan selama 15 menit | Target NFR-P1 terpenuhi, tanpa galat server | | Belum diuji |

## NFR-P3: Pencarian, Rekap, dan Paginasi

**Kriteria lulus:** Pencarian dan rekap p95 <= 3 detik pada 10.000 data; tabel lebih dari 20 baris dibagi halaman.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-P3-01 | Positif | 10.000 data sintetis | Ukur pencarian, rekap, dan API rekap dengan beberapa filter | p95 <= 3 detik; tabel lebih dari 20 baris dibagi halaman | | Belum diuji |

## NFR-P4: Waktu Sinkronisasi Data Luring

**Kriteria lulus:** Pengiriman mulai <= 30 detik setelah koneksi pulih; 3 hasil dan 15 foto terkirim <= 5 menit pada koneksi unggah 2 Mbps.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-P4-01 | Positif | 3 hasil dan 15 foto antre, unggah 2 Mbps (ukuran foto dicatat) | Sambungkan koneksi, ukur waktu | Mulai <= 30 detik, selesai <= 5 menit | | Belum diuji |
