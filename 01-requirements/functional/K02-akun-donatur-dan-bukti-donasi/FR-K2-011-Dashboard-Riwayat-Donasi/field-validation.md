# Field Validation — FR-011 Dashboard Pemantauan dan Riwayat Donasi

Dokumen ini menetapkan validasi sisi browser dan server untuk data filter serta permintaan pengelolaan donasi berulang. Validasi otorisasi dan kepemilikan data wajib dilakukan di server. Aturan yang memerlukan kontrak API perlu diselaraskan dengan subsistem sumber.

## 1. Filter dan pencarian riwayat

| Field | Tipe / format | Aturan validasi | Pesan jika tidak valid |
|---|---|---|---|
| `keyword` | String | Opsional; trim spasi di awal/akhir; batasi panjang maksimum sesuai kontrak API (usulan UI: 100 karakter); perlakukan sebagai teks biasa dan lakukan parameterisasi query di server. | `Kata kunci terlalu panjang. Gunakan maksimal 100 karakter.` |
| `start_date` | Tanggal `YYYY-MM-DD` | Opsional; harus tanggal kalender valid; tidak boleh lebih besar dari `end_date`. | `Tanggal awal tidak valid atau melewati tanggal akhir.` |
| `end_date` | Tanggal `YYYY-MM-DD` | Opsional; harus tanggal kalender valid; tidak boleh lebih kecil dari `start_date`. | `Tanggal akhir tidak valid atau lebih awal dari tanggal awal.` |
| `status` | Enum | Opsional; hanya nilai status yang disediakan API. Label status pada UI harus berasal dari pemetaan resmi API, bukan input bebas. | `Status yang dipilih tidak dikenali. Pilih status dari daftar.` |
| `page` | Integer | Default 1; harus bilangan bulat lebih besar atau sama dengan 1. | `Nomor halaman tidak valid. Silakan muat ulang daftar.` |
| `page_size` | Integer | Gunakan pilihan ukuran halaman yang ditetapkan aplikasi/API; server tetap membatasi nilai maksimum. | `Ukuran halaman tidak valid. Pilih jumlah data yang tersedia.` |

**Perilaku browser:** validasi tanggal dan pilihan enum sebelum mengirim permintaan; ketika filter berubah, reset `page` ke 1; tampilkan indikator memuat; jangan menganggap hasil kosong sebagai error.

**Perilaku server:** validasi ulang semua parameter; batasi hasil berdasarkan identitas akun dari sesi/token autentikasi; abaikan atau tolak identitas donatur yang dikirim bebas oleh klien; gunakan query terparameterisasi; terapkan batas maksimum `page_size`.

## 2. Data yang ditampilkan

| Data | Validasi / aturan tampilan |
|---|---|
| Tanggal transaksi | Parse sesuai format dan zona waktu yang disepakati API; jika kosong/tidak valid, tampilkan placeholder `—` dan catat anomali secara aman di sisi server. |
| Program/peruntukan | Tampilkan nilai yang dikirim sumber data; lakukan escaping untuk mencegah injeksi HTML. |
| Nomor referensi | Tampilkan sebagai teks; jangan mengubah nilainya. Jika tidak tersedia, tampilkan `—`. |
| Metode pembayaran | Gunakan label dari sumber data atau pemetaan resmi; jangan menebak metode. |
| Nominal | Pastikan nilai numerik non-negatif sebelum pemformatan mata uang; bila data tidak valid, tampilkan `—` dan jangan hitung ke ringkasan. |
| Status transaksi | Terima hanya status yang didefinisikan kontrak API; tampilkan label dan warna yang konsisten. Status tak dikenal ditampilkan sebagai `Status tidak dikenal` tanpa mengubah data sumber. |

## 3. Permintaan signed URL — Hidden Feature

| Field / data | Tipe / format | Aturan validasi |
|---|---|---|
| `recurring_donation_id` | Identifier sesuai kontrak API | Wajib berasal dari item donasi berulang yang ditampilkan untuk akun aktif; server wajib memeriksa kepemilikan/otorisasi. Jangan mempercayai ID dari browser tanpa pemeriksaan. |
| Identitas donatur | Dari sesi/token autentikasi | Tidak boleh diambil dari field bebas yang dapat dimanipulasi pengguna; server menggunakan identitas sesi terautentikasi. |
| Respons `signed_url` | URL HTTPS | Wajib ada, menggunakan HTTPS, dan berasal dari host/domain subsistem Donasi Berulang yang diizinkan. Tolak URL kosong, malformed, atau host yang tidak diizinkan. |
| Masa berlaku | Metadata/expiry sesuai kontrak API | Wajib masih berlaku ketika digunakan; durasi singkat ditentukan pemilik API. Jangan mengarang nilai expiry jika tidak disediakan. |
| Status respons API | Kode/status sesuai kontrak | Hanya lakukan redirect bila respons sukses dan URL lolos pemeriksaan. Untuk respons gagal, tampilkan pesan aman dan jangan redirect. |

**Pesan untuk pengguna:**
- Gagal meminta tautan: `Tautan pengelolaan belum dapat dibuat. Silakan coba beberapa saat lagi.`
- Tautan tidak valid/kedaluwarsa: `Tautan pengelolaan sudah tidak berlaku. Kembali ke dashboard untuk meminta tautan baru.`
- Tidak berwenang: `Anda tidak memiliki akses untuk mengelola donasi berulang ini.`

**Kontrol keamanan server:**
1. Endpoint penerbitan signed URL hanya dapat dipanggil oleh pengguna terautentikasi.
2. Periksa hak akses dan kepemilikan recurring donation sebelum meminta URL ke subsistem.
3. Jangan mencatat signed URL/token ke application log, audit log, URL analytics, atau error tracking.
4. Jangan menyimpan signed URL di local storage/session storage; gunakan hanya untuk pengalihan segera setelah validasi.
5. Gunakan HTTPS; batasi host tujuan ke domain resmi subsistem; hindari open redirect.
6. Jika URL kedaluwarsa atau API gagal, jangan membuat URL pengganti di sisi klien; minta URL baru melalui API.

## 4. Konsistensi validasi

- Aturan format dasar (tanggal, panjang kata kunci, pilihan status) diterapkan di browser untuk kenyamanan dan di server untuk keamanan.
- Otorisasi, kepemilikan transaksi, status sebenarnya, serta validitas signed URL hanya dapat dipastikan oleh server/subsistem terkait.
- Nilai batas panjang, enum status, ukuran halaman, skema respons, dan durasi signed URL harus disamakan dengan kontrak API final sebelum implementasi.
