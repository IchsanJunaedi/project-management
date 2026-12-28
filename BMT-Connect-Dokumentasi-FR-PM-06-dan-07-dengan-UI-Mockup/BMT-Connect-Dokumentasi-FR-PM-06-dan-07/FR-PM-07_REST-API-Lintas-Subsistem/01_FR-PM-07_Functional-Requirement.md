# DOKUMEN FUNCTIONAL REQUIREMENT (FR)
## FR-PM-07: Antarmuka Pertukaran Data REST API Lintas Subsistem

| Atribut Dokumen | Keterangan |
| :--- | :--- |
| **Proyek** | BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ) |
| **ID & Nama Fitur** | FR-PM-07 — Antarmuka Pertukaran Data REST API Lintas Subsistem |
| **Versi FR** | 2.0 (Mengacu FR Subsistem Pendataan Penerima Manfaat v2.0, 26 November 2026) |
| **Dokumen Referensi** | SRS-REQ-07 / BRS-05 · Non-UI (API) · Skenario Uji TS-PM-07 |
| **Prioritas** | Must |

---

### 1. Pendahuluan
Dokumen ini merinci spesifikasi kebutuhan fungsional (*Functional Requirement*) untuk **FR-PM-07**, yaitu penyediaan antarmuka REST API terautentikasi guna mendukung integrasi pertukaran data lintas subsistem antara Subsistem Pendataan Penerima Manfaat (Kelompok 9) dengan Subsistem Verifikasi Kelayakan (Kelompok 10) serta Portal Transparansi Publik (Kelompok 12).

### 2. Deskripsi Fungsional
Sistem menyediakan antarmuka REST API terautentikasi menggunakan mekanisme *Bearer Token* atau *OAuth2 Client Credentials* dengan pembatasan cakupan hak akses (*scope*) yang ketat per klien. Subsistem Verifikasi Kelayakan (Kelompok 10) menarik daftar calon penerima manfaat berstatus `'SiapVerifikasi'` dan mengirimkan pembaruan status hasil verifikasi kembali ke sistem pendataan. Sementara itu, Portal Transparansi Publik (Kelompok 12) menarik statistik agregat jumlah calon penerima tanpa informasi identitas pribadi (*Zero PII*) dengan menerapkan ambang privasi *k-anonymity* $\ge 3$.

### 3. User Stories
* **Sistem Kelompok 10 (Tarik Data):** Sebagai Sistem Kelompok 10, saya ingin menarik daftar pemohon berstatus `'SiapVerifikasi'` beserta dokumen pendukungnya agar tim lapangan dapat segera memulai survei kelayakan.
* **Sistem Kelompok 10 (Sinkronisasi Status):** Sebagai Sistem Kelompok 10, saya ingin mengirimkan pembaruan status hasil verifikasi agar status terkini pemohon tersinkronisasi secara akurat ke Subsistem Pendataan.
* **Portal Transparansi Publik (Kelompok 12):** Sebagai Portal Transparansi, saya ingin mengambil statistik agregat jumlah calon penerima tanpa data identitas pribadi agar informasi penyaluran dapat ditampilkan secara transparan kepada publik.

### 4. Spesifikasi Antarmuka & Kontrak Endpoint (Non-UI / API)
Fitur ini merupakan antarmuka layanan *back-end* (Non-UI / REST API) yang tidak memiliki tampilan antarmuka grafis. Rincian kontrak *endpoint* API dijabarkan dalam tabel berikut:

