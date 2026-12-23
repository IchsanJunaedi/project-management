# User Story — FR-07: Penyusunan Laporan & Ekspor Data Siap Jurnal Balaka

## Informasi Fitur

* **Kode Fitur:** FR-07
* **Judul Modul:** Laporan dan Penghimpunan Tutup Periode
* **Aktor Utama:** Staf Keuangan, Staf Pelaporan, & Pimpinan

## Kisah Pengguna (User Story)

> Sebagai **Staf Keuangan / Pelaporan**, saya ingin menyusun dan mengunduh laporan tutup periode (untuk Pimpinan dan Pengawas/BAZNAS) serta mengekspor data penghimpunan siap jurnal ke format sistem akuntansi **Balaka**, sehingga pelaporan manajerial, kepatuhan syariah, dan integrasi jurnal akuntansi berjalan akurat dan bebas selisih.

## Skenario Penggunaan

1. **Skenario Normal — Penyusunan Laporan Tutup Periode (Pimpinan & BAZNAS):**

   * Pengguna membuka menu **Laporan & Ekspor Balaka**, memilih periode tutup buku berstatus *Closed*, dan memilih jenis keluaran (*Laporan Pimpinan* atau *Laporan Pengawas/BAZNAS*).
   * Sistem mengagregasi dan memisahkan dana berdasarkan klasifikasi syariah (**Zakat**, **Infak/Sedekah**, **Amil**, dan **DSKL**) serta memverifikasi keseimbangan saldo.
   * Pengguna meninjau pratinjau dokumen dan menekan tombol **Unduh PDF** atau **Unduh XLSX**.

2. **Skenario Normal — Ekspor Data Siap Jurnal Balaka:**

   * Staf Keuangan memilih tab **Ekspor Jurnal Balaka** untuk batch periode berstatus *Closed*.
   * Sistem memetakan setiap transaksi penghimpunan (termasuk penyesuaian aktif) ke kode akun (*Chart of Accounts* / COA) Balaka dan memastikan `Total Debit == Total Kredit`.
   * Staf menekan tombol **Ekspor Format Balaka (CSV/XLSX)**; sistem mengunduh file siap impor, menandai batch sebagai **Exported**, dan mencatatnya ke Jejak Audit.

3. **Skenario Alternatif (Periode Belum Ditutup / COA Belum Terpetakan / Tidak Seimbang):**

   * Periode masih berstatus *Open*, terdapat pos transaksi tanpa kode COA Balaka, atau total Debit tidak sama dengan total Kredit.
   * Sistem memblokir tombol unduh/ekspor dan menyorot baris data bermasalah agar diperbaiki terlebih dahulu.

## Kriteria Penerimaan (Acceptance Criteria)

* \[ \] Laporan hanya dapat disusun dan diunduh untuk periode yang telah berstatus **CLOSED**.
* \[ \] Laporan Pengawas/BAZNAS memisahkan pos **Zakat**, **Infak/Sedekah**, **Amil**, dan **DSKL** secara akurat sesuai standar regulasi.
* \[ \] Ekspor Balaka mewajibkan setiap baris transaksi memiliki pasangan **COA Debit** dan **COA Kredit** yang valid serta memenuhi `Total Debit == Total Kredit`.
* \[ \] Batch yang sudah diekspor memiliki status **Exported** dan menampilkan konfirmasi pencegahan duplikasi apabila diekspor ulang.