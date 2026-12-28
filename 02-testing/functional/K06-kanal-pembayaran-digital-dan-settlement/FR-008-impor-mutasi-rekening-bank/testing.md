# Testing FR-008 — Impor Mutasi Rekening Bank

| ID | Tipe | Skenario | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| `TC-008-01` | Positive | Impor berkas mutasi CSV/XLSX valid | 1. Pilih **Rekening Bank BMTZ**<br>2. Unggah file `.csv` / `.xlsx` ≤ 10 MB<br>3. Klik **Impor Mutasi** | Rekening: `BSI — 7123456789`<br>File: `mutasi-des.csv` (2 MB) | Sistem berhasil membaca dan mengimpor data mutasi bank serta menampilkan notifikasi sukses. | Pending |
| `TC-008-02` | Negative | Format file tidak didukung | 1. Pilih rekening<br>2. Unggah file selain `.csv`/`.xlsx`<br>3. Klik **Impor Mutasi** | File: `mutasi.pdf` / `foto.png` | Sistem menolak file dan menampilkan pesan error format harus CSV atau XLSX. | Pending |
| `TC-008-03` | Negative | Ukuran file melebihi batas 10 MB | 1. Pilih rekening<br>2. Unggah file > 10 MB<br>3. Klik **Impor Mutasi** | File: `mutasi-besar.xlsx` (15 MB) | Sistem menolak unggahan dan menampilkan pesan batas maksimal ukuran file 10 MB. | Pending |
| `TC-008-04` | Negative | Klik Impor tanpa memilih file | 1. Pilih rekening<br>2. Biarkan area unggah kosong<br>3. Klik **Impor Mutasi** | File: Kosong | Sistem mencegah submit dan meminta pengguna memilih berkas mutasi terlebih dahulu. | Pending |
| `TC-008-05` | Positive | Batal mengimpor mutasi | 1. Pilih rekening & file<br>2. Klik **Batal** | - | Proses dibatalkan, data tidak diimpor, dan halaman kembali ke menu sebelumnya. | Pending |
