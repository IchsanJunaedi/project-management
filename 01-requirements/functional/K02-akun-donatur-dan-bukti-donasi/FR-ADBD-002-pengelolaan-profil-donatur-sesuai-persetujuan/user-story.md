# FR-ADBD-002 – Pengelolaan Profil Donatur Sesuai Persetujuan

Status: DRAF. Angka bertanda **[USULAN]** menunggu persetujuan BMTZ.

| Atribut | Isi |
|---|---|
| ID sign-off | FR-007 |
| Kelompok / Prioritas | K02 / Must |
| Aktor | Donatur |
| Prasyarat | Donatur sudah login (login dikerjakan K01, FR-K1-001-LOGIN) |

## Lingkup
Termasuk: persetujuan data pribadi, melihat dan mengubah profil, verifikasi kontak yang diganti.

Di luar lingkup: pendaftaran dan login (K01); penghapusan akun (FR-ADBD-009); penyatuan donasi (FR-ADBD-006); preferensi anonim dan notifikasi (FR-003, FR-008).

## User story

| ID | Peran – Kebutuhan – Manfaat | MoSCoW |
|---|---|---|
| US-01 | Sebagai **donatur**, saya ingin membaca dan menyetujui penggunaan data pribadi, agar tahu data saya dipakai untuk apa. | Must |
| US-02 | Sebagai **donatur**, saya ingin melihat dan mengubah data profil, agar data saya tetap benar. | Must |
| US-03 | Sebagai **donatur**, saya ingin kontak baru diverifikasi dengan OTP, agar tidak ada orang lain yang memakai kontak saya. | Must |

## Acceptance criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-01 | persetujuan versi terbaru belum diberikan | donatur membuka profil | halaman persetujuan tampil lebih dulu |
| AC-02 | halaman persetujuan tampil | donatur menyetujui | versi dan waktu persetujuan tercatat, profil tampil |
| AC-03 | halaman persetujuan tampil | donatur tidak menyetujui | data profil tidak diproses |
| AC-04 | donatur di halaman ubah profil | mengubah alamat dan menyimpan | perubahan tersimpan dan tercatat (field, waktu, pelaku) |
| AC-05 | nama dikosongkan | menyimpan | ditolak dengan pesan per field, data lama tetap |
| AC-06 | nomor atau email diganti | OTP benar | kontak baru tersimpan sebagai terverifikasi |
| AC-07 | nomor atau email diganti | OTP salah atau kedaluwarsa | kontak lama tetap berlaku |
| AC-08 | kontak dipakai akun lain | donatur menyimpan | ditolak |

## Aturan bisnis
- Versi dan waktu persetujuan disimpan.
- Kontak baru berlaku hanya setelah diverifikasi.
- Bukti donasi yang sudah terbit tidak diubah saat profil berubah.
- OTP disimpan sebagai hash berumur singkat.

## Keterlacakan (untuk RTM)

| User story | Task BPMN | AC |
|---|---|---|
| US-01 | T01_BacaSetuju, T02_CatatSetuju | AC-01–03 |
| US-02 | T03_TampilProfil, T04_UbahProfil, T05_Validasi, T06_Galat, T10_Simpan | AC-04, 05, 08 |
| US-03 | T07_KirimOTP, T08_IsiOTP, T09_CekOTP | AC-06, 07 |

## UI mockup
- [01-persetujuan-data.png](ui-mockup/01-persetujuan-data.png) – persetujuan data
- [02-ubah-profil.png](ui-mockup/02-ubah-profil.png) – lihat dan ubah profil, galat, OTP kontak baru

## Perlu dikonfirmasi
- Tabel pembagian FR (FR-007, K02) masih menyebut pendaftaran dan login; di dokumen ini login diperlakukan sebagai bagian K01.
- Cara donatur mencabut persetujuan.
- Angka OTP.
