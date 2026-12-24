# DOKUMEN SPESIFIKASI FIELD & ATURAN VALIDASI
## FR-PM-07: Antarmuka Pertukaran Data REST API Lintas Subsistem

| Atribut Dokumen | Keterangan |
| :--- | :--- |
| **ID Fitur** | FR-PM-07 |
| **Referensi Kontrak** | SRS-REQ-07 / BRS-05 / REST API `/api/v1` |
| **Format Pertukaran Data** | `application/json` (UTF-8) |

---

### 1. Spesifikasi Header & Parameter Request/Response per Endpoint

#### A. Header Autentikasi Umum (Seluruh Endpoint)
| Nama Field / Header | Lokasi | Tipe Data | Wajib | Format / Nilai yang Diizinkan | Deskripsi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Authorization` | Request Header | String | Ya | `Bearer <access_token>` | Token OAuth2 Client Credentials / Bearer Token yang sah. |
| `Content-Type` | Request Header | String | Ya (PATCH) | `application/json` | Format *payload* permintaan JSON. |

#### B. Endpoint 1: `GET /api/v1/beneficiaries/ready-for-verification`
* **Scope Wajib:** `verification:read`
* **Field Response Payload (`data[]`):**

| Nama Field | Tipe Data | Wajib | Format / Nilai | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| `registration_no` | String | Ya | Nomor registrasi unik | Identitas pendaftaran calon penerima manfaat. |
| `status` | String | Ya | `'SiapVerifikasi'` | Hanya mengembalikan rekaman dengan status `'SiapVerifikasi'`. |
| `biodata` | Object | Ya | JSON Object | Data identitas lengkap kepala keluarga / pemohon. |
| `family_members` | Array of Object | Ya | JSON Array | Susunan anggota Kartu Keluarga (KK) pemohon. |
| `economic_condition` | Object | Ya | JSON Object | Ringkasan kondisi ekonomi awal hasil pendataan. |
| `duplicate_flag` | Object / Boolean | Ya | Penanda & alasan duplikasi | Informasi hasil pemeriksaan data ganda (`FR-PM-02`). |
| `documents` | Array of Object | Ya | Daftar objek dengan `signed_url` | Tautan *pre-signed URL* berkas pendukung dengan masa berlaku **5 menit**. |

#### C. Endpoint 2: `PATCH /api/v1/beneficiaries/{reg_no}/verification-status`
* **Scope Wajib:** `verification:write`
* **Field Path & Request Body:**

| Nama Field | Lokasi | Tipe Data | Wajib | Format / Nilai yang Diizinkan | Deskripsi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `reg_no` | Path Parameter | String | Ya | Nomor registrasi pemohon terdaftar | Target pemohon yang akan diperbarui status verifikasinya. |
| `verification_status` | Request Body | String (Enum) | Ya | `'DalamVerifikasi'`, `'Layak'`, `'TidakLayak'` | Status terbaru hasil proses verifikasi dari Kelompok 10. |
| `verifier_notes` | Request Body | String | Opsional / Sesuai Kontrak | Teks catatan verifikator | Catatan hasil survei/verifikasi yang ditampilkan *read-only* di Kelompok 9. |

#### D. Endpoint 3: `GET /api/v1/beneficiaries/public-recap`
* **Scope Wajib:** `public:aggregate`
* **Field Response Payload (`recap[]`):**

| Nama Field | Tipe Data | Wajib | Format / Nilai | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| `category` | String | Ya | Kategori asnaf / program | Pengelompokan penerima manfaat berdasarkan kategori. |
| `period` | String | Ya | Periode waktu (misal: `YYYY-MM`) | Periode pendataan calon penerima manfaat. |
| `total_count` | Integer | Ya | Bilangan bulat $\ge 3$ | Jumlah agregat pemohon (memenuhi syarat *k-anonymity* $\ge 3$ & *Zero PII*). |

---

### 2. Matriks Aturan Bisnis & Validasi API

| ID Validasi | Elemen / Endpoint | Aturan Bisnis & Logika Validasi | Kode HTTP & Respons Kesalahan | Pelaku |
| :--- | :--- | :--- | :--- | :--- |
| **VAL-PM07-01** | Autentikasi Token | Setiap *request* wajib membawa header `Authorization: Bearer <token>` yang valid dan belum kedaluwarsa. | `HTTP 401 Unauthorized` bila token tidak ada, rusak, atau kedaluwarsa. | Sistem |
| **VAL-PM07-02** | Otorisasi *Scope* | Token klien wajib memiliki *scope* yang cocok dengan *endpoint* tujuan (`verification:read`, `verification:write`, atau `public:aggregate`). | `HTTP 403 Forbidden` bila *scope* token tidak memiliki izin. | Sistem |
| **VAL-PM07-03** | Filter Status `GET ready-for-verification` | Query hanya menarik data dengan `status = 'SiapVerifikasi'`. Berkas dokumen dikemas sebagai *pre-signed URL* dengan TTL 5 menit. | Mengembalikan array kosong `[]` dengan `HTTP 200 OK` jika belum ada pemohon siap verifikasi. | Sistem |
| **VAL-PM07-04** | Validasi Enum `PATCH verification-status` | Nilai `verification_status` hanya menerima `'DalamVerifikasi'`, `'Layak'`, atau `'TidakLayak'`. | `HTTP 400 Bad Request` / `422 Unprocessable Entity` jika nilai status di luar daftar yang diizinkan. | Sistem |
| **VAL-PM07-05** | Validasi `reg_no` pada `PATCH` | Nomor registrasi `{reg_no}` harus ditemukan pada basis data Subsistem Pendataan. | `HTTP 404 Not Found` apabila nomor registrasi tidak terdaftar. | Sistem |
| **VAL-PM07-06** | Privasi *Zero PII* & *k-anonymity* | Respons `GET public-recap` dilarang memuat data pribadi (NIK, Nama, Alamat, No. HP) dan wajib menyaring/menyamarkan kelompok dengan jumlah $< 3$. | Kategori/periode dengan `total_count < 3` tidak ditampilkan secara eksplisit. | Sistem |
| **VAL-PM07-07** | Auditabilitas API | Setiap pemanggilan *endpoint* yang terautentikasi wajib memicu penulisan entri log `API_SYNC` ke tabel Log Audit (`FR-PM-06`). | N/A | Sistem |