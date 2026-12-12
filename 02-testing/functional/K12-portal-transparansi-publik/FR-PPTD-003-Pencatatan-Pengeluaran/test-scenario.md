# TS-PPTD-003 Test Scenario Pengelolaan data pengeluaran (FR-PPTD-003)

Status: DRAF. Dasar: acceptance criteria pada `user-story.md`. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-PPTD-003-01 | Benar (Right) | Menyimpan pengeluaran dengan data valid | Tersimpan berstatus Menunggu Verifikasi | | Belum diuji |
| TS-PPTD-003-02 | Benar (Right) | Menyimpan pengeluaran tanpa bukti | Ditolak | | Belum diuji |
| TS-PPTD-003-03 | Batas (Boundary) | Nominal 0 | Ditolak | | Belum diuji |
| TS-PPTD-003-04 | Batas (Boundary) | Nominal 1 | Diterima | | Belum diuji |
| TS-PPTD-003-05 | Silang (Cross-check) | Program Nonaktif dipilih sebagai program terkait | Ditolak | | Belum diuji |
| TS-PPTD-003-06 | Silang (Cross-check) | Jumlah baris pada daftar dibandingkan dengan jumlah data yang dicatat | Sama | | Belum diuji |
