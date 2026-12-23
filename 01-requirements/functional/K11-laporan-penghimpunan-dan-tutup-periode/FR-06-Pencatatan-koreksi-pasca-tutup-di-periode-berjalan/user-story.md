# User Story — FR-06: Pencatatan Koreksi Pasca-Tutup di Periode Berjalan

## Informasi Fitur

* **Kode Fitur:** FR-06
* **Judul Modul:** Laporan dan Penghimpunan Tutup Periode
* **Aktor Utama:** Staf Keuangan

## Kisah Pengguna (User Story)

> Sebagai **Staf Keuangan**, saya ingin mencatat jurnal koreksi atau penyesuaian atas transaksi pada periode yang telah ditutup (*Closed*) ke dalam periode berjalan (*Open*) dengan menyertakan referensi transaksi asal dan alasan koreksi, sehingga integritas histori laporan tutup buku sebelumnya tetap terjaga tanpa mengubah angka laporan yang telah disahkan.

## Skenario Penggunaan

1. **Skenario Normal (Berhasil Mencatat Koreksi Pasca-Tutup):**

   * Staf Keuangan menemukan kekeliruan pencatatan nominal atau pos dana pada transaksi di periode yang sudah ditutup (*Closed*).
   * Staf membuka menu **Koreksi Pasca-Tutup**, memilih periode lampau berstatus *Closed*, dan memilih ID transaksi asal yang akan dikoreksi.
   * Sistem mengunci transaksi asal agar tidak dapat diedit/dihapus langsung (*immutable*) dan menetapkan tanggal buku jurnal koreksi secara otomatis pada **periode berjalan (*Open*)**.
   * Staf menginput rincian jurnal penyesuaian (Debit & Kredit) beserta alasan koreksi yang jelas, lalu menekan tombol **Simpan Jurnal Koreksi**.
   * Sistem memvalidasi keseimbangan Debit-Kredit, menyimpan jurnal penyesuaian pada periode berjalan, dan mencatat aktivitas ke Jejak Audit (FR-08).

2. **Skenario Alternatif (Alasan Kosong / Jurnal Tidak Seimbang):**

   * Staf Keuangan mencoba menyimpan jurnal koreksi tanpa mengisi alasan yang memadai (`< 15` karakter) atau total Debit penyesuaian tidak sama dengan total Kredit penyesuaian.
   * Sistem menolak penyimpanan data dan menampilkan pesan validasi spesifik.

## Kriteria Penerimaan (Acceptance Criteria)

* \[ \] Transaksi pada periode berstatus **CLOSED** terkunci penuh dari operasi edit maupun hapus langsung.
* \[ \] Setiap jurnal koreksi pasca-tutup otomatis tercatat pada tanggal pembukuan **periode berjalan (OPEN)** dengan tautan referensi ke ID transaksi dan periode asal.
* \[ \] Sistem mewajibkan pengisian alasan koreksi (minimal 15 karakter) serta memastikan `Total Debit Penyesuaian == Total Kredit Penyesuaian`.
* \[ \] Setiap pencatatan koreksi pasca-tutup otomatis terekam dalam Jejak Audit (FR-08) beserta rincian aktor dan nilai penyesuaian.