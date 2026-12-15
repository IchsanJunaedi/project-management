# Field Validation — FR-007 (Perhitungan Biaya Transaksi)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `payment_channel` | Enum | Ya | Harus terdaftar pada master kanal aktif (`QRIS`, `VA_BSI`, `VA_MANDIRI`, `EWALLET`) | Kanal pembayaran tidak dikenali |
| `gross_amount` | Numeric | Ya | Nilai harus > 0 | Nominal bruto tidak valid |
| `gateway_fee` | Numeric | Ya (Auto) | Nilai harus >= 0 dan lebih kecil dari `gross_amount` | Biaya transaksi melebihi nominal donasi |
| `net_amount` | Numeric | Ya (Auto) | Hasil pengurangan tepat `gross_amount - gateway_fee` | Selisih perhitungan nominal bersih |
