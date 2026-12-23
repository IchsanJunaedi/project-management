# Test Scenario NFR-VKPM-005-KEANDALAN-DAN-KETERSEDIAAN

Status: DRAF. Data uji memakai data sintetis.

## NFR-R1: Ketersediaan Layanan

**Kriteria lulus:** Uptime >= 99% per bulan, di luar pemeliharaan terjadwal.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-R1-01 | Positif | Pemantauan uptime aktif | Rekap ketersediaan selama 1 bulan | >= 99% di luar pemeliharaan terjadwal | | Belum diuji |

## NFR-R2: Pencadangan dan Pemulihan Data

**Kriteria lulus:** Cadangan otomatis harian, disimpan 30 hari; RPO <= 24 jam, RTO <= 4 jam; uji pemulihan sebelum rilis.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-R2-01 | Positif | Cadangan harian tersedia | Pulihkan ke lingkungan kosong, ukur waktu dan bandingkan data | RTO <= 4 jam, kehilangan data <= 24 jam; retensi cadangan 30 hari | | Belum diuji |

## NFR-R3: Keandalan Pencatatan Luring dan Sinkronisasi

**Kriteria lulus:** 0 hasil hilang dan 0 catatan ganda pada uji putus koneksi; hasil di server tidak ditimpa tanpa pemberitahuan.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-R3-01 | Positif | Tugas sudah termuat, mode pesawat | Simpan 3 hasil, sambungkan koneksi | Semua terkirim satu kali | | Belum diuji |
| TS-R3-02 | Negatif | Pengiriman sedang berjalan | Putuskan koneksi di tengah, kirim ulang | 0 hasil hilang, 0 catatan ganda | | Belum diuji |

## NFR-R4: Penanganan Galat dan Ketergantungan Eksternal

**Kriteria lulus:** Pengguna melihat pesan yang jelas tanpa detail teknis; tidak ada data setengah tersimpan; pengiriman ke Kelompok 9 yang gagal dicoba ulang.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-R4-01 | Negatif | Layanan Kelompok 9 dimatikan (tiruan) | Buka antrean survei dan simpan keputusan, lalu hidupkan lagi | Pesan jelas tanpa detail teknis; tidak ada data setengah tersimpan; pengiriman dicoba ulang | | Belum diuji |
