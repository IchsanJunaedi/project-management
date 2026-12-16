# FR-011 — Dashboard Pemantauan dan Riwayat Donasi

## Informasi kebutuhan
- **Modul:** K1 — Penerimaan Donasi dan Akun Donatur
- **Subsistem:** K02 — Akun Donatur dan Bukti Donasi
- **ID kebutuhan:** FR-011
- **Kode repository:** FR-K2-011-DASHBOARD-PEMANTAUAN-DAN-RIWAYAT-DONASI
- **Prioritas:** Should
- **Penanggung jawab utama:** Kelompok 2
- **Aktor utama:** Donatur yang sudah masuk ke akun
- **Aktor/sistem pendukung:** Aplikasi Akun Donatur, API subsistem Donasi Berulang

## Judul dan ruang lingkup
Sistem menyediakan dashboard riwayat pemberian per donatur dan menampilkan status donasi berulang yang sedang berjalan. Dari halaman riwayat pemberian, donatur dapat meminta tautan bertanda tangan (*signed URL*) berdurasi singkat melalui API subsistem Donasi Berulang untuk membuka halaman pengelolaan donasi berulang tanpa login ulang.

> Batas lingkup: FR-011 berfokus pada riwayat pemberian donatur (Kelompok 2). Pemantauan penerimaan donasi internal Kelompok 1 bersifat opsional dan hanya dikerjakan bila ada dasar kebutuhan proses as-is Kelompok 1.

## User stories

### US-011-01 — Melihat ringkasan dan riwayat donasi
**Prioritas: Should**

Sebagai **donatur yang telah masuk ke akun**, saya ingin **melihat ringkasan dan daftar riwayat donasi saya**, agar **saya dapat memantau kontribusi dan status setiap donasi**.

**Acceptance criteria (Given–When–Then)**
1. **Given** donatur telah masuk dan memiliki catatan donasi yang terhubung ke akunnya, **When** donatur membuka menu Riwayat Donasi, **Then** sistem menampilkan daftar donasi milik donatur tersebut beserta tanggal, program/peruntukan, nomor referensi, metode, nominal, dan status yang tersedia dari sumber data.
2. **Given** donatur membuka halaman riwayat, **When** ringkasan dimuat, **Then** sistem menampilkan total donasi dan jumlah transaksi berdasarkan catatan yang berhasil diambil; nilai ringkasan harus konsisten dengan data yang ditampilkan dan aturan status yang disepakati.
3. **Given** donatur memiliki banyak transaksi, **When** donatur berpindah halaman daftar, **Then** sistem hanya menampilkan data pada halaman yang diminta dan tidak mencampur data antar akun.
4. **Given** donatur belum memiliki catatan donasi, **When** halaman dibuka, **Then** sistem menampilkan keadaan kosong yang informatif dan tidak menampilkan data donatur lain.

### US-011-02 — Mencari dan menyaring riwayat donasi
**Prioritas: Should**

Sebagai **donatur**, saya ingin **mencari dan menyaring riwayat donasi berdasarkan kata kunci, rentang tanggal, atau status**, agar **saya lebih mudah menemukan transaksi tertentu**.

**Acceptance criteria (Given–When–Then)**
1. **Given** daftar riwayat telah tampil, **When** donatur memasukkan kata kunci pencarian yang valid, **Then** sistem menampilkan transaksi milik donatur tersebut yang cocok dengan kata kunci.
2. **Given** donatur memilih rentang tanggal yang valid, **When** filter diterapkan, **Then** hanya transaksi dalam rentang tanggal tersebut yang ditampilkan.
3. **Given** donatur memilih status transaksi, **When** filter diterapkan, **Then** daftar hanya berisi transaksi dengan status yang dipilih.
4. **Given** kombinasi filter tidak menghasilkan data, **When** hasil ditampilkan, **Then** sistem memberi pesan bahwa data tidak ditemukan dan menyediakan cara untuk menghapus filter.

