# User Story — FR-008: Notifikasi Hasil Penagihan

**Aktor:** Sistem notifikasi / donatur

**User story**

Sebagai donatur, saya ingin menerima notifikasi hasil setelah penarikan donasi berulang berdasarkan status transaksi yang sudah terverifikasi, agar saya mengetahui status transaksi secara akurat tanpa mengekspos data instrumen pembayaran yang sensitif.

## Kriteria penerimaan
- Status transaksi terverifikasi tersedia sebelum notifikasi hasil dibuat atau dikirim.
- Sistem mencatat dan mengirim notifikasi dengan status yang sama dengan hasil transaksi terverifikasi.
- Kegagalan pengiriman notifikasi tidak mengubah status pembayaran.

## Batasan
FR-008 berfokus pada pencatatan dan pengiriman notifikasi pasca-penarikan. Penentuan status transaksi dari gateway dan pemrosesan webhook bukan bagian dari FR ini.

## Catatan klarifikasi
Kanal dan template notifikasi, aturan penanganan status belum pasti (`pending`/`unknown`), serta kebijakan retry pengiriman masih perlu dikonfirmasi.