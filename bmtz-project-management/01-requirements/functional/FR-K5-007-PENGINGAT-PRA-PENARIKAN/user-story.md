# User Story — FR-007: Pengingat Pra-Penarikan (H-1)

**Aktor:** Scheduler / sistem notifikasi / donatur

**User story**

Sebagai donatur (dan sistem penjadwal notifikasi), saya ingin sistem menjadwalkan notifikasi pengingat H-1 sebelum tanggal penarikan donasi berulang sesuai kanal yang disetujui, agar saya mengetahui jadwal penagihan mendatang dan hanya satu pengingat terjadwal per periode.

## Kriteria penerimaan
- Untuk kesediaan/tagihan yang memenuhi syarat, satu notifikasi pengingat H-1 dijadwalkan pada periode tersebut.
- Tidak terjadi duplikasi jadwal pengingat untuk kesediaan dan periode yang sama.
- Kegagalan pengiriman notifikasi dicatat tanpa mengubah status pembayaran.

## Batasan
FR-007 berfokus pada penjadwalan notifikasi pengingat H-1 sebelum penarikan. Eksekusi penagihan dan pengiriman notifikasi hasil pasca-penarikan bukan bagian dari FR ini.

## Catatan klarifikasi
Kanal pengiriman (email/WhatsApp/SMS/in-app), jam pengiriman, aturan kalender (tanggal 29–31/zona waktu), dan kebijakan retry notifikasi masih perlu dikonfirmasi.