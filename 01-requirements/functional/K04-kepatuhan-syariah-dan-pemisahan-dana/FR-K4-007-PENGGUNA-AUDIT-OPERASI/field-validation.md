# Field & Validation — FR-K4-007 Pengguna, Audit, dan Operasi

Penanda: **[SUMBER]** dari Requirement Document `BMTZ-K4-FR-001` v0.2 · **[USULAN]** rincian yang disusun tim, perlu ditinjau · **[PERLU KONFIRMASI]** menunggu keputusan BMTZ.

Kolom *Wajib*: **Y** wajib, **T** tidak wajib, **O** otomatis/diisi sistem.

---

## 1. Layar Login (`01-login.html`)

| Field/Komponen | Tipe/Kontrol | Wajib | Sumber data | Aturan validasi | Pesan | Penanda |
|---|---|---|---|---|---|---|
| Akun pengguna | Tombol "Masuk dengan Google" (OAuth/OIDC) | Y | Identitas terverifikasi Google | Token identitas valid, email terverifikasi oleh Google | "Silakan login menggunakan akun yang terdaftar." (SEC-01) | [SUMBER] |
| Email hasil autentikasi | Read-only (dari token) | O | Google | Dicocokkan (tidak peka huruf besar/kecil) dengan email di tabel pengguna lokal | — | [USULAN] |
| Status pendaftaran | Pemeriksaan sistem | O | Tabel pengguna lokal | Email harus terdaftar | "Silakan login menggunakan akun yang terdaftar." | [SUMBER] |
| Status akun | Pemeriksaan sistem | O | Tabel pengguna lokal | Status harus **Aktif** | "Akun Anda nonaktif. Hubungi administrator subsistem." | [SUMBER] "tidak aktif ditolak"; teks pesan [USULAN] |
| Sesi | Pemeriksaan sistem | O | Sistem | Sesi dibuat hanya setelah semua pemeriksaan lolos; ada batas waktu tidak aktif | "Sesi Anda berakhir. Silakan masuk kembali." | [USULAN], durasi **[PERLU KONFIRMASI]** |

**Keadaan layar:** Awal · Memverifikasi · Gagal Google · Tidak terdaftar · Nonaktif · Sesi berakhir.

**Catatan keamanan [USULAN]:** tidak ada kolom kata sandi lokal; seluruh autentikasi didelegasikan ke Google. Pesan kegagalan tidak membocorkan apakah suatu email terdaftar bila kebijakan BMTZ menghendakinya — **[PERLU KONFIRMASI]** (prototipe menampilkan pesan spesifik agar skenario uji AT-23 mudah diamati).

---

## 2. Layar Beranda (`02-beranda.html`)

| Field/Komponen | Tipe/Kontrol | Wajib | Sumber data | Aturan | Penanda |
|---|---|---|---|---|---|
| Identitas pengguna | Read-only | O | Sesi | Nama, email, peran | [USULAN] |
| Hak akses saya | Daftar read-only | O | Tabel peran lokal + matriks | Menampilkan fungsi yang diizinkan sesuai peran | [USULAN] |
| Login terakhir | Read-only | O | Audit trail | Waktu login sukses sebelumnya | [USULAN] |
| Menu navigasi | Navigasi | O | RBAC | Hanya menu yang diizinkan peran yang tampil | [USULAN] AC-SEC-002-7 |

---

## 3. Layar Manajemen Pengguna & Peran (`03-manajemen-pengguna.html`)

### 3.1 Daftar pengguna

| Field/Komponen | Tipe/Kontrol | Sumber data | Keterangan | Penanda |
|---|---|---|---|---|
| Pencarian | Teks | Input | Cari nama/email, tidak peka huruf besar/kecil | [USULAN] |
| Filter peran | Dropdown | Tabel peran lokal | Semua / salah satu peran | [USULAN] |
| Filter status | Dropdown | Sistem | Semua / Aktif / Nonaktif | [USULAN] |
| Tabel pengguna | Tabel | Tabel pengguna lokal | Nama, email, peran, status, login terakhir, aksi | [USULAN] |

### 3.2 Form tambah / ubah pengguna

