# TS-KZKS-10: Pengujian Validasi Input dan Penanganan Galat

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-KZKS-10` |
| FR Terkait | `FR-KZKS-10` |
| Aktor | Muzaki, Admin |
| Use Case | `UC-01, UC-02` |
| Business Requirement | `BR-01, BR-02` |
| Metode Verifikasi | T (Uji) |
| Acuan | `SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md` (Bagian 3.2.2 &amp; 4) |

## Daftar Kasus Uji

| ID Kasus | Jenis | Prasyarat (Given) | Langkah Pengujian (When) | Hasil yang Diharapkan (Then) |
|---|---|---|---|---|
| `TC-10.1` | Kolom wajib kosong | Pengguna di formulir kalkulator. | Kosongkan kolom wajib lalu tekan Hitung. | Sistem menolak dan menyebutkan nama kolom yang kurang. |
| `TC-10.2` | Nilai negatif atau non-angka | Pengguna di formulir kalkulator. | Masukkan nilai negatif atau huruf pada kolom nominal lalu tekan Hitung. | Sistem menolak dengan pesan `Masukkan angka 0 atau lebih`. |
| `TC-10.3` | Format pemisah ribuan titik | Pengguna di formulir kalkulator. | Masukkan nominal `15.000.000` lalu tekan Hitung. | Sistem menafsirkan masukan sebagai `15000000`. |
| `TC-10.4` | Nilai melebihi batas maksimum | Pengguna di formulir kalkulator. | Masukkan nilai di atas Rp1.000.000.000.000 lalu tekan Hitung. | Sistem menolak dengan pesan batas maksimum. |
| `TC-10.5` | Validasi langsung di API server | Kirim payload tidak valid langsung ke endpoint API kalkulator (melewati validasi browser). | Kirim POST request dengan nilai negatif/kosong ke API. | Server menolak permintaan dengan kode HTTP `422 Unprocessable Entity`. |
