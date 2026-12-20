# FR-003 — Pengelolaan Status Aktif/Nonaktif Tautan Pembayaran

* **Kode Kebutuhan:** FR-003
* **Modul:** K06 — Kanal Pembayaran Digital dan Settlement
* **Prioritas MoSCoW:** Should have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Elisitasi Proses Penghimpunan Digital
* **Aktor Utama:** Penggalang Dana / Admin Program

## User Story
Sebagai **Penggalang Dana / Admin Program**, saya ingin menonaktifkan tautan pembayaran yang programnya sudah ditutup atau selesai, sehingga donatur tidak lagi mengirimkan dana ke program yang sudah berakhir.

## Acceptance Criteria
1. Pengguna berwenang dapat mengubah status tautan pembayaran dari `Aktif` menjadi `Nonaktif`.
2. Tautan yang sudah dinonaktifkan tidak lagi menerima transaksi baru, namun riwayat transaksi terdahulu tetap tersimpan dan dapat dilaporkan.
3. Sistem mencatat identitas pengguna dan waktu perubahan status tautan pada log aktivitas.

## Skenario Utama (Happy Path)
1. Penggalang Dana / Admin Program membuka menu **Kanal Pembayaran > Daftar Tautan Pembayaran**.
2. Memilih salah satu tautan berstatus `Aktif` lalu menekan tombol **Nonaktifkan Tautan**.
3. Sistem menampilkan modal/form konfirmasi penonaktifan beserta input opsional alasan penonaktifan (`reason`).
4. Admin menekan tombol **Ya, Nonaktifkan**.
5. Sistem memvalidasi `payment_link_id` (harus terdaftar dan berstatus `ACTIVE`), `status` (`INACTIVE`), dan `reason` (maks. 255 karakter).
6. Sistem mengubah status tautan menjadi `Nonaktif` (`INACTIVE`), menghentikan penerimaan transaksi baru, tetap menyimpan riwayat transaksi terdahulu, dan mencatat identitas pengguna serta waktu perubahan pada **Log Aktivitas**.

## Skenario Alternatif & Galat
* **Tautan tidak ditemukan atau sudah nonaktif:** Jika `payment_link_id` tidak terdaftar atau bukan `ACTIVE`, sistem menolak dan menampilkan *"Tautan tidak ditemukan atau sudah nonaktif"*.
* **Perubahan status tidak diizinkan:** Jika nilai `status` selain `INACTIVE`, sistem menolak dan menampilkan *"Perubahan status tidak diizinkan"*.
* **Alasan terlalu panjang:** Jika `reason` melebihi 255 karakter, sistem menolak dan menampilkan *"Alasan penonaktifan maksimal 255 karakter"*.

## Definisi Selesai (Definition of Done)
* Semua validasi field berjalan di sisi klien dan server sesuai `field-validation.md`.
* Tautan yang dinonaktifkan menolak transaksi baru tanpa menghapus riwayat transaksi terdahulu.
* Identitas pengguna dan timestamp perubahan tercatat di log aktivitas.
* Alur proses sesuai dengan diagram `bpmn.xml` dan 6 mockup di folder `ui-mockup/`.
