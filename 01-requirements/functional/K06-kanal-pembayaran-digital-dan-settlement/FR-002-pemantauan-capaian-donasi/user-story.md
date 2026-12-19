# FR-002 — Pemantauan Capaian Donasi per Tautan Pembayaran

* **Kode Kebutuhan:** FR-002
* **Modul:** K06 — Kanal Pembayaran Digital dan Settlement
* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Elisitasi Proses Penghimpunan Digital
* **Aktor Utama:** Penggalang Dana / Admin Program

## User Story
Sebagai **Penggalang Dana / Admin Program**, saya ingin melihat rekapitulasi jumlah transaksi dan total dana terkumpul pada setiap tautan pembayaran, sehingga saya dapat memantau efektivitas kampanye penggalangan dana secara langsung.

## Acceptance Criteria
1. Sistem menampilkan daftar tautan pembayaran beserta jumlah donatur berhasil, total nominal terkumpul, dan status tautan (`Aktif`, `Kedaluwarsa`, atau `Nonaktif`).
2. Data capaian diperbarui secara otomatis maksimal 5 detik setelah sistem menerima notifikasi *callback* pembayaran berstatus berhasil.
3. Pengguna dapat memfilter daftar tautan berdasarkan nama program dan rentang tanggal pembuatan.

## Skenario Utama (Happy Path)
1. Penggalang Dana / Admin Program membuka menu **Kanal Pembayaran > Pemantauan Capaian Donasi**.
2. Sistem menampilkan daftar tautan pembayaran beserta ringkasan KPI (total tautan aktif, total donatur berhasil, dan total dana terkumpul).
3. Admin dapat mengisi filter opsional (`program_filter`, `start_date`, `end_date`, `status_filter`) lalu menekan tombol **Terapkan Filter**.
4. Sistem memvalidasi parameter filter dan menampilkan data capaian yang sesuai.
5. Ketika ada *callback* pembayaran berhasil masuk dari Payment Gateway, sistem memperbarui angka jumlah donatur dan total nominal terkumpul secara otomatis maksimal dalam **5 detik**.
6. Admin dapat mengklik salah satu baris tautan untuk melihat rincian donatur dan transaksi berhasil.

## Skenario Alternatif & Galat
* **Program tidak ditemukan:** Jika `program_filter` tidak terdaftar pada master program aktif, sistem menolak filter dan menampilkan *"Program tidak ditemukan"*.
* **Rentang tanggal tidak valid:** Jika `start_date` lebih besar dari `end_date`, sistem menolak dan menampilkan *"Tanggal mulai tidak boleh melebihi tanggal akhir"*.
* **Format tanggal akhir tidak valid:** Jika `end_date` bukan format ISO-8601 (`YYYY-MM-DD`), sistem menampilkan *"Format tanggal akhir tidak valid"*.
* **Status tautan tidak valid:** Jika `status_filter` selain `ACTIVE`, `EXPIRED`, atau `INACTIVE`, sistem menampilkan *"Status tautan tidak valid"*.

## Definisi Selesai (Definition of Done)
* Semua validasi filter berjalan di sisi klien dan server sesuai `field-validation.md`.
* Pembaruan capaian donasi setelah *callback* berhasil terjadi maksimal 5 detik.
* Alur proses sesuai dengan diagram `bpmn.xml`.
* Antarmuka sesuai dengan 6 mockup pada folder `ui-mockup/`.
