# Validasi Field — FR-STKB-01 (FR-01): Sinkronisasi Ringkasan Penutupan Sesi Booth

**Entitas Target:** `sesi_booth_ringkasan`  
**Antarmuka Eksternal:** IF-01 (API Ringkasan Penutupan Sesi Booth — Kelompok 7, JSON UTF-8, timeout <= 2 detik)  

## 1. Input Antarmuka Pengguna (Filter Sinkronisasi)

| Nama Field | Label UI | Tipe Input | Wajib | Aturan Validasi | Pesan Kesalahan (Bahasa Indonesia) |
| --- | --- | --- | --- | --- | --- |
| `sumber_api` | Sumber API Hulu | Read-only Text | Ya | Tetap: `Kelompok 7 — Penerimaan Donasi di Booth (REST API)` (tidak dapat diubah dari UI) | Sumber API hulu tidak dapat diubah. |
| `tanggal_sesi` | Filter Tanggal Sesi | Date (`DD/MM/YYYY` / `YYYY-MM-DD`) | Ya | Format tanggal valid; digunakan sebagai parameter penarikan sesi pada tanggal terpilih | Format tanggal sesi tidak valid. Gunakan format tanggal yang benar (contoh: 03/12/2026). |

## 2. Validasi Skema Payload API Masuk (IF-01 -> `sesi_booth_ringkasan`)

| Nama Atribut | Tipe Data | Wajib | Constraint / Aturan Validasi | Pesan / Respons Kesalahan |
| --- | --- | --- | --- | --- |
| `id_sesi` | String (`VARCHAR`) | Ya | Primary Key (PK); tidak boleh kosong/whitespace; unik (mencegah duplikasi sesi saat sinkronisasi ulang) | `id_sesi wajib diisi dan tidak boleh duplikat.` |
| `kode_booth` | String (`VARCHAR`) | Ya | Tidak boleh kosong (contoh sintetis: `BTH-01`, `BTH-02`) | `kode_booth wajib diisi.` |
| `waktu_tutup` | DateTime (ISO 8601 WIB) | Ya | Format tanggal dan waktu penutupan sesi harus valid | `waktu_tutup harus berupa tanggal dan waktu yang valid.` |
| `id_petugas` | String (`VARCHAR`) | Ya | Disimpan pada kolom `id_petugas_booth` (data pribadi; wajib sintetis selama pengembangan sesuai UU PDP) | `id_petugas wajib diisi.` |
| `total_tunai_tercatat` | Numeric / Integer (Rp) | Ya | Disimpan pada kolom `nominal_sesi`; wajib berupa angka non-negatif (`>= 0`) | `total_tunai_tercatat harus berupa angka rupiah >= 0.` |
| `status_sinkronisasi` | Enum | Otomatis (Sistem) | Diisi otomatis oleh sistem menjadi `TERSINKRON` setelah seluruh atribut lulus validasi skema | — |

## 3. Aturan Validasi Lintas Sistem & Keamanan

| Aspek | Aturan | Respons Sistem |
| --- | --- | --- |
| Timeout IF-01 | Koneksi ke API Kelompok 7 melebihi 2 detik | Permintaan dibatalkan; pesan bahasa Indonesia tanpa *stack trace* |
| Integritas Lintas DB | Tidak ada *foreign key* ke tabel database Kelompok 7 | Seluruh referensi disimpan sebagai nilai string/ID dari payload API |
| Otorisasi RBAC | Hanya peran yang berwenang dapat memicu sinkronisasi | Akses lintas peran ditolak `HTTP 403` |
| Transaksi Database | Penyimpanan batch/record menggunakan transaksi ACID | Rollback 100% jika terjadi kegagalan validasi atau penyimpanan di tengah proses |
| UX Error (USA-02) | Pesan error di browser dan API server | Wajib berbahasa Indonesia dan menjelaskan cara memperbaiki kesalahan |
