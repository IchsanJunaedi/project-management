# User Story — FR-K08-08: Jejak Audit (Audit Trail) Permanen dan Ringkasan Rekonsiliasi

## User Story
Sebagai **Bagian Keuangan**, **Pimpinan**, atau **Auditor Internal**,  
saya ingin **melihat jejak audit permanen yang tidak dapat diubah (append-only), menelusuri riwayat aktivitas pengguna, serta memantau ringkasan/laporan rekonsiliasi kas**,  
sehingga **seluruh perubahan status, proses pencocokan, dan penyelesaian selisih kas dapat diaudit dan direkap secara akurat**.

## Acceptance Criteria
- [ ] **TC-08-01 (Append-Only Log):** Setiap tindakan penting (serah terima, pencocokan mutasi, dan perubahan status selisih `T-12`) otomatis mencatat entri log baru beserta pelaku dan waktu tanpa menimpa log lama.
- [ ] **TC-08-02 (Immutability / Larangan Ubah & Hapus):** Log audit tidak menyediakan operasi ubah (`UPDATE`) maupun hapus (`DELETE`) dan menolak akses tidak sah (`RBAC`).
- [ ] **TC-08-03 (Filter & Pencarian Riwayat):** Pengguna dapat menyaring/mencari riwayat aktivitas berdasarkan tanggal, aktor, jenis aktivitas, atau ID referensi.
- [ ] **TC-08-04 (Ringkasan Rekonsiliasi):** Sistem menyajikan ringkasan/laporan rekonsiliasi yang menampilkan total kas sesi booth, total kas fisik diterima, total setoran bank, status rekonsiliasi mutasi, serta status tiket selisih kas.