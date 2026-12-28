# Testing FR-007 — Impor Laporan Settlement

| ID | Tipe | Skenario | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| `TC-007-01` | Positive | Impor laporan settlement format valid | 1. Pilih periode settlement<br>2. Unggah file `.csv` / `.xlsx` valid<br>3. Klik **Impor Settlement** | File: `settlement-des-2026.xlsx` | Data settlement berhasil diimpor, Gross Donasi, Biaya Admin, dan Dana Bersih tercatat akurat. | Pending |
| `TC-007-02` | Negative | Format file tidak didukung | 1. Unggah file selain `.csv`/`.xlsx`<br>2. Klik **Impor Settlement** | File: `laporan.pdf` | Sistem menolak file dan menampilkan pesan error format harus CSV atau XLSX. | Pending |
| `TC-007-03` | Negative | Data nominal tidak cocok / perlu tinjauan | 1. Impor file yang berisi selisih nominal transaksi | Sistem: `Rp 500.000`<br>Settlement: `Rp 450.000` | Sistem menandai baris dengan selisih `-Rp 50.000` dan status `Perlu Tinjauan`. | Pending |
| `TC-007-04` | Positive | Filter berdasarkan status hasil impor | 1. Pilih status `Cocok` atau `Perlu Tinjauan`<br>2. Klik **Filter** | Status: `Perlu Tinjauan` | Tabel hanya menampilkan transaksi dengan status yang dipilih. | Pending |
