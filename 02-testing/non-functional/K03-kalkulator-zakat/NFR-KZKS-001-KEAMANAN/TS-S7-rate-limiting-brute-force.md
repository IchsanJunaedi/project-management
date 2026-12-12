# TS-S7: Pengujian Perlindungan Brute-Force dan Pembatasan Laju (Rate Limiting)

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-S7` |
| NFR Terkait | `NFR-S7` ([NFR-S7-rate-limiting-brute-force.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-001-KEAMANAN/NFR-S7-rate-limiting-brute-force.md)) |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Metode Verifikasi | T (Uji) |
| Alat Bantu | `curl` / skrip otomasi pengujian laju |

## Langkah Pengujian
1. Kirim 6 percobaan login gagal beruntun dalam 1 menit.
2. Kirim *burst request* melebihi ambang batas ke endpoint API kalkulator.

## Kriteria Lulus (Pass Criteria)
Percobaan login ke-6 ditolak/diblokir sementara; *burst* API berlebih mengembalikan HTTP `429 Too Many Requests`.
