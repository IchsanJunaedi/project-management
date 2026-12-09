# Field Validation — FR-PDDB-04 Penanganan Pengiriman Data Duplikat

Semua aturan di bawah adalah **usulan** untuk dikonfirmasi. Nilai bertanda *(usulan)* belum ditetapkan di dokumen requirement.

Keterangan kolom: **Wajib** = Y (wajib), T (tidak wajib), K (kondisional).

## 1. Field Pengenal Duplikat (di setiap donasi yang dikirim)

| No | Field | Label | Tipe | Wajib | Format / Batas | Aturan Validasi | Pesan Error |
|---|---|---|---|---|---|---|---|
| 1 | `idempotency_key` | Kunci unik pengiriman | string | Y | UUID v4, 36 karakter, huruf kecil, pola `8-4-4-4-12` | Dibuat sekali saat donasi disimpan; tidak berubah pada pengiriman ulang; unik per donasi | "Kunci pengiriman tidak valid." / "Kunci pengiriman wajib ada." |
| 2 | `nomor_rujukan` | No. rujukan | string | Y | maks 30 karakter *(usulan)* | Unik; dipakai sebagai pengenal kedua, bukan penentu duplikat | "Nomor rujukan tidak valid." |
| 3 | `payload_hash` | Sidik isi donasi | string | Y | SHA-256 heksadesimal, 64 karakter | Dihitung dari field inti: `nominal`, `metode`, `peruntukan`, `ref_eksternal`, `id_sesi`, `waktu_catat` *(usulan)*; urutan dan format baku | "Sidik isi tidak valid." |

## 2. Aturan Penentuan Hasil di Sistem Pusat

| Langkah | Pemeriksaan | Jika ya | Jika tidak |
|---|---|---|---|
| 1 | Format `idempotency_key` valid (UUID v4)? | Lanjut | Tolak `DITOLAK` kode `KEY_INVALID`; status perangkat `REJECTED` |
| 2 | Key sudah ada di basis data pusat? | Lanjut ke langkah 3 | Simpan donasi baru, hasil `DITERIMA` |
| 3 | `payload_hash` sama dengan data tersimpan? | Hasil `DUPLIKAT`; tidak menyimpan; kembalikan `id_donasi_pusat` asli | Hasil `KONFLIK`; tidak menimpa; buat catatan konflik |

Pemeriksaan key dan penyimpanan donasi baru harus **atomik** (dua permintaan bersamaan dengan key sama tidak boleh sama-sama menyimpan). Key bersifat unik di basis data pusat.

## 3. Respons Sistem Pusat

| Field | Tipe | Nilai / Format | Keterangan |
|---|---|---|---|
| `idempotency_key` | string | sama dengan permintaan | Pencocokan respons |
| `hasil` | enum | `DITERIMA`, `DUPLIKAT`, `KONFLIK`, `DITOLAK` | Menentukan status di perangkat |
| `id_donasi_pusat` | string | ID donasi asli | Wajib untuk `DITERIMA` dan `DUPLIKAT`; kosong untuk `KONFLIK` bila belum ada ID konflik |
| `waktu_diterima_pertama` | datetime ISO 8601 | — | Wajib untuk `DUPLIKAT` (untuk pesan "Sudah diterima pada…") |
| `id_konflik` | string | — | Wajib untuk `KONFLIK` |
| `pesan` | string | maks 255 karakter | Pesan untuk ditampilkan ke petugas |

**Pemetaan ke status perangkat**

| `hasil` | Contoh kode HTTP | Status di perangkat | Dicoba ulang? |
|---|---|---|---|
| `DITERIMA` | 201 | `SYNCED` | Tidak |
| `DUPLIKAT` | 200 | `DUPLICATE` | Tidak |
| `KONFLIK` | 409 | `CONFLICT` | Tidak |
| `DITOLAK` | 400 / 422 | `REJECTED` | Tidak |

## 4. Log Duplikat dan Konflik

