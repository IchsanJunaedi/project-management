# FR-ADBD-009 – Penghapusan Akun dengan Retensi Jejak Audit

Status: DRAF. Angka bertanda **[USULAN]** menunggu persetujuan BMTZ.

| Atribut | Isi |
|---|---|
| Jenis | Hidden fitur K02 nomor 5 |
| Keterkaitan RTM | FR-007 (profil), FR-010 (log audit) |
| Prioritas | Must [USULAN, mengikuti SRS] |
| Aktor | Donatur |

## Lingkup
Termasuk: permintaan hapus akun, konfirmasi ulang, pemutusan relasi, penghapusan identitas login, log audit.

Di luar lingkup: penghapusan catatan donasi K01 (tetap disimpan).

## User story

| ID | Peran – Kebutuhan – Manfaat | MoSCoW |
|---|---|---|
| US-01 | Sebagai **donatur**, saya ingin tahu dampak penghapusan sebelum menyetujui, agar tidak salah hapus. | Must |
| US-02 | Sebagai **donatur**, saya ingin menghapus akun dengan konfirmasi ulang, agar data saya tidak terus dipakai dan orang lain tidak bisa menghapusnya. | Must |
| US-03 | Sebagai **lembaga**, saya ingin jejak donasi dan penghapusan tetap ada, agar bisa diaudit. | Must |

## Acceptance criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-01 | donatur sudah login | memilih hapus akun | tampil daftar yang dihapus dan yang disimpan |
| AC-02 | konfirmasi ulang berhasil | permintaan diproses | akun tidak dapat dipakai masuk dan semua sesi ditutup |
| AC-03 | konfirmasi ulang gagal | permintaan dikirim | akun tidak berubah |
| AC-04 | log audit gagal disimpan | permintaan diproses | penghapusan dibatalkan |
| AC-05 | akun sudah dihapus | catatan donasi K01 diperiksa | jumlah dan isinya sama |
| AC-06 | akun sudah dihapus | mendaftar lagi dengan nomor sama | akun baru, penyatuan lama tidak dipakai otomatis |

## Aturan bisnis
- Relasi akun–donasi di K02 diputus; catatan K01 dipertahankan.
- Bukti yang sudah terbit tidak diubah.
- Log audit tidak memuat kode OTP atau token.

## Keterlacakan (untuk RTM)

| User story | Task BPMN | AC |
|---|---|---|
| US-01 | T01_TampilDampak, T02_Setuju | AC-01 |
| US-02 | T03_Konfirmasi, T04_Cek, T07_Hapus, T08_Sesi | AC-02, 03, 06 |
| US-03 | T05_Audit, T06_Putus | AC-04, 05 |

## UI mockup
- [01-dampak-penghapusan.png](ui-mockup/01-dampak-penghapusan.png) – penjelasan dampak
- [02-konfirmasi-ulang.png](ui-mockup/02-konfirmasi-ulang.png) – konfirmasi OTP atau Google

## Perlu dikonfirmasi
- Masa simpan bukti dan log audit.
- Nasib donasi berulang yang masih aktif (koordinasi K05).
