# TS-PPTD-012 Test Scenario Pencarian dan filter laporan (FR-PPTD-012)

Status: DRAF. Dasar: acceptance criteria pada `user-story.md`. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-PPTD-012-01 | Benar (Right) | Filter periode dan program | Hanya laporan yang sesuai tampil | | Belum diuji |
| TS-PPTD-012-02 | Benar (Right) | Publik mencari laporan yang belum dipublikasikan | Tidak ditemukan | | Belum diuji |
| TS-PPTD-012-03 | Batas (Boundary) | Tanggal akhir sebelum tanggal awal | Ditolak dengan pesan kesalahan | | Belum diuji |
| TS-PPTD-012-04 | Batas (Boundary) | Filter tanpa hasil | Pesan informatif | | Belum diuji |
