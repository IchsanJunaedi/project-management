# FR-005 — Pengecekan Status Transaksi Manual (Inquiry API)

* **Prioritas MoSCoW:** Should have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Penanganan Gangguan Jaringan

## User Story
Sebagai **Staf Keuangan BMTZ**, saya ingin memicu pengecekan ulang status transaksi langsung ke API *inquiry* Payment Gateway Artivisi, sehingga transaksi yang tertunda akibat gangguan jaringan *webhook* tetap dapat dipastikan status akhirnya.

## Acceptance Criteria
1. Sistem menyediakan tombol **"Cek Status ke Gateway"** pada detail transaksi berstatus `Menunggu`.
2. Sistem memanggil API *inquiry* status Artivisi berdasarkan ID transaksi dan memperbarui status lokal sesuai respons terbaru.
3. Jika API Artivisi tidak merespons dalam 10 detik, sistem menampilkan pesan batas waktu (*timeout*) tanpa mengubah status data yang ada.

## Aktor dan Hak Akses
| Aktor | Peran sistem | Hak pada FR ini |
| :--- | :--- | :--- |
| Staf Keuangan BMTZ | `STAF_KEUANGAN` | Melihat tombol dan memicu pengecekan |
| Administrator | `ADMIN` | Melihat tombol dan memicu pengecekan |
| Peran lain | — | Tombol disembunyikan. Jika aksi tetap dipanggil, sistem menolak dengan pesan akses ditolak (lihat `field-validation.md`) |
| Payment Gateway Artivisi | Sistem eksternal | Menjawab permintaan *inquiry* status |

## Prakondisi
* Pengguna sudah masuk (*login*) dengan peran `STAF_KEUANGAN` atau `ADMIN`.
* Transaksi ada di sistem dan berstatus `PENDING` (ditampilkan sebagai badge **Menunggu**).

## Alur Utama
1. Staf Keuangan membuka detail transaksi berstatus **Menunggu** (layar 01).
2. Staf menekan tombol **Cek Status ke Gateway**.
3. Sistem memvalidasi status transaksi dan peran pengguna.
4. Sistem memanggil API *inquiry* Artivisi dengan ID transaksi. Selama menunggu, tombol nonaktif dan batas tunggu 10 detik berjalan (layar 02).
5. Artivisi mengirim status terbaru.
6. Sistem memperbarui status lokal sesuai respons dan menampilkan pesan berhasil beserta status terbaru (layar 03).

## Alur Alternatif
| Kode | Kondisi | Hasil | Layar |
| :--- | :--- | :--- | :--- |
| A1 | Artivisi tidak merespons dalam 10 detik | Pesan batas waktu muncul. Status data tidak berubah. Tombol dapat dipakai lagi | 04 |
| A2 | Transaksi sudah berstatus final atau tidak ditemukan | Pesan galat muncul. Tidak ada panggilan ke Artivisi dan status tidak diubah | 05 |
| A3 | Pengguna tidak berperan `STAF_KEUANGAN` atau `ADMIN` | Tombol tidak ditampilkan. Jika aksi tetap dipanggil, sistem menolak | — |

## Pascakondisi
* **Berhasil:** status lokal sama dengan status terbaru dari Artivisi.
* **Timeout atau galat:** status lokal sama dengan sebelum pengecekan.

## Diagram Proses
Lihat [`bpmn.xml`](bpmn.xml) (BPMN 2.0, dapat dibuka di [bpmn.io](https://demo.bpmn.io)).

## UI Mockup
Mockup mengikuti *Design System dan Panduan UI BMTZ v0.1*. Satu FR memakai 5 layar karena tombol ini muncul di detail transaksi dan punya beberapa keadaan hasil.

| No | Layar | Keadaan | Berkas |
| :-- | :--- | :--- | :--- |
| 01 | Detail transaksi Menunggu | Tombol **Cek Status ke Gateway** tersedia | [01-detail-transaksi-menunggu.png](ui-mockup/01-detail-transaksi-menunggu.png) |
| 02 | Pengecekan berjalan | Tombol nonaktif, menunggu jawaban Artivisi | [02-pengecekan-berjalan.png](ui-mockup/02-pengecekan-berjalan.png) |
| 03 | Status diperbarui | Pesan berhasil, status Berhasil | [03-status-diperbarui-berhasil.png](ui-mockup/03-status-diperbarui-berhasil.png) |
| 04 | Timeout gateway | Pesan peringatan, status tetap Menunggu | [04-timeout-gateway.png](ui-mockup/04-timeout-gateway.png) |
| 05 | Galat transaksi sudah final | Pesan galat, tombol tidak ditampilkan | [05-galat-transaksi-sudah-final.png](ui-mockup/05-galat-transaksi-sudah-final.png) |

![Layar 01 — Detail transaksi Menunggu](ui-mockup/01-detail-transaksi-menunggu.png)
![Layar 02 — Pengecekan berjalan](ui-mockup/02-pengecekan-berjalan.png)
![Layar 03 — Status diperbarui](ui-mockup/03-status-diperbarui-berhasil.png)
![Layar 04 — Timeout gateway](ui-mockup/04-timeout-gateway.png)
![Layar 05 — Galat transaksi sudah final](ui-mockup/05-galat-transaksi-sudah-final.png)

## Keterlacakan (Traceability)
| Acceptance Criteria | Layar | Aturan validasi | Elemen BPMN |
| :--- | :--- | :--- | :--- |
| AC-1 Tombol pada transaksi `Menunggu` | 01 | `transaction_id`, `requested_by` | `Task_BukaDetail`, `Task_KlikCek` |
| AC-2 Panggil *inquiry* dan perbarui status | 02, 03 | `transaction_id` | `Task_Inquiry`, `Task_UpdateStatus` |
| AC-3 *Timeout* 10 detik tanpa ubah status | 04 | — | `Timer_10Detik`, `Task_Timeout` |
| Penolakan (final, tidak ada, tanpa akses) | 05 | `transaction_id`, `requested_by` | `GW_Valid`, `End_Galat` |