| Endpoint | Metode | Klien & Scope | Ringkasan Kontrak |
| :--- | :--- | :--- | :--- |
| `/api/v1/beneficiaries/ready-for-verification` | `GET` | Kelompok 10<br>(`scope: verification:read`) | Mengembalikan daftar pemohon berstatus `'SiapVerifikasi'` beserta biodata lengkap, susunan anggota KK, kondisi ekonomi awal, penanda/alasan duplikasi, dan *pre-signed URL* dokumen. |
| `/api/v1/beneficiaries/{reg_no}/verification-status` | `PATCH` | Kelompok 10<br>(`scope: verification:write`) | Menerima pembaruan status hasil verifikasi (`'DalamVerifikasi'`, `'Layak'`, atau `'TidakLayak'`) beserta catatan verifikator untuk disinkronkan ke Subsistem Pendataan (Kelompok 9). |
| `/api/v1/beneficiaries/public-recap` | `GET` | Portal Transparansi<br>(`scope: public:aggregate`) | Mengembalikan statistik agregat jumlah pemohon per kategori dan periode tanpa data identitas pribadi (*Zero PII*) dengan aturan *k-anonymity* $\ge 3$. |

### 5. Aturan Bisnis / Validasi
| Elemen Data / Input | Deskripsi Aturan Bisnis / Validasi | Pesan Kesalahan / Respons | Pelaku |
| :--- | :--- | :--- | :--- |
| **Autentikasi Klien API** | Setiap permintaan (*request*) ke *endpoint* API wajib menyertakan kredensial *Bearer Token* / *OAuth2 Client Credentials* yang sah. | `HTTP 401 Unauthorized` bila token tidak ada, tidak sah, atau kedaluwarsa. | Sistem |
| **Otorisasi Scope** | Setiap *endpoint* hanya dapat diakses oleh klien API yang memiliki *scope* izin yang sesuai dengan kontrak *endpoint* tersebut. | `HTTP 403 Forbidden` bila *scope* token tidak sesuai. | Sistem |
| **GET ready-for-verification** | *Endpoint* hanya mengembalikan rekaman pemohon yang berstatus `'SiapVerifikasi'`. Pemohon berstatus Draft atau lainnya tidak disertakan. | N/A | Kelompok 10 |
| **PATCH verification-status** | Nilai status yang diterima hanya `'DalamVerifikasi'`, `'Layak'`, atau `'TidakLayak'`, disertai catatan verifikator untuk disinkronkan secara *read-only* di antarmuka Kel. 9. | Status di luar daftar yang diizinkan ditolak (kode HTTP mengikuti kontrak galat validasi API). | Kelompok 10 |
| **GET public-recap** | Respons wajib bebas dari data identitas pribadi (*Zero PII*) dan menerapkan ambang agregasi minimal *k-anonymity* $\ge 3$. | Kelompok kategori/periode dengan jumlah $< 3$ tidak ditampilkan atau disamarkan. | Portal Transparansi |
| **Pencatatan Jejak Audit** | Setiap aktivitas pertukaran data lintas subsistem (`GET` maupun `PATCH`) wajib dicatat secara otomatis sebagai aksi `'API_SYNC'` pada tabel log audit. | N/A | Sistem |

### 6. Persyaratan Non-Fungsional (NFRs)
* **Keamanan (Security):** Otentikasi token wajib pada setiap *request*; penerapan prinsip hak akses minimum (*least privilege*) melalui *scope*; *pre-signed URL* dokumen berumur pendek (5 menit); serta jaminan *Zero PII* pada *endpoint* publik.
* **Interoperabilitas:** Pertukaran data menggunakan struktur format JSON yang konsisten dengan penerapan *versioning* jalur API (`/api/v1`).
* **Auditabilitas:** Seluruh pertukaran data API tercatat secara *immutable* pada log audit dengan jenis aksi `API_SYNC`.
* **Kinerja (Performance):** Waktu respons *endpoint* API berada dalam batas wajar untuk pemrosesan sinkronisasi data (target latensi spesifik belum ditetapkan pada SRS).

### 7. Ketergantungan (Dependencies)
* **FR-PM-03** (Unggah Dokumen Pendukung & Handoff) — menyediakan status `'SiapVerifikasi'` dan penyimpanan berkas pendukung untuk diterbitkan *pre-signed URL*.
* **FR-PM-02** (Pemeriksaan Otomatis Data Ganda) — menyediakan penanda dan catatan alasan duplikasi yang disertakan pada *payload* API Kelompok 10.
* **FR-PM-04** (Pencarian & Rekapitulasi Agregat) — menyediakan logika perhitungan statistik agregat untuk *endpoint* `public-recap`.
* **FR-PM-06** (Pencatatan Log Audit Akses Data Pribadi) — menyediakan mekanisme pencatatan jejak audit `API_SYNC`.
* **Kesiapan Mitra Integrasi** — Subsistem Verifikasi Kelayakan (Kelompok 10) dan Portal Transparansi Publik (Kelompok 12).

