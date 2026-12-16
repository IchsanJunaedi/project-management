# Field Validation — FR-008 Preferensi Kanal Komunikasi dan Notifikasi

**Status:** Rancangan berdasarkan workbook dan SRS; batas panjang/aturan yang tidak ditetapkan sumber ditandai sebagai usulan untuk validasi, bukan kebijakan BMTZ.

| Field | Tipe | Wajib | Aturan validasi | Pesan/hasil |
|---|---|---:|---|---|
| `account_id` | UUID/string ID internal | Ya (sistem) | Diambil dari sesi login; tidak boleh diinput atau diubah oleh donatur. | Akses tidak sah ditolak. |
| `preferred_channels` | Array enum | Ya* | Nilai yang diizinkan: `EMAIL`, `SMS`, `WHATSAPP`. Minimal satu kanal aktif dipilih bila preferensi kanal diaktifkan. Kanal harus tersedia pada konfigurasi layanan. | “Pilih minimal satu kanal yang tersedia.” |
| `email_channel_enabled` | Boolean | Kondisional | Hanya dapat aktif jika akun memiliki email terverifikasi dan layanan email aktif. | “Verifikasi email sebelum memilih kanal ini.” |
| `sms_channel_enabled` | Boolean | Kondisional | Hanya dapat aktif jika nomor telepon terverifikasi dan layanan SMS aktif. | “Verifikasi nomor telepon sebelum memilih kanal ini.” |
| `whatsapp_channel_enabled` | Boolean | Kondisional | Hanya dapat aktif jika nomor telepon memenuhi ketentuan layanan, aplikasi pengirim WhatsApp aktif, dan template terkait telah disetujui Meta. | “WhatsApp belum tersedia untuk saat ini.” |
| `receipt_delivery_method` | Enum | Ya | Nilai rancangan sesuai SRS kelompok: `EMAIL` atau `SELF_DOWNLOAD`. `EMAIL` mensyaratkan email terverifikasi. | “Pilih cara pengiriman bukti.” |
| `verified_email` | String/email (read-only) | Kondisional | Harus berasal dari data akun yang telah diverifikasi; bukan input bebas pada halaman preferensi. | “Alamat email belum terverifikasi.” |
| `verified_phone` | String nomor telepon (read-only) | Kondisional | Harus berasal dari nomor telepon yang telah diverifikasi melalui OTP. Format dan rentang mengikuti aturan verifikasi akun yang berlaku. | “Nomor telepon belum terverifikasi.” |
| `channel_availability` | Enum (read-only) | Ya (sistem) | `AVAILABLE`, `UNAVAILABLE`, atau `PENDING_CONFIGURATION`; ditentukan konfigurasi layanan, bukan pilihan pengguna. | Kanal yang tidak tersedia tidak dapat dipilih. |
| `updated_at` | Timestamp (read-only) | Ya (sistem) | Diisi server saat preferensi berhasil disimpan. | Tidak dapat diubah pengguna. |

\* Jika kebijakan BMTZ mengizinkan tidak memilih kanal, aturan “minimal satu kanal” perlu diganti menjadi opsi “tidak menerima pesan non-esensial”; keputusan tersebut belum ditetapkan dalam sumber.

## Validasi lintas-field

1. `EMAIL` tidak dapat dipilih jika `verified_email` kosong atau belum terverifikasi.
2. `SMS` dan `WHATSAPP` tidak dapat dipilih jika `verified_phone` belum terverifikasi.
3. `WHATSAPP` tidak dapat dipilih ketika aplikasi pengirim belum aktif atau template Meta belum disetujui.
4. `receipt_delivery_method = EMAIL` mensyaratkan email terverifikasi.
5. Kanal untuk pesan akun/bukti tidak boleh ditafsirkan sebagai izin mengirim kampanye pemasaran atau broadcast.
6. Preferensi hanya dapat dibaca dan diubah oleh pemilik akun yang sedang login; `account_id` tidak boleh dipercaya dari request klien.
7. Perubahan harus disimpan secara atomik. Jika gagal, preferensi lama tetap berlaku.

## Validasi integrasi dan status pengiriman

- Pesan keluar diterbitkan melalui alur Aplikasi Notifikasi Tazkia: subsistem pengirim menerbitkan message ke Kafka, aplikasi template menyusun isi, lalu aplikasi pengirim kanal melakukan pengiriman.
- WhatsApp menggunakan template yang disetujui Meta dan pemetaan variabel bernama ke variabel bernomor.
- Status pengiriman dibaca dari topic Kafka status pengiriman. Status `FAILED` tidak boleh ditampilkan sebagai terkirim.
- Kontrak payload, nama topic, batas percobaan ulang, timeout, dan daftar template belum ditetapkan dalam sumber; jangan mengunci nilai teknis sebelum kontrak integrasi disepakati.

## Asumsi yang perlu disahkan

- Apakah donatur boleh memilih lebih dari satu kanal sekaligus?
- Apakah preferensi berlaku untuk semua pesan atau hanya bukti donasi dan pemberitahuan akun?
- Apakah SMS/WhatsApp dapat digunakan untuk mengirim bukti, atau hanya notifikasi tertentu?
- Apakah pengguna dapat menonaktifkan seluruh notifikasi non-esensial?
- Apakah email tetap menjadi kanal wajib untuk akun atau bukti?
