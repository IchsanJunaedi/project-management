# Field Validation — FR-PD-02: Penerbitan Kode Referensi Donasi Unik

## Informasi Umum
- **ID Kebutuhan:** `FR-PD-02`
- **Modul / Kelompok:** `K01` — Penerimaan Donasi (Baitulmal Tazkia)
- **Referensi UI Mockup:** `ui-mockup/ui-mockup-penerbitan-kode-referensi-donasi-unik.png`

## Spesifikasi Validasi Field Input & Output Sistem

| Nama Field | Label di UI | Tipe Data | Wajib? | Aturan Validasi | Pesan Error / Perilaku Sistem |
| --- | --- | --- | --- | --- | --- |
| `program_donasi_id` | Program donasi | String / UUID | Ya | Harus dipilih dan merujuk pada program donasi berstatus `AKTIF` di database. | "Program donasi wajib dipilih." |
| `nominal_donasi` | Nominal donasi (Rp) | Integer / Numeric | Ya | Wajib diisi, nilai numerik bulat `>= 10000` (Rp10.000) dan `<= 1000000000` (Rp1.000.000.000). Mendukung tombol cepat (`Rp50.000`, `Rp100.000`, `Rp250.000`, `Rp500.000`). | "Nominal donasi minimal Rp10.000 dan harus berupa angka valid." |
| `kanal_pembayaran` | Kanal pembayaran | Enum / String | Ya | Harus salah satu kanal aktif yang didukung sistem (mis. `TRANSFER_BANK_VA`, `QRIS`, `E_WALLET`, `TUNAI_COUNTER`). | "Kanal pembayaran wajib dipilih." |
| `nama_donatur` | Nama donatur (opsional / kosongkan untuk anonim) | String | Tidak | Jika kosong, otomatis diisi nilai default `"Hamba Allah"`. Jika diisi, panjang `2–100` karakter tanpa karakter kontrol HTML/script. | "Nama donatur harus terdiri dari 2 hingga 100 karakter." |
| `kode_referensi` | Kode referensi unik | String (System-Generated) | Ya (Otomatis) | Dibangkitkan oleh backend dengan pola `^DON-\d{8}-[A-Z0-9]{6}$` (contoh: `DON-20261216-8492A1`), bersifat `UNIQUE` di tabel transaksi donasi, tidak dapat diedit manual oleh pengguna. | Jika terjadi duplikasi saat insert, sistem otomatis melakukan generate ulang hingga maksimal `5` kali. |
| `status_kode` | Status | Enum (System-Generated) | Ya (Otomatis) | Nilai awal wajib `PENDING` saat kode diterbitkan. | Tolak setiap payload klien yang mencoba mengatur status awal selain `PENDING`. |
| `waktu_terbit` | Waktu terbit | Timestamp (WIB / ISO-8601) | Ya (Otomatis) | Diisi otomatis menggunakan waktu server saat kode berhasil disimpan. | Diabaikan jika dikirim dari sisi klien; selalu gunakan waktu server. |
| `berlaku_hingga` | Berlaku hingga | Timestamp (WIB / ISO-8601) | Ya (Otomatis) | Dihitung otomatis oleh server sebesar `waktu_terbit + 24 jam`. | Sistem menandai kode sebagai `EXPIRED` apabila melewati `berlaku_hingga` tanpa konfirmasi pembayaran. |

## Aturan Integritas & Keamanan
1. **Server-Side Generation:** Pembentukan `kode_referensi`, `status_kode`, `waktu_terbit`, dan `berlaku_hingga` wajib diproses di sisi server untuk mencegah manipulasi atau benturan nomor referensi.
2. **Database Unique Constraint:** Kolom `kode_referensi` wajib memiliki indeks unik (`UNIQUE KEY`) sebagai lapisan pengaman terakhir terhadap kondisi *race condition*.
3. **Konsistensi Antarmuka:** Penempatan field formulir, tombol aksi **Terbitkan kode referensi**, badge status `PENDING`, dan tombol **Salin kode** mengacu pada `ui-mockup/ui-mockup-penerbitan-kode-referensi-donasi-unik.png`.
