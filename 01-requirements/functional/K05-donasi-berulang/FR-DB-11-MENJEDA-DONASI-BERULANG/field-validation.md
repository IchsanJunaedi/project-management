# Field & Validation — FR-DB-11: Menjeda Donasi Berulang

> **Acuan:** Bagian D (`Data, Tipe Data, dan Validasi`) pada `FR_011_Menjeda_Donasi_Berulang_Final_v1 (1).docx` (Versi 1.0, 25 November 2026).
> **Catatan Penting:** Elemen di bawah merupakan usulan kebutuhan informasi, **bukan** skema basis data final.

## 1. Elemen Data Usulan

| Elemen Data Usulan | Tujuan / Validasi Awal | Status Validasi |
| :--- | :--- | :--- |
| **ID kesediaan donasi** | Mengidentifikasi kesediaan donasi berulang yang akan dijeda | Wajib tersedia; format perlu konfirmasi |
| **ID donatur** | Menghubungkan kesediaan dengan pemiliknya dan validasi hak akses | Penggunaan dan format perlu konfirmasi |
| **Status kesediaan** | Membedakan `aktif`, `dijeda`, dan `dibatalkan` sesuai daftar status final | Daftar nilai/status perlu konfirmasi |
| **Waktu permintaan jeda** | Mencatat kapan permintaan jeda diajukan | Format dan zona waktu perlu konfirmasi |
| **Waktu efektif jeda** | Menentukan kapan jeda mulai berlaku | Aturan penetapan perlu konfirmasi |
| **Pelaku perubahan** | Mencatat donatur atau staf/pihak berwenang yang melakukan tindakan | Kebutuhan audit dan format perlu konfirmasi |
| **Alasan jeda** | Informasi tambahan jika organisasi mewajibkan alasan | Opsional/wajib dan daftar alasan perlu konfirmasi |

## 2. Aturan Validasi & Transisi Status Awal

1. **Keberadaan Data:** ID kesediaan harus ditemukan dan dapat diakses oleh pengguna terkait; jika tidak ditemukan, status tidak berubah.
2. **Validasi Hak Akses (NFR-001):** Hanya donatur pemilik kesediaan atau staf/pihak berwenang yang boleh menjeda; permintaan dari pihak tidak berwenang ditolak.
3. **Validasi Status Awal (NFR-005):** Jeda hanya berlaku pada kesediaan aktif; jika sudah dijeda atau dibatalkan, sistem tidak membuat perubahan status duplikat/tidak diperlukan.
4. **Tagihan Berjalan:** Sistem tidak boleh menandai transaksi yang sedang diproses/`pending` sebagai batal secara otomatis.
5. **Atomisitas Simpan:** Bila penyimpanan gagal, status sebelumnya wajib dipertahankan dan kegagalan dicatat untuk penelusuran.
