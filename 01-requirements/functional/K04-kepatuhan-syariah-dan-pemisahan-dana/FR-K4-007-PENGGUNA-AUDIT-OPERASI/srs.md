# Software Requirements Specification (SRS)

## FR-07 — Modul Pengguna, Audit, dan Operasi (MOD-07)

**Subsistem Kepatuhan Syariah dan Pemisahan Dana · Baitulmal Tazkia (BMTZ) · Kelompok 4**

| Atribut | Detail |
|---|---|
| ID dokumen | BMTZ-K4-SRS-FR07 |
| Dokumen induk | BMTZ-K4-FR-001 — Requirement Document, Functional Requirements v0.2 |
| ID FR | FR-07 (folder repo: `FR-K4-007-PENGGUNA-AUDIT-OPERASI`) |
| Pemetaan ID SRS sumber | FR-060 – FR-063 |
| Prioritas | Must |
| Versi | 0.1 — draf, belum baseline |
| Tanggal | 12 Desember 2026 |
| Status | Draf untuk validasi. Detail kebijakan akses dan retensi **perlu konfirmasi** BMTZ |

**Penanda status** (mengikuti Bagian 2.3 dokumen induk): **[SUMBER]** langsung dari dokumen induk · **[USULAN]** rincian yang disusun untuk memperjelas perilaku, perlu ditinjau · **[PERLU KONFIRMASI]** butuh keputusan tertulis BMTZ/pihak berwenang · **[BELUM BASELINE]**.

Artefak pendamping pada folder yang sama: [`user-story.md`](user-story.md) · [`field-validation.md`](field-validation.md) · [`bpmn.xml`](bpmn.xml) · [`ui-mockup/`](ui-mockup/index.html).

---

## 1. Pendahuluan

### 1.1 Tujuan
Dokumen ini menspesifikasikan kebutuhan perangkat lunak untuk Modul Pengguna, Audit, dan Operasi (MOD-07) pada Subsistem Kepatuhan Syariah dan Pemisahan Dana BMTZ. Modul ini adalah fungsi pendukung lintas-modul: semua modul lain (FR-01 s.d. FR-06) bergantung padanya untuk autentikasi, pembatasan akses, jejak audit, dan pemantauan operasional.

### 1.2 Ruang Lingkup
**Termasuk** **[SUMBER]**
1. Autentikasi staf internal menggunakan akun Google.
2. Otorisasi berbasis peran (RBAC) menggunakan tabel peran lokal dan matriks kewenangan.
3. Pencatatan dan peninjauan audit trail.
4. Pemantauan operasional (log, indikator kesehatan layanan, status integrasi).

**Termasuk sebagai rincian pendukung** **[USULAN]**: manajemen pengguna dan pemetaan peran oleh Administrator (diperlukan agar RBAC dengan tabel peran lokal dapat dioperasikan), halaman Akses Ditolak, dan Beranda berbasis peran.

**Tidak termasuk**
- Aturan bisnis fungsi lain (saldo, hak amil, transaksi, keputusan DPS, referensi, penyerahan posisi dana) — lihat FR-01 s.d. FR-06. MOD-07 hanya menyediakan pemeriksaan izin dan pencatatan audit untuk fungsi tersebut.
- Autentikasi donatur/publik, kata sandi lokal, dan *single sign-on* di luar akun Google.
- Ekspor laporan audit, notifikasi otomatis, dan dashboard analitik — dicatat sebagai pertimbangan masa depan pada dokumen induk Bagian 9.
- Target kinerja numerik (NFR-004 belum tersedia pada sumber).

### 1.3 Definisi dan Singkatan

| Istilah | Arti |
|---|---|
| BMTZ | Baitulmal Tazkia |
| DPS | Dewan Pengawas Syariah |
| RBAC | *Role-Based Access Control* — pembatasan akses berdasarkan peran |
| Audit trail | Catatan kronologis tindakan penting: pelaku, waktu, jenis tindakan, objek, hasil |
| Tabel peran lokal | Tabel pada subsistem yang memetakan email Google staf ke peran dan status aktif |
| Pejabat penyetuju | Peran yang berwenang menyetujui/menolak transaksi keuangan |
| Sistem penerima | Balaka, Kelompok 11, dan Kelompok 12 sebagai penerima data posisi dana |
| SoD | *Segregation of duties* — pemisahan tugas |

