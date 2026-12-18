# FR-006 — Pencatatan Log Audit Notifikasi Pembayaran

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Kepatuhan Audit Keuangan

## User Story
Sebagai **Staf Keuangan / Auditor Internal**, saya ingin sistem menyimpan seluruh riwayat notifikasi masuk dan keluar dari *payment gateway*, sehingga tersedia jejak audit lengkap apabila terjadi sengketa pembayaran dengan donatur.

## Acceptance Criteria
1. Setiap *payload* notifikasi *webhook* dan respons API disimpan lengkap beserta stempel waktu (*timestamp*), kode status HTTP, dan alamat IP pengirim.
2. Data log bersifat *append-only* (tidak dapat diubah maupun dihapus oleh pengguna aplikasi mana pun).
3. Staf berwenang dapat mencari log berdasarkan kode rujukan transaksi.

## Aktor dan Hak Akses
| Aktor | Hak pada FR ini |
| :--- | :--- |
| Payment Gateway Artivisi | Mengirim notifikasi *webhook* dan respons API (sistem eksternal) |
| Sistem BMTZ | Mencatat setiap notifikasi dan respons secara otomatis sebagai log |
| Staf Keuangan / Auditor Internal (staf berwenang) | Mencari dan melihat log. Tidak ada hak mengubah atau menghapus |

## Prakondisi
* Untuk pencatatan: Artivisi mengirim notifikasi *webhook* atau menjawab permintaan API.
* Untuk pencarian: pengguna sudah masuk (*login*) dan termasuk staf berwenang.

## Alur Utama
**A. Pencatatan otomatis (tanpa layar)**
1. Sistem menerima notifikasi *webhook* atau respons API dari Artivisi.
2. Sistem menyimpan *payload* utuh, stempel waktu, kode status HTTP, dan alamat IP pengirim sebagai satu baris log.
3. Log tersimpan dan tidak dapat diubah atau dihapus oleh pengguna aplikasi mana pun.

**B. Pencarian log oleh staf berwenang**
1. Staf membuka tab **Log Audit Notifikasi** dan melihat daftar log terbaru (layar 01).
2. Staf mengisi kode rujukan transaksi lalu menekan Enter atau tombol **Cari**.
3. Sistem memvalidasi kode rujukan dan menampilkan log yang cocok beserta jumlah hasilnya (layar 02).
4. Staf membuka satu log untuk melihat isi *payload* lengkap (layar 05).

## Alur Alternatif
| Kode | Kondisi | Hasil | Layar |
| :--- | :--- | :--- | :--- |
| A1 | Log gagal disimpan | Kegagalan dicatat sebagai galat sistem: *Gagal menyimpan log audit sistem* | — |
| B1 | Kode rujukan kurang dari 4 karakter | Pesan galat di bawah kolom. Isian pengguna tidak dihapus | 03 |
| B2 | Tidak ada log untuk kode rujukan | Keadaan kosong: *Tidak ada log yang cocok* | 04 |

## Pascakondisi
* Setiap notifikasi atau respons yang diterima punya satu log yang utuh dan tidak berubah.
* Pengguna hanya dapat melihat log. Tidak ada tombol ubah atau hapus di layar mana pun.

## Diagram Proses
Lihat [`bpmn.xml`](bpmn.xml) (BPMN 2.0, dapat dibuka di [bpmn.io](https://demo.bpmn.io)).

## UI Mockup
Mockup mengikuti *Design System dan Panduan UI BMTZ v0.1*. Pencatatan (alur A) berjalan otomatis sehingga tidak punya layar. Layar hanya untuk pencarian dan peninjauan log (alur B).

| No | Layar | Keadaan | Berkas |
| :-- | :--- | :--- | :--- |
| 01 | Daftar log audit | Daftar log terbaru, hanya lihat | [01-daftar-log-audit.png](ui-mockup/01-daftar-log-audit.png) |
| 02 | Hasil pencarian | Log yang cocok dengan kode rujukan | [02-hasil-pencarian-kode-rujukan.png](ui-mockup/02-hasil-pencarian-kode-rujukan.png) |
| 03 | Galat kode rujukan | Kurang dari 4 karakter | [03-galat-kode-rujukan-terlalu-pendek.png](ui-mockup/03-galat-kode-rujukan-terlalu-pendek.png) |
| 04 | Pencarian tanpa hasil | Keadaan kosong | [04-pencarian-tidak-ada-hasil.png](ui-mockup/04-pencarian-tidak-ada-hasil.png) |
| 05 | Detail log | *Payload* lengkap, hanya lihat | [05-detail-log-audit.png](ui-mockup/05-detail-log-audit.png) |

![Layar 01 — Daftar log audit](ui-mockup/01-daftar-log-audit.png)
![Layar 02 — Hasil pencarian](ui-mockup/02-hasil-pencarian-kode-rujukan.png)
![Layar 03 — Galat kode rujukan](ui-mockup/03-galat-kode-rujukan-terlalu-pendek.png)
![Layar 04 — Pencarian tanpa hasil](ui-mockup/04-pencarian-tidak-ada-hasil.png)
![Layar 05 — Detail log](ui-mockup/05-detail-log-audit.png)

## Keterlacakan (Traceability)
| Acceptance Criteria | Layar | Aturan validasi | Elemen BPMN |
| :--- | :--- | :--- | :--- |
| AC-1 Simpan *payload*, waktu, HTTP, IP | 01, 05 (menampilkan hasil simpan) | `raw_payload`, `http_status` | `Task_Simpan`, `GW_Simpan` |
| AC-2 *Append-only* | 01–05 (tanpa tombol ubah atau hapus) | B-02 | `End_Tersimpan`, `Task_Tampil` |
| AC-3 Cari berdasarkan kode rujukan | 01, 02, 03, 04 | `reference_code` | `Task_InputKode`, `Task_Validasi`, `Task_Cari` |

## Asumsi yang Perlu Dikonfirmasi BA
* Peran yang termasuk "staf berwenang" belum disebut. Mockup memakai Staf Keuangan.
* Kode rujukan ditulis tanpa tanda hubung agar sesuai aturan alfanumerik (contoh `TRX202612170042`).
* Kolom daftar (arah, jenis pesan) dan layar detail log adalah usulan agar AC-1 dapat ditinjau pengguna.
