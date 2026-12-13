# TS-VKPM-01 Test Scenario Penugasan survei menurut wilayah (FR-VKPM-01)

Status: DRAF. Dasar: acceptance criteria dan test scenario ringkas di SRS 3.2.2. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-VKPM-01-01 | Benar (Right) | Menugaskan pemohon Kec. Contoh ke pendamping Kec. Contoh | Status "Ditugaskan"; tugas muncul di pendamping | | Belum diuji |
| TS-VKPM-01-02 | Benar (Right) | Pendamping luar wilayah dicari | Tidak tampil | | Belum diuji |
| TS-VKPM-01-03 | Kebalikan (Inverse) | Penugasan diubah ke pendamping lain, lalu dilihat riwayatnya | Penugasan lama tercatat, yang baru berlaku | | Belum diuji |
| TS-VKPM-01-04 | Batas (Boundary) | Tanggal kunjungan: hari ini | Diterima | | Belum diuji |
| TS-VKPM-01-05 | Batas (Boundary) | Tanggal kunjungan: kemarin | Ditolak | | Belum diuji |
| TS-VKPM-01-06 | Batas (Boundary) | Wilayah pendamping berakhir hari ini | Masih tampil hari itu, tidak tampil keesokan harinya (menunggu konfirmasi) | | Belum diuji |
| TS-VKPM-01-07 | Silang (Cross-check) | Jumlah "Ditugaskan" di rekap dibandingkan daftar tugas pendamping | Sama | | Belum diuji |
