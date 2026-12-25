# Field Validation — FR-01: Pengambilan Data Hulu & Monitoring Kemutakhiran Sumber

## 1. Informasi Dokumen
- **Kode FR:** `FR-01`
- **Nama Fitur:** Pengambilan Data Hulu & Monitoring Kemutakhiran Sumber
- **Acuan:** Spesifikasi Fungsional & Teknis Kelompok 11 (Standar 8 FR)

## 2. Tabel Aturan Validasi Field
| Nama Field | Tipe Data | Wajib / Status | Deskripsi | Aturan Validasi &amp; Batasan |
|---|---|---|---|---|
| `source_system_code` | `String/Enum` | Wajib | Kode subsistem hulu (Penerimaan Donasi, Settlement, Kepatuhan Syariah & Pemisahan Dana) | Harus termasuk daftar sumber resmi yang terdaftar. |
| `period_code` | `String (YYYY-MM)` | Wajib | Periode target pengambilan data | Format harus YYYY-MM valid dan tidak melebihi batas periode aktif. |
| `attempted_at` | `ISO-8601 Timestamp (WIB)` | Wajib | Waktu percobaan sinkronisasi dimulai/selesai | Wajib tercatat pada setiap percobaan baik sukses maupun gagal. |
| `last_synced_at` | `ISO-8601 Timestamp (WIB)` | Opsional/Kondisional | Waktu terakhir pengambilan berhasil | Tidak boleh tertimpa null/gagal apabila percobaan terbaru gagal. |
| `sync_status` | `Enum` | Wajib | Status hasil sinkronisasi (SUCCESS, PARTIAL, FAILED, STALE) | Tidak boleh memaksa status SUCCESS bila respons API error/timeout. |
| `error_code_ref` | `String` | Kondisional | Kode error / correlation ID saat gagal | Wajib ada ketika sync_status FAILED atau PARTIAL. |

## 3. Aturan Validasi Umum &amp; Penanganan Kesalahan
- Validasi wajib dilakukan di sisi klien (UX/form) dan ditegakkan kembali di sisi server/API sebelum perubahan data atau penulisan log/snapshot.
- Pesan kesalahan harus tampil jelas dalam bahasa Indonesia tanpa membocorkan detail teknis internal atau menyamarkan kegagalan sebagai data valid.
- Apabila field wajib tidak terpenuhi atau tidak sesuai tipe/rentang, proses utama dibatalkan dan dicatat sesuai kebutuhan audit/error handling.
