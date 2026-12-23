# NFR-S2: Enkripsi Data Pribadi saat Transit dan Disimpan

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S2` |
| Kelompok | `NFR-VKPM-001` (Keamanan & Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| Status | `USULAN BARU` |
| Aturan Bisnis Terkait | - |
| FR Terkait | `FR-VKPM-02`, `FR-VKPM-03`, `FR-VKPM-12` |
| Standar Acuan | STD-01, STD-02 |
| Metode Verifikasi | I, T |

## Deskripsi Kebutuhan
Data pribadi penerima manfaat (profil, hasil survei, foto, penilaian, keputusan, keberatan) dienkripsi saat dikirim dan saat disimpan, termasuk yang tersimpan sementara di perangkat pendamping.

## Ukuran / Kriteria Terukur
TLS 1.2 atau lebih baru untuk seluruh komunikasi; AES-256 untuk basis data, berkas foto, cadangan, dan data lokal.
