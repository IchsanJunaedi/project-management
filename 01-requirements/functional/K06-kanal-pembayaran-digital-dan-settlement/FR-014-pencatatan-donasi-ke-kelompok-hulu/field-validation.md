# Field Validation — FR-014 (Pencatatan Donasi ke Kelompok Hulu)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `mutation_ref_id` | UUID | Ya | Unik untuk mencegah pengiriman donasi ganda ke kelompok hulu | Transaksi mutasi sudah dikirim ke modul donasi |
| `donor_name` | String | Ya | Nama donatur atau `Hamba Allah` jika anonim, maks 100 karakter | Nama donatur wajib diisi |
| `amount` | Numeric | Ya | Harus sama persis dengan nominal kredit pada mutasi bank | Nominal pengiriman tidak sesuai mutasi bank |
