# Field Validation — FR-PDDB-03 Sinkronisasi Data Donasi ke Sistem Pusat

Semua aturan di bawah adalah **usulan** untuk dikonfirmasi. Nilai batas (panjang, minimum, jumlah percobaan) bertanda *(usulan)* belum ditetapkan di dokumen requirement.

Keterangan kolom: **Wajib** = Y (wajib), T (tidak wajib), K (kondisional).

## 1. Data Donasi dalam Antrean Perangkat

| No | Field | Label | Tipe | Wajib | Format / Batas | Aturan Validasi | Pesan Error |
|---|---|---|---|---|---|---|---|
| 1 | `idempotency_key` | Kunci unik pengiriman | string | Y | UUID v4, 36 karakter | Dibuat otomatis saat donasi disimpan; tidak dapat diubah; unik per donasi | "Kunci pengiriman tidak valid." |
| 2 | `nomor_rujukan` | No. rujukan | string | Y | Format menunggu konfirmasi; maks 30 karakter *(usulan)* | Unik di perangkat; dibuat otomatis | "Nomor rujukan tidak valid." |
| 3 | `id_sesi` | Sesi booth | string | Y | ID sesi | Harus merujuk sesi yang ada di perangkat | "Donasi tidak terkait sesi booth." |
| 4 | `id_petugas` | Petugas pencatat | string | Y | ID petugas | Petugas terdaftar pada sesi | "Petugas tidak terdaftar pada sesi." |
| 5 | `id_perangkat` | Perangkat | string | Y | ID perangkat | Terisi otomatis | — |
| 6 | `nominal` | Nominal | integer (rupiah) | Y | > 0; batas min/maks TBD | Angka bulat positif | "Nominal harus lebih dari Rp 0." |
| 7 | `metode` | Metode pembayaran | enum | Y | `TUNAI`, `QRIS`, `EDC` | Salah satu nilai enum | "Metode pembayaran tidak dikenal." |
| 8 | `peruntukan` | Program peruntukan | string (kode) | Y | Kode program | Ada di daftar program (daftar TBD) | "Program peruntukan wajib dipilih." |
| 9 | `ref_eksternal` | ID referensi QRIS/EDC | string | K | 6–64 karakter alfanumerik *(usulan)* | Wajib jika metode `QRIS` atau `EDC`; kosong jika `TUNAI` | "ID referensi wajib diisi untuk QRIS atau EDC." |
| 10 | `nama_donatur` | Nama donatur | string | T | maks 100 karakter | Boleh kosong / anonim; tanpa karakter kontrol | "Nama donatur terlalu panjang." |
| 11 | `kontak_donatur` | No. HP / email | string | T | maks 100 karakter | Jika diisi: nomor telepon (8–15 digit) atau email valid | "Format kontak tidak valid." |
| 12 | `waktu_catat` | Waktu catat | datetime ISO 8601 | Y | dengan zona waktu | Tidak lebih dari batas toleransi ke depan dari jam server *(usulan: 5 menit)* | "Waktu pencatatan tidak valid." |
| 13 | `status_sinkron` | Status sinkronisasi | enum | Y | `PENDING`, `SENDING`, `SYNCED`, `FAILED`, `REJECTED`, `DUPLICATE`, `CONFLICT` | Nilai awal `PENDING`; perubahan hanya sesuai tabel transisi (bagian 5) | — |
| 14 | `jumlah_percobaan` | Jumlah percobaan | integer | Y | 0 – batas maks *(usulan: 5)* | Bertambah 1 tiap pengiriman gagal; tidak bisa turun | — |
| 15 | `waktu_percobaan_terakhir` | Percobaan terakhir | datetime | T | ISO 8601 | Terisi setelah percobaan pertama | — |
| 16 | `kode_error` | Kode error | string | T | maks 30 karakter | Terisi jika `FAILED` atau `REJECTED` | — |
| 17 | `pesan_error` | Penyebab gagal | string | T | maks 255 karakter | Pesan ramah petugas, bukan jejak teknis | — |

## 2. Permintaan Sinkronisasi ke Sistem Pusat

| No | Field | Tipe | Wajib | Batas | Aturan Validasi | Pesan Error |
|---|---|---|---|---|---|---|
| 1 | `id_batch` | string (UUID) | Y | 36 karakter | Unik per percobaan kirim | "Batch tidak valid." |
| 2 | `id_perangkat` | string | Y | — | Perangkat terdaftar | "Perangkat tidak dikenal." |
| 3 | `waktu_kirim` | datetime | Y | ISO 8601 | Terisi otomatis | — |
| 4 | `donasi[]` | array | Y | 1–50 item *(usulan)* | Tiap item mengikuti bagian 1 (field 1–12) | "Batch kosong atau melebihi batas." |
| 5 | token autentikasi | string | Y | — | Token petugas / perangkat masih berlaku | "Sesi login berakhir. Masuk kembali." |

