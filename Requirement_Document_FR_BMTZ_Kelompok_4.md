# REQUIREMENT DOCUMENT — FUNCTIONAL REQUIREMENTS

## Subsistem Kepatuhan Syariah dan Pemisahan Dana
### Baitulmal Tazkia (BMTZ) — Kelompok 4

## 1. Identitas dan Status Dokumen

| Atribut | Detail |
|---|---|
| Proyek | Subsistem Kepatuhan Syariah dan Pemisahan Dana |
| Judul dokumen | Requirement Document — Functional Requirements (FR) |
| ID dokumen | BMTZ-K4-FR-001 |
| Versi | v0.2 — Draf untuk validasi; belum baseline |
| Tanggal dokumen | 3 Desember 2026 |
| Tanggal baseline | Belum ditetapkan |
| Tanggal revisi | 3 Desember 2026 |
| Pemilik dokumen | Kelompok 4 — Kepatuhan Syariah dan Pemisahan Dana |
| Pemilik kebutuhan | Perlu ditetapkan oleh BMTZ |
| Penyedia layanan / Klien | Kelompok 4 / Baitulmal Tazkia (BMTZ) |
| Status persetujuan | Draf; belum disetujui dan belum menjadi baseline |
| Hubungan dengan baseline | Seluruh FR, BR, NFR, AC, ID, dan status pada dokumen ini merupakan draf. Perubahan setelah persetujuan harus dicatat melalui mekanisme pengendalian perubahan yang disepakati. |
| Klasifikasi | Dokumen kerja proyek |

### Riwayat Perubahan

| Versi | Tanggal | Penulis | Ringkasan | Status |
|---|---|---|---|---|
| 0.1 | 03-12-2026 | Kelompok 4 | Draf FR diturunkan dari SRS Kelompok 4 | Draf |
| 0.2 | 03-12-2026 | Kelompok 4 | Pengelompokan kebutuhan menjadi tujuh modul FR dan konsolidasi dalam satu dokumen | Draf |

## 2. Pendahuluan

### 2.1 Tujuan Dokumen

Dokumen ini menetapkan kebutuhan fungsional (Functional Requirements/FR) dan kebutuhan non-fungsional (Non-Functional Requirements/NFR) untuk Subsistem Kepatuhan Syariah dan Pemisahan Dana BMTZ. Dokumen menjadi acuan bagi analis, perancang, pengembang, penguji, dan pemangku kepentingan dalam memahami fungsi sistem, interaksi pengguna, aturan bisnis, validasi, dependensi, serta kriteria penerimaan. Dokumen mengikuti struktur Requirement Document/SRS yang diberikan sebagai template, dengan isi kebutuhan mengacu pada SRS Kelompok 4 v0.1.

### 2.2 Masalah dan Tujuan Sistem

| ID | Jenis | Uraian |
|---|---|---|
| MB-01 | Masalah | Informasi peruntukan dan aturan syariah perlu dirujuk secara konsisten agar pencatatan dan penggunaan dana tidak menggunakan kategori atau ketentuan yang keliru. |
| MB-02 | Masalah | Posisi saldo zakat, infak, sedekah, dan program terikat perlu dipisahkan agar dana tidak tercampur antarperuntukan. |
| MB-03 | Masalah | Pencatatan hak amil perlu dipisahkan dari dana yang akan disalurkan dan memiliki dasar perhitungan yang dapat ditelusuri. |
| MB-04 | Masalah | Pengajuan perpindahan dan penggunaan dana memerlukan validasi saldo, dasar transaksi, serta persetujuan sesuai kewenangan. |
| MB-05 | Masalah | Keputusan DPS perlu dikelola berdasarkan nomor versi dan tanggal berlaku agar ketentuan yang digunakan dapat diverifikasi. |
| MB-06 | Masalah | Posisi dana perlu disediakan kepada sistem penerima dengan format dan status pengiriman yang dapat dipantau. |
| MB-07 | Masalah | Akses pengguna, aktivitas penting, dan operasi sistem perlu dikendalikan serta memiliki jejak audit. |
| OBJ-01 | Tujuan | Menyediakan referensi peruntukan dan aturan syariah yang bersumber dari pihak berwenang. |
| OBJ-02 | Tujuan | Mencatat dan menampilkan posisi saldo secara terpisah untuk setiap peruntukan. |
| OBJ-03 | Tujuan | Mencatat hak amil secara terpisah dengan dasar perhitungan dan keputusan DPS yang dapat ditelusuri. |
| OBJ-04 | Tujuan | Mengelola pengajuan perpindahan/penggunaan dana dengan validasi saldo dan persetujuan berjenjang. |
| OBJ-05 | Tujuan | Mengelola keputusan DPS berversi sebagai dasar aturan syariah yang berlaku. |
| OBJ-06 | Tujuan | Menyediakan data posisi dana untuk Balaka, Kelompok 11, dan Kelompok 12 sesuai kontrak integrasi. |
| OBJ-07 | Tujuan | Menerapkan autentikasi, otorisasi berbasis peran, audit trail, dan pemantauan operasional. |

### 2.3 Status Requirement