### 1.4 Referensi
1. BMTZ-K4-FR-001 Requirement Document — Functional Requirements v0.2 (3 Desember 2026), Bagian 2.4, 2.5, 3, 4 (FR-07), 5, 6–9, 10.
2. SRS Kelompok 4 v0.1 (sumber pemetaan ID FR-060 – FR-063).
3. OpenID Connect Core 1.0 / Google Sign-In (untuk autentikasi) — detail integrasi ditetapkan pada tahap desain.

---

## 2. Deskripsi Umum

### 2.1 Perspektif Produk
MOD-07 berada di lapisan keamanan dan operasi subsistem. Alur proses umum dokumen induk (Bagian 11) menempatkannya di awal alur ("Login staf → Periksa peran dan kewenangan") dan di akhir tiap transaksi ("Catat audit trail").

```
 Staf ──► [Login Google] ──► [Pemeriksaan peran RBAC] ──► FR-01..FR-06 (modul fungsional)
                  │                      │                         │
                  └──────────────┬───────┴─────────────────────────┘
                                 ▼
                         [Audit trail]  ◄── semua perubahan penting
                                 ▼
                   [Dashboard operasi] ◄── log & status integrasi (FR-06)
```

### 2.2 Peran Pengguna **[SUMBER]** (Bagian 2.4)

| Peran | Kode peran **[USULAN]** | Hubungan dengan MOD-07 |
|---|---|---|
| Staf keuangan / pencatat dana | `STAF_KEUANGAN` | Login; melihat audit terbatas pada aktivitasnya |
| Pejabat penyetuju | `PEJABAT_PENYETUJU` | Login; melihat audit sesuai kewenangan |
| Perwakilan DPS | `PERWAKILAN_DPS` | Login; melihat audit sesuai kewenangan |
| Administrator subsistem | `ADMIN_SUBSISTEM` | Mengelola akun dan peran; konfigurasi operasional; melihat audit operasional. **Tidak otomatis** berhak menyetujui transaksi |
| Auditor / pimpinan | `AUDITOR_PIMPINAN` | Akses baca atas pengguna/peran, audit trail penuh, dan dashboard operasi |
| Sistem penerima | — | Bukan pengguna login staf; akses melalui integrasi (FR-06) |
| Layanan Google Identity | — | Aktor eksternal penyedia identitas |

### 2.3 Matriks Akses Awal (relevan MOD-07) **[SUMBER]** Bagian 2.5 — *rancangan awal, wajib divalidasi BMTZ*

| Fungsi | Staf keuangan | Pejabat penyetuju | Perwakilan DPS | Administrator | Auditor/pimpinan |
|---|---|---|---|---|---|
| Melihat referensi peruntukan dan aturan | Ya | Ya | Ya | Ya | Ya |
| Mencatat posisi/sumber perubahan saldo | Ya | Sesuai penugasan | Tidak | Tidak otomatis | Baca |
| Mencatat hak amil | Ya | Review sesuai kewenangan | Menetapkan dasar/keputusan | Tidak otomatis | Baca |
| Mengajukan penggunaan/perpindahan dana | Ya | Sesuai kewenangan | Tidak | Tidak otomatis | Baca |
| Menyetujui/menolak transaksi | Tidak | Ya | Sesuai keputusan DPS bila relevan | Tidak otomatis | Baca |
| Mengelola keputusan DPS | Tidak | Tidak | Ya | Administrasi teknis terbatas | Baca |
| **Mengelola akun/peran** | Tidak | Tidak | Tidak | **Ya** | Baca sesuai kewenangan |
| **Melihat audit trail** | Terbatas sesuai hak | Sesuai kewenangan | Sesuai kewenangan | Operasional | **Ya** |
| Menerima data posisi dana | — | — | — | — | Sistem penerima melalui integrasi |
| **Memantau status layanan & integrasi** **[USULAN]** | Tidak | Tidak | Tidak | Ya (operasional) | Baca |