## 3. Respons Sistem Pusat per Donasi

| Field | Tipe | Nilai / Format | Dampak di Perangkat |
|---|---|---|---|
| `idempotency_key` | string | sama dengan permintaan | Mencocokkan respons dengan item antrean |
| `hasil` | enum | `DITERIMA`, `DUPLIKAT`, `KONFLIK`, `DITOLAK` | `SYNCED`, `DUPLICATE`, `CONFLICT`, `REJECTED` |
| `id_donasi_pusat` | string | ID di sistem pusat | Disimpan sebagai bukti terkirim |
| `kode_error` | string | untuk `DITOLAK` | Disimpan di donasi |
| `pesan` | string | maks 255 karakter | Ditampilkan sebagai alasan |

**Pemetaan hasil jaringan**

| Kondisi | Contoh kode | Status donasi | Dicoba ulang otomatis? |
|---|---|---|---|
| Diterima | 200 / 201 | `SYNCED` | — |
| Duplikat (FR-PDDB-04) | 200 `DUPLIKAT` | `DUPLICATE` | Tidak |
| Konflik (FR-PDDB-04) | 409 | `CONFLICT` | Tidak |
| Data tidak valid | 400 / 422 | `REJECTED` | Tidak |
| Token kedaluwarsa | 401 | `PENDING` (setelah login ulang) | Setelah login ulang |
| Timeout / koneksi putus / galat server | tanpa respons / 5xx | `FAILED` | Ya, sampai batas |

## 4. Kontrol pada Layar Sinkronisasi

| Kontrol | Kondisi | Perilaku |
|---|---|---|
| Indikator Online / Luring | Selalu | Mengikuti status koneksi; berubah ≤ 5 detik *(usulan)* |
| Tombol "Sinkronkan sekarang" | Online dan antrean > 0 dan tidak sedang mengirim | Aktif |
| | Luring | Nonaktif; jika ditekan tampil "Tidak ada koneksi. Data tetap aman di perangkat." |
| | Sedang mengirim | Nonaktif; tampil "Mengirim X dari Y" |
| Tombol "Coba lagi" per baris | Status `FAILED` dan online | Aktif |
| | Status lain | Tersembunyi |
| Progres | Sedang mengirim | Menampilkan jumlah terkirim dari total antrean |

## 5. Transisi Status yang Diizinkan

| Dari | Ke | Pemicu |
|---|---|---|
| `PENDING` | `SENDING` | Pengiriman dimulai |
| `SENDING` | `SYNCED` / `DUPLICATE` / `CONFLICT` / `REJECTED` | Respons sistem pusat |
| `SENDING` | `FAILED` | Timeout, koneksi putus, galat server |
| `SENDING` | `PENDING` | Aplikasi tertutup sebelum ada respons |
| `FAILED` | `SENDING` | Percobaan ulang otomatis atau manual |

Transisi lain tidak diizinkan. Status `SYNCED` tidak dapat kembali ke status sebelumnya.

## 6. Pesan Sistem

| Kode | Situasi | Pesan |
|---|---|---|
| MSG-003-01 | Pengiriman selesai semua | "Sinkronisasi selesai. {n} donasi terkirim." |
| MSG-003-02 | Sebagian gagal | "{n} donasi gagal terkirim. Data tetap aman di perangkat." |
| MSG-003-03 | Manual saat luring | "Tidak ada koneksi. Data tetap aman di perangkat." |
| MSG-003-04 | Batas percobaan habis | "Perlu tindakan. Coba lagi manual atau hubungi penanggung jawab booth." |
| MSG-003-05 | Ditolak sistem pusat | "Donasi ditolak: {alasan}." |
| MSG-003-06 | Tutup sesi masih ada antrean | "{n} donasi belum tersinkron. Ringkasan akan diperbarui setelah terkirim." |

## 7. Hal yang Perlu Dikonfirmasi

1. Format dan panjang `nomor_rujukan`, serta siapa yang menerbitkannya (perangkat atau sistem pusat).
2. Daftar program peruntukan dan batas minimum atau maksimum nominal.
3. Aturan `ref_eksternal` untuk QRIS dan EDC (panjang, format).
4. Batas ukuran batch, jeda dan jumlah percobaan ulang.
5. Kontrak API sistem pusat (kode respons, autentikasi).

