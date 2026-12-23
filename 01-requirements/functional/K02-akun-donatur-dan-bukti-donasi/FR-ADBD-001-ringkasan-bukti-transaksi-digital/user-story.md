# FR-ADBD-001 – Ringkasan dan Bukti Transaksi Digital

Status: DRAF. Angka bertanda **[USULAN]** menunggu persetujuan BMTZ.

| Atribut | Isi |
|---|---|
| ID sign-off | FR-006 |
| Kelompok / Prioritas | K02 / Should |
| Aktor | Donatur, pemegang tautan (donatur booth tanpa akun), petugas donasi, sistem |
| Prasyarat | Donasi sudah berstatus terkonfirmasi di K01 (FR-005), punya kode referensi (FR-002), data tersedia lewat API K01 (FR-009) |

## Lingkup
Termasuk: menarik catatan donasi dari API K01, menerbitkan bukti per transaksi dari semua kanal (termasuk booth), menyimpan bukti apa adanya, menampilkan ringkasan dan bukti, unduh PDF, akses lewat tautan tanpa login, mengirim bukti lewat notifikasi.

Di luar lingkup: pencatatan dan status donasi (K01); rekapitulasi tahunan bukti setor zakat (FR-ADBD-007); pengaturan preferensi notifikasi (FR-ADBD-003); dashboard riwayat dan donasi berulang (FR-K2-011); pengaturan nama atau anonim (FR-003 sisi K02).

## User story

| ID | Peran – Kebutuhan – Manfaat | MoSCoW |
|---|---|---|
| US-01 | Sebagai **donatur**, saya ingin melihat daftar donasi dan membuka bukti tiap transaksi, agar saya tahu donasi mana yang sudah punya bukti resmi. | Should |
| US-02 | Sebagai **donatur**, saya ingin mengunduh bukti dalam PDF, agar bisa saya simpan sebagai arsip. | Should |
| US-03 | Sebagai **sistem**, saya menerbitkan bukti otomatis untuk donasi terkonfirmasi dan tidak membuatnya ulang, agar setiap bukti sah dan dapat diaudit. | Must |
| US-04 | Sebagai **donatur booth tanpa akun**, saya ingin membuka bukti lewat tautan yang saya terima, agar tetap memperoleh bukti resmi tanpa mendaftar. | Should |
| US-05 | Sebagai **petugas donasi**, saya ingin menindaklanjuti bukti yang gagal terbit, agar donatur tidak menunggu terlalu lama. | Could |
| US-06 | Sebagai **donatur**, saya ingin bukti dikirim lewat notifikasi, agar tidak perlu membuka aplikasi. | Could |

## Acceptance criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-01 | donatur login dan punya donasi | membuka halaman Bukti donasi | daftar tampil dari yang terbaru: tanggal, nominal, peruntukan, status, tombol Lihat bukti |
| AC-02 | donasi masih menunggu pembayaran | daftar dimuat | berlabel "Menunggu pembayaran", tombol bukti nonaktif |
| AC-03 | bukti sudah terbit | donatur menekan Lihat bukti | tampil nomor bukti, kode referensi, tanggal, kanal, nominal, peruntukan |
| AC-04 | detail bukti terbuka | donatur menekan Unduh PDF | berkas PDF terunduh dan isinya sama dengan layar |
| AC-05 | donasi baru terkonfirmasi di K01 | data berhasil ditarik dan lengkap | satu bukti terbit dengan nomor urut, terikat ke kode referensi |
| AC-06 | bukti untuk kode referensi itu sudah ada | penerbitan diminta lagi | bukti lama dipakai, tidak ada nomor baru |
| AC-07 | status bukan terkonfirmasi atau data tidak lengkap | penerbitan diminta | bukti tidak terbit dan alasan dicatat |
| AC-08 | donasi bertanda anonim | bukti terbit | nama tampil "Hamba Allah" di layar dan PDF |
| AC-09 | profil donatur diubah setelah bukti terbit | bukti dibuka lagi | isi dan nomor bukti tidak berubah |
| AC-10 | tautan bukti valid dan belum kedaluwarsa | dibuka tanpa login | bukti tampil |
| AC-11 | tautan salah atau kedaluwarsa | dibuka | ditolak dengan pesan cara memperbaiki, tanpa menampilkan data |
| AC-12 | donatur membuka bukti milik orang lain | permintaan diproses | ditolak, tidak ada data tampil |
| AC-13 | API K01 gagal merespons | penarikan data | tugas masuk daftar tindak lanjut petugas |
| AC-14 | bukti terbit dan notifikasi diizinkan | pengiriman gagal | bukti tetap tersedia di halaman dan kegagalan dicatat |

## Aturan bisnis
- Hanya donasi terkonfirmasi yang diterbitkan buktinya.
- Bukti disimpan apa adanya beserta nomor urutnya dan tidak dibuat ulang dari data profil terbaru.
- Satu kode referensi hanya punya satu bukti.
- Koreksi donasi (catatan pembalik, FR-ADBD K01) tidak mengubah bukti lama; bukti diberi keterangan terkoreksi [USULAN].
- Donatur hanya dapat membuka bukti miliknya atau bukti dari tautan sah.
- Masa berlaku tautan 30 hari [USULAN].

## Keterlacakan (untuk RTM)

| User story | Task BPMN | AC |
|---|---|---|
| US-01 | T07_BukaBukti, GW_Akses, T08_TampilBukti | AC-01–03, 09, 12 |
| US-02 | T09_Unduh | AC-04 |
| US-03 | T01_TarikData, T03_Validasi, T04_Terbitkan, T05_Simpan | AC-05–09 |
| US-04 | T07_BukaBukti, GW_Akses | AC-10, 11 |
| US-05 | T02_TindakLanjut | AC-13 |
| US-06 | T06_Kirim | AC-14 |

## UI mockup
- [01-ringkasan-bukti.png](ui-mockup/01-ringkasan-bukti.png) – daftar donasi, filter, status bukti
- [02-detail-bukti.png](ui-mockup/02-detail-bukti.png) – detail bukti, unduh PDF, donasi anonim

Catatan: penarikan data dari API K01 dan pengiriman notifikasi tidak punya layar sendiri; alurnya ada di `bpmn.xml` (T01_TarikData, T06_Kirim).

## Perlu dikonfirmasi
- Format nomor bukti (usulan `BKT-2026-000123`) dan isi wajib bukti resmi.
- Masa berlaku tautan bukti.
- Perlu tidaknya percobaan ulang otomatis sebelum masuk daftar tindak lanjut petugas.
- Cara bukti menampilkan donasi yang kemudian dikoreksi.
