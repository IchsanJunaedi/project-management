### File: NFR-KPTP-002-PERFORMA/NFR-KPTP-002-P1-response-time-fitur-kritis.md

# NFR-KPTP-002-P1 — Waktu Respons Fitur Kritis

**Status:** Dashboard publik dan pencarian/filter: USULAN SRS (ukuran sudah ditetapkan). Fitur lain: USULAN prompt, belum ada di SRS.

## Deskripsi Spesifikasi
Waktu respons diukur sebagai persentil ke-95 (p95) pada koneksi normal.

| Fitur | Target | Status |
|---|---|---|
| Dashboard transparansi publik (100 pengguna bersamaan) | ≤ 3 detik | NFR-P1 SRS |
| Pencarian dan filter laporan | ≤ 3 detik | NFR-P2 SRS |
| Pembuatan draf laporan satu periode | ≤ 10 detik | NFR-P2 SRS |
| Publikasi laporan tampil di dashboard | ≤ 1 menit setelah publikasi | FR-009 AC2, AS-13 |
| Ekspor PDF laporan | MENUNGGU DATA | Usulan prompt |
| Login OAuth2 dan aksi persetujuan | MENUNGGU DATA (bergantung M1) | Usulan prompt |

Angka yang berstatus MENUNGGU DATA tidak boleh dianggap sebagai komitmen sebelum disepakati (AS-07).

## Metrik / Kriteria Penerimaan
Lulus bila p95 pada uji beban memenuhi target di atas.

## Referensi SRS/FR
NFR-P1, NFR-P2, AS-07, AS-13, FR-008, FR-009, FR-010, FR-012

## Skenario Pengujian
1. **Uji beban:** 100 pengguna bersamaan membuka dashboard publik → p95 ≤ 3 detik.
2. **Uji kinerja:** filter periode dan program pada data volume uji → hasil ≤ 3 detik.
3. **Uji kinerja:** buat draf satu periode berisi transaksi uji → ≤ 10 detik.
