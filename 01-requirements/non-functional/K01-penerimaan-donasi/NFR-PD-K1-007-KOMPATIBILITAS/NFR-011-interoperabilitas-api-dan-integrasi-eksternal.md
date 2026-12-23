# NFR-011: Interoperabilitas API dan Integrasi Layanan Eksternal

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-011` |
| Kelompok | `NFR-PD-K1-007 (Kompatibilitas)` |
| Kategori | Compatibility — interoperabilitas |
| Prioritas | `TBD` |
| Status | `DRAF` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-001, FR-013–014, FR-017–019` |
| Standar Acuan | `ISO/IEC 25010` |
| Metode Verifikasi | T (Test), I (Inspection) |

## Deskripsi Kebutuhan
API K1 mengikuti kontrak *payload*, autentikasi, format status, format waktu, kode status, dan versi API yang disepakati dengan sistem sumber serta konsumen internal. Integrasi status pembayaran dan layanan WhatsApp menggunakan layanan BMT yang telah ada setelah dokumentasi, kredensial, dan *sandbox* tersedia.

## Ukuran / Kriteria Terukur
- API K1 mematuhi skema *payload*, autentikasi, format status, format waktu, kode status, dan versi API yang disepakati dengan sistem sumber maupun konsumen internal.
- Integrasi status pembayaran dan WhatsApp terhubung ke layanan BMT yang ada setelah dokumentasi, kredensial, dan *sandbox* tersedia.
- Daftar sistem internal, *endpoint*, format *payload*, versi API, konsumen integrasi (`D-NFR-11`), dokumentasi API/*webhook* pembayaran (`D-NFR-09`), *provider* WhatsApp, *template*, *consent*/dasar pengiriman, biaya, *delivery status* (`D-NFR-10`), serta *sandbox* dan SLA penyedia: `TBD`.

## Konsekuensi Teknis
- Implementasi integrasi pembayaran dan WhatsApp tidak boleh mengasumsikan skema atau *endpoint* sebelum inventarisasi sistem internal, dokumentasi API/*webhook* BMT, kredensial, dan lingkungan *sandbox* tersedia dan dikonfirmasi (`D-NFR-09`, `D-NFR-10`, `D-NFR-11`).
- Perubahan kontrak API K1 harus terversi dan tervalidasi terhadap skema yang disepakati agar konsumen internal dan sistem sumber tidak terdampak *breaking change*.

## Metode Verifikasi
- **Test (`T`):** *Contract test* dan *schema validation* terhadap *payload*, format status, waktu, kode status, autentikasi, dan versi API pada lingkungan *sandbox*/*staging*.
- **Inspection (`I`):** Pemeriksaan kelengkapan inventarisasi sistem internal, dokumen kontrak API/*webhook*, kredensial, *sandbox*, dan SLA penyedia (`D-NFR-09`, `D-NFR-10`, `D-NFR-11`).
