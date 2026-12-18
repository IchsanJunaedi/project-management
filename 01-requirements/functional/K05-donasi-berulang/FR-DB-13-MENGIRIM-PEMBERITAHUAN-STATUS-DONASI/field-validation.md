# Field & Validation — FR-DB-13: Mengirim Pemberitahuan Status Donasi

> **Acuan:** Bagian 3 (`Field, Tipe Data, dan Validasi`) pada `FR-013_Mengirim_Pemberitahuan_Status_Donasi_Final_v1.docx` (Versi 1.0, 25 November 2026).
> **Catatan Penting:** Seluruh field di bawah masih berstatus **Perlu konfirmasi** dan tidak mengasumsikan kanal tertentu (tidak mengasumsikan WhatsApp, email, SMS, atau teknologi *broker* tertentu).

## 1. Daftar Field / Informasi

| Field / Informasi | Tipe / Bentuk | Validasi / Aturan Awal | Status |
| :--- | :--- | :--- | :--- |
| **Penerima** | Identitas/kontak donatur | Harus merujuk donatur yang terkait dengan transaksi; sumber dan validitas kontak perlu disepakati | Perlu konfirmasi |
| **Jenis status** | Kode/kategori status | Hanya status yang disepakati yang memicu pemberitahuan | Perlu konfirmasi |
| **Isi pesan** | Teks | Informasi harus sesuai status dan tidak menyesatkan | Perlu konfirmasi |
| **Kanal pengiriman** | Kanal komunikasi | Contoh kanal belum ditetapkan oleh SRS; tidak diasumsikan WhatsApp, email, atau SMS | Perlu konfirmasi |
| **Waktu pengiriman** | Tanggal dan waktu | Mengikuti aturan waktu/pemicu yang disepakati | Perlu konfirmasi |
| **Hasil pengiriman** | Status dan catatan respons | Mencatat berhasil/gagal jika fasilitas kanal mendukung | Perlu konfirmasi |

## 2. Aturan Validasi & Keandalan

1. **Akurasi Status (NFR-002):** Dilarang menghasilkan pesan keberhasilan pembayaran apabila status sumber masih `pending`, tidak diketahui, atau belum diverifikasi FR-007.
2. **Konsistensi Referensi (NFR-005):** Pesan wajib merujuk pada donasi/transaksi dan kontak donatur yang benar.
3. **Pelindungan Kontak (NFR-001):** Informasi kontak dan rincian transaksi dilindungi dari akses pihak yang tidak berwenang.
4. **Pencatatan Kegagalan (NFR-007):** Apabila pengiriman gagal, kegagalan wajib dicatat untuk penelusuran; *retry* hanya dijalankan jika kebijakan *retry* telah ditetapkan.