> Pemisahan tugas wajib diterapkan agar administrator teknis tidak otomatis menjadi penyetuju transaksi keuangan **[SUMBER]**. Baris terakhir adalah usulan karena matriks sumber tidak memuat fungsi pemantauan operasional secara eksplisit **[PERLU KONFIRMASI]**.

### 2.4 Batasan
- Autentikasi staf **hanya** melalui akun Google **[SUMBER]**.
- Otorisasi memakai **tabel peran lokal**, bukan atribut/grup dari Google **[SUMBER]**.
- Matriks kewenangan, kebijakan retensi, dan batas waktu sesi belum final **[SUMBER]/[PERLU KONFIRMASI]**.

### 2.5 Asumsi
1. Staf internal memiliki akun Google yang sah **[SUMBER]** (Bagian 7).
2. Setiap pengguna memiliki tepat satu peran aktif **[USULAN]**; jika BMTZ memerlukan multi-peran, aturan SoD (UM-04) harus dirancang ulang.
3. Pencatatan saldo sumber dapat ditelusuri melalui referensi transaksi **[SUMBER]** — memungkinkan audit trail merujuk objek.
4. Modul fungsional lain memanggil layanan audit MOD-07 pada setiap perubahan penting **[USULAN]**.

### 2.6 Ketergantungan **[SUMBER]** (Bagian 6)
- Layanan login Google dan tabel peran lokal.
- Kontrak integrasi/API dengan Balaka, Kelompok 11, dan Kelompok 12 (sumber data status integrasi).
- Kebijakan retensi data dan audit BMTZ.

---

## 3. Kebutuhan Fungsional

### 3.0 Ringkasan

| ID | Nama | Prioritas | Sumber | Status |
|---|---|---|---|---|
| FR-07.1 | Login staf dengan akun Google | Must | FR-060 | [SUMBER] — kebijakan sesi [PERLU KONFIRMASI] |
| FR-07.2 | Otorisasi berbasis peran (RBAC) & manajemen pengguna | Must | FR-061 | [SUMBER] — matriks [PERLU KONFIRMASI] |
| FR-07.3 | Audit trail | Must | FR-062 | [SUMBER] — retensi [PERLU KONFIRMASI] |
| FR-07.4 | Pemantauan operasional | Must | FR-063 | [SUMBER] ringkasan; rincian [USULAN] |

> Penomoran FR-07.1–FR-07.4 adalah sub-ID **[USULAN]** untuk memudahkan penelusuran. Pemetaan ke FR-060–FR-063 mengikuti urutan fungsi pada ringkasan FR-07 dan perlu dicocokkan dengan SRS Kelompok 4 v0.1.

---

### 3.1 FR-07.1 — Login Staf dengan Akun Google

**Deskripsi.** Sistem mengautentikasi staf internal melalui akun Google dan hanya memberi sesi kepada email yang terdaftar dan aktif pada tabel peran lokal. Pengguna terkait: semua peran staf. User story: US-SEC-001.

| Item | Uraian |
|---|---|
| Prakondisi | Staf memiliki akun Google; layanan Google Identity tersedia |
| Pemicu | Staf membuka aplikasi tanpa sesi aktif atau sesi berakhir |
| Pascakondisi sukses | Sesi aktif; peran termuat; audit `LOGIN_BERHASIL` tercatat; Beranda tampil |
| Pascakondisi gagal | Tidak ada sesi; audit `LOGIN_GAGAL` / `LOGIN_DITOLAK` tercatat; pesan tampil |

**Alur utama**
1. Staf memilih **Masuk dengan Google**.
2. Sistem mengalihkan staf ke autentikasi Google.
3. Google mengautentikasi staf dan mengembalikan token identitas.
4. Sistem memverifikasi token (penerbit, audiens, masa berlaku, email terverifikasi).
5. Sistem mencocokkan email dengan tabel pengguna lokal; memeriksa status **Aktif**.
6. Sistem membuat sesi, memuat peran, mencatat `LOGIN_BERHASIL`.
7. Sistem menampilkan Beranda dengan menu sesuai peran.

**Alur alternatif / pengecualian**

