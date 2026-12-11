# TS-PPTD-004 Test Scenario Input dana masuk (FR-PPTD-004)

Status: DRAF. Dasar: acceptance criteria pada `user-story.md`. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-PPTD-004-01 | Batas (Boundary) | Nominal 0 | Ditolak | | Belum diuji |
| TS-PPTD-004-02 | Batas (Boundary) | Nominal 0,01 | Diterima | | Belum diuji |
| TS-PPTD-004-03 | Batas (Boundary) | Nominal -1 | Ditolak | | Belum diuji |
| TS-PPTD-004-04 | Batas (Boundary) | Nominal dengan 3 desimal | Ditolak | | Belum diuji |
| TS-PPTD-004-05 | Batas (Boundary) | Tanggal hari ini | Diterima | | Belum diuji |
| TS-PPTD-004-06 | Batas (Boundary) | Tanggal esok hari | Ditolak | | Belum diuji |
| TS-PPTD-004-07 | Benar (Right) | Menyimpan pemasukan dengan data valid | Tersimpan dengan nomor unik dan status Menunggu Verifikasi | | Belum diuji |
| TS-PPTD-004-08 | Silang (Cross-check) | Pemasukan Menunggu Verifikasi dibandingkan dengan dashboard publik | Tidak tampil di dashboard publik | | Belum diuji |
| TS-PPTD-004-09 | Silang (Cross-check) | Memilih program berstatus nonaktif | Ditolak | | Belum diuji |
