# Test Scenario & Test Case: TS-04 Validasi Tutup Periode

## Informasi Dokumen
- **ID Functional Requirement:** FR-04
- **ID Test Scenario:** TS-04
- **Modul:** Laporan Penghimpunan dan Tutup Periode (K11)
- **Deskripsi:** Menguji proses validasi kelayakan dan kelengkapan data sebelum periode bulanan dapat ditutup.

---

## Daftar Test Case

| TC ID | Skenario Pengujian | Langkah Pengujian | Data Uji | Hasil yang Diharapkan (Expected Result) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-04-01** | Validasi tutup periode saat seluruh data lengkap dan terverifikasi (Positive) | 1. Login sebagai Finance/Manager.<br>2. Buka menu **Tutup Periode**.<br>3. Pilih periode yang seluruh transaksinya sudah *Verified*.<br>4. Klik **Validasi Data**. | Periode: Januari 2026 (0 pending, 0 selisih) | Sistem menampilkan status **Siap Ditutup (Valid)** dan mengaktifkan tombol **Lanjutkan Tutup Periode**. | Pending |
| **TC-04-02** | Validasi gagal karena masih ada transaksi berstatus Pending (Negative) | 1. Pilih periode yang masih memiliki transaksi berstatus *Pending*.<br>2. Klik **Validasi Data**. | Periode dengan 2 transaksi *Pending* | Sistem menampilkan peringatan bahwa masih ada transaksi yang belum diverifikasi beserta daftar/jumlahnya, dan tombol **Tutup Periode** tetap nonaktif. | Pending |
| **TC-04-03** | Validasi gagal karena ditemukan selisih rekonsiliasi saldo (Negative) | 1. Pilih periode dengan total mutasi/penghimpunan yang tidak cocok (ada selisih).<br>2. Klik **Validasi Data**. | Selisih nominal: Rp 50.000 | Sistem menandai validasi **Gagal**, menampilkan detail selisih, dan memblokir proses tutup periode. | Pending |
| **TC-04-04** | Validasi pada periode yang sudah berstatus Closed (Negative) | 1. Pilih periode yang sebelumnya sudah pernah ditutup.<br>2. Klik **Validasi Data**. | Status periode: Closed | Sistem menampilkan informasi *"Periode ini sudah ditutup"* dan tidak mengizinkan validasi ulang. | Pending |