| Kode | Kondisi | Hasil |
|---|---|---|
| A1 | Autentikasi Google dibatalkan / token tidak valid | Tidak ada sesi; pesan SEC-06; audit `LOGIN_GAGAL` **[USULAN]** |
| A2 | Email tidak terdaftar | Ditolak; pesan SEC-01; audit `LOGIN_DITOLAK` **[SUMBER]** |
| A3 | Akun nonaktif | Ditolak; pesan SEC-04; audit `LOGIN_DITOLAK` **[SUMBER]** |
| A4 | Sesi tidak aktif melewati batas waktu | Sesi diakhiri; pesan SEC-05 **[USULAN]**; batas waktu **[PERLU KONFIRMASI]** (rujukan awal 30 menit) |
| A5 | Layanan Google tidak tersedia | Pesan galat; gangguan dicatat ke log operasi (OPS-01) **[USULAN]** |

**Aturan bisnis:** SEC-01, AUD-01. **Skenario uji:** AT-22, AT-23.

---

### 3.2 FR-07.2 — Otorisasi Berbasis Peran (RBAC) dan Manajemen Pengguna

**Deskripsi.** Setiap permintaan tindakan diperiksa terhadap peran pengguna dan matriks kewenangan. Administrator mengelola pemetaan email→peran→status. User story: US-SEC-002.

**Kebutuhan terperinci**

| ID | Kebutuhan | Penanda |
|---|---|---|
| FR-07.2-1 | Sistem memeriksa izin sebelum setiap tindakan melihat, membuat, menyetujui, mengubah referensi, dan mengelola keputusan | [SUMBER] |
| FR-07.2-2 | Pemeriksaan izin dilakukan di sisi server untuk setiap permintaan (antarmuka dan API); menyembunyikan menu saja tidak cukup | [USULAN] |
| FR-07.2-3 | Percobaan tanpa izin ditolak dengan pesan SEC-02 dan dicatat (`AKSES_DITOLAK`) | [SUMBER] |
| FR-07.2-4 | Administrator tidak otomatis berhak menyetujui/menolak transaksi; pesan SEC-03 | [SUMBER] |
| FR-07.2-5 | Administrator dapat menambah pengguna (email Google, nama, peran, status) | [USULAN] |
| FR-07.2-6 | Administrator dapat mengubah peran dan menonaktifkan/mengaktifkan pengguna; wajib mengisi alasan | [USULAN] |
| FR-07.2-7 | Pengguna tidak dihapus permanen; hanya dinonaktifkan agar jejak audit tetap utuh | [USULAN] |
| FR-07.2-8 | Administrator tidak dapat menonaktifkan/menurunkan peran akunnya sendiri; harus selalu ada ≥1 Administrator aktif | [USULAN] |
| FR-07.2-9 | Perubahan peran berlaku paling lambat pada permintaan berikutnya dari pengguna terkait (sesi aktif dievaluasi ulang) | [USULAN] |
| FR-07.2-10 | Setiap perubahan konfigurasi peran dicatat di audit trail (AUD-01) | [SUMBER] |
| FR-07.2-11 | Matriks hak akses ditampilkan read-only; perubahan matriks melalui pengendalian perubahan | [USULAN] |

**Alur manajemen pengguna (ringkas):** Administrator membuka Manajemen Pengguna → memilih Tambah/Ubah → mengisi form → sistem memvalidasi (format, keunikan, peran, alasan, aturan UM-01/02/04) → menyimpan → mencatat `PENGGUNA_DIBUAT`/`PERAN_DIUBAH`/`PENGGUNA_DINONAKTIFKAN` → menampilkan konfirmasi AUD-01.

**Aturan bisnis:** SEC-02, SEC-03, AUD-01, UM-01–UM-04 (lihat [`field-validation.md`](field-validation.md)). **Skenario uji:** AT-24.

---

### 3.3 FR-07.3 — Audit Trail

**Deskripsi.** Sistem mencatat aktivitas penting secara otomatis dan menyediakannya untuk ditinjau. User story: US-AUD-001.

