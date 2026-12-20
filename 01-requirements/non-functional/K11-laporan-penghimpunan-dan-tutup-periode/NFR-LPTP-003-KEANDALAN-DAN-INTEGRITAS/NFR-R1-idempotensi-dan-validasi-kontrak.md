# NFR-R1: Idempotensi Tarik Ulang, Ekspor Jurnal, dan Validasi Kontrak

| *Atribut* | *Keterangan* |
| ----- | ----- |
| ID Kebutuhan | NFR-R1 |
| Kelompok | NFR-LPTP-003 (Keandalan dan Integritas Data) |
| Kategori | Keandalan |
| Prioritas | Must |
| FR Terkait | FR-01, FR-07 |
| Standar Acuan | - |
| Metode Verifikasi | T (Pengujian) |

## Deskripsi Kebutuhan
Sistem wajib mencegah pengiriman ganda (*double submit*) saat tarik ulang data sumber, memvalidasi kontrak respons API sumber hulu (skema, versi, *timestamp* ISO 8601), serta mencegah duplikasi ekspor jurnal Balaka pada batch yang sudah berstatus `EXPORTED`.

## Ukuran / Kriteria Terukur
Aksi tarik ulang diblokir saat proses masih berjalan; respons hulu tidak valid otomatis ditandai `ISSUE`; upaya ekspor ulang batch `EXPORTED` tanpa konfirmasi eksplisit (`confirm_reexport = true`) ditolak dengan respons HTTP 409 Conflict.