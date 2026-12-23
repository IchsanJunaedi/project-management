# FR-008 — Impor File Mutasi Rekening Bank Baitulmal Tazkia

* **Kode Kebutuhan:** FR-008
* **Modul:** K06 — Kanal Pembayaran Digital dan Settlement
* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Workbook Modul K06
* **Aktor Utama:** Staf Keuangan

## User Story
Sebagai **Staf Keuangan**, saya ingin mengunggah file mutasi rekening koran bank milik Baitulmal Tazkia ke dalam sistem, sehingga data dana masuk riil di rekening bank tersedia sebagai pembanding rekonsiliasi.

## Acceptance Criteria
1. Sistem mendukung unggah file mutasi rekening bank dalam format standar perbankan (CSV/MT940/XLSX) beserta pemilihan rekening tujuan BMTZ.
2. Sistem mengekstrak tanggal transaksi, keterangan berita transfer, tipe mutasi (Kredit/Debit), dan nominal setiap baris mutasi.
3. Transaksi bertipe Kredit otomatis diklasifikasikan sebagai kandidat dana masuk (*settlement* gateway, transfer langsung donatur, atau setoran tunai booth).
4. Sistem memvalidasi `bank_account_id`, ukuran dan keterbacaan `statement_file` (maksimal 10 MB, tidak terenkripsi password), serta memastikan `transaction_amount` > 0 pada setiap baris.
5. Sistem menampilkan ringkasan hasil impor (jumlah baris berhasil, jumlah gagal, total Kredit, total Debit) dan rincian per baris mutasi yang dapat ditinjau ulang oleh Staf Keuangan.

## Skenario Utama (Happy Path)
1. Staf Keuangan membuka menu **Rekonsiliasi & Settlement > Impor Mutasi Bank**.
2. Staf Keuangan memilih rekening bank resmi BMTZ dari daftar `bank_account_id`.
3. Staf Keuangan mengunggah file mutasi rekening koran (`CSV`, `MT940`, atau `XLSX`) dengan ukuran <= 10 MB.
4. Staf Keuangan menekan tombol **Mulai Impor & Ekstrak**.
5. Sistem memvalidasi rekening, file, dan memproses setiap baris mutasi (mengekstrak tanggal, berita transfer, tipe Kredit/Debit, dan nominal).
6. Sistem mengklasifikasikan otomatis setiap baris **Kredit** sebagai kandidat dana masuk (*settlement* gateway, transfer langsung donatur, atau setoran tunai booth).
7. Sistem menampilkan halaman **Ringkasan Hasil Impor** beserta tautan ke **Rincian Baris Mutasi**.

## Skenario Alternatif & Galat
* **Rekening tidak valid:** Jika `bank_account_id` tidak terdaftar pada master rekening resmi BMTZ, sistem menolak proses dan menampilkan pesan *"Rekening bank BMTZ tidak ditemukan"*.
* **File tidak dapat dibaca:** Jika ukuran `statement_file` > 10 MB, format tidak didukung, atau file terkunci kata sandi, sistem menolak file dan menampilkan pesan *"File mutasi bank tidak dapat dibaca"*.
* **Nominal tidak valid:** Jika ada baris dengan `transaction_amount` <= 0 atau non-numerik, baris tersebut ditandai gagal dengan pesan *"Nominal baris mutasi tidak valid"*.

## Definisi Selesai (Definition of Done)
* Semua validasi field berjalan di sisi klien dan server sesuai `field-validation.md`.
* Alur proses sesuai dengan diagram `bpmn.xml`.
* Antarmuka sesuai dengan 6 mockup pada folder `ui-mockup/`.
* Data mutasi tersimpan rapi dan siap dipakai sebagai pembanding pada proses rekonsiliasi (FR-010).
