# NFR-S8: Keamanan API Antarsistem

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S8` |
| Kelompok | `NFR-VKPM-001` (Keamanan & Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| Status | `DRAF` |
| Aturan Bisnis Terkait | - |
| FR Terkait | `FR-VKPM-12` |
| Standar Acuan | STD-02 |
| Metode Verifikasi | T |

## Deskripsi Kebutuhan
API untuk Kelompok 9 dan 12 hanya menerima kredensial sah sesuai hak masing-masing. Hasil survei dan foto tidak dibuka lewat API.

## Ukuran / Kriteria Terukur
Kredensial tidak sah ditolak 401/403; respons rekap Kelompok 12 tidak memuat nama, NIK, alamat, foto, atau identitas lain.
