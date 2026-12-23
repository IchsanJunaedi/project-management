# Field & Validation — FR-DB-10: Menyediakan Data untuk Rekonsiliasi dan Pelaporan

> **Acuan:** Bagian D (`Data, Tipe Data, dan Validasi`) pada `FR_010_Menyediakan_Data_untuk_Rekonsiliasi_dan_Pelaporan_Final_v1.docx` (Versi 1.0, 25 November 2026).
> **Catatan Penting:** Tipe data, nama field basis data, format, dan aturan validasi final **belum ditetapkan**. Tabel di bawah ini merupakan daftar kebutuhan data untuk divalidasi bersama klien dan tim teknis, bukan skema final.

## 1. Elemen Data yang Disediakan

| Elemen Data | Tujuan / Validasi Awal | Usulan Bentuk / Batasan Awal | Status Validasi |
| :--- | :--- | :--- | :--- |
| **Referensi transaksi** | Menelusuri dan mencocokkan transaksi antarsubsistem | Pengenal unik transaksi; tidak kosong | Format dan aturan keunikan perlu konfirmasi |
| **Referensi gateway** | Mengacu pada referensi yang diberikan Payment Gateway Artivisi | String referensi dari respons gateway | Nama dan format field perlu konfirmasi |
| **Nominal** | Sesuai hasil penagihan/pembayaran | Nilai numerik mata uang sesuai hasil transaksi | Tipe, mata uang, presisi, dan kewajiban field perlu konfirmasi |
| **Waktu transaksi** | Mengacu pada waktu hasil penagihan/pembayaran | Tanggal dan waktu transaksi (timestamp) | Format dan zona waktu perlu konfirmasi |
| **Status transaksi** | Sesuai hasil verifikasi FR-007; membedakan sukses, gagal, dan pending | Enum/kode status terverifikasi; pending/gagal tidak boleh dipetakan sebagai sukses | Daftar status final dan pemetaan perlu konfirmasi |
| **Referensi pencocokan** | Mendukung proses pencocokan yang dilakukan pihak rekonsiliasi | Kode/ID referensi pencocokan | Bentuk dan sumber referensi perlu konfirmasi |
| **Status pengiriman data** | Menunjukkan apakah data terkirim, gagal, atau belum lengkap | Status pertukaran internal (mis. terkirim, gagal, belum lengkap) | Nilai status dan cara pencatatan perlu konfirmasi |

## 2. Aturan Validasi & Keamanan Data

1. **Integritas Status (NFR-002 / FR-007):** Data yang dikirimkan tidak boleh menyatakan status berhasil apabila hasil verifikasi FR-007 masih `pending` atau `gagal`.
2. **Validasi Kelengkapan Sebelum Kirim:** Apabila field wajib sesuai kontrak belum lengkap, sistem tidak menandai pengiriman sebagai berhasil terkirim dan mencatat kondisi *belum lengkap*.
3. **Pelindungan Data (NFR-001 & UU No. 27/2022 tentang PDP):** Hanya elemen data yang disepakati dalam kontrak yang disediakan kepada pihak penerima; tidak membuka data pribadi donatur kepada publik.
4. **Ketahanan Data Sumber (NFR-007):** Kegagalan pertukaran tidak menghapus atau mengubah data transaksi sumber agar tetap dapat disinkronkan ulang.
5. **Larangan Akses Basis Data Langsung (NFR-003):** Pertukaran dilakukan melalui kontrak integrasi yang disepakati, bukan kueri langsung antarbasis data.