| Status | Arti |
|---|---|
| KEBUTUHAN AWAL | Kebutuhan yang diturunkan dari kebutuhan awal dan SRS Kelompok 4. |
| USULAN | Rincian kebutuhan yang disusun untuk memperjelas perilaku sistem dan masih perlu ditinjau. |
| FAKTA | Kondisi atau ketergantungan yang tercatat pada dokumen sumber. |
| PERLU KONFIRMASI | Memerlukan keputusan atau data tertulis dari BMTZ atau pihak berwenang sebelum implementasi final. |
| TIDAK TERMASUK | Di luar ruang lingkup dokumen/fase yang disepakati. |
| BELUM BASELINE | Belum disetujui secara formal; dapat berubah melalui proses validasi. |

Prioritas kebutuhan menggunakan Must (wajib untuk rilis awal), Should (penting dan dapat dijadwalkan setelah Must), dan Could (bila waktu dan kapasitas memungkinkan). Prioritas rinci tiap kebutuhan perlu dikonfirmasi bersama BMTZ.

### 2.4 Peran Pengguna

| Peran | Tanggung jawab | Hak akses awal |
|---|---|---|
| Staf keuangan / pencatat dana | Mencatat posisi dana, hak amil, serta membuat pengajuan penggunaan/perpindahan dana. | Membuat dan mengajukan data sesuai penugasan. |
| Pejabat penyetuju | Meninjau, menyetujui, atau menolak transaksi sesuai kewenangan. | Akses persetujuan sesuai matriks kewenangan. |
| Perwakilan DPS | Menetapkan atau mengelola keputusan syariah sesuai mandat DPS. | Mengelola keputusan DPS sesuai mandat. |
| Administrator subsistem | Mengelola akun, peran, dan konfigurasi operasional. | Administrasi sistem; tidak otomatis memiliki kewenangan menyetujui transaksi. |
| Auditor / pimpinan | Meninjau posisi dana, keputusan, transaksi, dan audit trail. | Akses baca sesuai kewenangan. |
| Sistem penerima | Menerima data posisi dana dari subsistem. | Akses integrasi sesuai kontrak yang disepakati. |

### 2.5 Matriks Akses Awal

| Fungsi | Staf keuangan | Pejabat penyetuju | Perwakilan DPS | Administrator | Auditor/pimpinan |
|---|---|---|---|---|---|
| Melihat referensi peruntukan dan aturan | Ya | Ya | Ya | Ya | Ya |
| Mencatat posisi/sumber perubahan saldo | Ya | Sesuai penugasan | Tidak | Tidak otomatis | Baca |
| Mencatat hak amil | Ya | Review sesuai kewenangan | Menetapkan dasar/keputusan | Tidak otomatis | Baca |
| Mengajukan penggunaan/perpindahan dana | Ya | Sesuai kewenangan | Tidak | Tidak otomatis | Baca |
| Menyetujui/menolak transaksi | Tidak | Ya | Sesuai keputusan DPS bila relevan | Tidak otomatis | Baca |
| Mengelola keputusan DPS | Tidak | Tidak | Ya | Administrasi teknis terbatas | Baca |
| Mengelola akun/peran | Tidak | Tidak | Tidak | Ya | Baca sesuai kewenangan |
| Melihat audit trail | Terbatas sesuai hak | Sesuai kewenangan | Sesuai kewenangan | Operasional | Ya |
| Menerima data posisi dana | — | — | — | — | Sistem penerima melalui integrasi |

Matriks ini merupakan rancangan awal dan wajib divalidasi oleh BMTZ. Pemisahan tugas harus diterapkan agar administrator teknis tidak otomatis menjadi penyetuju transaksi keuangan.

## 3. Kebutuhan Fungsional

Bagian ini menyajikan ringkasan tujuh kelompok kebutuhan fungsional. Rincian user story, acceptance criteria, field list, aturan bisnis/validasi, dan skenario pengujian dijelaskan pada Bagian 4.

| ID | Modul | Ringkasan kebutuhan | Prioritas | Status |
|---|---|---|---|---|
| FR-01 | Referensi Peruntukan dan Aturan Syariah | Menyediakan master peruntukan, program terikat, serta referensi aturan syariah resmi dan berversi. | Must | Perlu konfirmasi sumber/master resmi |
| FR-02 | Posisi dan Saldo Dana | Mencatat dan menampilkan posisi saldo terpisah per peruntukan dan periode. | Must | Definisi saldo perlu konfirmasi |
| FR-03 | Pencatatan Hak Amil | Mencatat hak amil secara terpisah beserta dasar perhitungan dan referensi keputusan DPS. | Must | Formula/kadar perlu keputusan DPS |
| FR-04 | Perpindahan dan Penggunaan Dana | Mengelola pengajuan, persetujuan, validasi saldo, dan pembukuan penggunaan/perpindahan dana. | Must | Aturan perpindahan perlu konfirmasi |
| FR-05 | Keputusan DPS | Mengelola keputusan DPS bernomor versi, tanggal berlaku, dan riwayat keputusan. | Must | Mandat dan keputusan resmi perlu konfirmasi |
| FR-06 | Penyerahan Posisi Dana | Menyiapkan dan menyerahkan posisi dana kepada Balaka, Kelompok 11, dan Kelompok 12 serta memantau status integrasi. | Should | Kontrak API perlu disepakati |
| FR-07 | Pengguna, Audit, dan Operasi | Menyediakan login, RBAC, audit trail, dan pemantauan operasional. | Must | Detail kebijakan akses/retensi perlu konfirmasi |

