# Field Validation – FR-STKB-05
## Pencatatan Setoran Tunai ke Rekening Bank dan Bukti Setor

### 1. Tujuan
Dokumen ini menjelaskan validasi data pada fitur pencatatan setoran tunai ke rekening bank agar data setoran tersimpan secara lengkap dan benar.

### 2. Daftar Field dan Aturan Validasi

| No. | Nama Field | Wajib | Aturan Validasi |
|---|---|---|---|
| 1 | Identitas Penyetor | Ya | Tidak boleh kosong. |
| 2 | Rekening Bank Tujuan | Ya | Harus memilih rekening bank tujuan. |
| 3 | Tanggal Setoran | Ya | Tidak boleh kosong dan harus berupa tanggal yang valid. |
| 4 | Waktu Setoran | Ya | Tidak boleh kosong dan harus berupa waktu yang valid. |
| 5 | Nominal Setoran | Ya | Tidak boleh kosong dan harus berupa nilai nominal angka. |
| 6 | Referensi Serah Terima | Ya | Harus memilih referensi serah terima kas yang akan disetorkan. |
| 7 | Bukti Setor | Ya | Wajib diunggah dengan format JPG, PNG, atau PDF. |

### 3. Aturan Validasi Umum
1. Semua field yang wajib diisi tidak boleh kosong.
2. Sistem harus memeriksa kelengkapan data sebelum menyimpan setoran.
3. Sistem hanya menerima file bukti setor dengan format JPG, PNG, atau PDF.
4. Sistem menolak file bukti setor dengan format selain yang diperbolehkan.
5. Data yang tidak memenuhi aturan validasi tidak dapat disimpan.

### 4. Pesan Validasi

| Kondisi | Pesan Sistem |
|---|---|
| Identitas penyetor kosong | Identitas penyetor wajib diisi. |
| Rekening tujuan belum dipilih | Rekening bank tujuan wajib dipilih. |
| Tanggal setoran kosong | Tanggal setoran wajib diisi. |
| Waktu setoran kosong | Waktu setoran wajib diisi. |
| Nominal setoran kosong | Nominal setoran wajib diisi. |
| Referensi serah terima belum dipilih | Referensi serah terima wajib dipilih. |
| Bukti setor belum diunggah | Bukti setor wajib diunggah. |
| Format file tidak sesuai | Format bukti setor harus JPG, PNG, atau PDF. |

### 5. Validasi Status Setoran
Jika seluruh data wajib telah lengkap dan bukti setor memenuhi format yang ditentukan, sistem menyimpan data dan membuat tiket setoran dengan status awal:

**MENUNGGU_REKONSILIASI_MUTASI**

### 6. Hasil Validasi
- **Valid:** Data lengkap dan bukti setor menggunakan format yang diperbolehkan. Sistem dapat menyimpan data setoran.
- **Tidak Valid:** Terdapat data wajib yang kosong atau format bukti setor tidak sesuai. Sistem menolak penyimpanan dan menampilkan pesan kesalahan.