| Field/Komponen | Tipe/Kontrol | Wajib | Sumber data | Aturan validasi | Pesan galat | Penanda |
|---|---|---|---|---|---|---|
| Email Google | Email | Y | Input administrator | Format email valid; maks. 254 karakter; **unik** di tabel pengguna; tidak dapat diubah setelah dibuat | "Email wajib diisi." / "Format email tidak valid." / "Email sudah terdaftar." | [USULAN] |
| Nama lengkap | Teks | Y | Input | 3–100 karakter; huruf, spasi, titik, apostrof, tanda hubung | "Nama wajib diisi (3–100 karakter)." | [USULAN] |
| Peran | Role select | Y | Tabel peran lokal | Wajib ditetapkan; satu peran per pengguna | "Peran wajib ditetapkan." | [SUMBER] "Wajib ditetapkan"; satu peran **[PERLU KONFIRMASI]** |
| Status | Toggle/Radio | Y | Input | Aktif / Nonaktif; default Aktif untuk pengguna baru | — | [USULAN] |
| Alasan perubahan | Textarea | Y saat *ubah peran* atau *nonaktifkan* | Input | 10–250 karakter; tersimpan di audit trail | "Alasan perubahan wajib diisi (min. 10 karakter)." | [USULAN] |
| Info hak akses peran terpilih | Read-only | O | Matriks kewenangan | Menampilkan ringkasan izin; untuk Administrator tampil penegasan tidak berhak menyetujui transaksi | "Persetujuan hanya dapat dilakukan oleh pejabat berwenang." (SEC-03) | [SUMBER] SEC-03 |

### 3.3 Aturan bisnis khusus layar

| ID | Aturan | Hasil / pesan | Penanda |
|---|---|---|---|
| SEC-02 | Hanya Administrator yang dapat menambah/mengubah pengguna dan peran; Auditor hanya baca | "Anda tidak memiliki hak akses untuk tindakan ini." | [SUMBER] |
| SEC-03 | Peran Administrator tidak memberi hak menyetujui transaksi | "Persetujuan hanya dapat dilakukan oleh pejabat berwenang." | [SUMBER] |
| UM-01 | Administrator tidak dapat menonaktifkan atau mengubah peran **akunnya sendiri** | "Anda tidak dapat mengubah peran atau menonaktifkan akun sendiri." | [USULAN] |
| UM-02 | Sistem harus selalu memiliki minimal **satu Administrator aktif** | "Minimal satu Administrator aktif harus tersedia." | [USULAN] |
| UM-03 | Pengguna nonaktif tidak dihapus (riwayat audit tetap merujuk identitasnya) | — | [USULAN] selaras AMIL-03/DPS-03 |
| AUD-01 | Setiap pembuatan pengguna, perubahan peran/status dicatat di audit trail | "Aktivitas dicatat untuk kebutuhan audit." | [SUMBER] |
| UM-04 | Pemisahan tugas: satu pengguna tidak boleh merangkap Administrator dan Pejabat penyetuju | Dijamin oleh aturan satu peran per pengguna | [USULAN] **[PERLU KONFIRMASI]** |

---

## 4. Layar Matriks Hak Akses (`04-matriks-hak-akses.html`)

| Field/Komponen | Tipe/Kontrol | Sumber data | Keterangan | Penanda |
|---|---|---|---|---|
| Hak akses | Permission matrix (read-only) | Konfigurasi | Baris = fungsi, kolom = peran; nilai: Ya / Sesuai penugasan / Sesuai kewenangan / Baca / Terbatas / Tidak / Tidak otomatis | [SUMBER] Bagian 2.5 |
| Penanda kolom peran saat ini | Sorotan | Sesi | Menyorot kolom peran pengguna yang sedang login | [USULAN] |
| Catatan validasi | Banner | — | "Rancangan awal; wajib divalidasi oleh BMTZ." | [SUMBER] |
| Perubahan matriks | — | — | Di luar cakupan prototipe; perubahan dilakukan melalui pengendalian perubahan dokumen/konfigurasi | [PERLU KONFIRMASI] |

---

## 5. Layar Audit Trail (`05-audit-trail.html`)

