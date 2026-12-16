### File: NFR-KPTP-006-KEGUNAAN-DAN-KOMPATIBILITAS/NFR-KPTP-006-U1-desain-responsif-dan-metadata-waktu.md

# NFR-KPTP-006-U1 — Kegunaan, Desain Responsif, dan Metadata Waktu

**Status:** Bahasa Indonesia, responsif, dan tanpa pelatihan: SRS (NFR-U1, IF-01, NFR-S7). Lebar layar 360 px dan metadata tanggal: usulan prompt.

## Deskripsi Spesifikasi
- Antarmuka berbahasa Indonesia dengan istilah yang konsisten (saldo, pemasukan, pengeluaran, laporan).
- Pengguna baru dapat melihat saldo dan laporan **tanpa pelatihan** (NFR-U1 SRS).
- Tampilan responsif dari layar ponsel (usulan: ≥ 360 px) hingga desktop (IF-02).
- Halaman publik dan berkas PDF laporan menampilkan **tanggal penyusunan** dan **waktu pembaruan terakhir** (FR-010 mewajibkan waktu pembaruan terakhir pada dashboard; tanggal penyusunan pada PDF adalah usulan prompt).

## Metrik / Kriteria Penerimaan
| Parameter | Target | Sumber |
|---|---|---|
| Responden uji kegunaan yang mampu melihat saldo dan laporan | minimal 5 responden, tanpa pelatihan | NFR-U1 SRS |
| Lebar tampilan tanpa scroll horizontal | ≥ 360 px | Usulan prompt |
| Waktu pembaruan terakhir pada dashboard | tampil 100% | FR-010 |
| Tanggal penyusunan pada PDF | tampil 100% | Usulan prompt |

## Referensi SRS/FR
NFR-U1, IF-01, IF-02, FR-010, FR-011, FR-012

## Skenario Pengujian
1. **Uji kegunaan:** 5 responden tanpa pelatihan menemukan saldo program dan laporan terbaru.
2. **D:** Buka dashboard pada lebar 360 px dan desktop; tidak ada elemen terpotong.
3. **I:** Pastikan setiap PDF memuat tanggal penyusunan dan waktu pembaruan terakhir.
