### File: NFR-KPTP-001-KEAMANAN/NFR-KPTP-001-S4-mitigasi-owasp-top10.md

# NFR-KPTP-001-S4 — Mitigasi Serangan Umum (OWASP Top 10)

**Status:** WAJIB untuk ancaman yang disebut SRS (injeksi SQL, XSS, CSRF); teknik implementasi bergantung pada stack yang belum ditetapkan (DC-07)

## Deskripsi Spesifikasi
- Sistem terlindung dari **injeksi SQL**: seluruh akses basis data memakai parameter terikat (*parameterized query*) atau lapisan ORM/repository yang setara.
- Sistem terlindung dari **XSS**: keluaran data pengguna (termasuk isi pengaduan, catatan, dan nama program) di-*escape* secara otomatis oleh mesin templat.
- Sistem terlindung dari **CSRF** pada seluruh formulir dan aksi perubahan data internal.
- Unggahan bukti dibatasi: PDF, JPG, PNG; maksimal 5 MB per berkas dan 5 berkas per transaksi (AS-02).
- Sesi dan kontrol akses mengikuti NFR-S3 dan NFR-S4 SRS.
- Kebutuhan tambahan OWASP Top 10 (misalnya *security misconfiguration*, *vulnerable components*) dinilai pada tahap perancangan.

## Metrik / Kriteria Penerimaan
| Parameter | Target | Sumber |
|---|---|---|
| Kerentanan injeksi SQL pada uji keamanan dasar | 0 temuan | NFR-S4 |
| Skrip tersimpan yang dieksekusi pada halaman publik | 0 kasus | NFR-S4 |
| Permintaan ubah data tanpa token CSRF yang diterima | 0 | NFR-S4 |
| Berkas unggahan di luar format atau >5 MB yang diterima | 0 | AS-02, FR-002 |

## Referensi SRS/FR
NFR-S4, AS-02, FR-002, FR-003, FR-005, FR-013

## Skenario Pengujian
1. **Uji injeksi:** masukkan `' OR '1'='1` pada kolom pencarian laporan → hasil tidak berubah dan tidak ada galat basis data yang bocor.
2. **Uji XSS:** simpan keterangan `<script>` pada transaksi, lalu buka halaman riwayat publik → teks ditampilkan sebagai teks biasa.
3. **Uji CSRF:** kirim permintaan ubah data tanpa token → ditolak.
