# TS-PPTD-002 Test Scenario Pengelolaan data pemasukan (FR-PPTD-002)

Status: DRAF. Dasar: acceptance criteria pada `user-story.md`. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-PPTD-002-01 | Benar (Right) | Menyimpan pemasukan dengan data valid | Tersimpan berstatus Menunggu Verifikasi | | Belum diuji |
| TS-PPTD-002-02 | Batas (Boundary) | Nominal 0 | Ditolak | | Belum diuji |
| TS-PPTD-002-03 | Batas (Boundary) | Nominal 1 | Diterima | | Belum diuji |
| TS-PPTD-002-04 | Batas (Boundary) | Tanggal besok | Ditolak | | Belum diuji |
| TS-PPTD-002-05 | Batas (Boundary) | Berkas bukti 5 MB | Diterima | | Belum diuji |
| TS-PPTD-002-06 | Batas (Boundary) | Berkas bukti 5,1 MB atau berformat DOCX | Ditolak | | Belum diuji |
| TS-PPTD-002-07 | Kebalikan (Inverse) | Pemasukan disimpan, lalu detailnya dibuka | Data yang tampil sama dengan yang dimasukkan | | Belum diuji |
| TS-PPTD-002-08 | Silang (Cross-check) | Jumlah baris pada daftar dibandingkan dengan jumlah data yang dicatat pada hari yang sama | Sama | | Belum diuji |