### US-011-03 — Memantau donasi berulang aktif
**Prioritas: Should**

Sebagai **donatur yang memiliki donasi berulang**, saya ingin **melihat status donasi berulang yang sedang berjalan**, agar **saya mengetahui program, nominal/jadwal, dan status donasi berulang saya**.

**Acceptance criteria (Given–When–Then)**
1. **Given** donatur memiliki data donasi berulang, **When** dashboard dibuka, **Then** sistem menampilkan status donasi berulang yang diperoleh dari subsistem Donasi Berulang.
2. **Given** donatur tidak memiliki donasi berulang aktif, **When** bagian Donasi Berulang ditampilkan, **Then** sistem menampilkan informasi bahwa tidak ada donasi berulang aktif.
3. **Given** API subsistem Donasi Berulang tidak dapat diakses, **When** dashboard dimuat, **Then** sistem menampilkan pesan kegagalan pemuatan bagian donasi berulang tanpa mengarang status dan tanpa menghilangkan riwayat transaksi yang berhasil dimuat.

### US-011-04 — Mengelola donasi berulang tanpa login ulang (Hidden Feature)
**Prioritas: Should — kebutuhan implisit yang wajib diperhatikan dalam rancangan**

Sebagai **donatur dengan donasi berulang**, saya ingin **membuka halaman pengelolaan donasi berulang melalui tautan bertanda tangan yang berlaku singkat**, agar **saya dapat mengelolanya tanpa harus login ulang**.

**Acceptance criteria (Given–When–Then)**
1. **Given** donatur telah terautentikasi dan memilih donasi berulang miliknya, **When** donatur menekan tombol Kelola Donasi Berulang, **Then** aplikasi meminta signed URL berdurasi singkat kepada API subsistem Donasi Berulang.
2. **Given** API mengembalikan signed URL yang valid, **When** aplikasi menerima respons, **Then** aplikasi mengarahkan donatur ke URL tersebut tanpa meminta login ulang.
3. **Given** API gagal menerbitkan signed URL atau respons tidak valid, **When** donatur meminta pengelolaan, **Then** aplikasi tidak melakukan pengalihan dan menampilkan pesan kegagalan yang aman serta opsi mencoba kembali.
4. **Given** signed URL telah kedaluwarsa atau tidak valid saat dibuka, **When** subsistem Donasi Berulang memvalidasinya, **Then** akses ditolak dan donatur diarahkan untuk kembali ke dashboard guna meminta tautan baru.
5. **Given** donatur tidak terautentikasi atau tidak berhak atas donasi berulang yang diminta, **When** permintaan signed URL diproses, **Then** API menolak permintaan dan tidak menerbitkan tautan.

## Aturan bisnis dan batasan
- Riwayat yang ditampilkan merupakan riwayat milik akun donatur yang sedang aktif; otorisasi wajib dilakukan di server, bukan hanya dengan menyembunyikan elemen UI.
- Status transaksi dan donasi berulang mengikuti data dari subsistem sumber; UI tidak boleh menebak atau mengubah status.
- Signed URL diminta melalui API subsistem Donasi Berulang dan harus berdurasi singkat sebagaimana dinyatakan pada dokumen pembagian kebutuhan.
- Signed URL diperlakukan sebagai kredensial sementara: jangan menyimpan token/URL pada log aplikasi, analytics, atau penyimpanan permanen; jangan menampilkannya sebagai teks kepada pengguna.
- Detail teknis seperti durasi pasti, format respons API, dan mekanisme pencabutan token perlu disepakati dengan pemilik API; dokumen pembagian tugas tidak menetapkan angka atau skema tersebut.

## Catatan antarmuka
Antarmuka pengguna tersedia untuk dashboard, riwayat, filter, dan tombol pengelolaan donasi berulang. Permintaan signed URL merupakan proses integrasi API di balik tombol tersebut, bukan halaman input URL bagi donatur.
