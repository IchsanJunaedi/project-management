# TS-K8-019 Test Scenario Daftar, pencarian, dan rekap verifikasi (FR-K8-019)

Status: DRAF. Di SRS v2.0 bernama TS-VKPM-10 (FR-VKPM-10). Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-K8-019-01 | Benar (Right) | Filter wilayah dan status | Hanya penerima yang cocok tampil dan rekap sesuai | | Belum diuji |
| TS-K8-019-02 | Kebalikan (Inverse) | Semua filter dilepas | Seluruh data dalam cakupan akses kembali | | Belum diuji |
| TS-K8-019-03 | Batas (Boundary) | Periode satu hari | Diterima | | Belum diuji |
| TS-K8-019-04 | Batas (Boundary) | Tanggal akhir sebelum tanggal awal | Ditolak dengan pesan galat | | Belum diuji |
| TS-K8-019-05 | Batas (Boundary) | Kata kunci tepat 100 karakter | Diterima | | Belum diuji |
| TS-K8-019-06 | Batas (Boundary) | Kata kunci 101 karakter | Ditolak atau dipotong menurut aturan UI | | Belum diuji |
| TS-K8-019-07 | Silang (Cross-check) | Jumlah rekap dibandingkan jumlah baris tabel | Sama | | Belum diuji |
| TS-K8-019-08 | Silang (Cross-check) | Pendamping mencari penerima di luar wilayahnya | Tidak ada hasil dan tidak ada data bocor | | Belum diuji |