| ID | Kebutuhan | Penanda |
|---|---|---|
| FR-07.3-1 | Mencatat pelaku, waktu, jenis tindakan, objek, dan hasil untuk setiap aktivitas penting | [SUMBER] |
| FR-07.3-2 | Aktivitas wajib tercatat: perubahan saldo, hak amil, transaksi, keputusan DPS, konfigurasi peran (AUD-01); ditambah autentikasi dan akses ditolak | [SUMBER] + [USULAN] |
| FR-07.3-3 | Catatan tidak dapat diubah/dihapus oleh pengguna biasa; tidak ada fungsi ubah/hapus pada UI/API | [SUMBER] |
| FR-07.3-4 | Tindakan yang ditolak (hak akses, validasi) juga dicatat dengan hasil "Ditolak" | [USULAN] |
| FR-07.3-5 | Pencatatan audit dilakukan atomik dengan tindakan yang dicatat; bila gagal dicatat, tindakan penting tidak diselesaikan | [USULAN] selaras NFR-003 |
| FR-07.3-6 | Peninjauan: filter rentang waktu, pelaku, modul/objek, jenis tindakan, hasil, kata kunci; urut terbaru | [USULAN] |
| FR-07.3-7 | Detail entri memuat nilai sebelum/sesudah bila relevan | [USULAN] |
| FR-07.3-8 | Cakupan data yang terlihat dibatasi per peran sesuai matriks 2.5 | [SUMBER]; rincian [PERLU KONFIRMASI] |
| FR-07.3-9 | Penyimpanan mengikuti kebijakan retensi BMTZ | [SUMBER] NFR-007; [PERLU KONFIRMASI] |

**Aturan bisnis:** AUD-01 – AUD-05. **Skenario uji:** AT-25.

---

### 3.4 FR-07.4 — Pemantauan Operasional

**Deskripsi.** Sistem menyediakan log dan indikator operasional untuk mendeteksi kegagalan layanan dan integrasi. User story: US-OPS-001 **[USULAN]**.

| ID | Kebutuhan | Penanda |
|---|---|---|
| FR-07.4-1 | Menyediakan log dan indikator operasional untuk mendeteksi kegagalan layanan/integrasi | [SUMBER] OPS-01 |
| FR-07.4-2 | Dashboard operasi menampilkan status kesehatan: aplikasi, basis data, layanan login Google | [SUMBER] ringkas; komponen [USULAN] |
| FR-07.4-3 | Menampilkan status penyerahan data ke Balaka, Kelompok 11, Kelompok 12 (tujuan, waktu, status, ringkasan respons) dari catatan FR-06 | [USULAN] |
| FR-07.4-4 | Gangguan dicatat dengan waktu, sumber, tingkat, pesan, dan status penanganan | [SUMBER] OPS-01 |
| FR-07.4-5 | Petugas operasi dapat menandai gangguan *Ditinjau* / *Selesai*; tindakan tercatat di audit trail | [USULAN] |
| FR-07.4-6 | Status dapat disegarkan manual dan diperbarui otomatis berkala | [USULAN]; interval [PERLU KONFIRMASI] |
| FR-07.4-7 | Akses dashboard dibatasi oleh RBAC | [USULAN] |

**Aturan bisnis:** OPS-01. **Skenario uji:** AT-26.

---

## 4. Kebutuhan Antarmuka

### 4.1 Antarmuka Pengguna
Prototipe antarmuka statis (HTML) berada pada [`ui-mockup/`](ui-mockup/index.html). Buka `index.html` di peramban; gunakan pemilih "Lihat sebagai" untuk melihat perbedaan menu/akses antarperan.

| No | Layar | Berkas | FR | Peran yang dapat mengakses **[USULAN]** |
|---|---|---|---|---|
| 1 | Login | `01-login.html` | FR-07.1 | Publik (sebelum login) |
| 2 | Beranda | `02-beranda.html` | FR-07.1/07.2 | Semua peran staf |
| 3 | Manajemen Pengguna & Peran | `03-manajemen-pengguna.html` | FR-07.2 | Administrator (ubah); Auditor (baca) |
| 4 | Matriks Hak Akses | `04-matriks-hak-akses.html` | FR-07.2 | Administrator, Auditor (baca) |
| 5 | Audit Trail | `05-audit-trail.html` | FR-07.3 | Semua peran dengan cakupan berbeda |
| 6 | Dashboard Operasi | `06-dashboard-operasi.html` | FR-07.4 | Administrator, Auditor (baca) |
| 7 | Akses Ditolak | `07-akses-ditolak.html` | FR-07.2 | Tampil saat akses ditolak |

