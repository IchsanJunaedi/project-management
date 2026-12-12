# NFR-S6: Bebas Kredensial pada Kode dan Riwayat Repository

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S6` |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| Status | `USULAN` |
| Business Requirement | `BR-02` |
| FR Terkait | `Seluruh repository kode` |
| Standar Acuan | STD-04 (OWASP Top 10) |
| Metode Verifikasi | I (Inspeksi) |

## Deskripsi Kebutuhan
Tidak ada kata sandi, kunci rahasia, atau kredensial yang tersimpan di kode sumber maupun riwayat commit repository.

## Ukuran / Kriteria Terukur
Pemindai rahasia (*secret scanner*) pada pipeline CI/CD lulus dengan 0 temuan.
