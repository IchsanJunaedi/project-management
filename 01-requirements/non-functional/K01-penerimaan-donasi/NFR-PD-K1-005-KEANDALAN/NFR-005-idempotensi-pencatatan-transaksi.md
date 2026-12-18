# NFR-005: Idempotensi Pencatatan Transaksi

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-005` |
| Kelompok | `NFR-PD-K1-005 (Keandalan)` |
| Kategori | Reliability/Integrity — idempotensi |
| Prioritas | `TBD` |
| Status | `DRAF` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-003–005, FR-018` |
| Standar Acuan | `ISO/IEC 25010` |
| Metode Verifikasi | T (Test), I (Inspection) |

## Deskripsi Kebutuhan
Permintaan pencatatan dengan *idempotency key* dan *payload* yang sama tidak boleh membuat catatan kedua dan harus mengembalikan hasil yang konsisten. Penggunaan *key* yang sama dengan *payload* berbeda harus ditolak sebagai konflik. Tidak boleh ada catatan parsial yang dinyatakan berhasil.

## Ukuran / Kriteria Terukur
- Permintaan berulang dengan *key* dan *payload* identik menghasilkan 0 duplikasi transaksi dan mengembalikan respons yang konsisten.
- Permintaan dengan *key* sama tetapi *payload* berbeda ditolak sebagai konflik (misalnya status konflik pada kontrak API).
- Transaksi yang gagal di tengah pemrosesan tidak menghasilkan catatan parsial berstatus berhasil.
- Masa berlaku *idempotency key* ditetapkan dalam kontrak API: `TBD` (bagian dari kontrak API / `D-NFR-11`).

## Konsekuensi Teknis
- Pencatatan *idempotency key* beserta *hash*/ringkasan *payload* dan hasil respons harus diproses secara atomik bersama penyimpanan transaksi di basis data (menggunakan transaksi basis data dan *unique constraint*) untuk mencegah *race condition* saat *replay* bersamaan.
- Kontrak API perlu mendefinisikan format *header*/*field* kunci idempotensi, masa berlaku penyimpanan *key* (`TBD`), serta kode status penolakan konflik.

## Metode Verifikasi
- **Test (`T`):** Uji otomatis skenario permintaan baru (sukses), *retry* identik, *replay* bersamaan (*concurrent replay*), dan *payload* konflik dengan *key* yang sama, serta verifikasi tidak adanya catatan parsial saat kegagalan.
- **Inspection (`I`):** Pemeriksaan penetapan masa berlaku *idempotency key* pada dokumen kontrak API (`TBD`).
