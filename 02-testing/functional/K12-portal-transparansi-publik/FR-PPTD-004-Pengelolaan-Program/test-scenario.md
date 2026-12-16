# TS-PPTD-004 Test Scenario Pengelolaan data program (FR-PPTD-004)

Status: DRAF. Dasar: acceptance criteria pada `user-story.md`. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-PPTD-004-01 | Benar (Right) | Menyimpan program dengan data valid | Tersimpan dan tampil pada daftar | | Belum diuji |
| TS-PPTD-004-02 | Batas (Boundary) | Tanggal selesai sama dengan tanggal mulai | Diterima | | Belum diuji |
| TS-PPTD-004-03 | Batas (Boundary) | Tanggal selesai satu hari sebelum tanggal mulai | Ditolak | | Belum diuji |
| TS-PPTD-004-04 | Benar (Right) | Menghapus program yang sudah memiliki transaksi | Ditolak; hanya dapat dinonaktifkan | | Belum diuji |
| TS-PPTD-004-05 | Kebalikan (Inverse) | Program dinonaktifkan, lalu detailnya dibuka | Status tampil Nonaktif | | Belum diuji |