## 4. Rincian Persyaratan Fungsional

Dokumen ini mengelompokkan kebutuhan ke dalam tepat tujuh modul. Rentang ID pada SRS sumber dipertahankan sebagai referensi/traceability.

## FR-01 — Modul Referensi Peruntukan dan Aturan Syariah (MOD-01)
**Pemetaan ID sumber:** FR-001–FR-004

Sistem menyediakan referensi peruntukan dana dan program terikat beserta aturan syariah yang menjadi dasar pencatatan posisi dana. Referensi mengikuti sumber data atau kelompok pemilik yang berwenang; sistem tidak membuat aturan syariah sendiri.

### User Stories dan Acceptance Criteria

**US-REF-001 — Melihat daftar peruntukan**

Sebagai staf keuangan, pengguna ingin melihat daftar peruntukan yang aktif agar pencatatan dana menggunakan kategori yang benar.
- Ketika daftar referensi berhasil dimuat, sistem menampilkan kode, nama, jenis, status, dan sumber referensi peruntukan yang tersedia.
- Ketika referensi tidak tersedia, sistem menampilkan informasi bahwa data belum tersedia dan tidak mengizinkan pemilihan kategori yang tidak valid.

**US-REF-002 — Melihat aturan syariah peruntukan**

Sebagai staf keuangan atau auditor, pengguna ingin melihat aturan syariah yang terkait dengan peruntukan agar dapat memeriksa dasar penggunaan dana.
- Ketika pengguna memilih peruntukan, sistem menampilkan aturan atau dokumen rujukan yang telah disediakan pihak berwenang.
- Jika aturan belum dikonfirmasi atau tidak memiliki sumber resmi, sistem menandainya sebagai perlu validasi dan tidak menganggapnya sebagai keputusan final.

### Field List dan Komponen UI

| Field/Komponen | Tipe/Kontrol | Sumber/Data | Keterangan/Validasi |
|---|---|---|---|
| Kode peruntukan | Teks/referensi | Sumber referensi | Wajib tersedia dan unik pada sumber |
| Nama peruntukan | Teks | Sumber referensi | Wajib tersedia |
| Jenis dana | Dropdown/referensi | Zakat, infak, sedekah, program terikat | Nilai mengikuti master resmi |
| Status | Badge/status | Aktif/tidak aktif | Hanya referensi aktif dapat dipilih untuk transaksi baru |
| Aturan/dokumen syariah | Tautan/dokumen | Referensi resmi | Sumber dan versi harus dapat ditelusuri |

### Aturan Bisnis / Validasi

| ID | Aturan | Pesan/Hasil Validasi |
|---|---|---|
| REF-01 | Peruntukan harus berasal dari master data yang disepakati. | Kategori tidak dikenal tidak dapat dipilih. |
| REF-02 | Program terikat wajib memiliki identitas program dan pembatasan penggunaan yang jelas. | Referensi program belum lengkap. |
| REF-03 | Perubahan aturan harus memiliki sumber, versi atau tanggal berlaku sesuai kebijakan pemilik. | Aturan belum tervalidasi. |

### Skenario Pengujian

| ID | Deskripsi | Jenis |
|---|---|---|
| AT-01 | Menampilkan daftar peruntukan valid | Happy Path |
| AT-02 | Mencoba memilih peruntukan yang tidak aktif/tidak dikenal | Negative |
| AT-03 | Membuka aturan yang belum memiliki sumber resmi | Negative |

## FR-02 — Modul Posisi dan Saldo Dana (MOD-02)
**Pemetaan ID sumber:** FR-010–FR-013

Sistem mencatat dan menampilkan posisi saldo secara terpisah untuk zakat, infak, sedekah, dan setiap program terikat. Perhitungan saldo tersedia harus mengikuti definisi yang disetujui BMTZ; definisi final saldo belum ditetapkan pada sumber.

### User Stories dan Acceptance Criteria

**US-BAL-001 — Melihat posisi dana**

Sebagai staf keuangan atau auditor, pengguna ingin melihat posisi saldo per peruntukan agar dapat memantau dana yang tersedia dan terikat.
- Ketika pengguna memilih periode atau peruntukan yang valid, sistem menampilkan saldo per kategori dan waktu pembaruan.
- Saldo untuk zakat, infak, sedekah, dan program terikat ditampilkan terpisah; sistem tidak menggabungkan saldo yang berbeda peruntukan.

**US-BAL-002 — Mencatat perubahan saldo**

Sebagai staf pencatat dana, pengguna ingin mencatat transaksi sumber perubahan saldo agar posisi dana selalu dapat ditelusuri.
- Ketika data transaksi sumber valid dan disimpan sesuai kewenangan, sistem memperbarui posisi saldo pada peruntukan terkait.
- Setiap perubahan saldo menyimpan referensi transaksi, waktu, dan identitas pelaku.

