# NFR-M1: Perubahan Parameter Syariah Tanpa Ubah Kode atau Redeploy

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-M1` |
| Kelompok | `NFR-KZKS-006 (Pemeliharaan dan Observabilitas)` |
| Kategori | Pemeliharaan |
| Prioritas | Must |
| Status | `DRAF` |
| Business Requirement | `BR-04` |
| FR Terkait | `FR-KZKS-03` |
| Standar Acuan | DC-02 |
| Metode Verifikasi | T (Uji) |

## Deskripsi Kebutuhan
Parameter syariah (harga emas, nisab, tarif) disimpan di basis data sehingga dapat diperbarui Admin tanpa mengubah kode.

## Ukuran / Kriteria Terukur
Perubahan parameter oleh Admin berlaku langsung pada perhitungan baru tanpa proses *deploy* ulang.
