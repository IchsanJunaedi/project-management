# Field Validation — FR-006 (Pencatatan Log Audit Notifikasi)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `reference_code` | String | Ya (saat pencarian) | Minimal 4 karakter alfanumerik | Masukkan minimal 4 karakter kode rujukan |
| `raw_payload` | JSON / Text | Ya (Sistem) | Tersimpan utuh tanpa modifikasi | Gagal menyimpan log audit sistem |
| `http_status` | Integer | Ya (Sistem) | Kode status HTTP 3 digit (`100`–`599`) | Kode HTTP tidak valid |

## Label di Layar
| Field | Label di layar | Dipakai di |
| :--- | :--- | :--- |
| `reference_code` | Kode rujukan transaksi | Kolom pencarian (01–04), tabel, detail log (05) |
| `raw_payload` | Isi Pesan (Payload) | Detail log (05) |
| `http_status` | Kode HTTP | Tabel (01, 02, 03), detail log (05) |

## Aturan Perilaku
| Kode | Aturan | Perilaku | Layar |
| :--- | :--- | :--- | :--- |
| B-01 | Pencarian dijalankan saat Enter atau tombol **Cari** ditekan | Hasil diperbarui dan jumlah hasil ditampilkan | 02, 04 |
| B-02 | Log bersifat *append-only* | Tidak ada tombol ubah atau hapus. Layar diberi keterangan **Hanya lihat**. Penolakan ubah atau hapus berlaku untuk pengguna aplikasi mana pun | 01–05 |
| B-03 | Setiap log menyimpan *payload* utuh, stempel waktu, kode status HTTP, dan alamat IP pengirim | Seluruh data tampil di detail log | 05 |
| B-04 | Validasi `reference_code` gagal | Pesan galat di bawah kolom. Isian pengguna tidak dihapus | 03 |
| B-05 | Tidak ada log yang cocok | Keadaan kosong ditampilkan dengan ajakan memeriksa kode rujukan | 04 |
| B-06 | Penyimpanan log gagal (`raw_payload`) | Kegagalan dicatat sebagai galat sistem. Tidak ditampilkan kepada pengguna | — |
| B-07 | Kode status tidak valid (`http_status`) | Log ditolak sebagai galat sistem. Tidak ditampilkan kepada pengguna | — |

## Pesan untuk Pengguna
| Kondisi | Jenis | Teks | Layar |
| :--- | :--- | :--- | :--- |
| `reference_code` kurang dari 4 karakter | Galat di bawah kolom | Masukkan minimal 4 karakter kode rujukan | 03 |
| Tidak ada log yang cocok | Keadaan kosong | Tidak ada log yang cocok. Periksa kembali kode rujukan, lalu cari lagi. | 04 |
| Keterangan layar | Teks bantu | Hanya lihat. Log audit tidak dapat diubah atau dihapus oleh pengguna mana pun. | 01–05 |

Catatan: kolom **Pesan Error** di tabel pertama adalah teks baku dari BA. Pesan untuk `raw_payload` dan `http_status` bersifat internal sistem dan tidak muncul di layar pengguna.
