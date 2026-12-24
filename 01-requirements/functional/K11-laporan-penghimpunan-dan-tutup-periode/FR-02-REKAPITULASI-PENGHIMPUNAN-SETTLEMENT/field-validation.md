# Field Validation — FR-02: Rekapitulasi Penghimpunan & Status Settlement

## 1. Informasi Dokumen
- **Kode FR:** `FR-02`
- **Nama Fitur:** Rekapitulasi Penghimpunan & Status Settlement
- **Acuan:** Spesifikasi Fungsional & Teknis Kelompok 11 (Standar 8 FR)

## 2. Tabel Aturan Validasi Field
| Nama Field | Tipe Data | Wajib / Status | Deskripsi | Aturan Validasi &amp; Batasan |
|---|---|---|---|---|
| `period_code` | `String (YYYY-MM)` | Wajib | Filter periode penghimpunan | Wajib format YYYY-MM yang valid. |
| `channel_id` | `String/Enum` | Opsional | Filter kanal penghimpunan | Jika kosong, seluruh kanal yang tersedia pada periode disertakan. |
| `allocation_id` | `String/Enum` | Opsional | Filter peruntukan/program dana | Jika kosong, seluruh peruntukan disertakan. |
| `settlement_status` | `Enum` | Opsional/Output | Status pencocokan settlement (MATCHED, UNMATCHED, UNKNOWN) | Tidak boleh menyimpulkan UNKNOWN sebagai MATCHED. |
| `amount_idr` | `Decimal/Integer (IDR)` | Wajib (Output) | Nominal transaksi/agregasi dalam Rupiah | Wajib membedakan nilai 0 aktual dengan data tidak tersedia (N/A). |

## 3. Aturan Validasi Umum &amp; Penanganan Kesalahan
- Validasi wajib dilakukan di sisi klien (UX/form) dan ditegakkan kembali di sisi server/API sebelum perubahan data atau penulisan log/snapshot.
- Pesan kesalahan harus tampil jelas dalam bahasa Indonesia tanpa membocorkan detail teknis internal atau menyamarkan kegagalan sebagai data valid.
- Apabila field wajib tidak terpenuhi atau tidak sesuai tipe/rentang, proses utama dibatalkan dan dicatat sesuai kebutuhan audit/error handling.
