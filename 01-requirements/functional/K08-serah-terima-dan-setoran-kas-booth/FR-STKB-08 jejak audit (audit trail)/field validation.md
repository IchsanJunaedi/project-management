# Field & Validation — FR-K08-08: Jejak Audit (Audit Trail) Permanen dan Ringkasan Rekonsiliasi

## Daftar Field / Atribut Data (`audit_log`)
| Nama Field | Tipe Data | Wajib? | Aturan & Validasi |
| :--- | :--- | :--- | :--- |
| `id_log` | String (PK) | Ya | Identitas unik entri log audit, contoh sintetis: `AUD-20261216-004`. |
| `timestamp` | Timestamp | Ya | Waktu pencatatan otomatis format ISO 8601 WIB (`YYYY-MM-DDTHH:mm:ss+07:00`). |
| `id_aktor` | String | Ya | ID pengguna pelaku aksi atau `SYS-AUTO` (gunakan ID sintetis saat pengembangan). |
| `peran_aktor` | String | Ya | Peran pengguna saat aksi terjadi (`PETUGAS_BOOTH`, `KOORDINATOR_BOOTH`, `KEUANGAN`, `AUDITOR`, `SISTEM`). |
| `jenis_aktivitas` | Enum | Ya | Jenis aksi tercatat (misal: `SINKRONISASI_SESI`, `SERAH_TERIMA_T1`, `SERAH_TERIMA_T2`, `SETORAN_BANK`, `REKONSILIASI_MUTASI`, `PENCATATAN_SELISIH`, `UPDATE_STATUS_SELISIH`, `PENYELESAIAN_SELISIH`). |
| `id_referensi` | String | Ya | ID objek terkait, contoh sintetis: `SLS-20261216-01`, `STR-20261215-01`, `ST1-20261216-02`. |
| `status_sebelum` | String | Opsional | Status sebelum perubahan (misal: `TERBUKA`, `DALAM_PENELUSURAN`, `MENUNGGU`). |
| `status_sesudah` | String | Opsional | Status sesudah perubahan (misal: `DALAM_PENELUSURAN`, `SELESAI`, `TERCOCOKKAN`). |
| `keterangan` | Text | Ya | Ringkasan perubahan/alasan menggunakan data sintetis. |

## Aturan Bisnis & Ringkasan Rekonsiliasi
1. **Permanen (*Append-Only*):** Log audit hanya ditambah (`INSERT`) dan dibaca (`SELECT`); larangan keras melakukan `DELETE` atau `UPDATE` destruktif (`TC-08`).
2. **Otorisasi & Keamanan:** Akses dibatasi sesuai peran (`RBAC`) dan seluruh data uji memakai data sintetis sesuai UU PDP.
3. **Metrik Ringkasan Rekonsiliasi:** Menampilkan rekap kas sesi booth, kas fisik diterima, setoran bank, status kecocokan mutasi, dan jumlah/nominal tiket selisih kas terbuka vs selesai.