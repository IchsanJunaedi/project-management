# Field Validation FR-VKPM-08 Pencatatan keberatan atas keputusan

**Subsistem Verifikasi Kelayakan Penerima Manfaat (Kelompok 10), Baitulmal Tazkia (BMTZ)**

Penulis: Muhammad Rizqy Nur Ramadhani · Rujukan: FR-VKPM-08 bagian 4 sampai 7 · Status: DRAF

Semua data contoh adalah data sintetis. **[USULAN]** = belum ada pada mockup yang disetujui. Validasi dijalankan saat tombol aksi ditekan; pesan galat tampil di bawah field terkait.

## Daftar screen

| Kode | Screen | Pengguna | File mockup |
| --- | --- | --- | --- |
| S-08-01 | Catat keberatan | Petugas verifikasi | ui-mockup/01-catat-keberatan.png |
| S-08-02 | Catat keberatan, kondisi galat validasi | Petugas verifikasi | ui-mockup/02-catat-keberatan-galat.png |
| S-08-03 | Catat keberatan terlambat, peringatan [USULAN] | Petugas verifikasi | ui-mockup/03-catat-keberatan-terlambat.png |
| S-08-04 | Tinjauan keberatan | Pihak berwenang | ui-mockup/04-tinjauan-keberatan.png |
| S-08-05 | Keputusan keberatan terlambat [USULAN] | Pihak berwenang | ui-mockup/05-keberatan-terlambat-opsi.png |

## 1. Field input: Catat keberatan (S-08-01 sampai S-08-03)

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
| --- | --- | --- | --- | --- | --- |
| Tanggal diterima | Tanggal (date picker) | Ya | Tidak melewati hari ini | Format tanggal sah (DD/MM/YYYY); tidak boleh setelah hari ini | "Tanggal tidak boleh setelah hari ini." |
| Diterima melalui | Pilihan (dropdown) | Ya | Datang ke kantor, Telepon, Pesan, Lain | Salah satu pilihan; awalnya "Pilih cara penerimaan" | "Pilih cara penerimaan." |
| Alasan keberatan | Teks area | Ya | 1 sampai 1000 karakter | Tidak kosong; penghitung karakter tampil | "Alasan wajib diisi." |

Peringatan (bukan galat) [USULAN]: bila Tanggal diterima melewati batas waktu pengajuan, spanduk peringatan tampil dan penyimpanan tetap diizinkan. Teks usulan: "Keberatan diterima melewati batas waktu pengajuan. Keberatan tetap dapat dicatat dan akan ditahan dengan status Menunggu persetujuan." Nilai batas waktu ditetapkan BMTZ [menunggu konfirmasi].

## 2. Field baca saja: Kartu keputusan yang diajukan keberatan

| Field | Tipe | Sumber | Contoh |
| --- | --- | --- | --- |
| Putusan | Label | Keputusan tersimpan (FR-VKPM-07) | Tidak layak |
| Tanggal keputusan | Tanggal | Keputusan tersimpan | 18/11/2026 |
| Pemutus | Teks | Keputusan tersimpan | Pihak berwenang Contoh |
| Dasar | Teks | Keputusan tersimpan | Penghasilan di atas batas pada KR-01 |
| Status keberatan | Penanda | Sistem | Keberatan diajukan; Menunggu persetujuan |

## 3. Field input: Tinjauan keberatan (S-08-04)

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
| --- | --- | --- | --- | --- | --- |
| Peninjau | Pilihan (dropdown) | Ya | Daftar pihak berwenang | Salah satu pilihan | "Pilih peninjau." [USULAN, FR belum menetapkan pesan] |
| Hasil tinjauan | Pilihan (radio) | Ya | Putusan dipertahankan, Putusan diubah | Salah satu pilihan | "Pilih hasil tinjauan." |

Perilaku: "Putusan dipertahankan" mengembalikan status ke putusan semula. "Putusan diubah" membuat keputusan baru lewat FR-VKPM-07 dan keputusan lama menjadi riwayat.

