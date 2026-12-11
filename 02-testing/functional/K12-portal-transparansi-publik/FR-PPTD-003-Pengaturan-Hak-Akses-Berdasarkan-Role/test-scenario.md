# TS-PPTD-003 Test Scenario Pengaturan hak akses berdasarkan role (FR-PPTD-003)

Status: DRAF. Dasar: acceptance criteria pada `user-story.md`. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-PPTD-003-01 | Benar (Right) | Staf Program membuka menu verifikasi | Akses ditolak | | Belum diuji |
| TS-PPTD-003-02 | Benar (Right) | Admin mengubah role akun | Perubahan tersimpan dan tercatat (pelaku, waktu) | | Belum diuji |
| TS-PPTD-003-03 | Kebalikan (Inverse) | Role diubah lalu dikembalikan | Hak akses mengikuti role terakhir | | Belum diuji |
| TS-PPTD-003-04 | Batas (Boundary) | Menonaktifkan admin terakhir | Ditolak | | Belum diuji |
| TS-PPTD-003-05 | Silang (Cross-check) | Publik mencoba fungsi tambah, ubah, atau hapus | Ditolak | | Belum diuji |
| TS-PPTD-003-06 | Benar (Right) | Akun diberi dua role sekaligus | Ditolak | | Belum diuji |
