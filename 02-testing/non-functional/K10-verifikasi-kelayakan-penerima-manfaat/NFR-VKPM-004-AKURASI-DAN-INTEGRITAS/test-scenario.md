# Test Scenario NFR-VKPM-004-AKURASI-DAN-INTEGRITAS

Status: DRAF. Data uji memakai data sintetis.

## NFR-A1: Tidak Ada Penetapan Kelayakan Otomatis

**Kriteria lulus:** 0 perubahan ke "Layak" tanpa tindakan pihak berwenang, walau semua kriteria terpenuhi; pemutus dan waktu server tidak dapat diubah dari antarmuka.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-A1-01 | Positif | Semua kriteria Memenuhi, status Dinilai | Pihak berwenang memilih Layak dan menyimpan | Status Layak; pemutus dan waktu server tercatat | | Belum diuji |
| TS-A1-02 | Negatif | Semua kriteria Memenuhi, status Dinilai | Biarkan tanpa keputusan sampai hari berganti | Status tetap Dinilai | | Belum diuji |

## NFR-A2: Riwayat Tidak Ditimpa dan Kriteria Berversi

**Kriteria lulus:** Tidak ada fitur hapus riwayat; penilaian lama tetap mengacu ke versi kriteria saat dinilai.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-A2-01 | Positif | Ada penilaian memakai kriteria versi 1 | Terbitkan versi 2, buka penilaian lama | Tetap mengacu versi 1 | | Belum diuji |
| TS-A2-02 | Negatif | Ada keputusan lama dan baru | Coba hapus riwayat lewat UI dan API | Ditolak; kedua keputusan tetap ada | | Belum diuji |

## NFR-A3: Konsistensi Daftar, Rekap, dan API

**Kriteria lulus:** Selisih 0 antara daftar, kartu rekap, dan API untuk dataset dan filter yang sama; respons rekap memuat waktu pembaruan.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-A3-01 | Positif | Data uji dengan jumlah diketahui | Bandingkan daftar, kartu rekap, dan API dengan filter sama | Selisih 0; API memuat waktu pembaruan | | Belum diuji |

## NFR-A4: Konsistensi Waktu dan Perhitungan Masa Berlaku

**Kriteria lulus:** Zona waktu Asia/Jakarta (WIB) (usulan); status jatuh tempo diperbarui saat pergantian hari; diuji pada nilai batas dan akhir bulan.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-A4-01 | Positif | Keputusan Layak 10/11/2026, lama berlaku 12 bulan | Simpan dan lihat tanggal berakhir | 10/11/2027 | | Belum diuji |
| TS-A4-02 | Positif | Berlaku sampai 05/12/2026, peringatan 30 hari | Atur tanggal sistem 18/11/2026 | Jatuh tempo 17 hari | | Belum diuji |
| TS-A4-03 | Negatif | Zona waktu perangkat diubah | Atur waktu server melewati tengah malam WIB setelah tanggal berakhir | Status Perlu verifikasi ulang, tidak terpengaruh zona perangkat | | Belum diuji |