## 4. Field input: Keputusan keberatan terlambat (S-08-05) [USULAN]

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
| --- | --- | --- | --- | --- | --- |
| Opsi keberatan terlambat | Pilihan (radio) | Bila keberatan terlambat | Tolak, Tidak ditolak | Salah satu pilihan | "Pilih tolak atau tidak ditolak" |
| Dasar penolakan | Teks area | Bila opsi Tolak | 1 sampai 500 karakter | Tidak kosong; hanya tampil dan aktif bila Tolak dipilih | "Dasar penolakan wajib diisi" |

## 5. Tombol dan aksi

| Tombol | Screen | Pengguna | Efek | Kondisi aktif |
| --- | --- | --- | --- | --- |
| Catat keberatan | S-08-01 sampai S-08-03 | Petugas verifikasi | Menyimpan keberatan, status "Keberatan diajukan" (atau "Menunggu persetujuan" bila terlambat), menulis riwayat | Keputusan sudah tersimpan |
| Simpan hasil tinjauan | S-08-04 | Pihak berwenang | Menyimpan hasil tinjauan, mengubah status, menulis riwayat | Status "Keberatan diajukan" atau sudah disetujui untuk ditinjau |
| Simpan pilihan [USULAN] | S-08-05 | Pihak berwenang | Menyimpan opsi Tolak atau Tidak ditolak dan riwayatnya | Status "Menunggu persetujuan" |
| Setujui untuk ditinjau [USULAN] | S-08-05 | Pihak berwenang | Melepas penahanan; keberatan masuk ke tinjauan | Opsi "Tidak ditolak" tersimpan |

## 6. Status keberatan

| Status | Arti | Dibuat oleh |
| --- | --- | --- |
| Keberatan diajukan | Keberatan dalam batas waktu, menunggu tinjauan | Catat keberatan |
| Menunggu persetujuan [USULAN] | Keberatan terlambat, ditahan | Catat keberatan (terlambat) |
| Ditolak [USULAN] | Keberatan terlambat ditolak; keputusan semula berlaku | Pilih Tolak |
| Putusan dipertahankan | Status kembali ke putusan semula | Simpan hasil tinjauan |
| Putusan diubah | Keputusan baru berlaku; lama jadi riwayat | Simpan hasil tinjauan + FR-VKPM-07 |

## 7. Aturan validasi dan akses

| Kode | Aturan | Hasil bila dilanggar |
| --- | --- | --- |
| VAL-08-01 | Keberatan hanya atas keputusan yang sudah tersimpan (BR-08-01) | Tombol Catat keberatan tidak tersedia |
| VAL-08-02 | Hanya petugas verifikasi mencatat keberatan; hanya pihak berwenang menyimpan hasil tinjauan dan memilih opsi (BR-08-02) | Ditolak dengan 403 |
| VAL-08-03 | Hasil tinjauan hanya dua pilihan (BR-08-03) | "Pilih hasil tinjauan." |
| VAL-08-04 | Putusan diubah selalu membuat keputusan baru; keputusan lama tidak dihapus (BR-08-04) | Keputusan lama tetap dapat dilihat |
| VAL-08-05 | Keberatan terlambat memicu peringatan, tidak menolak otomatis (BR-08-06) | Peringatan tampil; tersimpan berstatus Menunggu persetujuan |
| VAL-08-06 | Pencatatan, perubahan status, dan riwayat satu operasi (BR-08-08, NFR-S7) | Bila gagal, tidak ada yang tersimpan |
| VAL-08-07 | Pembukaan data penerima dicatat pada catatan akses (BR-08-09, FR-VKPM-11) | Entri akses ditulis |

## 8. Ringkasan pesan galat

| Pesan | Screen |
| --- | --- |
| "Alasan wajib diisi." | S-08-01, S-08-02 |
| "Pilih cara penerimaan." | S-08-01, S-08-02 |
| "Tanggal tidak boleh setelah hari ini." | S-08-01, S-08-02 |
| "Pilih hasil tinjauan." | S-08-04 |
| "Pilih peninjau." [USULAN] | S-08-04 |
| "Pilih tolak atau tidak ditolak" [USULAN] | S-08-05 |
| "Dasar penolakan wajib diisi" [USULAN] | S-08-05 |

## 9. Menunggu konfirmasi

- Angka batas waktu pengajuan keberatan dan jalur tinjauan dari BMTZ.
- Persetujuan penambahan spanduk peringatan serta opsi Tolak atau Tidak ditolak pada mockup.
- Pelaksana T-07.