### 8. Asumsi
* Sistem mitra (Kelompok 10 dan Kelompok 12) telah terdaftar sebagai klien API yang sah dan memiliki kredensial token beserta *scope* yang sesuai.
* Seluruh pertukaran muatan data (*request body*) dan respons galat menggunakan standar RESTful berbasis JSON.

### 9. Isu Terbuka (Open Issues)
1. Aturan transisi status pada *endpoint* `PATCH`: apakah pembaruan status hanya diizinkan bagi pemohon yang saat ini berstatus `'SiapVerifikasi'` atau `'DalamVerifikasi'`.
2. Penetapan standar skema *payload* galat (`HTTP 400`, `404`, `422`) serta kebijakan pembatasan laju permintaan (*rate limiting*).
3. Mekanisme penanganan teknis untuk kelompok data kecil ($< 3$ pemohon) pada aturan *k-anonymity* (apakah baris data disembunyikan sepenuhnya atau digabungkan ke kategori lain).
4. Penetapan masa berlaku (*TTL*) *access token* dan mekanisme rotasi kredensial klien API.

### 10. Pertimbangan Masa Depan (Future Considerations)
* Penerapan mekanisme *Webhook* untuk mengirimkan notifikasi otomatis (*event-driven*) ke Kelompok 10 setiap kali terdapat pemohon baru berstatus `'SiapVerifikasi'`.
* Implementasi *rate limiting* dan paginasi berbasis *cursor* (*cursor-based pagination*) untuk menangani volume daftar pemohon yang besar.

### 11. Alur Pertukaran Data (Sequence Logika)
1. **Alur Penarikan Data oleh Kelompok 10 (`GET /api/v1/beneficiaries/ready-for-verification`):**
   * Klien Kelompok 10 mengirimkan permintaan `GET` dengan menyertakan *Bearer Token* (`scope: verification:read`).
   * API memvalidasi keabsahan token dan kesesuaian *scope*. Jika token tidak sah, sistem mengembalikan `HTTP 401 Unauthorized`; jika *scope* tidak sesuai, sistem mengembalikan `HTTP 403 Forbidden`.
   * Jika valid, sistem mencatat aktivitas `API_SYNC` ke Log Audit dan mengembalikan respons `HTTP 200` berisi daftar pemohon `'SiapVerifikasi'` beserta *signed URL* dokumen.
2. **Alur Pembaruan Status oleh Kelompok 10 (`PATCH /api/v1/beneficiaries/{reg_no}/verification-status`):**
   * Klien Kelompok 10 mengirimkan permintaan `PATCH` dengan token (`scope: verification:write`) beserta status baru dan catatan verifikator.
   * API memvalidasi token, *scope*, keberadaan nomor registrasi, dan nilai status (`'DalamVerifikasi'`, `'Layak'`, atau `'TidakLayak'`). Jika status tidak valid, permintaan ditolak dengan galat validasi.
   * Jika valid, sistem memperbarui status pemohon, mencatat aktivitas `API_SYNC` ke Log Audit, dan mengembalikan respons `HTTP 200`.
3. **Alur Pengambilan Rekap Publik oleh Portal Transparansi (`GET /api/v1/beneficiaries/public-recap`):**
   * Klien Portal Transparansi mengirimkan permintaan `GET` dengan token (`scope: public:aggregate`).
   * Setelah validasi token dan *scope* berhasil, sistem melakukan agregasi statistik tanpa PII dengan menerapkan ambang *k-anonymity* $\ge 3$ dan mengembalikan respons `HTTP 200`.