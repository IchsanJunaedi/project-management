# NFR-S9: Validasi di Server, Pemeriksaan Unggahan, dan Kredensial

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S9` |
| Kelompok | `NFR-VKPM-001` (Keamanan & Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| Status | `USULAN BARU` |
| Aturan Bisnis Terkait | - |
| FR Terkait | `FR-VKPM-01`, `FR-VKPM-02`, `FR-VKPM-03`, `FR-VKPM-04`, `FR-VKPM-05`, `FR-VKPM-06`, `FR-VKPM-07`, `FR-VKPM-08`, `FR-VKPM-09` |
| Standar Acuan | STD-02 |
| Metode Verifikasi | I, T |

## Deskripsi Kebutuhan
Seluruh aturan isian diperiksa ulang di server, berkas foto diperiksa isinya, dan tidak ada kredensial di repository.

## Ukuran / Kriteria Terukur
Permintaan langsung dengan isian tidak valid ditolak; hanya JPG/PNG (dicek dari isi berkas) maksimal 5 MB dan 5 foto; pemindai rahasia 0 temuan; proteksi CSRF pada aksi ubah data.
