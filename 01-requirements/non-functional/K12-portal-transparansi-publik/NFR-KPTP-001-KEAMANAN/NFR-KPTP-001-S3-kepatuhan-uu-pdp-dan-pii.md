### File: NFR-KPTP-001-KEAMANAN/NFR-KPTP-001-S3-kepatuhan-uu-pdp-dan-pii.md

# NFR-KPTP-001-S3 — Kepatuhan UU PDP dan Perlindungan Data Pribadi

**Status:** WAJIB (UU 27/2022 dan BR-04 tercantum di SRS); kebijakan privasi operasional MENUNGGU DATA (Q-10)

## Deskripsi Spesifikasi
- Data pribadi penerima manfaat **tidak ditampilkan** kepada publik tanpa dasar dan otorisasi (BR-04, NFR-S5).
- Data dikumpulkan **seminimal mungkin** (prinsip minimisasi, FR-006).
- Data pemasukan yang menyebut donatur: **nama donatur tidak tampil publik** kecuali donatur menyetujui (AS-12).
- Bukti transaksi asli **tidak** ditampilkan publik; hanya versi disamarkan yang disetujui (AS-11). Nomor rekening dan identitas pada bukti publik wajib tersamarkan (FR-011).
- Pengembangan dan pengujian **hanya memakai data sintetis** sampai kebijakan privasi ditetapkan (DC-06).
- Sistem menampilkan pemberitahuan kebijakan privasi kepada pengguna publik dan pengunggah data (NFR-S6).
- *Usulan prompt, belum ada di SRS:* agregasi per golongan **8 asnaf** dan pengelompokan **kode wilayah administrasi Kemendagri**. Perlu dikonfirmasi apakah tingkat agregasi tersebut dibutuhkan dan berada pada sumber data mana.

## Metrik / Kriteria Penerimaan
| Parameter | Target | Sumber |
|---|---|---|
| Field PII (nama, inisial, alamat rinci, nomor rekening) pada respons API/halaman publik | 0 field | NFR-S5, BR-04 |
| Data non-sintetis pada lingkungan uji | 0 record | DC-06 |
| Nama donatur tampil tanpa persetujuan | 0 | AS-12 |
| Tampilan wilayah publik | tingkat umum, bukan alamat rinci | FR-006 |

## Referensi SRS/FR
NFR-S5, NFR-S6, BR-04, DC-06, STD-02, AS-11, AS-12, FR-006, FR-011, FR-010

## Skenario Pengujian
1. **Uji tampilan publik:** cari nama penerima "PM-001 (sintetis)" dengan inisial "S.A." pada seluruh halaman publik → tidak ditemukan.
2. **Uji bukti:** buka bukti dengan nomor rekening "1234567890 (sintetis)" dari sisi publik → nomor tersamarkan.
3. **Tinjauan data:** pastikan tidak ada berkas non-sintetis di repositori dan lingkungan uji.
