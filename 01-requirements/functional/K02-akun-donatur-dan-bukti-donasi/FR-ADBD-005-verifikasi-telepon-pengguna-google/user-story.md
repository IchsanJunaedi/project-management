# FR-ADBD-005 – Verifikasi Nomor Telepon untuk Donatur yang Masuk dengan Akun Google

Status: DRAF. Angka bertanda **[USULAN]** menunggu persetujuan BMTZ.

| Atribut | Isi |
|---|---|
| Jenis | Hidden fitur K02 nomor 1 (kebutuhan implisit) |
| Keterkaitan RTM | FR-007 (login dan akun), FR-008 (kirim OTP), FR-010 (log audit) |
| Prioritas | Must [USULAN, mengikuti SRS] |
| Aktor | Donatur (akun Google), petugas donasi, sistem |

## Lingkup
Termasuk: input nomor, kirim dan cek OTP satu kali, simpan nomor terverifikasi pada akun Google, penarikan dan penyatuan donasi berbasis nomor, pembatasan OTP, penanganan nomor yang sudah dipakai akun lain, log audit.

Di luar lingkup: login Google (K01); penyatuan bertingkat dan antrean konfirmasi donasi mirip (FR-ADBD-006); mengganti nomor lewat profil (FR-ADBD-002); pencatatan donasi (K01).

Latar belakang: akun Google hanya memverifikasi email dan dikenali lewat pengenal tetap akun Google, sedangkan donasi booth dan transfer langsung hanya memuat nomor telepon.

## User story

| ID | Peran – Kebutuhan – Manfaat | MoSCoW |
|---|---|---|
| US-01 | Sebagai **donatur Google**, saya ingin mengisi nomor telepon dan menyetujui penggunaannya, agar donasi atas nomor saya bisa masuk ke akun saya. | Must |
| US-02 | Sebagai **donatur Google**, saya ingin memasukkan kode OTP, agar sistem yakin nomor itu milik saya. | Must |
| US-03 | Sebagai **donatur Google**, saya ingin donasi lama dengan nomor saya langsung masuk riwayat, agar bukti dan riwayat saya lengkap. | Must |
| US-04 | Sebagai **sistem**, saya membatasi pengiriman dan percobaan OTP, agar biaya terkendali dan nomor orang lain tidak bisa ditebak. | Must |
| US-05 | Sebagai **petugas donasi**, saya ingin memeriksa nomor yang sudah dipakai akun lain, agar donasi dua orang berbeda tidak tergabung. | Must |
| US-06 | Sebagai **petugas donasi**, saya ingin setiap penyatuan punya jejak audit, agar asal-usulnya bisa dibuktikan. | Must |

## Acceptance criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-01 | pengguna Google belum punya nomor terverifikasi | membuka halaman verifikasi | formulir nomor dan kotak persetujuan tampil |
| AC-02 | nomor valid dan persetujuan dicentang | donatur menekan Kirim kode | nomor dinormalkan, OTP terkirim, layar kode tampil dengan nomor tersamar |
| AC-03 | nomor tidak valid atau persetujuan kosong | menekan Kirim kode | ditolak dengan pesan per field, OTP tidak dikirim |
| AC-04 | kode benar dan belum kedaluwarsa | donatur menekan Verifikasi | nomor tersimpan sebagai terverifikasi pada akun dan donasi bernomor sama disatukan |
| AC-05 | kode salah atau kedaluwarsa | menekan Verifikasi | ditolak, sisa percobaan atau tombol kirim ulang tampil |
| AC-06 | tiga kali kode salah | percobaan ketiga gagal | verifikasi dikunci 15 menit |
| AC-07 | batas kirim OTP sudah tercapai | meminta OTP lagi | ditolak dan tidak ada pesan terkirim |
| AC-08 | nomor sudah terverifikasi di akun lain | nomor diajukan | OTP tidak dikirim, kasus masuk antrean petugas, pemilik akun lain tidak diungkap |
| AC-09 | kasus konflik di antrean | petugas memutuskan | keputusan, alasan, dan pelaku tercatat |
| AC-10 | donasi dengan nomor sama persis | verifikasi berhasil | disatukan otomatis dan dasar kecocokan "telepon terverifikasi" disimpan |
| AC-11 | donasi hanya mirip nomornya | verifikasi berhasil | tidak disatukan otomatis, diteruskan ke antrean konfirmasi (FR-ADBD-006) |
| AC-12 | penyatuan berhasil | proses selesai | log audit tercatat dan catatan donasi K01 tidak diubah |

## Aturan bisnis
- Verifikasi nomor hanya satu kali per nomor; setelah itu tidak diminta lagi.
- Akun dikenali dari pengenal tetap Google, bukan email.
- Donasi berbasis nomor tidak disatukan sebelum nomor terverifikasi OTP.
- OTP 6 digit, berlaku 5 menit, disimpan sebagai hash, sekali pakai [USULAN].
- Maksimal 5 permintaan OTP per jam dan 3 kali salah berturut-turut mengunci 15 menit [USULAN].
- Satu nomor terverifikasi hanya untuk satu akun.

## Keterlacakan (untuk RTM)

| User story | Task BPMN | AC |
|---|---|---|
| US-01 | T01_IsiNomor, T02_Normalisasi | AC-01–03 |
| US-02 | T05_IsiOTP, T06_CekOTP, T07_SimpanNomor | AC-04–06 |
| US-03 | T08_TarikDonasi, T10_Satukan | AC-10, 11 |
| US-04 | GW_Batas, T03_BuatOTP, T04_KirimOTP, GW_Coba | AC-06, 07 |
| US-05 | GW_Dipakai, T09_PeriksaKonflik | AC-08, 09 |
| US-06 | T11_Audit | AC-12 |

## UI mockup
- [01-isi-nomor.png](ui-mockup/01-isi-nomor.png) – nomor telepon, persetujuan, galat per field
- [02-kode-otp.png](ui-mockup/02-kode-otp.png) – kode OTP, sisa percobaan, kirim ulang, hasil penyatuan

Catatan: pengiriman OTP dan penarikan donasi dari K01 tidak punya layar sendiri; alurnya ada di `bpmn.xml` (T04_KirimOTP, T08_TarikDonasi).

## Perlu dikonfirmasi
- Angka OTP (masa berlaku, batas kirim, batas salah, lama kunci).
- Pesan ke donatur saat nomor sudah dipakai akun lain dan batas waktu penanganan petugas.
- Penanganan bila API K01 tidak tersedia setelah OTP benar (usulan: nomor tetap terverifikasi, penyatuan dicoba ulang).