### Field List dan Komponen UI

| Field/Komponen | Tipe/Kontrol | Sumber/Data | Keterangan/Validasi |
|---|---|---|---|
| Peruntukan/program | Select | Master peruntukan | Wajib dipilih |
| Jenis transaksi sumber | Dropdown | Penerimaan/koreksi yang diizinkan | Nilai mengikuti proses yang disepakati |
| Nominal | Angka mata uang | Input/sumber transaksi | Harus lebih besar dari nol untuk transaksi penambahan |
| Periode/tanggal | Date picker | Input sistem/pengguna | Wajib sesuai transaksi |
| Saldo sebelum dan sesudah | Read-only | Hasil sistem | Dihitung dari catatan transaksi |
| Referensi transaksi | Teks/tautan | ID transaksi sumber | Wajib untuk penelusuran |

### Aturan Bisnis / Validasi

| ID | Aturan | Pesan/Hasil Validasi |
|---|---|---|
| BAL-01 | Saldo setiap peruntukan disimpan dan ditampilkan secara terpisah. | Saldo tidak boleh tercampur antarperuntukan. |
| BAL-02 | Setiap perubahan saldo harus memiliki referensi transaksi dan audit trail. | Referensi transaksi wajib diisi. |
| BAL-03 | Definisi saldo tersedia, saldo terikat, dan saldo dapat disalurkan harus dikonfirmasi sebelum implementasi final. | Definisi saldo belum ditetapkan. |

### Skenario Pengujian

| ID | Deskripsi | Jenis |
|---|---|---|
| AT-04 | Melihat posisi dana beberapa peruntukan secara terpisah | Happy Path |
| AT-05 | Mencatat perubahan saldo dengan referensi valid | Happy Path |
| AT-06 | Mencoba menyimpan perubahan tanpa referensi transaksi | Negative |

## FR-03 — Modul Pencatatan Hak Amil (MOD-03)
**Pemetaan ID sumber:** FR-020–FR-023

Sistem mencatat bagian hak amil secara terpisah dari dana yang akan disalurkan, termasuk nominal, dasar perhitungan, dan keputusan atau dokumen yang menjadi rujukan. Formula/kadar hak amil tidak ditetapkan dalam dokumen ini karena harus mengikuti keputusan DPS yang sah.

### User Stories dan Acceptance Criteria

**US-AMIL-001 — Mencatat hak amil**

Sebagai staf keuangan, pengguna ingin mencatat hak amil secara terpisah beserta dasar perhitungannya agar pencatatan dana transparan dan dapat diaudit.
- Ketika nominal, dasar perhitungan, peruntukan, dan referensi keputusan yang berlaku diisi lengkap, sistem menyimpan catatan hak amil secara terpisah.
- Ketika dasar atau keputusan yang menjadi rujukan belum tersedia, sistem menolak penetapan nilai final atau menandai catatan sebagai menunggu validasi sesuai kebijakan.

**US-AMIL-002 — Meninjau rincian hak amil**

Sebagai auditor atau pejabat berwenang, pengguna ingin melihat rincian dan dasar hak amil agar dapat memeriksa kesesuaiannya.
- Sistem menampilkan nominal, dasar perhitungan, versi keputusan, tanggal berlaku, dan riwayat perubahan jika tersedia.

### Field List dan Komponen UI

| Field/Komponen | Tipe/Kontrol | Sumber/Data | Keterangan/Validasi |
|---|---|---|---|
| Peruntukan | Select | Master peruntukan | Wajib dipilih |
| Nominal hak amil | Currency | Input/hasil perhitungan tervalidasi | Tidak boleh negatif |
| Dasar perhitungan | Textarea/dokumen | Dasar resmi | Wajib diisi |
| Keputusan DPS | Referensi dokumen | Nomor dan versi keputusan | Wajib untuk penetapan final |
| Tanggal berlaku | Date picker | Keputusan DPS | Wajib tersedia |
| Status validasi | Status | Draft/menunggu/disahkan | Mengikuti alur persetujuan |

### Aturan Bisnis / Validasi

| ID | Aturan | Pesan/Hasil Validasi |
|---|---|---|
| AMIL-01 | Hak amil harus dicatat terpisah dari dana yang akan disalurkan. | Hak amil tidak boleh digabung ke saldo penyaluran. |
| AMIL-02 | Formula dan kadar hak amil hanya boleh menggunakan keputusan DPS yang sah dan berlaku. | Dasar keputusan wajib tersedia. |
| AMIL-03 | Perubahan catatan hak amil harus dapat ditelusuri dan tidak menghapus histori. | Perubahan tercatat pada audit trail. |

### Skenario Pengujian

| ID | Deskripsi | Jenis |
|---|---|---|
| AT-07 | Mencatat hak amil dengan dasar dan keputusan valid | Happy Path |
| AT-08 | Mencoba menetapkan hak amil tanpa dasar keputusan | Negative |
| AT-09 | Memastikan saldo hak amil terpisah dari dana salur | Happy Path |