| No | Field | Tipe | Wajib | Batas | Aturan |
|---|---|---|---|---|---|
| 1 | `id_log` | string (UUID) | Y | 36 | Dibuat sistem; unik |
| 2 | `jenis` | enum | Y | `DUPLIKAT`, `KONFLIK` | — |
| 3 | `idempotency_key` | string | Y | 36 | Sama dengan key donasi |
| 4 | `nomor_rujukan` | string | Y | maks 30 | — |
| 5 | `id_perangkat` | string | Y | — | Perangkat pengirim |
| 6 | `id_sesi` | string | Y | — | — |
| 7 | `waktu_diterima_pertama` | datetime | Y | ISO 8601 | Dari data tersimpan |
| 8 | `waktu_kiriman_ulang` | datetime | Y | ISO 8601 | Waktu kiriman yang ditolak disimpan |
| 9 | `hash_tersimpan` | string | Y | 64 | SHA-256 data lama |
| 10 | `hash_kiriman` | string | Y | 64 | SHA-256 data kiriman |
| 11 | `jumlah_kiriman_ulang` | integer | Y | ≥ 1 | Bertambah tiap kiriman ulang untuk key yang sama |

Aturan log: hanya dapat ditambah (append-only); tidak dapat diubah atau dihapus lewat antarmuka.

## 5. Tinjau Konflik (usulan)

| No | Field | Label | Tipe | Wajib | Batas | Aturan Validasi | Pesan Error |
|---|---|---|---|---|---|---|---|
| 1 | `id_konflik` | ID konflik | string | Y | — | Terisi otomatis | — |
| 2 | `status_tinjau` | Status | enum | Y | `BARU`, `SUDAH_DITINJAU` | Awal `BARU` | — |
| 3 | `catatan_peninjauan` | Catatan peninjauan | string | Y saat menandai ditinjau | 10–500 karakter | Tidak boleh kosong atau hanya spasi | "Catatan wajib diisi (minimal 10 karakter)." |
| 4 | `id_peninjau` | Peninjau | string | Y | — | Pengguna dengan kewenangan tinjau (TBD) | "Anda tidak berwenang meninjau konflik." |
| 5 | `waktu_tinjau` | Waktu tinjau | datetime | Y | ISO 8601 | Terisi otomatis | — |

## 6. Kontrol pada Layar

| Kontrol | Kondisi | Perilaku |
|---|---|---|
| Ringkasan hasil sinkron | Setelah sinkronisasi | Menampilkan jumlah Diterima, Duplikat diabaikan, Gagal |
| Baris duplikat | Status `DUPLICATE` | Badge "Duplikat"; keterangan "Sudah diterima pada {jam}. Tidak dihitung dua kali." |
| Baris konflik | Status `CONFLICT` | Badge "Perlu ditinjau"; link ke layar tinjau |
| Tombol "Tandai sudah ditinjau" | Catatan terisi ≥ 10 karakter | Aktif; jika tidak, nonaktif |
| Log duplikat | Tampil hanya baca | Tidak ada tombol ubah atau hapus |

## 7. Pesan Sistem

| Kode | Situasi | Pesan |
|---|---|---|
| MSG-004-01 | Ada duplikat pada hasil sinkron | "{n} donasi terdeteksi terkirim dua kali dan tidak disimpan ganda." |
| MSG-004-02 | Baris duplikat | "Sudah diterima pada {jam}. Tidak dihitung dua kali." |
| MSG-004-03 | Ada konflik | "{n} donasi perlu ditinjau karena isinya berbeda dari data yang sudah tersimpan." |
| MSG-004-04 | Key tidak valid | "Kunci pengiriman tidak valid. Hubungi penanggung jawab." |

## 8. Hal yang Perlu Dikonfirmasi

1. Field yang masuk perhitungan `payload_hash` dan algoritmanya.
2. Masa simpan key di sistem pusat dan perilaku setelah kedaluwarsa.
3. Apakah kasus `KONFLIK` dipakai, atau semua kiriman dengan key sama dianggap `DUPLIKAT`.
4. Kewenangan peninjau dan alur penyelesaian konflik.
5. Format `nomor_rujukan` dan perannya terhadap `idempotency_key`.
