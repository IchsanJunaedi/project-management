# NFR-014: Portabilitas Docker dan Deployment Antarlingkungan

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-014` |
| Kelompok | `NFR-PD-K1-008 (Portabilitas dan Deployment)` |
| Kategori | Portability/Deployment |
| Prioritas | `TBD` |
| Status | `DRAF` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-001, FR-013–014, FR-017–019` |
| Standar Acuan | `ISO/IEC 25010` |
| Metode Verifikasi | T (Test), I (Inspection) |

## Deskripsi Kebutuhan
Docker digunakan pada lingkungan `Development`, `Staging`, dan `Production`. *Image* dibangun sekali dan *image* yang sama persis dipromosikan antarlingkungan, sementara konfigurasi dan *secret* diberikan terpisah per lingkungan. *Database* dan berkas penting memakai *persistent storage* di luar siklus hidup *container*. Infrastruktur awal direncanakan menggunakan VPS.

## Ukuran / Kriteria Terukur
- *Build image* dilakukan satu kali dengan tag versi yang tidak berubah (*immutable tag*/*digest*), lalu artefak *image* yang sama dipromosikan dari `Development` ke `Staging` dan `Production`.
- Lingkungan `Development`, `Staging`, dan `Production` terpisah dari sisi konfigurasi, *database*, kredensial, dan akses; konfigurasi/*secret* disuntikkan saat *runtime*.
- *Database*, kuitansi, unggahan, dan berkas penting berada pada *persistent storage* yang tetap bertahan ketika *container* dihentikan atau dibuat ulang.
- Setiap rilis memiliki versi artefak yang dapat ditelusuri, *health check*, dan prosedur *rollback* ke versi aplikasi sebelumnya.
- Provider VPS, OS, spesifikasi CPU/RAM/storage, *bandwidth*, lokasi, biaya, *monitoring*, kapasitas (`D-NFR-07`), serta *registry image* Docker, detail *persistent storage*, strategi *database migration*, dan pemulihan (`D-NFR-08`): `TBD`.

## Konsekuensi Teknis
- *Dockerfile* dan alur *build* tidak boleh menyematkan konfigurasi lingkungan atau berkas `.env` ke dalam *image*; seluruh parameter lingkungan diberikan saat *runtime* via *environment variables* atau mekanisme konfigurasi aman.
- *Database migration* harus berversi dan direncanakan sebelum *deployment*, serta prosedur *backup* dan *restore* harus diuji terpisah dari mekanisme Docker.
- Spesifikasi VPS, biaya, kapasitas, *monitoring*, lokasi data, dan kebutuhan trafik harus dianalisis sebelum pembelian infrastruktur dan penggunaan `Production` (`D-NFR-07`, `D-NFR-08`).

## Metode Verifikasi
- **Test (`T`):** Uji *deployment* pada lingkungan `Development`, `Staging`, dan `Production`, validasi kesamaan *image tag*/*digest* lintas lingkungan, uji ketahanan data pada *persistent volume* saat *container* dibuat ulang, uji *health check*, dan uji *rollback* ke versi sebelumnya.
- **Inspection (`I`):** Pemeriksaan konfigurasi pemisahan lingkungan, manajemen *secret* saat *runtime*, rencana *database migration* berversi, serta penetapan spesifikasi VPS dan *registry* (`D-NFR-07`, `D-NFR-08`).
