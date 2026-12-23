# NFR-007: Privasi dan Perlindungan Data Pribadi Donatur

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-007` |
| Kelompok | `NFR-PD-K1-001 (Keamanan dan Privasi)` |
| Kategori | Security/Privacy — data pribadi |
| Prioritas | `TBD` |
| Status | `DRAF` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-006–012, FR-015–016, FR-019–023` |
| Standar Acuan | `UU PDP No. 27 Tahun 2022`, `ISO/IEC 27001` |
| Metode Verifikasi | I (Inspection) |

## Deskripsi Kebutuhan
Sistem hanya meminta dan menyimpan atribut identitas yang diperlukan dan diizinkan. Nama wajib diisi kecuali pada donasi anonim; nomor WhatsApp diminta bila diperlukan untuk pengiriman kuitansi WhatsApp sesuai dasar pemrosesan/kebijakan; email bersifat opsional; tujuan donasi dicatat. Data pribadi tidak ditampilkan kepada pihak yang tidak berwenang.

## Ukuran / Kriteria Terukur
- Formulir, kamus data, keluaran tampilan, dan file ekspor hanya memuat atribut identitas yang diperlukan dan diizinkan.
- Dasar pemrosesan, masa retensi data donasi/transaksi, pemenuhan hak subjek data, serta prosedur akses/koreksi/penghapusan ditetapkan sesuai UU PDP No. 27 Tahun 2022 dan kebijakan BMT (`D-NFR-05`: `TBD`).

## Konsekuensi Teknis
- Skema basis data dan validasi formulir/API harus membedakan atribut wajib, kondisional (WhatsApp untuk kuitansi sesuai dasar pemrosesan/kebijakan), opsional (email), serta pengecualian identitas pada donasi anonim.
- Penetapan retensi data, dasar dan tujuan pemrosesan, hak subjek data, serta mekanisme koreksi/penghapusan dan penanganan insiden harus disepakati bersama pemilik proses dan pihak berwenang BMT sebelum operasional penuh (`D-NFR-05`).
- Pengujian menggunakan data sintetis/anonim kecuali penggunaan data nyata telah memperoleh dasar dan izin yang sesuai.

## Metode Verifikasi
- **Inspection (`I`):** Inspeksi formulir input, kamus data, kebijakan privasi, hak akses tampilan, dan hasil ekspor, serta pemeriksaan penetapan dasar pemrosesan, retensi, hak subjek data, dan prosedur koreksi/penghapusan sesuai UU PDP (`D-NFR-05`).
