# Field Validation – FR-STKB-06
## Pencocokan Setoran Bank dengan Mutasi Rekening

### 1. Tujuan
Dokumen ini menjelaskan aturan validasi dalam proses pencocokan catatan setoran bank dengan baris mutasi rekening yang diterima melalui integrasi IF-02.

### 2. Sumber Data
Data mutasi rekening diterima dari kelompok Kanal Pembayaran Digital dan Settlement melalui API IF-02.

Kelompok 8 tidak melakukan impor file mutasi rekening secara mandiri.

### 3. Daftar Data dan Aturan Validasi

| No. | Data | Aturan Validasi |
|---|---|---|
| 1 | Identitas Mutasi | Harus memiliki identitas atau referensi mutasi dari sumber IF-02. |
| 2 | Catatan Setoran Bank | Harus merujuk pada catatan setoran yang tersedia di sistem. |
| 3 | Status Mutasi | Sistem harus memeriksa apakah mutasi sudah berstatus TERCOCOKKAN. |
| 4 | Relasi Mutasi dan Setoran | Satu baris mutasi hanya boleh terhubung dengan satu catatan setoran. |
| 5 | Hasil Pencocokan | Pencocokan hanya dapat berhasil jika mutasi belum digunakan untuk pencocokan lain. |

### 4. Aturan Validasi Pencocokan
1. Sistem menerima data mutasi rekening melalui integrasi IF-02.
2. Sistem memeriksa identitas baris mutasi yang diterima.
3. Sistem memeriksa keberadaan catatan setoran bank yang akan dicocokkan.
4. Sistem memeriksa status penggunaan baris mutasi.
5. Jika mutasi belum pernah dicocokkan, sistem dapat melanjutkan proses pencocokan.
6. Jika mutasi sudah berstatus TERCOCOKKAN, sistem harus menolak pencocokan ulang.
7. Satu baris mutasi tidak boleh digunakan untuk lebih dari satu catatan setoran.

### 5. Validasi Pencocokan Ganda

**Kondisi:**
- MUT-001 sudah dicocokkan dengan Setoran A.
- Pengguna mencoba mencocokkan MUT-001 dengan Setoran B.

**Hasil yang diharapkan:**
- Sistem menolak permintaan pencocokan.
- Sistem mengembalikan HTTP 422.
- Sistem menampilkan pesan: "Mutasi sudah digunakan."
- Mutasi tetap terhubung dengan Setoran A dan tidak dialihkan ke Setoran B.

### 6. Validasi Pembatalan dan Koreksi
1. Pembatalan atau koreksi pencocokan hanya boleh dilakukan melalui mekanisme yang sah.
2. Setiap pembatalan atau koreksi harus tercatat dalam audit trail.
3. Mutasi tidak boleh digunakan kembali tanpa melalui mekanisme pembatalan atau koreksi yang sah.

### 7. Hasil Validasi

| Kondisi | Hasil |
|---|---|
| Mutasi belum digunakan dan catatan setoran tersedia | Pencocokan dapat diproses. |
| Mutasi sudah berstatus TERCOCOKKAN | Ditolak dengan HTTP 422. |
| Mutasi dicoba dicocokkan dengan setoran lain | Ditolak dengan pesan "Mutasi sudah digunakan." |
| Pembatalan atau koreksi tidak melalui mekanisme sah | Tidak diperbolehkan. |

### 8. Catatan Integrasi
Struktur dan nama field teknis data mutasi mengikuti kontrak API IF-02 dari kelompok Kanal Pembayaran Digital dan Settlement. Nama field teknis tidak ditetapkan secara sepihak oleh Kelompok 8.