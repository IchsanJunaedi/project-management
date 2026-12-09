# User Story – Modul Setoran Bank
**Proyek:** Sistem Serah Terima dan Penerimaan Kas Booth  
**Penanggung jawab:** Anggota 3 – Modul Setoran Bank

## Tujuan
Memastikan uang tunai hasil penerimaan kas booth tercatat saat disetorkan ke rekening bank, bukti setor tersimpan, dan transaksi dapat dicocokkan dengan mutasi rekening tanpa menggunakan satu mutasi untuk lebih dari satu setoran.

## FR-05 – Pencatatan Setoran Tunai ke Rekening Bank dan Bukti Setor

### US-05.1 – Mencatat setoran tunai
**Sebagai** petugas keuangan, **saya ingin** mencatat rekening tujuan, nominal, tanggal setoran, dan referensi setoran, **agar** setiap setoran kas booth terdokumentasi.

**Acceptance criteria**
- Sistem menyediakan formulir pencatatan setoran.
- Petugas memilih rekening tujuan dari rekening yang terdaftar/aktif.
- Nominal setoran harus lebih besar dari nol.
- Tanggal setoran wajib diisi dan tidak boleh melebihi tanggal saat ini, kecuali kebijakan sistem mengizinkan pencatatan mundur.
- Sistem membuat ID setoran unik.
- Sistem menyimpan pembuat, waktu pencatatan, dan status setoran.
- Sistem menampilkan ringkasan sebelum data disimpan.

### US-05.2 – Mengunggah bukti setor
**Sebagai** petugas keuangan, **saya ingin** mengunggah foto atau PDF bukti setor, **agar** transaksi memiliki dokumen pendukung yang dapat diperiksa.

**Acceptance criteria**
- Bukti setor wajib dilampirkan sebelum setoran diajukan/ditandai siap dicocokkan.
- Format yang diterima: PDF, JPG, JPEG, atau PNG.
- Ukuran maksimum file ditetapkan sistem (default rancangan: 5 MB).
- Sistem menolak file kosong, format tidak didukung, atau ukuran melebihi batas.
- File disimpan dengan nama/ID yang terhubung ke ID setoran.
- Pengguna dapat melihat atau mengunduh bukti setor sesuai hak akses.

### US-05.3 – Melihat status setoran
**Sebagai** petugas keuangan atau supervisor, **saya ingin** melihat daftar setoran dan statusnya, **agar** saya mengetahui setoran yang masih menunggu mutasi, sudah cocok, atau perlu diperiksa.

**Acceptance criteria**
- Daftar menampilkan ID setoran, tanggal, rekening tujuan (nomor disamarkan), nominal, pengunggah, dan status.
- Status minimal: Draft, Menunggu Mutasi, Cocok, Perlu Pemeriksaan, dan Ditolak.
- Data dapat difilter berdasarkan tanggal, rekening, dan status.
- Perubahan status tercatat dalam riwayat aktivitas.

## FR-06 – Pencocokan Setoran Bank dengan Mutasi Rekening

### US-06.1 – Menerima data mutasi rekening
**Sebagai** sistem, **saya ingin** menerima data mutasi dari layanan/API bank atau modul integrasi yang disepakati, **agar** setoran dapat dibandingkan dengan transaksi yang masuk ke rekening.

**Acceptance criteria**
- Sistem menerima sekurang-kurangnya ID mutasi eksternal, rekening tujuan, tanggal transaksi, nominal, tipe transaksi, dan nomor referensi bila tersedia.
- Sistem memvalidasi struktur dan sumber data API.
- Data mutasi disimpan dengan identitas eksternal yang unik.
- Kegagalan API dicatat dan dapat dicoba ulang tanpa membuat data mutasi ganda.

### US-06.2 – Mencocokkan setoran dengan mutasi
**Sebagai** petugas keuangan, **saya ingin** sistem mencocokkan setoran dengan mutasi rekening berdasarkan rekening, nominal, tanggal, dan referensi, **agar** status setoran dapat diverifikasi.

**Acceptance criteria**
- Kandidat pencocokan menggunakan rekening tujuan dan nominal yang sama.
- Tanggal dan nomor referensi digunakan sebagai penguat pencocokan sesuai data yang tersedia.
- Sistem menampilkan hasil: Cocok, Tidak Cocok, atau Perlu Pemeriksaan.
- Jika nominal/rekening berbeda atau terdapat lebih dari satu kandidat, sistem tidak langsung menetapkan cocok dan meminta pemeriksaan manual.
- Petugas berwenang dapat melakukan konfirmasi manual dengan alasan yang dicatat.

### US-06.3 – Mencegah pencocokan mutasi ganda
**Sebagai** supervisor keuangan, **saya ingin** satu transaksi mutasi hanya dapat dipasangkan dengan satu setoran, **agar** tidak terjadi pencatatan setoran ganda.

**Acceptance criteria**
- Setiap ID mutasi eksternal hanya boleh memiliki satu pasangan setoran aktif.
- Pemeriksaan duplikasi dilakukan di sisi server/database, bukan hanya pada tampilan.
- Database menerapkan unique constraint pada identitas mutasi eksternal dan/atau relasi pencocokan.
- Proses pencocokan dilakukan secara transaksional/atomik untuk mencegah dua pengguna memasangkan mutasi yang sama secara bersamaan.
- Percobaan pencocokan ganda ditolak dan dicatat dalam log.
- Pembatalan pasangan hanya dapat dilakukan oleh pengguna berwenang dengan alasan dan jejak audit.

## Integrasi dengan Modul Kanal Pembayaran Digital dan Settlement
- Modul Setoran Bank mengirim data setoran dan ID setoran ke modul integrasi melalui API yang disepakati.
- Modul integrasi menyediakan data settlement/mutasi yang relevan untuk proses pencocokan.
- Kontrak API, autentikasi, format payload, mekanisme retry, dan penanganan error harus disepakati antar kelompok.
- Gunakan idempotency key atau ID transaksi unik agar pengiriman ulang tidak membuat catatan ganda.
- Jangan menyimpan kredensial API atau data rahasia di kode sumber.

## Peran pengguna
- **Petugas Keuangan:** membuat setoran, mengunggah bukti, melihat status.
- **Supervisor:** memeriksa anomali, menyetujui pencocokan manual, dan membatalkan pasangan sesuai kewenangan.
- **Sistem/Integrasi:** menerima mutasi, menjalankan validasi, dan memproses pencocokan otomatis.

## Asumsi rancangan
- Rekening tujuan dikelola dalam master data rekening.
- Data mutasi tersedia melalui API atau file integrasi yang disepakati.
- Batas ukuran file default 5 MB dan format file dapat disesuaikan dengan kebijakan proyek.
- Pencocokan otomatis tidak menggantikan pemeriksaan manual untuk data ambigu.
