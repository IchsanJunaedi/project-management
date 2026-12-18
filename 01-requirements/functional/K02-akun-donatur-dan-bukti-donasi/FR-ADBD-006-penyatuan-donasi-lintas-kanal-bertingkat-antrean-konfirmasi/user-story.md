# FR-ADBD-006 – Penyatuan Donasi Lintas Kanal Bertingkat dan Antrean Konfirmasi

Status: DRAF. Angka bertanda **[USULAN]** menunggu persetujuan BMTZ.

| Atribut | Isi |
|---|---|
| Jenis | Hidden fitur K02 nomor 2 |
| Keterkaitan RTM | FR-010 (log audit), FR-011 (riwayat donasi) |
| Prioritas | Must [USULAN, mengikuti SRS] |
| Aktor | Sistem, donatur, petugas donasi |

## Lingkup
Termasuk: pencocokan donasi ke akun, penyatuan otomatis, antrean konfirmasi, pembatalan penyatuan, log audit.

Di luar lingkup: pencatatan donasi (K01); verifikasi nomor pengguna Google (hidden fitur nomor 1); tampilan riwayat (FR-011).

## User story

| ID | Peran – Kebutuhan – Manfaat | MoSCoW |
|---|---|---|
| US-01 | Sebagai **donatur**, saya ingin donasi dengan kontak terverifikasi saya masuk otomatis ke akun, agar riwayat saya lengkap. | Must |
| US-02 | Sebagai **donatur**, saya ingin mengonfirmasi donasi yang mirip, agar donasi orang lain tidak tergabung ke akun saya. | Must |
| US-03 | Sebagai **petugas donasi**, saya ingin memeriksa antrean kecocokan, agar penyatuan yang meragukan diputuskan dengan alasan. | Must |
| US-04 | Sebagai **petugas donasi**, saya ingin membatalkan penyatuan yang keliru, agar riwayat donatur benar. | Must |

## Acceptance criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-01 | donasi memakai email atau nomor yang sama dengan kontak terverifikasi satu akun | data diterima | disatukan otomatis dan dasar kecocokan disimpan |
| AC-02 | nomor sama tetapi belum diverifikasi | data diterima | tidak disatukan otomatis |
| AC-03 | hanya mirip, atau satu kontak cocok dengan dua akun | data diterima | masuk antrean konfirmasi |
| AC-04 | item di antrean | donatur atau petugas menyatakan orang yang sama | donasi disatukan dan log tercatat |
| AC-05 | item di antrean | dinyatakan orang berbeda | donasi tetap terpisah dan alasan tercatat |
| AC-06 | donasi sudah disatukan ke akun lain | dikonfirmasi | ditolak |
| AC-07 | penyatuan keliru | petugas membatalkan dengan alasan | donasi hilang dari riwayat dan pembatalan tercatat |

## Aturan bisnis
- Otomatis hanya untuk kontak terverifikasi.
- Setiap penyatuan menyimpan dasar kecocokan dan dapat dibatalkan.
- Catatan donasi K01 tidak diubah; K02 hanya menyimpan relasi.
- Kriteria "mirip": nama serupa dan sebagian kontak sama [USULAN].

## Keterlacakan (untuk RTM)

| User story | Task BPMN | AC |
|---|---|---|
| US-01 | T01_Cocokkan, T06_Satukan, T07_Audit | AC-01, 02 |
| US-02 | T02_Antrean, T03_KonfirmasiDonatur, T05_Tolak | AC-03–06 |
| US-03 | T04_PeriksaStaf, T05_Tolak, T06_Satukan | AC-04–06 |
| US-04 | T08_AjukanBatal, T09_Lepas, T10_AuditBatal | AC-07 |

## UI mockup
- [01-konfirmasi-donatur.png](ui-mockup/01-konfirmasi-donatur.png) – donatur mengonfirmasi
- [02-antrean-petugas.png](ui-mockup/02-antrean-petugas.png) – antrean, keputusan, dan pembatalan

## Perlu dikonfirmasi
- Definisi "mirip" dan siapa yang dikirimi konfirmasi (donatur atau petugas).
- Batas waktu item di antrean.
