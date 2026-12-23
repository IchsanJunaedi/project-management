# User Story — FR-K08-07: Pencatatan, Penelusuran, dan Penyelesaian Selisih Kas

## User Story
Sebagai **Bagian Keuangan BMTZ** atau **Koordinator Booth**,  
saya ingin **mencatat tiket selisih kas, memperbarui status penelusuran secara bertahap, serta mengisi kronologi dan keterangan penyelesaian tertulis**,  
sehingga **setiap perbedaan uang tunai fisik atau setoran bank terlacak jelas sampai tuntas tanpa menghapus catatan selisih maupun jejak perubahannya**.

## Acceptance Criteria
- [ ] **TC-07-01 (Pencatatan Selisih):** Ketika terjadi selisih uang tunai fisik terhadap ringkasan sesi booth (`T-03`) atau setoran bank terhadap mutasi rekening (`T-07`), tiket selisih kas tersimpan dengan status awal `TERBUKA` beserta ID referensi dan nominal selisih (data sintetis).
- [ ] **TC-07-02 (Penelusuran Bertahap):** Pengguna berwenang dapat memperbarui status selisih (`TERBUKA` -> `DALAM_PENELUSURAN` -> `SELESAI`) dan menambahkan catatan kronologi penelusuran (`T-09`, `T-10`).
- [ ] **TC-07-03 (Wajib Keterangan Penyelesaian):** Sistem menolak penyimpanan status `SELESAI` (`T-11`) apabila keterangan penyelesaian tertulis masih kosong, dan menampilkan pesan validasi dalam bahasa Indonesia.
- [ ] **TC-07-04 (Larangan Hapus Data):** Tiket selisih kas dan riwayat catatannya tidak dapat dihapus secara permanen dari fitur/antarmuka.
- [ ] **TC-07-05 (Otorisasi Peran / RBAC):** Akses pembaruan dan penyelesaian selisih kas dibatasi sesuai hak akses peran (RBAC) dan menolak akses tidak sah.