## FR-04 — Modul Perpindahan dan Penggunaan Dana (MOD-04)
**Pemetaan ID sumber:** FR-030–FR-036

Sistem mengelola pengajuan perpindahan atau penggunaan dana dengan mencatat peruntukan asal/tujuan, nominal, alasan, bukti, pengaju, dan pihak yang menyetujui. Sistem wajib mencegah saldo peruntukan menjadi negatif atau penggunaan melebihi saldo tersedia. Perpindahan antarperuntukan hanya dapat dilakukan jika diizinkan aturan resmi.

### User Stories dan Acceptance Criteria

**US-TRX-001 — Mengajukan penggunaan dana**

Sebagai staf keuangan, pengguna ingin mengajukan penggunaan dana dengan dasar dan bukti agar transaksi dapat diperiksa dan disetujui.
- Ketika seluruh data wajib diisi, sistem menyimpan pengajuan dengan status menunggu persetujuan.
- Pengajuan mencatat peruntukan, nominal, tujuan, alasan, dokumen pendukung, pengaju, dan waktu pengajuan.

**US-TRX-002 — Menyetujui atau menolak transaksi**

Sebagai pejabat penyetuju, pengguna ingin memeriksa dan memberikan keputusan atas pengajuan agar penggunaan dana sesuai kewenangan.
- Hanya pengguna dengan peran dan kewenangan yang sesuai yang dapat menyetujui atau menolak.
- Penolakan wajib memiliki alasan; keputusan dan identitas penyetuju dicatat.

**US-TRX-003 — Mencegah saldo tidak cukup**

Sebagai sistem, sistem harus memvalidasi saldo sebelum transaksi dibukukan agar saldo tidak menjadi negatif.
- Jika nominal melebihi saldo tersedia, sistem menolak pembukuan dan menampilkan alasan.
- Jika beberapa transaksi berjalan bersamaan, sistem memastikan total penggunaan tidak melampaui saldo yang tersedia.

### Field List dan Komponen UI

| Field/Komponen | Tipe/Kontrol | Sumber/Data | Keterangan/Validasi |
|---|---|---|---|
| Jenis transaksi | Radio/dropdown | Penggunaan/perpindahan | Wajib dipilih |
| Peruntukan asal | Select | Master peruntukan | Wajib untuk penggunaan/perpindahan |
| Peruntukan tujuan | Select | Master peruntukan | Wajib untuk perpindahan |
| Nominal | Currency | Input | Harus lebih besar dari nol |
| Tujuan dan alasan | Textarea | Input pengguna | Wajib diisi |
| Bukti pendukung | Upload/tautan | Dokumen | Sesuai kebijakan |
| Status persetujuan | Status | Draft/menunggu/disetujui/ditolak | Dikelola sistem |
| Penyetuju dan waktu | Read-only | Identitas sistem | Terisi saat keputusan diberikan |

### Aturan Bisnis / Validasi

| ID | Aturan | Pesan/Hasil Validasi |
|---|---|---|
| TRX-01 | Transaksi wajib memiliki dasar, tujuan, dan identitas pengaju. | Lengkapi dasar dan tujuan transaksi. |
| TRX-02 | Pembukuan hanya dilakukan setelah persetujuan sesuai matriks kewenangan. | Transaksi menunggu persetujuan. |
| TRX-03 | Nominal tidak boleh melebihi saldo tersedia pada peruntukan asal. | Saldo peruntukan tidak mencukupi. |
| TRX-04 | Perpindahan antarperuntukan hanya diizinkan jika aturan resmi memperbolehkannya. | Perpindahan tidak diizinkan oleh aturan peruntukan. |
| TRX-05 | Validasi saldo dan pembukuan harus konsisten untuk transaksi bersamaan. | Transaksi tidak dapat diproses karena saldo berubah; silakan periksa ulang. |

### Skenario Pengujian

| ID | Deskripsi | Jenis |
|---|---|---|
| AT-10 | Mengajukan penggunaan dana dengan data lengkap | Happy Path |
| AT-11 | Menyetujui pengajuan oleh pejabat berwenang | Happy Path |
| AT-12 | Menolak pengajuan dengan alasan | Happy Path |
| AT-13 | Mengajukan penggunaan melebihi saldo tersedia | Negative |
| AT-14 | Mencoba persetujuan oleh pengguna tanpa kewenangan | Negative |
| AT-15 | Dua transaksi bersamaan pada saldo yang sama | Negative |

## FR-05 — Modul Keputusan DPS (MOD-05)
**Pemetaan ID sumber:** FR-040–FR-045

Sistem mengelola keputusan DPS bernomor versi yang menjadi acuan aturan, termasuk kadar hak amil, golongan asnaf, dan perlakuan sisa dana program. Sistem mempertahankan versi terdahulu agar keputusan yang digunakan pada transaksi lama dapat ditelusuri.

### User Stories dan Acceptance Criteria

**US-DPS-001 — Mencatat keputusan DPS**

