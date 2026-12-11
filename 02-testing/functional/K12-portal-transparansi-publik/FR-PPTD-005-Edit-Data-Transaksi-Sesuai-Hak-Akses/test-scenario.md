# TS-PPTD-005 Test Scenario Edit data transaksi sesuai hak akses (FR-PPTD-005)

Status: DRAF. Dasar: acceptance criteria pada `user-story.md`. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-PPTD-005-01 | Benar (Right) | Edit transaksi tanpa alasan | Ditolak | | Belum diuji |
| TS-PPTD-005-02 | Batas (Boundary) | Alasan 9 karakter | Ditolak | | Belum diuji |
| TS-PPTD-005-03 | Batas (Boundary) | Alasan 10 karakter | Diterima | | Belum diuji |
| TS-PPTD-005-04 | Benar (Right) | Staf Program membuka formulir edit transaksi keuangan | Akses ditolak | | Belum diuji |
| TS-PPTD-005-05 | Silang (Cross-check) | Koreksi transaksi Terverifikasi lalu buka riwayat | Status Menunggu Verifikasi; riwayat memuat nilai lama dan baru | | Belum diuji |
| TS-PPTD-005-06 | Benar (Right) | Mengubah transaksi pada laporan terpublikasi | Ditolak; diarahkan ke revisi laporan | | Belum diuji |
