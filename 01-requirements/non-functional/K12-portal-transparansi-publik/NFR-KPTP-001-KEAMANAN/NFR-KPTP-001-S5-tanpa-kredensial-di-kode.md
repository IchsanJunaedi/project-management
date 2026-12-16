### File: NFR-KPTP-001-KEAMANAN/NFR-KPTP-001-S5-tanpa-kredensial-di-kode.md

# NFR-KPTP-001-S5 — Pengelolaan Rahasia dan Transmisi Terenkripsi

**Status:** WAJIB untuk HTTPS (IF-08, NFR-S1). Mekanisme penyimpanan rahasia (`.env`, pengelola rahasia) USULAN pada tahap perancangan.

## Deskripsi Spesifikasi
- **Seluruh** komunikasi peramban–server menggunakan HTTPS/TLS (NFR-S1, IF-08). Usulan tim: TLS 1.2 minimum, TLS 1.3 diutamakan.
- Kredensial, kunci API, dan rahasia klien tidak boleh ditulis di kode sumber atau repositori.
- Berkas konfigurasi lokal berisi rahasia dimasukkan ke `.gitignore`; repositori hanya menyimpan contoh (`.env.example`) tanpa nilai nyata.
- Basis data hanya dapat diakses oleh layanan subsistem, tidak langsung oleh pengguna.
- Kata sandi (bila ada di modul M1) disimpan dalam bentuk hash kuat dengan salt (NFR-S2 SRS); subsistem ini tidak menyimpan kata sandi.

## Metrik / Kriteria Penerimaan
| Parameter | Target | Sumber |
|---|---|---|
| Rahasia terdeteksi pada pemindaian repositori | 0 temuan | Usulan tim |
| Permintaan HTTP non-TLS yang diterima | 0 (dialihkan ke HTTPS) | NFR-S1 |
| Versi TLS minimum | 1.2 | Usulan tim |

## Referensi SRS/FR
NFR-S1, NFR-S2 (SRS), IF-08, DC-07

## Skenario Pengujian
1. **I:** Tinjau riwayat repositori dengan pemindai rahasia → tidak ada kredensial.
2. **T:** Akses halaman melalui HTTP → dialihkan ke HTTPS.
3. **I:** Pastikan `.env` tercantum di `.gitignore` dan hanya `.env.example` yang ada di repositori.
