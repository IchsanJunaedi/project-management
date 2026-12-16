# NFR-A2: Konsistensi Atomik Parameter dan Versi Rumus

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-A2` |
| Kelompok | `NFR-KZKS-004 (Akurasi dan Integritas Perhitungan)` |
| Kategori | Integritas Data |
| Prioritas | Must |
| Status | `USULAN BARU` |
| Business Requirement | `BR-02, BR-04` |
| FR Terkait | `FR-KZKS-01, FR-KZKS-02, FR-KZKS-03, FR-KZKS-12` |
| Standar Acuan | DC-01 |
| Metode Verifikasi | T (Uji) |

## Deskripsi Kebutuhan
Satu transaksi perhitungan harus menggunakan pasangan parameter syariah dan versi rumus yang aktif pada satu *snapshot* waktu yang sama.

## Ukuran / Kriteria Terukur
Tidak terjadi pencampuran parameter lama dan baru saat Admin memperbarui parameter (`FR-KZKS-03`) bersamaan dengan perhitungan berjalan.