### 5.1 Filter

| Field | Tipe | Wajib | Aturan validasi | Pesan | Penanda |
|---|---|---|---|---|---|
| Dari tanggal | Date picker | T | Tidak boleh setelah "Sampai tanggal" dan tidak di masa depan | "Rentang tanggal tidak valid." | [USULAN] |
| Sampai tanggal | Date picker | T | Idem; rentang maks. 90 hari per pencarian | "Rentang maksimal 90 hari." | [USULAN] batas **[PERLU KONFIRMASI]** |
| Pelaku | Teks/autocomplete | T | Email atau nama | — | [USULAN] |
| Modul / objek | Dropdown | T | Autentikasi · Pengguna & peran · Saldo · Hak amil · Transaksi · Keputusan DPS · Integrasi · Operasi | — | [USULAN] |
| Jenis tindakan | Dropdown | T | Lihat katalog 5.3 | — | [USULAN] |
| Hasil | Dropdown | T | Semua · Berhasil · Ditolak · Gagal | — | [USULAN] |
| Kata kunci / ID objek | Teks | T | Maks. 100 karakter | — | [USULAN] |

### 5.2 Catatan audit (dibuat otomatis, read-only)

| Field | Tipe | Wajib | Keterangan | Penanda |
|---|---|---|---|---|
| ID log | Teks | O | Pengenal unik, berurutan, tidak dapat diubah | [USULAN] |
| Waktu | Datetime | O | Waktu server, tampil zona WIB | [SUMBER] "waktu" |
| Pelaku | Teks | O | Email + peran saat kejadian | [SUMBER] "pelaku" |
| Jenis tindakan | Teks | O | Kode dari katalog 5.3 | [SUMBER] |
| Objek | Teks | O | Tipe + ID objek (mis. `TRX-2026-0012`) | [SUMBER] |
| Hasil | Status | O | Berhasil / Ditolak / Gagal | [SUMBER] |
| Alasan / pesan | Teks | O bila ada | Alasan penolakan atau galat | [USULAN] |
| Nilai sebelum / sesudah | Ringkasan | O bila relevan | Untuk saldo, hak amil, keputusan DPS, peran | [USULAN] AMIL-03, DPS-03 |
| Alamat IP / agen pengguna | Teks | O | Untuk investigasi; kebijakan data pribadi | [USULAN] **[PERLU KONFIRMASI]** |

### 5.3 Katalog jenis tindakan [USULAN]

| Kelompok | Kode tindakan |
|---|---|
| Autentikasi | `LOGIN_BERHASIL`, `LOGIN_GAGAL`, `LOGIN_DITOLAK`, `LOGOUT`, `SESI_BERAKHIR` |
| Otorisasi | `AKSES_DITOLAK` |
| Pengguna & peran | `PENGGUNA_DIBUAT`, `PERAN_DIUBAH`, `PENGGUNA_DINONAKTIFKAN`, `PENGGUNA_DIAKTIFKAN` |
| Saldo | `SALDO_DIUBAH` |
| Hak amil | `HAK_AMIL_DICATAT`, `HAK_AMIL_DIUBAH` |
| Transaksi | `TRANSAKSI_DIAJUKAN`, `TRANSAKSI_DISETUJUI`, `TRANSAKSI_DITOLAK`, `TRANSAKSI_DIBUKUKAN` |
| Keputusan DPS | `DPS_DITETAPKAN`, `DPS_VERSI_BARU` |
| Integrasi | `INTEGRASI_TERKIRIM`, `INTEGRASI_GAGAL` |
| Operasi | `GANGGUAN_DITINJAU`, `GANGGUAN_SELESAI` |

### 5.4 Aturan bisnis