Sebagai perwakilan DPS yang berwenang, pengguna ingin mencatat keputusan dengan nomor versi dan tanggal berlaku agar sistem menggunakan aturan yang sah.
- Keputusan hanya dapat ditetapkan oleh pengguna yang memiliki kewenangan sesuai mandat BMTZ/DPS.
- Catatan keputusan memuat nomor, versi, tanggal ditetapkan, tanggal berlaku, ruang lingkup, dan dokumen pendukung.

**US-DPS-002 — Menelusuri versi keputusan**

Sebagai auditor, pengguna ingin melihat keputusan yang berlaku saat transaksi dilakukan agar dasar syariahnya dapat diverifikasi.
- Sistem menampilkan versi aktif dan versi terdahulu beserta periode berlakunya.
- Perubahan keputusan tidak menghapus atau menimpa histori versi sebelumnya.

### Field List dan Komponen UI

| Field/Komponen | Tipe/Kontrol | Sumber/Data | Keterangan/Validasi |
|---|---|---|---|
| Nomor keputusan | Text | Input | Wajib dan unik sesuai kebijakan |
| Versi | Text/angka | Input sistem/pengguna | Wajib |
| Tanggal ditetapkan | Date picker | Input | Wajib |
| Tanggal mulai berlaku | Date picker | Input | Wajib |
| Ruang lingkup | Multi-select | Kadar hak amil/asnaf/sisa program/lainnya | Minimal satu |
| Isi ketentuan | Textarea/dokumen | Keputusan resmi | Wajib |
| Status | Status | Draft/berlaku/tidak berlaku | Mengikuti otorisasi |

### Aturan Bisnis / Validasi

| ID | Aturan | Pesan/Hasil Validasi |
|---|---|---|
| DPS-01 | Keputusan DPS harus memiliki nomor dan versi yang dapat ditelusuri. | Nomor dan versi keputusan wajib diisi. |
| DPS-02 | Keputusan hanya berlaku sesuai tanggal efektif dan otorisasi yang disahkan. | Keputusan belum berlaku atau belum disahkan. |
| DPS-03 | Versi lama harus tetap dapat ditelusuri dan tidak boleh dihapus oleh pembaruan versi baru. | Riwayat keputusan dipertahankan. |
| DPS-04 | Isi aturan mengenai kadar hak amil, asnaf, dan sisa program mengikuti keputusan DPS; sistem tidak menetapkan nilainya sendiri. | Ketentuan harus merujuk keputusan resmi. |

### Skenario Pengujian

| ID | Deskripsi | Jenis |
|---|---|---|
| AT-16 | Mencatat keputusan DPS dengan nomor dan versi | Happy Path |
| AT-17 | Membuka versi keputusan terdahulu | Happy Path |
| AT-18 | Mencoba menerbitkan keputusan tanpa otorisasi | Negative |

## FR-06 — Modul Penyerahan Posisi Dana (MOD-06)
**Pemetaan ID sumber:** FR-050–FR-054

Sistem menyediakan posisi dana per peruntukan untuk diserahkan kepada Balaka, Kelompok 11 (Laporan Penghimpunan dan Tutup Periode), dan Kelompok 12 (Portal Transparansi Publik). Struktur data, kontrak API, frekuensi, dan autentikasi harus disepakati dengan penerima sebelum implementasi.

### User Stories dan Acceptance Criteria

**US-INT-001 — Menyiapkan data posisi dana**

Sebagai sistem, sistem harus menyediakan posisi dana per peruntukan agar sistem penerima memperoleh data yang konsisten.
- Data yang disiapkan memuat identitas peruntukan, periode/waktu posisi, saldo sesuai definisi yang disepakati, dan metadata sumber.
- Data yang diserahkan tidak boleh mencampur saldo antarperuntukan.

**US-INT-002 — Memantau status penyerahan**

Sebagai administrator atau staf berwenang, pengguna ingin melihat status pengiriman agar kegagalan integrasi dapat ditindaklanjuti.
- Sistem mencatat tujuan, waktu, status berhasil/gagal, dan ringkasan respons.
- Pengiriman ulang setelah kegagalan tidak boleh menggandakan pembaruan pada sistem penerima jika kontrak mendukung mekanisme idempotensi.

### Field List dan Komponen UI

| Field/Komponen | Tipe/Kontrol | Sumber/Data | Keterangan/Validasi |
|---|---|---|---|
| Tujuan integrasi | Select | Balaka/Kelompok 11/Kelompok 12 | Wajib dipilih |
| Periode posisi | Date/period | Periode laporan | Wajib |
| Data peruntukan | Payload terstruktur | Sumber posisi dana | Wajib sesuai kontrak |
| Waktu pengiriman | Datetime | Sistem | Otomatis |
| Status pengiriman | Status | Menunggu/berhasil/gagal | Otomatis |
| ID referensi pengiriman | Text | Sistem/penerima | Disimpan jika tersedia |

### Aturan Bisnis / Validasi

