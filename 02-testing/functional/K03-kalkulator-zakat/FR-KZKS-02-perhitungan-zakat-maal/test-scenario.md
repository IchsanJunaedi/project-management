# TS-KZKS-02: Pengujian Perhitungan Zakat Maal

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-KZKS-02` |
| FR Terkait | `FR-KZKS-02` |
| Aktor | Muzaki |
| Use Case | `UC-02` |
| Business Requirement | `BR-01` |
| Metode Verifikasi | T, D (Uji & Demonstrasi) |
| Acuan | `SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md` (Bagian 3.2.2 &amp; 4) |

## Daftar Kasus Uji

| ID Kasus | Jenis | Prasyarat (Given) | Langkah Pengujian (When) | Hasil yang Diharapkan (Then) |
|---|---|---|---|---|
| `TC-02.1` | Positif (Wajib zakat maal) | Harga emas Rp1.500.000/gram (nisab 85 gram = Rp127.500.000), haul 354 hari. | Masukkan tabungan Rp100.000.000, emas 40 gram, dan lama kepemilikan 365 hari, lalu klik Hitung. | Total harta Rp160.000.000, status `Wajib zakat`, dan zakat **Rp4.000.000**. |
| `TC-02.2` | Belum nisab | Harga emas Rp1.500.000/gram. | Masukkan tabungan Rp100.000.000 dan emas 10 gram, lalu klik Hitung. | Total harta Rp115.000.000, status `Belum nisab`, zakat **Rp0**, dan kekurangan Rp12.500.000. |
| `TC-02.3` | Belum haul | Total harta memenuhi nisab (Rp160.000.000). | Masukkan lama kepemilikan 200 hari, lalu klik Hitung. | Status `Belum haul`, zakat **Rp0**, dan sisa haul **154 hari**. |
| `TC-02.4` | Khusus perak (Belum nisab 595 gram) | Pengguna hanya mengisi kepemilikan perak. | Masukkan perak 500 gram dan klik Hitung. | Status `Belum nisab` karena kurang dari nisab perak 595 gram. |
| `TC-02.5` | Pengurangan utang jatuh tempo | Total harta Rp160.000.000. | Masukkan utang jatuh tempo Rp40.000.000, lalu klik Hitung. | Harta bersih Rp120.000.000 dan status `Belum nisab`. |
