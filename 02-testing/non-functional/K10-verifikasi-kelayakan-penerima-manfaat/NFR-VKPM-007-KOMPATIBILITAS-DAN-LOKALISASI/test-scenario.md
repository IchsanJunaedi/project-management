# Test Scenario NFR-VKPM-007-KOMPATIBILITAS-DAN-LOKALISASI

Status: DRAF. Data uji memakai data sintetis.

## NFR-C1: Kompatibilitas Peramban dan Perangkat

**Kriteria lulus:** Dua versi mayor terakhir Chrome, Edge, Firefox, Safari; mode luring diuji di Chrome Android dan Safari iOS.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-C1-01 | Positif | Chrome, Edge, Firefox, Safari (2 versi mayor terakhir); Chrome Android, Safari iOS | Jalankan alur utama di tiap peramban dan mode luring di ponsel | Semua alur berhasil | | Belum diuji |

## NFR-L1: Bahasa, Format Tanggal, dan Kode Wilayah

**Kriteria lulus:** Bahasa Indonesia; tanggal dd/mm/yyyy dan jam 24 jam di layar; YYYY-MM-DD pada parameter API; kode wilayah Kemendagri.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-L1-01 | Positif | Data uji tersedia | Periksa bahasa, tanggal, jam, parameter API, kode wilayah | Bahasa Indonesia; dd/mm/yyyy; 24 jam; API YYYY-MM-DD; kode Kemendagri | | Belum diuji |