| ID | Aturan | Pesan/Hasil Validasi |
|---|---|---|
| INT-01 | Penerima hanya memperoleh data sesuai ruang lingkup dan hak akses yang disepakati. | Tujuan integrasi tidak valid. |
| INT-02 | Setiap pengiriman harus memiliki catatan status dan waktu. | Status pengiriman wajib tercatat. |
| INT-03 | Kegagalan pengiriman harus dapat diidentifikasi dan ditindaklanjuti. | Pengiriman gagal; lakukan pemeriksaan sebelum mencoba ulang. |
| INT-04 | Format payload dan endpoint tidak ditetapkan sebelum kontrak API disepakati. | Kontrak integrasi belum dikonfirmasi. |

### Skenario Pengujian

| ID | Deskripsi | Jenis |
|---|---|---|
| AT-19 | Menyerahkan posisi dana ke penerima yang valid | Happy Path |
| AT-20 | Mencatat kegagalan penyerahan dan melakukan retry | Negative/Recovery |
| AT-21 | Memastikan payload memisahkan setiap peruntukan | Happy Path |

## FR-07 — Modul Pengguna, Audit, dan Operasi (MOD-07)
**Pemetaan ID sumber:** FR-060–FR-063

Fungsi pendukung untuk autentikasi staf menggunakan akun Google, otorisasi berbasis tabel peran lokal, pencatatan audit trail, dan pemantauan operasional. Administrator subsistem tidak otomatis memiliki kewenangan menyetujui transaksi keuangan.

### User Stories dan Acceptance Criteria

**US-SEC-001 — Login staf**

Sebagai staf internal, pengguna ingin masuk menggunakan akun Google yang sah agar dapat mengakses fungsi sesuai peran.
- Sistem memverifikasi sesi login sebelum memberikan akses.
- Pengguna yang tidak terdaftar atau tidak aktif ditolak.

**US-SEC-002 — Membatasi akses berdasarkan peran**

Sebagai administrator, pengguna ingin mengelola pemetaan peran agar setiap pengguna hanya dapat melakukan tindakan yang diizinkan.
- Sistem memeriksa izin untuk melihat, membuat, menyetujui, mengubah referensi, dan mengelola keputusan.
- Percobaan akses tanpa izin ditolak dan dicatat.

**US-AUD-001 — Menelusuri aktivitas**

Sebagai auditor, pengguna ingin meninjau aktivitas penting agar perubahan saldo dan keputusan dapat dipertanggungjawabkan.
- Sistem mencatat pelaku, waktu, jenis tindakan, objek, dan hasil tindakan.
- Catatan audit tidak dapat diubah oleh pengguna biasa.

### Field List dan Komponen UI

| Field/Komponen | Tipe/Kontrol | Sumber/Data | Keterangan/Validasi |
|---|---|---|---|
| Akun pengguna | Login Google | Identitas terverifikasi | Wajib |
| Peran | Role select | Tabel peran lokal | Wajib ditetapkan |
| Hak akses | Permission matrix | Konfigurasi | Sesuai kewenangan |
| Audit log | Tabel | Pelaku, waktu, tindakan, objek, hasil | Dibuat otomatis |
| Status layanan | Dashboard operasi | Metrik/log/health | Untuk pemantauan |

### Aturan Bisnis / Validasi

| ID | Aturan | Pesan/Hasil Validasi |
|---|---|---|
| SEC-01 | Setiap akses staf harus melalui autentikasi akun Google yang sah. | Silakan login menggunakan akun yang terdaftar. |
| SEC-02 | Setiap tindakan dibatasi oleh RBAC dan matriks kewenangan. | Anda tidak memiliki hak akses untuk tindakan ini. |
| SEC-03 | Administrator teknis tidak otomatis memiliki hak menyetujui transaksi. | Persetujuan hanya dapat dilakukan oleh pejabat berwenang. |
| AUD-01 | Perubahan saldo, hak amil, transaksi, keputusan DPS, dan konfigurasi peran harus memiliki audit trail. | Aktivitas dicatat untuk kebutuhan audit. |
| OPS-01 | Sistem menyediakan log dan indikator operasional yang diperlukan untuk mendeteksi kegagalan layanan/integrasi. | Gangguan dicatat dan dapat ditinjau petugas operasi. |

### Skenario Pengujian

| ID | Deskripsi | Jenis |
|---|---|---|
| AT-22 | Login dengan akun Google terdaftar | Happy Path |
| AT-23 | Login dengan akun tidak terdaftar/nonaktif | Negative |
| AT-24 | Pengguna tanpa peran mencoba menyetujui transaksi | Negative |
| AT-25 | Meninjau audit trail setelah perubahan saldo | Happy Path |
| AT-26 | Memantau status layanan dan kegagalan integrasi | Happy Path |

## 5. Persyaratan Non-Fungsional

| ID | Kategori | Persyaratan |
|---|---|---|
| NFR-001 | Keamanan | Autentikasi staf menggunakan akun Google dan akses dibatasi melalui RBAC. |
| NFR-002 | Auditabilitas | Sistem mencatat pelaku, waktu, tindakan, objek, dan hasil untuk perubahan penting. |
| NFR-003 | Integritas data | Perubahan saldo dan pembukuan transaksi harus konsisten, termasuk transaksi bersamaan. |
| NFR-004 | Kinerja | Waktu respons dan volume transaksi target ditetapkan bersama BMTZ pada tahap desain; target numerik belum tersedia di sumber. |
| NFR-005 | Ketersediaan/operasi | Sistem menyediakan log dan indikator kesehatan layanan serta status integrasi. |
| NFR-006 | Interoperabilitas | Pertukaran data mengikuti kontrak API yang disepakati. |
| NFR-007 | Retensi | Masa simpan audit dan dokumen mengikuti kebijakan retensi BMTZ yang perlu dikonfirmasi. |

