# DOKUMEN USER STORIES & ACCEPTANCE CRITERIA
## FR-PM-07: Antarmuka Pertukaran Data REST API Lintas Subsistem

| Atribut Dokumen | Keterangan |
| :--- | :--- |
| **ID Fitur** | FR-PM-07 |
| **Referensi** | SRS-REQ-07 / BRS-05 / Non-UI (API) |
| **Total User Stories** | 3 User Stories Utama |

---

### US-PM-07-01: Penarikan Daftar Pemohon Siap Verifikasi oleh Kelompok 10
* **Peran (As a):** Sistem Subsistem Verifikasi Kelayakan (Kelompok 10)
* **Keinginan (I want to):** Menarik daftar calon penerima manfaat yang berstatus `'SiapVerifikasi'` beserta biodata lengkap, anggota KK, status duplikasi, dan tautan dokumen pendukungnya melalui REST API
* **Tujuan (So that):** Tim survei lapangan pada Kelompok 10 dapat segera memproses verifikasi kelayakan tanpa input ulang secara manual.
* **Prioritas:** Must

#### Acceptance Criteria (Kriteria Penerimaan):
1. **Given** Sistem Kelompok 10 mengirimkan permintaan `GET /api/v1/beneficiaries/ready-for-verification` dengan *Bearer Token* yang memiliki `scope: verification:read`, **When** permintaan diproses, **Then** sistem mengembalikan `HTTP 200 OK` berisi daftar pemohon berstatus `'SiapVerifikasi'` beserta *pre-signed URL* dokumen berumur 5 menit.
2. **Given** di dalam basis data terdapat pemohon berstatus `'Draft'` atau `'Layak'`, **When** endpoint `ready-for-verification` dipanggil, **Then** pemohon tersebut tidak disertakan dalam *payload* respons.
3. **Given** permintaan tidak menyertakan token atau token tidak valid, **When** memanggil endpoint, **Then** sistem mengembalikan `HTTP 401 Unauthorized`; dan jika *scope* tidak sesuai, mengembalikan `HTTP 403 Forbidden`.
4. **Given** penarikan data berhasil dilakukan, **When** memeriksa tabel Log Audit, **Then** tercatat satu entri baru dengan jenis aksi `API_SYNC`.

---

### US-PM-07-02: Sinkronisasi Pembaruan Status Verifikasi dari Kelompok 10
* **Peran (As a):** Sistem Subsistem Verifikasi Kelayakan (Kelompok 10)
* **Keinginan (I want to):** Mengirimkan pembaruan status hasil verifikasi beserta catatan verifikator ke Subsistem Pendataan melalui REST API
* **Tujuan (So that):** Status terkini dari setiap calon penerima manfaat tersinkronisasi secara akurat dan dapat dipantau secara *read-only* oleh petugas Kelompok 9.
* **Prioritas:** Must

#### Acceptance Criteria (Kriteria Penerimaan):
1. **Given** Sistem Kelompok 10 mengirimkan permintaan `PATCH /api/v1/beneficiaries/{reg_no}/verification-status` dengan `scope: verification:write` dan status `'DalamVerifikasi'`, `'Layak'`, atau `'TidakLayak'`, **When** nomor registrasi ditemukan, **Then** sistem memperbarui status dan catatan verifikator, mencatat log `API_SYNC`, serta mengembalikan `HTTP 200 OK`.
2. **Given** Sistem Kelompok 10 mengirimkan nilai status di luar daftar yang diizinkan (misal: `'Ditolak'` atau string kosong), **When** permintaan diproses, **Then** sistem menolak permintaan dengan kode galat validasi HTTP dan tidak mengubah status pemohon.
3. **Given** token yang digunakan hanya memiliki `scope: verification:read`, **When** memanggil endpoint `PATCH`, **Then** sistem menolak permintaan dengan `HTTP 403 Forbidden`.

---

### US-PM-07-03: Pengambilan Statistik Agregat Publik oleh Portal Transparansi
* **Peran (As a):** Portal Transparansi Publik (Kelompok 12)
* **Keinginan (I want to):** Mengambil statistik agregat jumlah calon penerima manfaat per kategori dan periode tanpa informasi identitas pribadi melalui REST API
* **Tujuan (So that):** Publik dapat memantau akuntabilitas dan sebaran pendataan penerima manfaat tanpa melanggar privasi data individu (UU PDP).
* **Prioritas:** Must

#### Acceptance Criteria (Kriteria Penerimaan):
1. **Given** Portal Transparansi memanggil `GET /api/v1/beneficiaries/public-recap` dengan token ber-`scope: public:aggregate`, **When** permintaan diproses, **Then** sistem mengembalikan `HTTP 200 OK` berisi angka statistik agregat tanpa atribut PII (NIK, nama, alamat lengkap, nomor telepon).
2. **Given** terdapat kategori atau periode dengan jumlah pemohon kurang dari 3 ($< 3$), **When** sistem menyusun respons agregasi, **Then** kelompok data tersebut tidak ditampilkan secara rinci atau disamarkan untuk memenuhi ambang *k-anonymity* $\ge 3$.
3. **Given** permintaan rekap publik berhasil diproses, **When** memeriksa tabel Log Audit, **Then** sistem mencatat aktivitas tersebut sebagai jenis aksi `API_SYNC`.