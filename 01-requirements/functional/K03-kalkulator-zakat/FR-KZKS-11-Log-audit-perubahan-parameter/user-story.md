# FR-KZKS-11 — Log Audit Perubahan Parameter

| Modul | Prioritas | Status | Ref. BR | Ref. SRS |
|---|---|---|---|---|
| M4 | Should | Usulan | BR-04, BR-02 | FR-003, NFR-004, NFR-005 |

## Tujuan Fitur
Mencatat otomatis setiap perubahan parameter zakat dan menyediakan halaman untuk menelusurinya, sehingga perubahan dapat dipertanggungjawabkan.

**Batas lingkup:** mengubah parameter adalah tugas FR-KZKS-03. Fitur ini hanya mencatat dan menampilkan.

## User Story
- **US-11.1** Sebagai **Admin**, saya ingin melihat siapa mengubah parameter apa dan kapan, sehingga perubahan dapat ditelusuri.
- **US-11.2** Sebagai **Admin**, saya ingin memfilter log, sehingga cepat menemukan perubahan tertentu.
- **US-11.3** Sebagai **Ahli Syariah**, saya ingin membaca log, sehingga dapat memeriksa parameter yang pernah dipakai.

## Aktor
| Aktor | Keterlibatan |
|---|---|
| Sistem | Mencatat log otomatis |
| Admin | Melihat, memfilter, melihat detail |
| Ahli Syariah | Akses baca (asumsi) |

## Prakondisi
Pengguna sudah login sebagai Admin atau Ahli Syariah (bergantung pada FR-KZKS-08).

## Alur Utama
**Pencatatan (otomatis)**
1. Admin menyimpan perubahan parameter melalui FR-KZKS-03.
2. Sistem mencatat waktu, pengguna, parameter, nilai lama, nilai baru, dan tanggal berlaku.
3. Perubahan parameter dan log disimpan dalam satu transaksi.

**Penelusuran**
1. Pengguna membuka halaman **Log Audit Parameter**.
2. Sistem menampilkan log terbaru lebih dulu.
3. Pengguna mengatur filter lalu memilih **Terapkan**.
4. Pengguna memilih satu baris untuk melihat detail.

## Alur Alternatif
- **A1 Reset:** filter dikembalikan ke default.
- **A2 Nilai pertama:** parameter baru dibuat; nilai lama ditampilkan "—".

## Kondisi Gagal
| Kode | Kondisi | Respons |
|---|---|---|
| F1 | Log gagal ditulis | Perubahan parameter dibatalkan; pesan E11-04 |
| F2 | Rentang tanggal tidak valid | Pesan E11-01 |
| F3 | Tidak ada data | Pesan I11-01 |
| F4 | Pengguna tidak berhak | Akses ditolak, pesan E11-03 |
| F5 | Gagal memuat | Pesan E11-05 dengan tombol Coba Lagi |

## Acceptance Criteria
- **AC-11.1** *Given* Admin mengubah harga emas, *when* tersimpan, *then* tepat satu entri log dibuat dengan nilai lama dan baru.
- **AC-11.2** *Given* penulisan log gagal, *then* parameter tetap bernilai lama.
- **AC-11.3** Log tidak dapat diubah atau dihapus dari antarmuka maupun API aplikasi.
- **AC-11.4** *Given* filter diterapkan, *then* hanya entri yang cocok dengan semua filter ditampilkan.
- **AC-11.5** *Given* Muzaki membuka halaman ini, *then* akses ditolak.
- **AC-11.6** Daftar menampilkan 20 entri per halaman, terbaru lebih dulu.
- **AC-11.7** *Given* Simpan ditekan tanpa mengubah nilai, *then* tidak ada entri log baru.

## Asumsi / Perlu Dikonfirmasi
1. Akses baca Ahli Syariah ke log adalah usulan.
2. Pembatalan perubahan saat log gagal perlu disepakati dengan pemilik FR-KZKS-03.
3. Lama penyimpanan log belum diatur.
4. Kolom "alasan perubahan" tidak dibuat karena membutuhkan field baru di form FR-KZKS-03. Perlu didiskusikan.
5. Ekspor log tidak termasuk lingkup.
