# Field Validation — FR-PD-01: Pencatatan Transaksi Donasi Multi-Kanal

## Informasi Umum
- **ID Kebutuhan:** `FR-PD-01`
- **Modul / Kelompok:** `K01` — Penerimaan Donasi (Baitulmal Tazkia)
- **Referensi UI Mockup:** `ui-mockup/ui-mockup-pencatatan-transaksi-donasi-multi-kanal.png`

## Spesifikasi Validasi Field Input & Atribut Transaksi

| Nama Field | Label di UI | Tipe Data | Wajib? | Aturan Validasi | Pesan Error / Perilaku Sistem |
| --- | --- | --- | --- | --- | --- |
| `program_donasi_id` | Program donasi | String / UUID | Ya | Wajib dipilih dan merujuk pada program donasi yang terdaftar di sistem. | "Program donasi wajib dipilih." |
| `nominal_donasi` | Nominal donasi (Rp) | Integer / Numeric | Ya | Wajib diisi, angka bulat positif `>= 10000` (Rp10.000) dan `<= 1000000000` (Rp1.000.000.000). | "Nominal donasi minimal Rp10.000 dan harus berupa angka valid." |
| `kanal_pembayaran` | Kanal pembayaran | Enum (`TRANSFER_BANK_VA`, `QRIS`, `E_WALLET`, `TUNAI_COUNTER`) | Ya | Wajib dipilih salah satu dari kanal pembayaran/pencatatan yang didukung sistem. | "Kanal pembayaran wajib dipilih." |
| `nomor_referensi_kanal` | No. referensi / bukti bayar | String | Kondisional | Wajib diisi bila kanal `TRANSFER_BANK_VA` atau `E_WALLET` pada pencatatan manual/konfirmasi; panjang `4–64` karakter alfanumerik/tanda hubung. | "Nomor referensi kanal wajib diisi (4–64 karakter) untuk kanal yang dipilih." |
| `nama_donatur` | Nama donatur | String | Kondisional | Wajib diisi jika bukan transaksi anonim; panjang `2–100` karakter tanpa karakter kontrol berbahaya. | "Nama donatur wajib diisi (2–100 karakter) atau pilih opsi anonim." |
| `kontak_donatur` | Kontak donatur (Email / No. HP) | String | Tidak | Opsional; jika diisi harus sesuai format email yang valid atau nomor telepon (`08...` / `+62...`, `9–15` digit). | "Format email atau nomor ponsel tidak valid." |
| `catatan_transaksi` | Catatan transaksi | String | Tidak | Opsional; maksimal `250` karakter. | "Catatan transaksi maksimal 250 karakter." |
| `waktu_transaksi` | Waktu transaksi | Timestamp (WIB / ISO-8601) | Ya (Otomatis/Tervalidasi) | Tercatat berdasarkan waktu transaksi valid/server; tidak boleh di masa depan yang jauh di luar toleransi jam sistem. | Gunakan timestamp server bila tidak ada waktu transaksi eksplisit yang tervalidasi. |

## Aturan Konsistensi & Integritas Data
1. **Standardisasi Format Multi-Kanal:** Seluruh transaksi dari kanal digital maupun manual/tunai disimpan ke skema transaksi yang sama agar pelaporan dan rekonsiliasi tidak terpecah berdasarkan kanal.
2. **Validasi Server-Side:** Seluruh aturan tipe data, batas nominal, dan kesesuaian kanal diperiksa ulang di backend sebelum transaksi ditulis ke basis data.
3. **Konsistensi Antarmuka:** Susunan field formulir transaksi multi-kanal, pilihan kanal pembayaran, dan ringkasan transaksi mengacu pada `ui-mockup/ui-mockup-pencatatan-transaksi-donasi-multi-kanal.png`.