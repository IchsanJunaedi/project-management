# Field & Validation — FR-DB-15: Mencegah Transaksi Ganda

> **Acuan:** Bagian 3 (`Field, Tipe Data, dan Validasi`) pada `FR-015_Mencegah_Transaksi_Ganda_Final_v1 (1).docx` (Versi 1.0, 25 November 2026).
> **Catatan Penting:** Mekanisme teknis, pembentuk referensi, masa berlaku kunci, dan daftar status final masih berstatus **Perlu konfirmasi**.

## 1. Daftar Field / Informasi

| Field / Informasi | Tipe / Bentuk | Validasi / Aturan Awal | Status |
| :--- | :--- | :--- | :--- |
| **Referensi transaksi** | String/ID unik | Digunakan untuk menelusuri transaksi yang sama | Format/pembentuk perlu konfirmasi |
| **Kunci idempotensi** | String/token (jika digunakan) | Permintaan dengan kunci sama tidak menghasilkan proses/catatan ganda | Penggunaan dan masa berlaku perlu konfirmasi |
| **Status pemrosesan** | Kode status | Membedakan belum diproses, sedang diproses, selesai, atau gagal sesuai daftar status final | Daftar status perlu konfirmasi |
| **Waktu permintaan** | Tanggal dan waktu | Membantu penelusuran permintaan awal dan pengulangan | Zona waktu/format perlu konfirmasi |
| **Hasil pemeriksaan duplikasi** | Status/indikator | Menandai permintaan baru atau pengulangan | Aturan hasil perlu konfirmasi |

## 2. Aturan Validasi & Konsistensi

1. **Pemeriksaan Sebelum Pencatatan Baru:** Sistem wajib membaca referensi transaksi/kunci idempotensi dan memeriksa riwayat sebelum membuat catatan baru.
2. **Blokir Pencatatan Duplikat (NFR-005 & NFR-007):** Apabila dikenali sebagai pengulangan, tidak boleh dibuat baris/catatan transaksi baru dan hasil transaksi sebelumnya tetap dipertahankan.
3. **Penanganan Timeout (NFR-002):** Permintaan ulang pasca-*timeout* tidak boleh otomatis dianggap transaksi baru tanpa pemeriksaan referensi terlebih dahulu.
4. **Kerahasiaan Referensi (NFR-001):** Referensi/kunci idempotensi tidak boleh membocorkan rincian transaksi kepada pihak yang tidak berwenang.
