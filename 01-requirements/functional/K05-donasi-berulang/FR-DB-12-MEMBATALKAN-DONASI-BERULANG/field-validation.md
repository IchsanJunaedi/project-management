# Field & Validation — FR-DB-12: Membatalkan Donasi Berulang

> **Acuan:** Bagian D (`Data, Tipe Data, dan Validasi`) pada `FR_012_Membatalkan_Donasi_Berulang_Final_v1 (1).docx` (Versi 1.0, 25 November 2026).
> **Catatan Penting:** Elemen di bawah merupakan usulan kebutuhan informasi, **bukan** skema basis data final.

## 1. Elemen Data Usulan

| Elemen Data Usulan | Tujuan / Validasi Awal | Status Validasi |
| :--- | :--- | :--- |
| **ID kesediaan donasi** | Mengidentifikasi kesediaan donasi yang dibatalkan | Wajib tersedia; format perlu konfirmasi |
| **ID donatur** | Memastikan kesediaan terkait dengan pemiliknya | Penggunaan dan format perlu konfirmasi |
| **Status kesediaan** | Membedakan `aktif`, `dijeda`, dan `dibatalkan` | Daftar nilai/status final perlu konfirmasi |
| **Waktu permintaan pembatalan** | Mencatat kapan pembatalan diajukan | Format dan zona waktu perlu konfirmasi |
| **Waktu efektif pembatalan** | Menentukan kapan pembatalan mulai berlaku | Aturan penetapan perlu konfirmasi |
| **Pelaku perubahan** | Mencatat donatur atau staf/pihak berwenang yang melakukan tindakan | Kebutuhan audit dan format perlu konfirmasi |
| **Alasan pembatalan** | Informasi tambahan jika organisasi mewajibkan alasan | Opsional/wajib dan daftar alasan perlu konfirmasi |
| **Referensi transaksi terkait** | Mengidentifikasi transaksi yang sudah dibuat/berjalan sebelum pembatalan | Cakupan dan relasi data perlu konfirmasi |

## 2. Aturan Validasi Awal

1. **Keberadaan Data & Hak Akses (NFR-001):** Hanya kesediaan yang ditemukan dan diakses oleh donatur pemilik atau pihak berwenang yang dapat diproses.
2. **Idempotensi Perubahan Status (NFR-005):** Kesediaan yang sudah berstatus `dibatalkan` tidak diproses ulang.
3. **Retensi Riwayat Transaksi (NFR-002 & NFR-005):** Pembatalan tidak boleh menghapus atau memodifikasi transaksi yang telah berhasil maupun yang sedang `pending`/diproses menjadi batal secara otomatis.
4. **Pemulihan Kegagalan Simpan:** Apabila penyimpanan gagal, status lama wajib dipertahankan dan kegagalan dicatat.
