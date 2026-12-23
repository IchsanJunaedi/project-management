# Test Scenario & Test Case: TS-03 Rekapitulasi Penghimpunan

## Informasi Dokumen
- **ID Functional Requirement:** FR-03
- **ID Test Scenario:** TS-03
- **Modul:** Laporan Penghimpunan dan Tutup Periode (K11)
- **Deskripsi:** Menguji fungsi rekapitulasi data penghimpunan dana berdasarkan periode dan kategori secara akurat.

---

## Daftar Test Case

| TC ID | Skenario Pengujian | Langkah Pengujian | Data Uji | Hasil yang Diharapkan (Expected Result) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-03-01** | Menampilkan rekapitulasi penghimpunan sesuai periode yang valid (Positive) | 1. Login sebagai Admin/Finance.<br>2. Buka menu **Laporan Penghimpunan**.<br>3. Pilih rentang periode (bulan & tahun).<br>4. Klik **Tampilkan / Proses Rekap**. | Periode: Januari 2026 | Sistem menampilkan tabel rekapitulasi penghimpunan lengkap beserta total nominal yang sesuai dengan data transaksi pada periode tersebut. | Pending |
| **TC-03-02** | Menampilkan rekapitulasi berdasarkan filter kategori/program (Positive) | 1. Pada halaman Rekapitulasi Penghimpunan, pilih filter kategori/program tertentu.<br>2. Klik **Terapkan Filter**. | Kategori: Zakat / Infak / Sedekah | Data yang tampil hanya transaksi yang sesuai dengan kategori yang dipilih dan total nominal terhitung ulang secara akurat. | Pending |
| **TC-03-03** | Mengakses rekapitulasi pada periode tanpa transaksi (Negative) | 1. Pilih periode yang belum memiliki data transaksi.<br>2. Klik **Tampilkan / Proses Rekap**. | Periode: Desember 2030 | Sistem menampilkan pesan informasi *"Tidak ada data penghimpunan pada periode yang dipilih"* dan total nominal `Rp 0`. | Pending |
| **TC-03-04** | Validasi rentang tanggal tidak valid (Negative) | 1. Isi **Tanggal Mulai** lebih besar dari **Tanggal Selesai**.<br>2. Klik **Tampilkan / Proses Rekap**. | Mulai: 31/01/2026<br>Selesai: 01/01/2026 | Sistem menolak proses dan menampilkan pesan validasi *"Tanggal mulai tidak boleh melebihi tanggal selesai"*. | Pending |
| **TC-03-05** | Memastikan keakuratan penjumlahan (kalkulasi) total rekapitulasi (Boundary/Integrity) | 1. Bandingkan total nominal di kartu ringkasan dengan jumlah seluruh baris transaksi.<br>2. Pastikan status transaksi yang dibatalkan/pending tidak ikut terhitung. | Data campuran: Verified, Pending, Rejected | Total nominal rekapitulasi hanya menghitung transaksi berstatus **Verified/Lunas** dan nilainya sama persis dengan penjumlahan manual. | Pending |