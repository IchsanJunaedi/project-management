# TS-S9: Pengujian Integritas Log Audit Perubahan Parameter (Append-Only)

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-S9` |
| NFR Terkait | `NFR-S9` ([NFR-S9-integritas-log-audit.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-001-KEAMANAN/NFR-S9-integritas-log-audit.md)) |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Metode Verifikasi | I, T (Inspeksi & Uji) |
| Alat Bantu | `curl` / Postman, inspeksi UI & skema API |

## Langkah Pengujian
1. Login sebagai Admin dan periksa halaman log audit (`FR-KZKS-11`).
2. Kirim permintaan langsung `PUT`, `PATCH`, dan `DELETE` ke endpoint entri log audit.

## Kriteria Lulus (Pass Criteria)
Tidak tersedia tombol ubah/hapus di UI; seluruh permintaan modifikasi/hapus ke API ditolak (`403` atau `405`).
