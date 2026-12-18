# NFR-013: Pemeliharaan Kode, Tata Kelola Git/CI, dan Pengujian Otomatis

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-013` |
| Kelompok | `NFR-PD-K1-006 (Pemeliharaan)` |
| Kategori | Maintainability/Testability |
| Prioritas | `TBD` |
| Status | `DRAF` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-001–023` |
| Standar Acuan | `ISO/IEC 25010` |
| Metode Verifikasi | I (Inspection), T (Test) |

## Deskripsi Kebutuhan
Kode dikelola menggunakan Git dan GitHub. Setiap perubahan harus melalui *Pull Request* dan *code review* sebelum digabungkan ke *branch* utama. Pengujian otomatis mencakup *unit test* dan *integration test*. `README`, dokumentasi API, dan panduan konfigurasi diperbarui saat relevan.

## Ukuran / Kriteria Terukur
- Seluruh perubahan kode masuk ke *branch* utama melalui *Pull Request* dan *code review*.
- Setiap *Pull Request* menjalankan pemeriksaan CI (*lint*, *unit test*, *integration test*, dan *build image*).
- `README`, dokumentasi API, dan panduan konfigurasi diperbarui setiap ada perubahan yang relevan.
- Hal yang masih `TBD`: platform CI/CD final (`D-NFR-01`: GitHub Actions diusulkan), konvensi nama *branch*, *branch protection*, *reviewer*/PIC *code review*, aturan *merge* (`D-NFR-02`), serta batas minimum *test coverage* dan aturan kualitas *pipeline* (`D-NFR-03`).

## Konsekuensi Teknis
- Repositori GitHub memerlukan konfigurasi *branch protection*, alur *Pull Request*, dan *pipeline* CI otomatis (dengan GitHub Actions sebagai opsi usulan sambil menunggu keputusan final `D-NFR-01`).
- *Merge* ke *branch* yang ditentukan memicu *deployment* otomatis ke `Staging`, sedangkan *deployment* ke `Production` memerlukan persetujuan manual setelah pengujian `Staging` dan pemeriksaan QC dinyatakan lolos.
- Perubahan kode yang memengaruhi konfigurasi atau antarmuka API harus disertai pembaruan `.env.example` (hanya *placeholder*), `README`, dan dokumentasi API.

## Metode Verifikasi
- **Inspection (`I`):** Pemeriksaan pengaturan repositori GitHub, riwayat *Pull Request* dan *code review*, aturan *branch protection*, hasil *pipeline* CI/CD, cakupan uji, serta kelengkapan `README`, dokumentasi API, dan panduan konfigurasi.
- **Test (`T`):** Eksekusi rangkaian *unit test* dan *integration test* otomatis pada *pipeline* CI sebelum penggabungan kode.
