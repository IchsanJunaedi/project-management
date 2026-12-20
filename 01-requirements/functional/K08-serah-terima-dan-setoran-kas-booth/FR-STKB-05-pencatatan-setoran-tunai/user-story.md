# User Story – FR-STKB-05
## Pencatatan Setoran Tunai ke Rekening Bank dan Bukti Setor

### 1. Deskripsi
Fitur ini digunakan oleh Bagian Keuangan BMTZ untuk mencatat setoran uang tunai yang berasal dari hasil penerimaan kas booth ke rekening resmi Baitulmal Tazkia.

### 2. User Story
**Sebagai** Bagian Keuangan BMTZ,

**Saya ingin** mencatat setoran tunai dari hasil penerimaan kas booth ke rekening bank resmi Baitulmal Tazkia dengan melampirkan bukti setor,

**Sehingga** setiap setoran dapat terdokumentasi, ditelusuri, dan diperiksa dalam proses rekonsiliasi mutasi rekening.

### 3. Data yang Harus Diisi
1. Identitas penyetor.
2. Rekening bank tujuan.
3. Tanggal dan waktu setoran.
4. Nominal setoran.
5. Referensi serah terima kas yang disetorkan.
6. File bukti setor dengan format JPG, PNG, atau PDF.

### 4. Alur Utama
1. Bagian Keuangan membuka menu pencatatan setoran bank.
2. Sistem menampilkan formulir pencatatan setoran.
3. Bagian Keuangan mengisi identitas penyetor.
4. Bagian Keuangan memilih rekening bank tujuan.
5. Bagian Keuangan mengisi tanggal dan waktu setoran.
6. Bagian Keuangan memasukkan nominal setoran.
7. Bagian Keuangan memilih referensi serah terima kas yang akan disetorkan.
8. Bagian Keuangan mengunggah bukti setor.
9. Bagian Keuangan menyimpan data setoran.
10. Sistem memvalidasi kelengkapan dan format data.
11. Jika data valid, sistem menyimpan catatan setoran dan membuat tiket setoran.
12. Sistem memberikan status awal **MENUNGGU_REKONSILIASI_MUTASI**.

### 5. Alur Alternatif
- Jika terdapat data wajib yang belum diisi, sistem menampilkan pesan bahwa data harus dilengkapi.
- Jika format file bukti setor bukan JPG, PNG, atau PDF, sistem menolak file dan menampilkan pesan kesalahan.
- Jika penyimpanan gagal, sistem menampilkan pemberitahuan bahwa data belum berhasil disimpan.

### 6. Acceptance Criteria
1. Bagian Keuangan dapat membuka formulir pencatatan setoran tunai.
2. Sistem menyediakan seluruh data wajib pencatatan setoran.
3. Sistem menerima bukti setor dengan format JPG, PNG, atau PDF.
4. Sistem menolak penyimpanan apabila data wajib belum lengkap.
5. Jika data lengkap dan bukti setor valid, sistem berhasil menyimpan data dan membuat tiket setoran.
6. Setiap tiket setoran yang baru dibuat memiliki status awal **MENUNGGU_REKONSILIASI_MUTASI**.

### 7. Aktor
Bagian Keuangan BMTZ.

### 8. Prioritas
Tinggi.