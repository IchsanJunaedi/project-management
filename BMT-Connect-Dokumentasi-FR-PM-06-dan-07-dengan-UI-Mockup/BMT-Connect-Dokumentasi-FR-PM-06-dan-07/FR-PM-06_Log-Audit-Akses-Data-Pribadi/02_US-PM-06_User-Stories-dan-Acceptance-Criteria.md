# DOKUMEN USER STORIES & ACCEPTANCE CRITERIA
## FR-PM-06: Pencatatan Log Audit Akses Data Pribadi (Immutable & Fail-Closed)

| Atribut Dokumen | Keterangan |
| :--- | :--- |
| **ID Fitur** | FR-PM-06 |
| **Referensi** | SRS-REQ-06 / NFR-S3 / UI-08 |
| **Total User Stories** | 3 User Stories Utama |

---

### US-PM-06-01: Pemantauan Jejak Audit Akses Data Pribadi
* **Peran (As a):** Auditor / Admin
* **Keinginan (I want to):** Melihat riwayat lengkap siapa saja yang mengakses atau mengubah data pribadi calon penerima manfaat beserta waktu aksesnya
* **Tujuan (So that):** Kepatuhan pengelolaan data pribadi terhadap UU No. 27 Tahun 2022 (UU PDP) dapat diaudit dan dibuktikan secara transparan.
* **Prioritas:** Must

#### Acceptance Criteria (Kriteria Penerimaan):
1. **Given** pengguna login dengan peran yang berwenang dan membuka halaman Log Audit (`UI-08`), **When** halaman selesai dimuat, **Then** sistem menampilkan tabel *read-only* berisi kolom: `Timestamp (WIB)`, `Aktor / Klien API`, `No. Registrasi`, `Jenis Aksi`, dan `Alamat IP`.
2. **Given** terjadi aktivitas `CREATE`, `VIEW_DETAIL`, `VIEW_DOC`, `UPDATE`, atau `API_SYNC` pada data pemohon, **When** aktivitas diproses sistem, **Then** satu entri log baru otomatis tercatat dengan waktu dalam zona WIB (UTC+7).
3. **Given** pengguna melihat tabel Log Audit pada `UI-08`, **When** memeriksa seluruh baris dan antarmuka halaman, **Then** tidak ditemukan tombol, tautan, ataupun menu konteks untuk mengubah atau menghapus entri log.

---

### US-PM-06-02: Integritas Catatan Log Audit (Immutable / Append-Only)
* **Peran (As a):** Pemilik Sistem (System Owner)
* **Keinginan (I want to):** Memastikan seluruh catatan log audit yang telah tersimpan tidak dapat diubah maupun dihapus oleh siapa pun (termasuk administrator aplikasi)
* **Tujuan (So that):** Integritas dan keabsahan bukti jejak audit tetap terjaga dan bebas dari manipulasi data.
* **Prioritas:** Must

#### Acceptance Criteria (Kriteria Penerimaan):
1. **Given** terdapat entri log yang sudah tersimpan di dalam basis data audit, **When** akun aplikasi atau pengguna mencoba menjalankan perintah `UPDATE` atau `DELETE` terhadap tabel log, **Then** basis data menolak operasi tersebut dan mempertahankan isi log tetap utuh.
2. **Given** sistem berjalan dalam operasi normal, **When** ada pencatatan peristiwa baru, **Then** sistem hanya melakukan operasi penambahan baris baru (*append-only*) tanpa menimpa catatan sebelumnya.

---

### US-PM-06-03: Mekanisme Fail-Closed pada Akses Dokumen Sensitif
* **Peran (As a):** Pemilik Data (Calon Penerima Manfaat)
* **Keinginan (I want to):** Akses ke dokumen pribadi saya otomatis dibatalkan apabila sistem gagal mencatat jejak audit atas pembukaan dokumen tersebut
* **Tujuan (So that):** Tidak ada satu pun pihak yang dapat melihat dokumen sensitif saya tanpa meninggalkan bukti jejak audit yang sah.
* **Prioritas:** Must

#### Acceptance Criteria (Kriteria Penerimaan):
1. **Given** seorang pengguna meminta pratinjau dokumen lampiran sensitif pemohon (`VIEW_DOC`), **When** sistem mencoba menulis entri log audit ke basis data namun proses penulisan gagal (misalnya koneksi DB terputus atau *write error*), **Then** sistem membatalkan proses akses, tidak menerbitkan *pre-signed URL*, dan menampilkan pesan galat pembatalan akses.
2. **Given** seorang pengguna meminta pratinjau dokumen lampiran sensitif (`VIEW_DOC`), **When** sistem berhasil menyimpan entri log audit secara sinkron, **Then** sistem menerbitkan *pre-signed URL* dokumen agar berkas dapat ditampilkan kepada pengguna.