Seluruh data pada mockup adalah **fiktif**.

### 4.2 Antarmuka Eksternal
| Antarmuka | Arah | Uraian | Status |
|---|---|---|---|
| Google Identity (OAuth 2.0 / OIDC) | Keluar–masuk | Autentikasi staf; token identitas diverifikasi sistem | Detail klien/redirect URI [PERLU KONFIRMASI] saat desain |
| Layanan audit internal | Masuk | Modul FR-01–FR-06 mengirim peristiwa audit (pelaku, tindakan, objek, hasil, nilai sebelum/sesudah) | [USULAN] |
| Layanan pemeriksaan izin | Masuk | Modul lain bertanya izin pengguna atas suatu tindakan | [USULAN] |
| Catatan penyerahan FR-06 | Masuk | Sumber status integrasi untuk dashboard | [USULAN] |

---

## 5. Kebutuhan Non-Fungsional Terkait

| ID | Kategori | Persyaratan (dokumen induk) | Penerapan pada MOD-07 | Status |
|---|---|---|---|---|
| NFR-001 | Keamanan | Autentikasi staf menggunakan akun Google dan akses dibatasi melalui RBAC | FR-07.1, FR-07.2; pemeriksaan sisi server; sesi aman | [SUMBER] |
| NFR-002 | Auditabilitas | Mencatat pelaku, waktu, tindakan, objek, hasil untuk perubahan penting | FR-07.3 | [SUMBER] |
| NFR-003 | Integritas data | Perubahan konsisten, termasuk transaksi bersamaan | Audit atomik dengan tindakan (FR-07.3-5) | [SUMBER] |
| NFR-004 | Kinerja | Target ditetapkan bersama BMTZ pada tahap desain | Belum ada angka; berlaku untuk login dan pencarian audit | [PERLU KONFIRMASI] |
| NFR-005 | Ketersediaan/operasi | Log dan indikator kesehatan layanan serta status integrasi | FR-07.4 | [SUMBER] |
| NFR-006 | Interoperabilitas | Pertukaran data mengikuti kontrak API | Antarmuka Google Identity & status integrasi | [SUMBER] |
| NFR-007 | Retensi | Masa simpan audit/dokumen mengikuti kebijakan BMTZ | FR-07.3-9 | [PERLU KONFIRMASI] |

**Pertimbangan keamanan tambahan [USULAN]:** komunikasi hanya melalui HTTPS; sesi menggunakan *cookie* `HttpOnly`/`Secure`; perlindungan CSRF; pembatasan laju percobaan login; alamat IP pada log diperlakukan sebagai data pribadi.

---

## 6. Model Data Konseptual **[USULAN]**

| Entitas | Atribut utama | Catatan |
|---|---|---|
| `pengguna` | id, email_google (unik), nama, peran_id, status (aktif/nonaktif), dibuat_pada, login_terakhir | Tabel peran lokal; tidak ada penghapusan fisik |
| `peran` | id, kode, nama, deskripsi | 5 peran staf |
| `izin` | id, kode_fungsi, deskripsi | Fungsi pada matriks 2.5 |
| `peran_izin` | peran_id, izin_id, tingkat (penuh/bersyarat/baca/tidak) | Konfigurasi matriks |
| `audit_log` | id, waktu, pelaku_email, pelaku_peran, tindakan, objek_tipe, objek_id, hasil, alasan, nilai_sebelum, nilai_sesudah, ip | Append-only; tanpa UPDATE/DELETE bagi aplikasi |
| `log_operasi` | id, waktu, sumber, tingkat, pesan, status, ditinjau_oleh, ditinjau_pada | Log gangguan (OPS-01) |
| `status_layanan` | komponen, status, diperiksa_pada, ringkasan | Hasil *health check* |

---

## 7. Traceability