## 6. Ketergantungan

- Master peruntukan/program dari subsistem atau kelompok pemilik data yang ditetapkan.
- Keputusan DPS resmi untuk kadar hak amil, asnaf, dan perlakuan sisa dana program.
- Layanan login Google dan tabel peran lokal.
- Kontrak integrasi/API dengan Balaka, Kelompok 11, dan Kelompok 12.
- Definisi saldo dan kebijakan transaksi dari BMTZ.

## 7. Asumsi

- Daftar peruntukan dan program disediakan oleh pemilik data yang berwenang.
- Aturan syariah memiliki sumber resmi dan versi/tanggal berlaku.
- Staf internal memiliki akun Google yang sah.
- Pencatatan saldo sumber dapat ditelusuri melalui referensi transaksi.
- Formula hak amil, definisi saldo, dan matriks persetujuan belum dianggap final.

## 8. Isu Terbuka

- Definisi saldo tersedia, saldo terikat, saldo hak amil, dan saldo yang dapat disalurkan.
- Formula/kadar hak amil dan dokumen keputusan DPS yang berlaku.
- Matriks kewenangan pembuat, pemeriksa, dan penyetuju transaksi.
- Apakah perpindahan antarperuntukan diperbolehkan dan apa syaratnya.
- Perlakuan sisa dana program serta ketentuan asnaf.
- Prosedur koreksi, pembatalan, tutup periode, dan pembukaan kembali transaksi.
- Kontrak API, struktur payload, autentikasi, frekuensi, dan mekanisme retry untuk setiap penerima.
- Kebijakan retensi data dan audit.

## 9. Pertimbangan Masa Depan

- Dashboard analitik posisi dana dan tren peruntukan.
- Rekonsiliasi otomatis posisi dana dengan sistem penerima.
- Notifikasi transaksi menunggu persetujuan dan kegagalan integrasi.
- Ekspor laporan audit dan riwayat keputusan DPS.

## 10. Matriks Traceability dan Test Scenarios

| FR baru | Modul | ID FR sumber | Skenario uji |
|---|---|---|---|
| FR-01 | Modul Referensi Peruntukan dan Aturan Syariah (MOD-01) | FR-001–FR-004 | AT-01, AT-02, AT-03 |
| FR-02 | Modul Posisi dan Saldo Dana (MOD-02) | FR-010–FR-013 | AT-04, AT-05, AT-06 |
| FR-03 | Modul Pencatatan Hak Amil (MOD-03) | FR-020–FR-023 | AT-07, AT-08, AT-09 |
| FR-04 | Modul Perpindahan dan Penggunaan Dana (MOD-04) | FR-030–FR-036 | AT-10, AT-11, AT-12, AT-13, AT-14, AT-15 |
| FR-05 | Modul Keputusan DPS (MOD-05) | FR-040–FR-045 | AT-16, AT-17, AT-18 |
| FR-06 | Modul Penyerahan Posisi Dana (MOD-06) | FR-050–FR-054 | AT-19, AT-20, AT-21 |
| FR-07 | Modul Pengguna, Audit, dan Operasi (MOD-07) | FR-060–FR-063 | AT-22, AT-23, AT-24, AT-25, AT-26 |

## 11. Alur Proses Umum

Mulai → Login staf (akun Google) → Periksa peran dan kewenangan (RBAC) → Pilih fungsi/modul → Ambil referensi dan data → Isi atau tinjau data → Validasi data, aturan peruntukan, kewenangan, dan saldo → Jika tidak valid: tampilkan pesan dan kembali ke formulir → Jika valid: simpan/ajukan/setujui sesuai kewenangan → Catat audit trail dan perbarui posisi dana bila transaksi dibukukan → Jika diperlukan, serahkan posisi dana ke Balaka/Kelompok 11/Kelompok 12 → Catat status integrasi → Selesai.

## 12. Catatan Validasi dan Persetujuan

Dokumen FR ini berstatus draf v0.2. Sebelum menjadi baseline, BMTZ dan pihak berwenang perlu mengonfirmasi definisi saldo, formula hak amil, keputusan DPS, matriks persetujuan, aturan perpindahan dana, prosedur koreksi, serta kontrak integrasi.

| Peran | Nama | Keputusan | Tanggal / tanda tangan |
|---|---|---|---|
| Perwakilan BMTZ | [Belum diisi] | Setuju / revisi / ditolak | [Belum diisi] |
| Perwakilan DPS | [Belum diisi] | Setuju / revisi / ditolak | [Belum diisi] |
| Dosen / reviewer | [Belum diisi] | Setuju / revisi / ditolak | [Belum diisi] |
| Ketua Kelompok 4 | [Belum diisi] | Draf diajukan | [Belum diisi] |
