# Field & Validation — FR-DB-14: Membuat Tautan Pembayaran Satu Kali

> **Acuan:** Bagian 3 (`Field, Tipe Data, dan Validasi`) pada `FR-014_Membuat_Tautan_Pembayaran_Satu_Kali_Final_v1 (1).docx` (Versi 1.0, 25 November 2026).
> **Catatan Penting:** Detail gateway, aktor, masa berlaku, nominal, dan kanal penyampaian belum ditetapkan.

## 1. Daftar Field / Informasi

| Field / Informasi | Tipe / Bentuk | Validasi / Aturan Awal | Status |
| :--- | :--- | :--- | :--- |
| **Nominal donasi** | Nilai mata uang | Harus valid sesuai aturan nominal yang disepakati | Aturan rinci perlu konfirmasi |
| **Identitas/program donasi** | ID atau referensi | Menghubungkan tautan dengan donasi/program yang benar | Format referensi perlu konfirmasi |
| **Referensi gateway** | String/ID | Disimpan untuk penelusuran transaksi/tautan | Bergantung respons gateway |
| **URL tautan pembayaran** | URL | Hanya disediakan jika diterima dan dinyatakan valid oleh gateway | Dukungan gateway perlu konfirmasi |
| **Masa berlaku tautan** | Tanggal/waktu atau durasi | Belum ditetapkan; mengikuti dukungan gateway dan keputusan BMT | Perlu konfirmasi |
| **Status tautan** | Status | Misalnya dibuat, gagal, kedaluwarsa, atau digunakan; daftar final perlu disepakati | Perlu konfirmasi |

## 2. Aturan Validasi Awal

1. **Aktivasi Bersyarat:** Tidak menampilkan opsi pembuatan tautan apabila belum disetujui BMT atau gateway tidak mendukung.
2. **Kelengkapan Informasi Wajib:** Sistem memeriksa nominal dan identitas/program donasi sebelum mengirim permintaan ke gateway.
3. **Anti Tautan Palsu (NFR-002):** URL hanya disimpan dan ditampilkan jika respons gateway berhasil dan mengembalikan URL yang valid.
4. **Keterlacakan & Anti Duplikasi (NFR-005 & NFR-007):** Kegagalan pembuatan tautan dicatat untuk penelusuran dan tidak menghasilkan catatan ganda.
5. **Status Pembayaran:** Pembuatan tautan tidak mengubah status donasi menjadi lunas/berhasil sebelum diverifikasi melalui FR-007.
