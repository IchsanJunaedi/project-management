# HIDDEN-FR — Integrasi Pengelolaan Donasi Berulang via Signed URL

## 1. Informasi Kebutuhan
- **ID:** HIDDEN-FR-ADBD
- **Nama:** Integrasi Pengelolaan Donasi Berulang via Signed URL (Tanpa Login Ulang)
- **Modul:** K1 — Penerimaan Donasi dan Akun Donatur
- **Subsistem utama:** K02 — Akun Donatur dan Bukti Donasi
- **Jenis:** Hidden feature / kebutuhan implisit
- **Prioritas:** Should
- **Terkait:** FR-K2-011 — Dashboard Pemantauan dan Riwayat Donasi

## 2. User Story
**Sebagai** donatur yang memiliki program donasi berulang aktif,  
**saya ingin** membuka halaman pengelolaan donasi berulang langsung dari riwayat donasi menggunakan tautan aman sementara,  
**sehingga** saya dapat mengelola donasi berulang tanpa harus melakukan login ulang.

## 3. Ruang Lingkup
1. Menampilkan status donasi berulang aktif pada halaman riwayat donasi.
2. Menyediakan tombol **Kelola Donasi Berulang** untuk donasi yang masih aktif.
3. Meminta signed URL kepada subsistem Donasi Berulang melalui API.
4. Mengarahkan donatur ke halaman pengelolaan menggunakan signed URL yang masih berlaku.
5. Menangani kegagalan penerbitan URL, URL kedaluwarsa, dan respons API yang tidak valid.
6. Menjaga agar URL hanya dapat digunakan oleh donatur yang berhak.

Fitur ini tidak membuat atau memproses pembayaran berulang. Pengelolaan jadwal, nominal, dan penghentian donasi tetap dilakukan pada subsistem Donasi Berulang.

## 4. Aturan Bisnis
- Tombol pengelolaan hanya ditampilkan untuk donasi berulang milik donatur yang sedang mengakses akun dan berstatus aktif.
- K02 harus memverifikasi kepemilikan donasi sebelum meminta URL.
- Signed URL diterbitkan oleh subsistem Donasi Berulang melalui API dan memiliki masa berlaku singkat sesuai konfigurasi layanan.
- URL harus terikat pada identitas/otorisasi donatur dan konteks donasi berulang yang diminta.
- URL hanya dikirim melalui koneksi HTTPS dan tidak boleh dicatat utuh pada log aplikasi.
- Jika URL kedaluwarsa atau tidak valid, donatur diminta mengulang permintaan dari halaman riwayat.
- Jika donasi tidak lagi aktif, tombol pengelolaan tidak tersedia dan status terbaru ditampilkan.

## 5. Acceptance Criteria (Given–When–Then)

### AC-01 — Menampilkan donasi berulang aktif
- **Given** donatur telah masuk ke akun dan memiliki donasi berulang aktif.
- **When** donatur membuka halaman riwayat donasi.
- **Then** sistem menampilkan informasi program, nominal/frekuensi yang tersedia, dan status aktif beserta tombol **Kelola Donasi Berulang**.

### AC-02 — Meminta signed URL
- **Given** donatur memilih donasi berulang aktif miliknya.
- **When** donatur menekan tombol **Kelola Donasi Berulang**.
- **Then** K02 mengirim permintaan API ke subsistem Donasi Berulang dengan identitas dan referensi donasi yang telah diverifikasi, lalu menampilkan indikator proses.

### AC-03 — Pengalihan berhasil
- **Given** API mengembalikan signed URL yang valid dan belum kedaluwarsa.
- **When** K02 menerima dan memvalidasi respons tersebut.
- **Then** browser diarahkan ke halaman pengelolaan donasi berulang tanpa meminta login ulang.

### AC-04 — URL kedaluwarsa atau tidak valid
- **Given** signed URL kedaluwarsa atau respons tidak memenuhi validasi.
- **When** donatur mencoba melanjutkan pengelolaan.
- **Then** sistem tidak melakukan pengalihan dan menampilkan pesan bahwa tautan tidak berlaku serta tombol untuk meminta tautan baru.

### AC-05 — Donasi bukan milik donatur
- **Given** referensi donasi berulang tidak dimiliki oleh akun yang sedang masuk.
- **When** permintaan pengelolaan diajukan.
- **Then** server menolak permintaan, tidak menerbitkan URL, dan mencatat kejadian keamanan tanpa menyimpan token/URL rahasia.

### AC-06 — Layanan tidak tersedia
- **Given** subsistem Donasi Berulang tidak dapat diakses atau mengembalikan kegagalan.
- **When** donatur meminta pengelolaan.
- **Then** sistem tetap berada di halaman riwayat dan menampilkan pesan agar donatur mencoba kembali nanti.

## 6. Alur Utama
1. Donatur membuka halaman riwayat donasi.
2. K02 mengambil data donasi dan status donasi berulang.
3. Donatur memilih **Kelola Donasi Berulang**.
4. K02 memverifikasi sesi dan kepemilikan donasi.
5. K02 meminta signed URL melalui API subsistem Donasi Berulang.
6. Subsistem memvalidasi permintaan dan menerbitkan signed URL berdurasi singkat.
7. K02 memvalidasi respons lalu mengarahkan browser ke URL tersebut.
8. Donatur masuk ke halaman pengelolaan tanpa login ulang.

## 7. Kondisi Pengecualian
- Donasi tidak aktif: tombol tidak ditampilkan atau dinonaktifkan.
- Donasi bukan milik akun: permintaan ditolak.
- API timeout/gagal: tampilkan pesan gagal dan opsi coba lagi.
- Signed URL kosong, format salah, atau kedaluwarsa: jangan redirect.
- URL sudah tidak dapat digunakan: minta signed URL baru melalui alur yang sama.

## 8. Catatan Non-Fungsional dan Keamanan
- Seluruh komunikasi menggunakan HTTPS.
- Masa berlaku signed URL ditentukan oleh konfigurasi subsistem Donasi Berulang; nilai durasi tidak ditetapkan dalam dokumen kebutuhan ini.
- Validasi otorisasi wajib dilakukan di server, bukan hanya mengandalkan tombol pada browser.
- Hindari menampilkan token atau signed URL pada pesan kesalahan, analytics, maupun log.
- Respons API perlu memiliki kontrak yang jelas, minimal memuat URL tujuan dan waktu kedaluwarsa atau informasi validitas yang dapat diverifikasi.
- Terapkan pembatasan percobaan dan pencatatan audit untuk permintaan yang gagal atau mencurigakan.

## 9. Keterkaitan dengan FR-011
FR-011 menyediakan halaman riwayat dan informasi status donasi berulang. Hidden feature ini menambahkan tindakan **Kelola Donasi Berulang** dan integrasi aman ke subsistem Donasi Berulang. Dengan demikian, hidden feature tidak menggantikan dashboard FR-011.
