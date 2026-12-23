# Test Scenario & Test Case: TS-05 Tutup Periode Bulanan

## Informasi Dokumen
- **ID Functional Requirement:** FR-05
- **ID Test Scenario:** TS-05
- **Modul:** Laporan Penghimpunan dan Tutup Periode (K11)
- **Deskripsi:** Menguji eksekusi penutupan periode bulanan, penguncian data transaksi, dan pencatatan riwayat tutup periode.

---

## Daftar Test Case

| TC ID | Skenario Pengujian | Langkah Pengujian | Data Uji | Hasil yang Diharapkan (Expected Result) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-05-01** | Eksekusi tutup periode bulanan berhasil (Positive) | 1. Setelah validasi dinyatakan **Valid** (TS-04), klik **Tutup Periode**.<br>2. Isi catatan penutupan (opsional/wajib sesuai form).<br>3. Klik **Konfirmasi Tutup Periode**. | Periode: Januari 2026<br>Catatan: "Tutup buku selesai" | Status periode berubah menjadi **Closed**, waktu & nama user penutup tercatat di log/riwayat, dan muncul notifikasi berhasil. | Pending |
| **TC-05-02** | Penguncian data transaksi setelah periode ditutup (Security/Integrity) | 1. Coba tambah, ubah (edit), atau hapus transaksi pada periode yang sudah berstatus **Closed**. | Transaksi tanggal 15/01/2026 | Sistem menolak aksi tersebut dan menampilkan pesan *"Periode sudah ditutup, data tidak dapat diubah"*. | Pending |
| **TC-05-03** | Mencegah tutup periode tanpa melalui tahap validasi (Negative) | 1. Pilih periode yang belum lolos validasi.<br>2. Coba akses/klik aksi **Tutup Periode**. | Status validasi: Belum Valid | Tombol **Tutup Periode** tidak aktif (disabled) atau sistem menampilkan pesan wajib menyelesaikan validasi terlebih dahulu. | Pending |
| **TC-05-04** | Pembatalan pada dialog konfirmasi tutup periode (Negative/Cancel) | 1. Klik tombol **Tutup Periode**.<br>2. Saat popup konfirmasi muncul, klik **Batal / Cancel**. | Periode: Januari 2026 | Popup tertutup, status periode tetap **Open**, dan tidak ada perubahan data maupun log tutup periode. | Pending |