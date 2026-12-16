### File: NFR-KPTP-002-PERFORMA/NFR-KPTP-002-P3-profiling-data-dan-bandwidth.md

# NFR-KPTP-002-P3 — Profiling Ukuran Data dan Bandwidth

**Status:** USULAN prompt; belum ada di SRS. Angka diukur setelah halaman dirancang.

## Deskripsi Spesifikasi
- Ukuran respons HTML dashboard publik diukur per halaman dan dijaga tetap ringan agar dapat dibuka di koneksi seluler.
- Ukuran berkas PDF laporan diukur per laporan; laporan berisi grafik tidak boleh melampaui batas yang disepakati.
- Batas unggahan bukti: 5 MB per berkas (AS-02) dan maksimal 5 berkas per transaksi.
- Bandwidth per sesi pengguna publik diprofil pada skenario penjelajahan tipikal (dashboard → filter → riwayat).

## Metrik / Kriteria Penerimaan
| Parameter | Target | Status |
|---|---|---|
| Ukuran unggahan bukti per berkas | ≤ 5 MB | AS-02 (usulan) |
| Ukuran berkas PDF laporan | MENUNGGU DATA | — |
| Ukuran HTML dashboard publik (tanpa gambar) | MENUNGGU DATA | — |

## Referensi SRS/FR
AS-02, FR-002, FR-003, FR-005, FR-011, FR-012

## Skenario Pengujian
1. **Profiling:** ukur total byte pada tiga skenario penjelajahan publik menggunakan alat pengembang peramban.
2. **Uji unggah:** berkas 5,1 MB ditolak; berkas 5 MB diterima.
