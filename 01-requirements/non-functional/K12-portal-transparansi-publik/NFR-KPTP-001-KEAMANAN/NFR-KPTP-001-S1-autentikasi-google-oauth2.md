### File: NFR-KPTP-001-KEAMANAN/NFR-KPTP-001-S1-autentikasi-google-oauth2.md

# NFR-KPTP-001-S1 — Autentikasi dan Pemisahan Area Publik/Internal

**Status:** USULAN / MENUNGGU DATA (keputusan mekanisme login ada pada modul M1, kelompok lain — AS-11)

## Deskripsi Spesifikasi
- Area publik (dashboard, laporan terpublikasi, riwayat transaksi terverifikasi, pencarian) dapat diakses **tanpa login** dan bersifat **hanya baca** (prinsip FR, Bagian 1.3).
- Seluruh fitur internal (pengelolaan data, verifikasi, persetujuan, audit trail) **wajib login**.
- Subsistem ini **tidak** mengimplementasikan login, logout, atau pengelolaan akun sendiri; ia hanya memakai sesi dan peran yang dihasilkan modul M1 (AS-11).
- Usulan tim untuk mekanisme **Google OAuth2/OIDC** (prompt awal) belum tercantum di SRS v1.3 dan harus dikonfirmasi dengan kelompok M1 sebelum dijadikan kebutuhan.

## Metrik / Kriteria Penerimaan
| Parameter | Target | Sumber |
|---|---|---|
| Endpoint internal yang dapat diakses tanpa sesi valid | 0 dari seluruh endpoint internal | NFR-S3 |
| Sesi kedaluwarsa setelah tidak ada aktivitas | 30 menit | NFR-S4, AS-04 |
| Endpoint publik yang mengubah data keuangan | 0 | Bagian 1.3 |

## Referensi SRS/FR
NFR-S3, NFR-S4, IF-01, AS-11, AS-03, AS-04; FR-009 (akses pihak berwenang), FR-014 (akses administrator/auditor)

## Skenario Pengujian
1. **T:** Buka URL laporan internal tanpa login → sistem mengarahkan ke login atau menolak akses.
2. **T:** Biarkan sesi tanpa aktivitas 30 menit → permintaan berikutnya ditolak dan sesi diakhiri.
3. **I:** Tinjau konfigurasi keamanan untuk memastikan hanya rute publik yang terbuka tanpa autentikasi.
