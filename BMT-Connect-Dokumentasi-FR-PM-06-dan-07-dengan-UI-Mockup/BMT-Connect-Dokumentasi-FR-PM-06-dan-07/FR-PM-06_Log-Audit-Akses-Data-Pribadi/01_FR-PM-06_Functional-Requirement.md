# DOKUMEN FUNCTIONAL REQUIREMENT (FR)
## FR-PM-06: Pencatatan Log Audit Akses Data Pribadi (Immutable & Fail-Closed)

| Atribut Dokumen | Keterangan |
| :--- | :--- |
| **Proyek** | BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ) |
| **ID & Nama Fitur** | FR-PM-06 — Pencatatan Log Audit Akses Data Pribadi (Immutable & Fail-Closed) |
| **Versi FR** | 2.0 (Mengacu FR Subsistem Pendataan Penerima Manfaat v2.0, 26 November 2026) |
| **Dokumen Referensi** | SRS-REQ-06 / NFR-S3 · Mockup UI-08 · Skenario Uji TS-PM-06 |
| **Prioritas** | Must |

---

### 1. Pendahuluan
Dokumen ini merinci spesifikasi kebutuhan fungsional (*Functional Requirement*) untuk **FR-PM-06**, yaitu pencatatan jejak audit (*audit trail*) yang tidak dapat diubah maupun dihapus atas setiap aktivitas akses dan perubahan data pribadi pada Subsistem Pendataan Penerima Manfaat sesuai ketentuan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).

### 2. Deskripsi Fungsional
Sistem merekam jejak audit bersifat *append-only* untuk setiap pembukaan detail biodata pemohon, pratinjau dokumen lampiran sensitif, perubahan data pemohon, serta pertukaran data melalui REST API. Sistem menerapkan prinsip *fail-closed* pada akses dokumen sensitif: apabila proses penulisan log audit gagal dilakukan (misalnya akibat gangguan koneksi atau penulisan basis data), sistem secara otomatis membatalkan pemberian akses ke dokumen sensitif tersebut.

### 3. User Stories
* **Auditor / Admin:** Sebagai Auditor/Admin, saya ingin melihat siapa mengakses data pribadi dan kapan waktu aksesnya, agar kepatuhan terhadap UU PDP dapat dibuktikan secara transparan.
* **Pemilik Sistem:** Sebagai Pemilik Sistem, saya ingin catatan log tidak dapat diubah atau dihapus oleh siapa pun agar integritas bukti audit tetap tepercaya.
* **Pemilik Data:** Sebagai Pemilik Data, saya ingin akses ke dokumen pribadi saya otomatis dibatalkan bila jejak auditnya tidak dapat dicatat oleh sistem.

### 4. Tampilan Antarmuka Pengguna (UI)
#### UI 4.1: Log Audit Akses Data Pribadi (UI-08)
* **Fungsionalitas Utama:** Menampilkan riwayat lengkap akses dan perubahan data pribadi calon penerima manfaat.
* **Peran Pengguna:** Sesuai hak akses berbasis peran (peran penampil log perlu dikonfirmasi lebih lanjut — lihat Bagian 9: Isu Terbuka).
* **Fitur Kunci / Catatan:** Tabel bersifat *read-only*; antarmuka tidak menyediakan tombol maupun kontrol edit/hapus untuk peran mana pun.

| Seksi | Field / Komponen | Tipe / Control | Aturan Validasi |
| :--- | :--- | :--- | :--- |
| Tabel Log | Timestamp (WIB), Aktor/Klien API, No. Registrasi, Jenis Aksi, Alamat IP | Table | *Read-only*; *append-only* (tanpa aksi ubah/hapus) |

### 5. Aturan Bisnis / Validasi
| Elemen Data / Input | Deskripsi Aturan Bisnis / Validasi | Pesan Kesalahan / Respons | Pelaku |
| :--- | :--- | :--- | :--- |
| **Isi Log Audit** | Setiap entri log wajib merekam Timestamp (WIB), identitas aktor atau klien API, nomor registrasi pemohon, jenis aksi (`CREATE`, `VIEW_DETAIL`, `VIEW_DOC`, `UPDATE`, `API_SYNC`), serta alamat IP sumber. | N/A | Sistem |
| **Append-Only (Immutable)** | Catatan log yang telah tersimpan tidak dapat diubah maupun dihapus. Antarmuka tidak menyediakan tombol edit/hapus, dan hak akses basis data membatasi operasi `UPDATE`/`DELETE`. | N/A | Sistem |
| **Fail-Closed pada Dokumen Sensitif** | Jika penulisan log audit gagal dilakukan, proses pembukaan atau pratinjau dokumen sensitif langsung dibatalkan sehingga *pre-signed URL* tidak diterbitkan. | Pesan galat akses dibatalkan (redaksi pesan belum ditetapkan) | Sistem |

