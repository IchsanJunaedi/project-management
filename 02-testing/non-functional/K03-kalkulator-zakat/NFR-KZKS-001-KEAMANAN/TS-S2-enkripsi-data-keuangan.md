# TS-S2: Pengujian Enkripsi Data Keuangan saat Transit dan Disimpan

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-S2` |
| NFR Terkait | `NFR-S2` ([NFR-S2-enkripsi-data-keuangan.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-001-KEAMANAN/NFR-S2-enkripsi-data-keuangan.md)) |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Metode Verifikasi | I, T (Inspeksi & Uji) |
| Alat Bantu | `curl` / `openssl s_client`, inspeksi konfigurasi DB/storage |

## Langkah Pengujian
1. Uji handshake server dengan protokol TLS 1.0/1.1 dan TLS 1.2/1.3.
2. Periksa konfigurasi enkripsi *at-rest* pada basis data/kolom riwayat perhitungan.

## Kriteria Lulus (Pass Criteria)
Koneksi TLS < 1.2 ditolak; seluruh koneksi aktif memakai TLS 1.2+; data riwayat *at-rest* terenkripsi AES-256.
