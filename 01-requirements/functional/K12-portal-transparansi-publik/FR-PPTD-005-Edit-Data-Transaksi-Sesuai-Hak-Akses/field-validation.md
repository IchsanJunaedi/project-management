# Field Validation FR-PPTD-005 Edit data transaksi sesuai hak akses

Status: DRAF. Panjang, rentang, dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: **Edit transaksi (memakai tata letak formulir pemasukan; layar edit khusus belum digambar)** ([ui-mockup/form-edit-transaksi.png](ui-mockup/form-edit-transaksi.png)).

## Field masukan

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Nomor transaksi | Teks (baca saja) | Ya | - | Tidak dapat diubah | - |
| Nilai baru (nominal, tanggal, kategori, program, keterangan) | Sesuai FR Input Dana Masuk (FR-PPTD-004) atau FR Input Dana Keluar | Ya, minimal satu nilai berubah | Mengikuti FR Input Dana Masuk (FR-PPTD-004) atau FR Input Dana Keluar | Aturan validasi FR Input Dana Masuk (FR-PPTD-004) atau FR Input Dana Keluar berlaku kembali | Mengikuti pesan FR Input Dana Masuk (FR-PPTD-004) atau FR Input Dana Keluar |
| Alasan perubahan | Teks panjang | Ya | 10 sampai 500 karakter | Tidak boleh kosong atau hanya spasi | "Alasan perubahan wajib diisi minimal 10 karakter." |

## Data yang ditampilkan (hanya baca)

| Data | Sumber | Aturan |
|---|---|---|
| Nilai lama dan nilai baru | Riwayat | Tersimpan pada riwayat perubahan transaksi |
| Status transaksi | Sistem | Menunggu Verifikasi setelah perubahan |
| Penolakan perubahan terpublikasi | Sistem | "Transaksi pada laporan terpublikasi tidak dapat diubah langsung. Lakukan revisi laporan." |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Hanya Staf Keuangan dan Administrator Sistem (koreksi) yang berhak mengubah transaksi keuangan. |
| 2 | Transaksi Ditolak atau Terverifikasi yang diubah kembali berstatus Menunggu Verifikasi. |
| 3 | Alasan wajib minimal 10 karakter. |
| 4 | Transaksi pada laporan terpublikasi hanya dikoreksi melalui revisi laporan (FR Revisi Laporan, belum dinomori di repo). |

## Elemen layar

| Elemen | Jenis | Perilaku |
|---|---|---|
| Formulir edit | Formulir | Menampilkan nilai saat ini dan kolom nilai baru |
| Kolom alasan | Teks | Wajib minimal 10 karakter |
| Tombol Simpan perubahan | Tombol | Menyimpan dan mencatat riwayat |
