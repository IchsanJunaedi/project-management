# TS-KZKS-01: Pengujian Perhitungan Zakat Penghasilan

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-KZKS-01` |
| FR Terkait | `FR-KZKS-01` |
| Aktor | Muzaki |
| Use Case | `UC-01` |
| Business Requirement | `BR-01` |
| Metode Verifikasi | T, D (Uji & Demonstrasi) |
| Acuan | `SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md` (Bagian 3.2.2 &amp; 4) |

## Daftar Kasus Uji

| ID Kasus | Jenis | Prasyarat (Given) | Langkah Pengujian (When) | Hasil yang Diharapkan (Then) |
|---|---|---|---|---|
| `TC-01.1` | Positif (Wajib zakat) | Harga emas Rp1.500.000/gram, nisab 85 gram (nisab bulanan Rp10.625.000). | Masukkan penghasilan bulanan Rp15.000.000 dan pengeluaran pokok Rp4.000.000, lalu klik Hitung. | Penghasilan bersih Rp11.000.000, status `Wajib zakat`, dan zakat **Rp275.000** (selisih Rp0 terhadap acuan ahli). |
| `TC-01.2` | Positif (Belum wajib zakat) | Parameter nisab bulanan Rp10.625.000 aktif. | Masukkan penghasilan Rp12.000.000 dan pengeluaran pokok Rp3.000.000, lalu klik Hitung. | Penghasilan bersih Rp9.000.000, status `Belum wajib zakat`, zakat **Rp0**, dan selisih terhadap nisab Rp1.625.000. |
| `TC-01.3` | Nilai batas (Tepat nisab) | Parameter nisab bulanan Rp10.625.000 aktif. | Masukkan penghasilan bruto dan pengeluaran pokok sehingga penghasilan bersih tepat Rp10.625.000, lalu klik Hitung. | Status `Wajib zakat` dan nominal zakat **Rp265.625**. |
| `TC-01.4` | Nilai batas (Pengeluaran > penghasilan) | Pengguna berada di halaman Hitung Zakat Penghasilan. | Masukkan pengeluaran pokok lebih besar dari penghasilan bruto, lalu klik Hitung. | Penghasilan bersih dihitung Rp0, status `Belum wajib zakat`, dan peringatan tampil. |
