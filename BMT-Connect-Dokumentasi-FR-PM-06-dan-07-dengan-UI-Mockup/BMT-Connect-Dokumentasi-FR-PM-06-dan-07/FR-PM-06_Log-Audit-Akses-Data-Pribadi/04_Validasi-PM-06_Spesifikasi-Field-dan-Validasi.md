# DOKUMEN SPESIFIKASI FIELD & ATURAN VALIDASI
## FR-PM-06: Pencatatan Log Audit Akses Data Pribadi (Immutable & Fail-Closed)

| Atribut Dokumen | Keterangan |
| :--- | :--- |
| **ID Fitur** | FR-PM-06 |
| **Referensi UI / API** | UI-08 (Log Audit Akses Data Pribadi) & Internal Audit Service |
| **Zona Waktu Standar** | Waktu Indonesia Barat (WIB / UTC+7) |

---

### 1. Spesifikasi Struktur Field Log Audit (`UI-08` & Skema Data)

| No | Nama Field | Tipe Data / Komponen UI | Wajib (Mandatory) | Sifat Akses | Format / Nilai yang Diizinkan | Deskripsi |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `log_id` | UUID / BigInt (Internal) | Ya | System-Generated | Auto-increment / UUIDv4 | Pengenal unik setiap baris catatan log audit. |
| 2 | `timestamp_wib` | DateTime / Kolom Tabel | Ya | *Read-Only* | `YYYY-MM-DD HH:mm:ss WIB` (UTC+7) | Waktu persis saat peristiwa akses atau perubahan data terjadi. |
| 3 | `actor_identity` | String / Kolom Tabel | Ya | *Read-Only* | Nama/ID Pengguna Internal atau ID Klien API | Identitas aktor yang memicu aktivitas pada data pribadi. |
| 4 | `registration_no` | String / Kolom Tabel | Ya | *Read-Only* | Format Nomor Registrasi Pemohon | Nomor registrasi calon penerima manfaat yang datanya diakses/diubah. |
| 5 | `action_type` | Enum / Kolom Tabel | Ya | *Read-Only* | `CREATE`, `VIEW_DETAIL`, `VIEW_DOC`, `UPDATE`, `API_SYNC` | Klasifikasi jenis aktivitas yang dilakukan terhadap data pribadi. |
| 6 | `source_ip` | String (IPv4/IPv6) / Kolom Tabel | Ya | *Read-Only* | Format IP valid (misal: `192.168.1.10`) | Alamat IP sumber permintaan dari pengguna atau server klien API. |

---

### 2. Matriks Aturan Bisnis & Validasi Sistem

| ID Validasi | Elemen / Kondisi | Aturan Bisnis & Logika Validasi | Respons / Pesan Kesalahan | Pelaku |
| :--- | :--- | :--- | :--- | :--- |
| **VAL-PM06-01** | Kelengkapan Atribut Log | Sistem wajib memvalidasi bahwa seluruh 5 atribut utama (`Timestamp WIB`, `Aktor/Klien API`, `No. Registrasi`, `Jenis Aksi`, `Alamat IP`) terisi sebelum menyimpan entri log. | Transaksi pencatatan log ditolak apabila ada atribut wajib yang bernilai *null* atau kosong. | Sistem |
| **VAL-PM06-02** | Validasi Nilai `Jenis Aksi` | Nilai field `Jenis Aksi` hanya boleh berasal dari daftar enumerasi yang ditetapkan: `CREATE`, `VIEW_DETAIL`, `VIEW_DOC`, `UPDATE`, atau `API_SYNC`. | Penolakan penulisan log jika jenis aksi berada di luar nilai yang diizinkan. | Sistem |
| **VAL-PM06-03** | Kebijakan *Append-Only* (*Immutable*) | Tabel log audit hanya mengizinkan operasi `INSERT` dan `SELECT`. Antarmuka `UI-08` dilarang menampilkan kontrol edit/hapus, dan *database role* aplikasi dicabut hak `UPDATE` serta `DELETE`-nya. | Operasi ubah/hapus ditolak oleh basis data (*Permission Denied*) dan tidak tersedia di UI. | Sistem / DB |
| **VAL-PM06-04** | Kebijakan *Fail-Closed* (`VIEW_DOC`) | Pada saat akses dokumen sensitif (`VIEW_DOC`), penulisan log dilakukan secara sinkron (*blocking*). Jika penyimpanan log gagal, sistem wajib membatalkan pembuatan *pre-signed URL*. | Menampilkan pesan galat bahwa akses dokumen dibatalkan karena pencatatan audit gagal (redaksi final menunggu konfirmasi). | Sistem |
| **VAL-PM06-05** | Standarisasi Zona Waktu | Seluruh pencatatan waktu wajib dikonversi dan disimpan secara konsisten dalam zona waktu WIB (UTC+7). | N/A | Sistem |