### 6. Persyaratan Non-Fungsional (NFRs)
* **Keamanan & Kepatuhan:** Log bersifat *immutable / append-only* untuk memenuhi prinsip akuntabilitas dan pelindungan data pribadi sesuai UU PDP (`NFR-S3`).
* **Keandalan (Reliability):** Menerapkan mekanisme *fail-closed* pada setiap akses dokumen sensitif agar tidak terjadi akses tanpa jejak audit.
* **Kinerja (Performance):** Proses penulisan log audit secara sinkron tidak boleh memperlambat waktu respons akses data secara signifikan (target latensi spesifik belum ditetapkan).

### 7. Ketergantungan (Dependencies)
* **FR-PM-01** (Pendataan Pemohon Baru & Pembaruan Data) — memicu pencatatan aksi `CREATE` dan `UPDATE`.
* **FR-PM-03** (Unggah & Pratinjau Dokumen Pendukung) — memicu pencatatan aksi `VIEW_DOC` dan menerapkan mekanisme *fail-closed*.
* **FR-PM-04** (Pencarian & Tampilan Detail Pemohon) — memicu pencatatan aksi `VIEW_DETAIL`.
* **FR-PM-07** (Antarmuka Pertukaran Data REST API) — memicu pencatatan aksi `API_SYNC`.
* **FR-PM-05** (Pembatasan Akses Berbasis Peran / RBAC) — mengatur otorisasi peran yang berhak mengakses halaman Log Audit.
* **Konfigurasi Basis Data** — pembatasan hak akses (*privileges*) pada tingkat skema/tabel log untuk mencegah operasi `UPDATE` dan `DELETE` dari akun aplikasi.

### 8. Asumsi
* Zona waktu standar pencatatan seluruh *timestamp* pada tabel log audit adalah Waktu Indonesia Barat (WIB / UTC+7).
* Penulisan entri log audit dilakukan secara sinkron (*blocking*) sebelum sistem memberikan akses atau menerbitkan *pre-signed URL* dokumen sensitif.

### 9. Isu Terbuka (Open Issues)
1. Penetapan definitif peran pengguna yang diperbolehkan melihat halaman Log Audit (`UI-08`).
2. Penetapan masa retensi (lama penyimpanan) catatan log audit sesuai kebijakan internal BMTZ dan regulasi.
3. Klarifikasi apakah kebijakan *fail-closed* juga diberlakukan pada aksi `VIEW_DETAIL`, atau dibatasi khusus pada akses dokumen sensitif (`VIEW_DOC`).
4. Penentuan apakah aktivitas autentikasi (login/logout) dan pengelolaan akun pengguna turut dicatat sebagai jenis aksi tersendiri pada tabel log ini.
5. Spesifikasi detail untuk fitur pencarian, pemfilteran, dan ekspor data pada tampilan Log Audit.

### 10. Pertimbangan Masa Depan (Future Considerations)
* Penerapan penandatanganan hash berantai (*cryptographic hash chaining / tamper-evident logging*) untuk verifikasi integritas log secara matematis.
* Implementasi sistem peringatan dini (*automated alerting*) apabila terdeteksi pola akses data pribadi yang tidak wajar atau mencurigakan.

### 11. Alur Proses (Flowchart Logika)
1. Pengguna atau klien API memicu aksi pada data pribadi (buka dokumen sensitif, buka detail biodata, buat data baru, ubah data, atau sinkronisasi API).
2. Sistem mengevaluasi jenis aksi yang dilakukan:
   * **Jika aksi adalah Buka Dokumen Sensitif:** Sistem menulis log audit dengan jenis aksi `VIEW_DOC` secara sinkron. Jika penulisan log gagal, sistem membatalkan akses dokumen (*Fail-Closed*) dan menampilkan pesan galat. Jika berhasil, sistem menerbitkan *pre-signed URL* dokumen.
   * **Jika aksi adalah Buka Detail, Buat, Ubah, atau Sinkron API:** Sistem menulis log audit sesuai jenis aksi (`VIEW_DETAIL`, `CREATE`, `UPDATE`, atau `API_SYNC`) dan memproses aksi tersebut.
3. Entri log tersimpan secara *append-only* ke dalam basis data dan ditampilkan pada tabel Log Audit *read-only* (`UI-08`).
4. Apabila terdapat upaya untuk mengubah (`UPDATE`) atau menghapus (`DELETE`) catatan log, sistem secara otomatis menolak permintaan tersebut.