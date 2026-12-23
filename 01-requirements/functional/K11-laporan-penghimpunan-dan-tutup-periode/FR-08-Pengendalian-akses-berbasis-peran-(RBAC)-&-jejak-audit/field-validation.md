# Field Validation & Error Handling — FR-08: Pengendalian Akses Berbasis Peran (RBAC) & Jejak Audit

## Informasi Fitur

* **Kode Fitur:** FR-08
* **Judul Modul:** Laporan dan Penghimpunan Tutup Periode
* **Fokus Validasi:** Validasi Sesi & Matriks Peran (RBAC), Integritas Log Audit *Append-Only* (*Immutable*), dan Filter Pencarian Riwayat Audit

---

## Tabel Aturan Validasi Input & Data

| Nama Field / Parameter | Tipe Data | Wajib (Required) | Aturan Validasi | Kondisi Error | Pesan Error (UI / API) |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `session_token` | `STRING` | Ya (Header/Cookie) | Token sesi pengguna wajib valid, aktif, dan belum kedaluwarsa (`exp > now`). | Token kosong atau kedaluwarsa. | `"401 Unauthorized: Sesi Anda telah berakhir. Silakan login kembali."` |
| `user_role` | `ENUM` | Ya | Wajib salah satu dari peran resmi: `ADMIN`, `KEUANGAN`, `PIMPINAN`, `PENGAWAS`, `VOLUNTEER`. | Role kosong atau di luar daftar enum. | `"Peran pengguna tidak valid."` |
| `permission_scope` | `ENUM` | Ya | Hak eksekusi (`CREATE_CORRECTION`, `DOWNLOAD_REPORT`, `EXPORT_BALAKA`, `MANAGE_RBAC`, `VIEW_AUDIT`) wajib cocok dengan `user_role`. | Misal: `VOLUNTEER` membuka halaman tutup periode, atau `PIMPINAN` memicu `CREATE_CORRECTION`. | `"403 Forbidden: Peran Anda tidak memiliki wewenang untuk melakukan aksi ini."` |
| `audit_entry_payload` | `OBJECT` | Ya (System) | Wajib memuat `log_id`, `timestamp` (ISO 8601), `actor_id`, `actor_role`, `action_type`, `target_id`, dan `status`. | Salah satu metadata audit tidak terisi saat transaksi krusial dijalankan. | `"Gagal mencatat jejak audit sistem. Transaksi dibatalkan demi kepatuhan audit."` |
| `audit_immutability` | `ACTION` | Dilarang | Operasi `UPDATE` dan `DELETE` pada tabel jejak audit dilarang permanen (*Append-Only*). | Upaya mengedit atau menghapus entri log audit. | `"405 Method Not Allowed: Catatan jejak audit bersifat permanen (immutable) dan tidak dapat diubah atau dihapus."` |
| `filter_rentang_tanggal` | `DATE` | Tidak | Jika diisi, format `YYYY-MM-DD` dan `tanggal_akhir >= tanggal_mulai`. | `tanggal_akhir < tanggal_mulai`. | `"Tanggal akhir pencarian log audit tidak boleh lebih awal dari tanggal mulai."` |

---

## Matriks Validasi Hak Akses per Peran (Role-Permission Matrix)

| Peran (`user_role`) | FR-06 (Koreksi Pasca-Tutup) | FR-07 (Laporan Pimpinan/BAZNAS) | FR-07 (Ekspor Jurnal Balaka) | FR-08 (Kelola RBAC) | FR-08 (Lihat Jejak Audit) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **ADMIN** | Lihat & Buat | Lihat & Unduh | Lihat & Ekspor | Kelola Penuh | Lihat & Filter Penuh |
| **KEUANGAN** | Lihat & Buat | Lihat & Unduh | Lihat & Ekspor | Tidak Ada | Lihat Log Aktivitas |
| **PIMPINAN** | Lihat Saja | Lihat & Unduh | Tidak Ada | Tidak Ada | Lihat Ringkasan |
| **PENGAWAS** | Lihat Saja | Lihat & Unduh | Lihat Saja | Tidak Ada | Lihat & Filter Penuh |
| **VOLUNTEER** | Ditolak (`403`) | Ditolak (`403`) | Ditolak (`403`) | Ditolak (`403`) | Ditolak (`403`) |

---

## Penanganan Kondisi Error Sistem (Error Handling)

| Kode Kondisi | Skenario Error | Tindakan Sistem | Status HTTP |
| :--- | :--- | :--- | :---: |
| `ERR_FR08_01` | Pengguna mengakses halaman/API tutup periode tanpa sesi aktif | Mengalihkan ke halaman login dan mengembalikan status `401 Unauthorized`. | `401 Unauthorized` |
| `ERR_FR08_02` | Pengguna mengakses fitur di luar matriks izin perannya | Memblokir akses, menampilkan halaman **403 Akses Ditolak**, dan mencatat percobaan ilegal ke log audit. | `403 Forbidden` |
| `ERR_FR08_03` | Upaya pengubahan atau penghapusan entri log audit | Menolak operasi secara permanen dan memunculkan peringatan pelanggaran integritas audit. | `405 Method Not Allowed` |