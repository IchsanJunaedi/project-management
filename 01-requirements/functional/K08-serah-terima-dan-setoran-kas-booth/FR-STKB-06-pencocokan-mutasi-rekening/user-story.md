# User Story – FR-STKB-06
## Pencocokan Setoran Bank dengan Mutasi Rekening

### 1. Deskripsi
Fitur ini digunakan untuk mencocokkan catatan setoran bank yang telah diinput oleh Bagian Keuangan BMTZ dengan baris mutasi rekening berupa setoran tunai yang disediakan oleh kelompok Kanal Pembayaran Digital dan Settlement melalui integrasi IF-02.

Sistem harus mencegah satu baris mutasi rekening digunakan untuk mencocokkan lebih dari satu catatan setoran bank.

### 2. User Story
**Sebagai** Bagian Keuangan BMTZ,

**Saya ingin** sistem mencocokkan catatan setoran bank dengan baris mutasi rekening yang diterima melalui integrasi IF-02,

**Sehingga** pencocokan setoran dapat dilakukan dengan benar, status setoran dapat diketahui, dan tidak terjadi pencocokan ganda pada satu baris mutasi rekening.

### 3. Aktor dan Sistem Terkait
1. Bagian Keuangan BMTZ.
2. Sistem Serah Terima dan Penerimaan Kas Booth.
3. Kelompok Kanal Pembayaran Digital dan Settlement sebagai penyedia data mutasi rekening melalui IF-02.

### 4. Alur Utama
1. Sistem menerima baris mutasi rekening berupa setoran tunai dari kelompok Kanal Pembayaran Digital dan Settlement melalui integrasi IF-02.
2. Sistem menggunakan data mutasi yang diterima untuk proses pencocokan.
3. Sistem mencocokkan baris mutasi rekening dengan catatan setoran bank yang telah diinput oleh Bagian Keuangan.
4. Sistem memeriksa apakah baris mutasi rekening sudah berstatus TERCOCOKKAN.
5. Jika baris mutasi belum pernah digunakan untuk pencocokan, sistem memproses pencocokan dengan catatan setoran yang sesuai.
6. Sistem menetapkan status mutasi menjadi TERCOCOKKAN setelah pencocokan berhasil.

### 5. Alur Alternatif
**A. Mutasi sudah pernah dicocokkan**
1. Sistem menemukan bahwa baris mutasi rekening sudah berstatus TERCOCOKKAN dengan catatan setoran lain.
2. Sistem menolak permintaan pencocokan ulang.
3. Sistem mengembalikan HTTP 422.
4. Sistem menampilkan pesan: "Mutasi sudah digunakan."

**B. Pembatalan atau koreksi pencocokan**
1. Jika diperlukan pembatalan atau koreksi, proses hanya dapat dilakukan melalui mekanisme yang sah.
2. Aktivitas pembatalan atau koreksi harus tercatat dalam audit trail.

### 6. Acceptance Criteria
1. Sistem dapat menerima baris mutasi setoran tunai dari kelompok Kanal Pembayaran Digital dan Settlement melalui IF-02.
2. Sistem dapat mencocokkan baris mutasi rekening dengan catatan setoran bank yang telah diinput Bagian Keuangan.
3. Satu baris mutasi rekening hanya boleh dicocokkan dengan satu catatan setoran bank.
4. Jika MUT-001 sudah terhubung dengan Setoran A, sistem menolak ketika MUT-001 dicoba dicocokkan dengan Setoran B.
5. Penolakan pencocokan ganda harus menghasilkan HTTP 422 dengan pesan "Mutasi sudah digunakan."
6. Pembatalan atau koreksi hanya diperbolehkan melalui mekanisme yang sah dan tercatat dalam audit trail.
7. Sistem tidak menyediakan proses impor file mutasi rekening secara mandiri oleh Kelompok 8.

### 7. Prioritas
Must (Wajib).

### 8. Referensi Kebutuhan
- FR-06: Pencocokan Setoran Bank dengan Mutasi Rekening.
- IF-02: Integrasi data mutasi rekening dari kelompok Kanal Pembayaran Digital dan Settlement.
- TC-06: Pengujian pencocokan satu baris mutasi terhadap dua catatan setoran.