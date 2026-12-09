# FR-KZKS-05 – Riwayat Perhitungan

| Item | Keterangan |
|---|---|
| Modul / Prioritas | M5 / Could (SRS: Low) |
| Referensi | SRS FR-005, BRS BR-01 dan 4.1; NFR-002, NFR-003, NFR-004, NFR-006 |
| Artefak terkait | `bpmn.xml`, `field-validation.md`, `ui mockup/mockup.png` |

## User story
**As a** muzaki yang sudah login,
**I want** melihat daftar perhitungan zakat saya sebelumnya,
**So that** saya dapat meninjau jenis zakat, tanggal, nilai harta, dan nominal zakat tanpa menghitung ulang.

## Acceptance criteria
1. **AC-01** Pengguna login melihat daftar perhitungan miliknya berisi jenis zakat, tanggal, nilai harta, dan nominal zakat.
2. **AC-02** Pengguna yang belum login tidak melihat data apa pun dan diarahkan ke halaman login (FR-KZKS-08).
3. **AC-03** Perhitungan yang selesai saat pengguna login tersimpan ke riwayat. Perhitungan tamu tidak disimpan.
4. **AC-04** Pengguna tidak dapat mengakses riwayat milik pengguna lain, termasuk lewat URL.
5. **AC-05** Jika belum ada data, tampil keterangan kosong dan tombol "Hitung zakat".
6. **AC-06** Daftar tampil maksimal 2 detik dan terbaca di desktop maupun mobile.

## Alur utama
1. Muzaki membuka menu Riwayat.
2. Sistem memeriksa status login.
3. Sistem mengambil riwayat milik pengguna.
4. Sistem menampilkan daftar, terbaru di atas.
5. Muzaki menyaring atau memilih satu riwayat.
6. Sistem menampilkan detail perhitungan.

## Alur alternatif
- **A1 Belum login:** diarahkan ke halaman login.
- **A2 Riwayat kosong:** tampil status kosong.
- **A3 Filter tanpa hasil:** tampil "Tidak ada riwayat yang cocok" dan tombol atur ulang.
- **A4 Gagal memuat:** tampil pesan galat dan tombol "Coba lagi".

## Perlu dikonfirmasi tim
- Filter (jenis, rentang tanggal) dan tampilan detail adalah usulan UI, tidak disebut di SRS.
- Hapus atau ekspor riwayat tidak disebut di SRS, sehingga tidak dibuat.
- Lama penyimpanan riwayat belum ditentukan.
- Penyimpanan dipicu fitur hitung (FR-KZKS-01/02). Format data perlu disepakati dengan penanggung jawabnya.
