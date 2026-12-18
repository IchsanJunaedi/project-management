# NFR-012: Kegunaan, Antarmuka Responsif, dan Aksesibilitas WCAG 2.2 Level AA

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-012` |
| Kelompok | `NFR-PD-K1-003 (Kegunaan dan Aksesibilitas)` |
| Kategori | Usability/Accessibility |
| Prioritas | `TBD` |
| Status | `DRAF` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-009–012, FR-017, FR-021–023` |
| Standar Acuan | `WCAG 2.2 Level AA`, `ISO/IEC 25010` |
| Metode Verifikasi | T (Test), I (Inspection), D (Demonstration) |

## Deskripsi Kebutuhan
*Landing page*, *form* donasi, portal donatur, *dashboard*, dan laporan bersifat responsif pada *desktop*, tablet, dan *mobile*, serta mendukung Chrome, Edge, Firefox, dan Safari versi modern. Antarmuka memiliki label yang jelas, validasi mudah dipahami, pesan *error* informatif, indikator fokus terlihat, dan teks alternatif. Target aksesibilitas adalah `WCAG 2.2 Level AA`.

## Ukuran / Kriteria Terukur
- Seluruh antarmuka utama (*landing page*, *form* donasi, portal donatur, *dashboard*, laporan) tampil dan berfungsi responsif pada *desktop*, tablet, dan *mobile*.
- Berfungsi pada Chrome, Edge, Firefox, dan Safari versi modern (batas minimum versi peramban yang didukung: `TBD`, `D-NFR-04`).
- Memenuhi kriteria `WCAG 2.2 Level AA` (label jelas, validasi mudah dipahami, pesan *error* informatif, fokus *keyboard* terlihat, kontras warna, teks alternatif).

## Konsekuensi Teknis
- Komponen antarmuka harus dibangun secara semantik (HTML terstruktur, atribut `label`/`aria`, *focus ring* yang jelas, serta *alt text* untuk media) agar kompatibel dengan navigasi *keyboard-only* dan alat bantu baca.
- Pengembang perlu menetapkan batas versi minimum peramban (`D-NFR-04`) sebelum rilis agar cakupan pengujian lintas peramban terdefinisi dengan jelas.

## Metode Verifikasi
- **Test (`T`):** Uji lintas ukuran layar (*desktop*, tablet, *mobile*) dan lintas peramban (Chrome, Edge, Firefox, Safari), uji navigasi *keyboard-only*, serta pemindaian aksesibilitas otomatis (*automated scan*) terhadap target `WCAG 2.2 Level AA`.
- **Inspection (`I`):** Pemeriksaan rasio kontras warna, kelengkapan label formulir, indikator fokus, dan teks alternatif.
- **Demonstration (`D`):** Uji tugas pengguna (*user task testing*) serta demonstrasi antarmuka, navigasi, responsivitas, dan alur kerja kepada perwakilan pengguna.
