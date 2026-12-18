# NFR-009: Audit Trail dan Retensi Log Aktivitas

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-009` |
| Kelompok | `NFR-PD-K1-001 (Keamanan dan Privasi)` |
| Kategori | Security — audit trail |
| Prioritas | `TBD` |
| Status | `DRAF` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-006–012, FR-015–016, FR-019–023` |
| Standar Acuan | `ISO/IEC 27001`, `UU PDP No. 27 Tahun 2022` |
| Metode Verifikasi | T (Test), I (Inspection) |

## Deskripsi Kebutuhan
Aktivitas penting dicatat dalam *audit trail*: *login*/*logout*, perubahan data donatur/donasi, perubahan status, pembuatan/pengiriman kuitansi, ekspor laporan, perubahan *role*, serta pencatatan/pembatalan akses. Log mencatat aktor, waktu, aksi, objek, dan hasil. Retensi *audit log* ditetapkan selama 365 hari, dan aksesnya hanya diberikan kepada `Super Admin` dan pihak yang diberi kewenangan khusus.

## Ukuran / Kriteria Terukur
- Seluruh kategori aktivitas penting tercatat dengan atribut wajib: aktor, waktu, aksi, objek, dan hasil.
- Retensi log audit: 365 hari (keputusan pilihan awal tim; validasi BMT tetap diperlukan — `D-NFR-16`: `TBD`).
- Akses audit log terbatas pada `Super Admin` dan pihak yang diberi kewenangan khusus (daftar pihak berwenang: `TBD`, `D-NFR-16`).
- Log terlindungi dari perubahan atau penghapusan tidak sah serta tidak menyimpan *password*, *token*, *secret*, atau data pribadi berlebihan.

## Konsekuensi Teknis
- Setiap layanan yang memproses autentikasi, mutasi data donatur/donasi, perubahan status, kuitansi, ekspor, perubahan *role*, dan kontrol akses harus memancarkan entri *audit log* terstruktur dengan sanitasi *field* sensitif (*redaction* untuk *password*, *token*, *secret*, dan data pribadi berlebihan).
- Penyimpanan *audit log* memerlukan kontrol integritas (*append-only* atau proteksi akses) serta kebijakan penyimpanan 365 hari yang divalidasi oleh BMT sesuai kebutuhan legal dan operasional (`D-NFR-16`).

## Metode Verifikasi
- **Test (`T`):** Uji skenario untuk setiap aktivitas penting (*login*/*logout*, perubahan data/status, kuitansi, ekspor, perubahan *role*, pencatatan/pembatalan akses) serta uji penolakan akses/modifikasi log oleh peran non-berwenang.
- **Inspection (`I`):** Pemeriksaan struktur log (aktor, waktu, aksi, objek, hasil), ketiadaan *password*/*token*/*secret*/data pribadi berlebihan di log, dan konfigurasi retensi 365 hari.
