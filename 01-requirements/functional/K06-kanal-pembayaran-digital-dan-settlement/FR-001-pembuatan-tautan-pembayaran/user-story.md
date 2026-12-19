# FR-001 — Pembuatan Tautan Pembayaran Sekali Bayar per Program

* **Kode Kebutuhan:** FR-001
* **Modul:** K06 — Kanal Pembayaran Digital dan Settlement
* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Elisitasi Proses Penghimpunan Digital
* **Aktor Utama:** Penggalang Dana / Admin Program
* **Integrasi:** Payment Gateway Artivisi

## User Story
Sebagai **Penggalang Dana / Admin Program**, saya ingin membuat tautan pembayaran sekali bayar per program donasi melalui integrasi Payment Gateway Artivisi, sehingga tautan dapat dibagikan kepada donatur dan setiap transaksi tercatat terikat pada program yang tepat.

## Acceptance Criteria
1. Sistem menyediakan formulir pembuatan tautan pembayaran yang wajib memuat atribut: nama program BMTZ, nominal donasi (atau opsi nominal bebas), batas waktu kedaluwarsa tautan, dan kode rujukan unik.
2. Sistem mengirimkan permintaan pembuatan tautan ke API Payment Gateway Artivisi dan menyimpan URL tautan pembayaran beserta ID rujukan ke basis data lokal.
3. Sistem menolak pembuatan tautan jika nama program kosong atau nominal bernilai <= 0 dengan pesan kesalahan yang jelas di sisi antarmuka maupun server.
4. Sistem memvalidasi bahwa `expires_at` berada di masa depan dan `reference_code` bersifat unik (maksimal 50 karakter alfanumerik).
5. Sistem menampilkan URL tautan pembayaran hasil *generate* lengkap dengan tombol salin tautan (*copy*) agar mudah dibagikan kepada donatur.

## Skenario Utama (Happy Path)
1. Penggalang Dana / Admin Program membuka menu **Kanal Pembayaran > Buat Tautan Pembayaran**.
2. Memilih **Program Donasi BMTZ** (`program_id`) yang aktif.
3. Memilih tipe nominal (**Nominal Tetap** minimal Rp 10.000 atau **Nominal Bebas**).
4. Menentukan batas waktu kedaluwarsa tautan (`expires_at`).
5. Sistem otomatis mengisi kode rujukan unik (`reference_code`) atau Admin dapat menyesuaikannya (maks. 50 karakter alfanumerik).
6. Admin menekan tombol **Buat Tautan Pembayaran**.
7. Sistem memvalidasi seluruh input dan mengirim permintaan pembuatan tautan ke API **Payment Gateway Artivisi**.
8. Sistem menyimpan URL tautan pembayaran beserta ID rujukan ke basis data lokal dan menampilkan halaman **Tautan Berhasil Dibuat**.

## Skenario Alternatif & Galat
* **Program belum dipilih:** Jika `program_id` kosong atau tidak terdaftar pada master data aktif BMTZ, sistem menolak dan menampilkan *"Program donasi wajib dipilih"*.
* **Nominal tidak valid:** Jika memilih nominal tetap dengan nilai `amount` <= 0 (atau di bawah Rp 10.000), sistem menolak dan menampilkan *"Nominal donasi harus lebih dari 0"*.
* **Waktu kedaluwarsa tidak valid:** Jika `expires_at` di masa lalu, sistem menolak dan menampilkan *"Batas waktu tautan tidak boleh di masa lalu"*.
* **Kode rujukan duplikat:** Jika `reference_code` sudah pernah digunakan di sistem, sistem menolak dan menampilkan *"Kode rujukan sudah digunakan"*.

## Definisi Selesai (Definition of Done)
* Semua validasi field berjalan di sisi klien dan server sesuai `field-validation.md`.
* Alur proses sesuai dengan diagram `bpmn.xml`.
* Antarmuka sesuai dengan 6 mockup pada folder `ui-mockup/`.
* URL tautan dan ID rujukan dari Payment Gateway Artivisi tersimpan di basis data lokal.