| FR | User story | Aturan | NFR | Uji (AT) | Mockup | BPMN |
|---|---|---|---|---|---|---|
| FR-07.1 | US-SEC-001 | SEC-01, AUD-01 | NFR-001, NFR-002 | AT-22, AT-23 | 01, 02 | Pool "Login & Otorisasi" |
| FR-07.2 | US-SEC-002 | SEC-02, SEC-03, AUD-01, UM-01–04 | NFR-001, NFR-002 | AT-24 | 03, 04, 07 | Pool "Login & Otorisasi", "Manajemen Pengguna & Peran" |
| FR-07.3 | US-AUD-001 | AUD-01–05 | NFR-002, NFR-003, NFR-007 | AT-25 | 05 | Pool "Audit Trail & Operasi" |
| FR-07.4 | US-OPS-001 | OPS-01 | NFR-005 | AT-26 | 06 | Pool "Audit Trail & Operasi" |

### Skenario Uji **[SUMBER]** (Bagian 4, FR-07)

| ID | Deskripsi | Jenis | Langkah ringkas & hasil yang diharapkan **[USULAN]** |
|---|---|---|---|
| AT-22 | Login dengan akun Google terdaftar | Happy Path | Login dengan email aktif terdaftar → Beranda tampil, menu sesuai peran, audit `LOGIN_BERHASIL` |
| AT-23 | Login dengan akun tidak terdaftar/nonaktif | Negative | Login email tak terdaftar → SEC-01; email nonaktif → SEC-04; tanpa sesi; audit `LOGIN_DITOLAK` |
| AT-24 | Pengguna tanpa peran mencoba menyetujui transaksi | Negative | Akses fungsi persetujuan → ditolak SEC-02/SEC-03; audit `AKSES_DITOLAK`; saldo tidak berubah |
| AT-25 | Meninjau audit trail setelah perubahan saldo | Happy Path | Ubah saldo dengan referensi valid (FR-02) → entri `SALDO_DIUBAH` muncul dengan pelaku, waktu, objek, hasil |
| AT-26 | Memantau status layanan dan kegagalan integrasi | Happy Path | Simulasikan kegagalan penyerahan → dashboard menampilkan status Gagal dan log gangguan OPS-01 |

---

## 8. Isu Terbuka

Dikutip dari dokumen induk Bagian 8 yang relevan, ditambah isu yang muncul saat menyusun SRS ini.

| No | Isu | Asal |
|---|---|---|
| 1 | Matriks kewenangan final (termasuk cakupan audit per peran dan siapa yang boleh memantau operasi) | Dokumen induk §8 |
| 2 | Kebijakan retensi data dan audit | Dokumen induk §8 |
| 3 | Kontrak API/status integrasi per penerima (sumber data dashboard) | Dokumen induk §8 |
| 4 | Satu peran atau multi-peran per pengguna; implikasi pemisahan tugas | Tambahan |
| 5 | Durasi batas waktu sesi tidak aktif dan kebijakan sesi bersamaan | Tambahan |
| 6 | Apakah pesan login gagal boleh membedakan "tidak terdaftar" vs "nonaktif" | Tambahan |
| 7 | Pembatasan domain email Google (mis. hanya domain organisasi) atau boleh akun Google pribadi | Tambahan |
| 8 | Penyimpanan alamat IP/agen pengguna pada audit (kebijakan data pribadi) | Tambahan |
| 9 | Siapa yang berhak menandai gangguan *Ditinjau/Selesai* dan SLA penanganan | Tambahan |
| 10 | Pemetaan ID FR-060–FR-063 terhadap empat fungsi MOD-07 | Tambahan |

---

## 9. Pertimbangan Masa Depan **[SUMBER]** (relevan)
- Notifikasi transaksi menunggu persetujuan dan kegagalan integrasi.
- Ekspor laporan audit dan riwayat keputusan DPS.
- Dashboard analitik dan rekonsiliasi otomatis.

---

## 10. Riwayat Dokumen

| Versi | Tanggal | Penulis | Ringkasan | Status |
|---|---|---|---|---|
| 0.1 | 12-12-2026 | Kelompok 4 (FR-07) | Draf SRS FR-07 diturunkan dari BMTZ-K4-FR-001 v0.2 | Draf |