| ID | Aturan | Pesan | Penanda |
|---|---|---|---|
| AUD-01 | Perubahan saldo, hak amil, transaksi, keputusan DPS, dan konfigurasi peran harus memiliki audit trail | "Aktivitas dicatat untuk kebutuhan audit." | [SUMBER] |
| AUD-02 | Catatan audit tidak dapat diubah atau dihapus oleh pengguna biasa (tanpa fungsi ubah/hapus pada antarmuka maupun API) | — | [SUMBER] AC US-AUD-001 |
| AUD-03 | Cakupan data audit yang terlihat dibatasi menurut peran (matriks 2.5) | "Anda tidak memiliki hak akses untuk tindakan ini." | [SUMBER] cakupan rinci **[PERLU KONFIRMASI]** |
| AUD-04 | Pencatatan audit harus berhasil agar tindakan penting dinyatakan selesai (atomik dengan transaksi) | — | [USULAN] selaras NFR-003 |
| AUD-05 | Masa simpan audit mengikuti kebijakan retensi BMTZ | — | [SUMBER] NFR-007, **[PERLU KONFIRMASI]** |

---

## 6. Layar Dashboard Operasi (`06-dashboard-operasi.html`)

| Field/Komponen | Tipe/Kontrol | Sumber data | Keterangan | Penanda |
|---|---|---|---|---|
| Status layanan | Kartu status | Metrik/log/health | Aplikasi web, basis data, layanan login Google; nilai: Sehat / Terganggu / Gagal | [SUMBER] "Dashboard operasi" |
| Status integrasi | Kartu + tabel | Catatan penyerahan (FR-06) | Tujuan: Balaka, Kelompok 11, Kelompok 12; waktu, status Berhasil/Gagal/Menunggu, ringkasan respons, ID referensi | [USULAN] merujuk FR-06 |
| Terakhir diperiksa | Datetime | Sistem | Waktu pemeriksaan kesehatan terakhir | [USULAN] |
| Tombol Segarkan | Aksi | — | Memuat ulang status; penyegaran otomatis berkala | [USULAN] interval **[PERLU KONFIRMASI]** |
| Log gangguan | Tabel | Log sistem | Waktu, sumber, tingkat (Info/Peringatan/Galat), pesan, status (Terbuka/Ditinjau/Selesai) | [SUMBER] OPS-01 |
| Tandai ditinjau/selesai | Aksi | Input petugas operasi | Mengubah status gangguan; wajib catatan singkat saat *Selesai* (10–250 karakter); tercatat di audit trail | [USULAN] |

**Aturan:** OPS-01 — "Gangguan dicatat dan dapat ditinjau petugas operasi." Target numerik kinerja/ketersediaan **belum ditetapkan** (NFR-004) sehingga angka latensi pada mockup hanya ilustrasi.

---

## 7. Layar Akses Ditolak (`07-akses-ditolak.html`)

| Komponen | Keterangan | Penanda |
|---|---|---|
| Pesan | "Anda tidak memiliki hak akses untuk tindakan ini." (SEC-02) | [SUMBER] |
| Informasi tambahan | Halaman yang diminta dan peran saat ini | [USULAN] |
| Catatan audit | "Percobaan ini dicatat untuk kebutuhan audit." | [SUMBER] AC US-SEC-002 |
| Aksi | Kembali ke Beranda | [USULAN] |

---

## 8. Daftar pesan sistem

| Kode | Pesan | Penanda |
|---|---|---|
| SEC-01 | Silakan login menggunakan akun yang terdaftar. | [SUMBER] |
| SEC-02 | Anda tidak memiliki hak akses untuk tindakan ini. | [SUMBER] |
| SEC-03 | Persetujuan hanya dapat dilakukan oleh pejabat berwenang. | [SUMBER] |
| AUD-01 | Aktivitas dicatat untuk kebutuhan audit. | [SUMBER] |
| OPS-01 | Gangguan dicatat dan dapat ditinjau petugas operasi. | [SUMBER] |
| SEC-04 | Akun Anda nonaktif. Hubungi administrator subsistem. | [USULAN] |
| SEC-05 | Sesi Anda berakhir. Silakan masuk kembali. | [USULAN] |
| SEC-06 | Login dengan Google gagal atau dibatalkan. Silakan coba lagi. | [USULAN] |
| UM-E01 | Email sudah terdaftar. | [USULAN] |
| UM-E02 | Anda tidak dapat mengubah peran atau menonaktifkan akun sendiri. | [USULAN] |
| UM-E03 | Minimal satu Administrator aktif harus tersedia. | [USULAN] |
