# NFR-S6: Perlindungan Data Survei di Perangkat

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S6` |
| Kelompok | `NFR-VKPM-001` (Keamanan & Privasi) |
| Kategori | Keamanan & Privasi |
| Prioritas | Must |
| Status | `USULAN` |
| Aturan Bisnis Terkait | - |
| FR Terkait | `FR-VKPM-03`, `FR-VKPM-11` |
| Standar Acuan | STD-01, STD-02 |
| Metode Verifikasi | I, T |

## Deskripsi Kebutuhan
Data survei dan foto yang tersimpan di perangkat tidak dapat dibuka tanpa login, dan dihapus setelah server mengonfirmasi penerimaan. Perangkat yang sedang luring baru mengetahui penonaktifan akun saat terhubung kembali, sehingga akses luring perlu dibatasi waktunya.

## Ukuran / Kriteria Terukur
Data lokal terenkripsi; akses luring terkunci setelah 24 jam tanpa verifikasi ke server (usulan); 0 salinan lokal tersisa setelah status "Terkirim".
