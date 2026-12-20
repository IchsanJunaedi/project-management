# Field Validation — FR-PD-07: Koreksi dan Pembatalan Donasi via Transaksi Pembalik (Reversal)

## Informasi Umum
- **ID Kebutuhan:** `FR-PD-07`
- **Modul / Kelompok:** `K01` — Penerimaan Donasi (Baitulmal Tazkia)
- **Referensi UI Mockup:** `ui-mockup/ui-mockup-koreksi-dan-pembatalan-donasi-reversal.png`

## Spesifikasi Validasi Field Input & Atribut Transaksi Pembalik

| Nama Field | Label di UI | Tipe Data | Wajib? | Aturan Validasi | Pesan Error / Perilaku Sistem |
| --- | --- | --- | --- | --- | --- |
| `id_transaksi_asal` | Kode referensi / ID transaksi asal | String | Ya | Wajib diisi dan harus merujuk ke transaksi donasi yang terdaftar di sistem serta belum berstatus `REVERSED` penuh. | "Transaksi asal tidak ditemukan atau sudah dibatalkan penuh." |
| `jenis_reversal` | Jenis tindakan reversal | Enum (`FULL_REVERSAL`, `PARTIAL_REVERSAL`) | Ya | Wajib dipilih antara pembatalan penuh (`FULL_REVERSAL`) atau koreksi sebagian/selisih (`PARTIAL_REVERSAL`). | "Jenis tindakan reversal wajib dipilih." |
| `nominal_reversal` | Nominal koreksi / pembatalan (Rp) | Integer / Numeric | Ya | Wajib angka bulat positif `>= 1`; untuk `FULL_REVERSAL` sama dengan nominal transaksi asal, sedangkan untuk `PARTIAL_REVERSAL` harus `<=` sisa nominal aktif transaksi asal. | "Nominal reversal tidak valid atau melebihi nilai transaksi asal." |
| `alasan_reversal` | Alasan koreksi / pembatalan | String | Ya | Wajib diisi, panjang minimal `10` karakter dan maksimal `300` karakter tanpa karakter kontrol berbahaya. | "Alasan koreksi atau pembatalan wajib diisi (10–300 karakter)." |
| `kode_referensi_reversal` | No. transaksi pembalik | String (System-Generated) | Ya (Otomatis) | Dibangkitkan otomatis oleh sistem dengan format unik (mis. `REV-YYYYMMDD-XXXXXX`), bersifat `UNIQUE` dan terhubung ke `id_transaksi_asal`. | Dihasilkan otomatis oleh backend setelah validasi lolos. |
| `status_transaksi_asal` | Status transaksi asal | Enum (`REVERSED`, `PARTIALLY_REVERSED`) | Ya (Otomatis) | Diperbarui otomatis oleh sistem menjadi `REVERSED` (pembatalan penuh) atau `PARTIALLY_REVERSED` (koreksi sebagian). | Record transaksi asal tetap dipertahankan di basis data (tidak dihapus permanen). |
| `petugas_id` | Staf / admin pelaksana | String / Session ID | Ya (Otomatis) | Diambil dari sesi staf berwenang yang terautentikasi saat reversal diajukan. | "Sesi staf berwenang tidak valid atau tidak memiliki hak akses reversal." |

## Aturan Akuntansi & Integritas Data
1. **Non-Destructive Reversal:** Transaksi donasi awal tidak boleh dihapus secara permanen (*hard delete*); koreksi dan pembatalan dicatat sebagai transaksi pembalik terpisah yang merujuk ke transaksi asal.
2. **Validasi Batas & Status:** Sistem mencegah pembatalan berulang pada transaksi yang sudah `REVERSED` penuh atau nominal reversal yang melampaui nominal transaksi asal.
3. **Konsistensi Antarmuka:** Susunan pencarian transaksi asal, pilihan jenis reversal, input nominal & alasan, serta ringkasan transaksi pembalik mengacu pada `ui-mockup/ui-mockup-koreksi-dan-pembatalan-donasi-reversal.png`.