# User Story — FR-02 Rekapitulasi Penghimpunan & Status Settlement

- **ID:** FR-02
- **Aktor utama:** Petugas Penghimpunan
- **Aktor pendukung:** Keuangan
- **Prasyarat:** Pengguna telah masuk melalui satu login terpusat dan memiliki hak akses FR-02. Data yang lolos pemeriksaan FR-01 tersedia. Tidak ada form login pada layar fitur.
- **Keluaran:** Rekapitulasi penghimpunan dan klasifikasi **Settled**, **Pending**, **Kendala** untuk diteruskan ke FR-03.

## User Story Utama
Sebagai **Petugas Penghimpunan**, saya ingin melihat rekapitulasi nominal penghimpunan dan status settlement berdasarkan periode serta sumber agar Keuangan dapat membedakan dana yang telah terselesaikan, masih tertunda, atau mengalami kendala sebelum data diteruskan ke FR-03.

## Skenario Utama (Normal)
1. Petugas membuka **FR-02 — Rekapitulasi Penghimpunan**.
2. Sistem mengambil data yang telah lolos pemeriksaan FR-01.
3. Petugas memilih periode, sumber penghimpunan, dan/atau status settlement.
4. Sistem mengelompokkan data berdasarkan periode/sumber dan status, lalu menampilkan jumlah batch serta nominal dari sumber.
5. Petugas membuka rincian batch untuk memeriksa status settlement.
6. Sistem menampilkan status **Settled**, informasi konfirmasi/pencairan, dan referensi batch yang tersedia.
7. Rekap beserta pemisahan status tersedia sebagai keluaran FR-02 untuk FR-03.

## Skenario Alternatif/Kendala
- **Pending:** batch belum memperoleh konfirmasi settlement. Sistem mengelompokkan nominal dan jumlah batch ke Pending, bukan Settled. Petugas meninjau rincian dan dapat mencatat tindak lanjut.
- **Kendala:** sumber menandai kegagalan/ketidaksesuaian settlement. Sistem mengelompokkan batch ke Kendala dan menampilkan alasan yang tersedia. Petugas meninjau dan mencatat tindak lanjut.
- **Data FR-01 belum siap:** sistem menampilkan sumber dan timestamp terakhir serta penanda **Data belum lengkap**. Data yang belum lolos FR-01 tidak dianggap siap rekap dan tidak dibuatkan nilai pengganti.
- Catatan tindak lanjut tidak mengubah status settlement sumber tanpa konfirmasi yang sah.

## Acceptance Criteria
| ID | Kriteria penerimaan |
|---|---|
| AC-02.1 | Sistem hanya menggunakan data yang lolos pemeriksaan FR-01; sumber dan timestamp asal dapat ditelusuri. |
| AC-02.2 | Petugas dapat memfilter rekap berdasarkan periode, sumber penghimpunan, dan status settlement. |
| AC-02.3 | Sistem menampilkan total penghimpunan serta jumlah batch dan nominal untuk Settled, Pending, dan Kendala secara terpisah. |
| AC-02.4 | Rincian batch menampilkan referensi, sumber, tanggal/periode, nominal dari sumber, status, waktu konfirmasi bila tersedia, dan catatan kendala bila ada. |
| AC-02.5 | Total merupakan agregasi record valid; FR-02 tidak mengubah nilai transaksi sumber atau menghitung saldo akuntansi. |
| AC-02.6 | Pending dan Kendala tidak digabung ke Settled. |
| AC-02.7 | Petugas dapat melihat rincian dan mencatat tindak lanjut tanpa mengubah status sumber secara tidak sah. |
| AC-02.8 | Keluaran rekap menyertakan periode, sumber, timestamp, dan pemisahan status untuk FR-03. |
| AC-02.9 | Layar menampilkan role aktif tanpa meminta login ulang. |

## Batasan dan Asumsi
- Status settlement berasal dari sumber/konfirmasi yang disepakati; pemetaan status perlu validasi PIC Keuangan dan pemilik sumber.
- FR-02 tidak menjalankan pencairan/settlement bank, tidak membuat jurnal, dan tidak mengubah transaksi sumber.
- Definisi nominal (gross/net, biaya, pembatalan, refund) dan aturan agregasi perlu dikonfirmasi.
- Gunakan data dummy/sintetis sampai persetujuan pemrosesan data ditetapkan.

