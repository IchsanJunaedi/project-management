# FR-KZKS-09 — Validasi Field

Batas panjang dan format di bawah adalah **asumsi desain** (tidak diatur di BRS/SRS).

## Field Form
| Field | Nama teknis | Tipe data | Wajib | Aturan validasi |
|---|---|---|---|---|
| Judul | `judul` | string | Ya | 5–150 karakter setelah spasi tepi dibuang |
| Kategori sumber | `kategori_sumber` | enum | Ya | Al-Qur'an, Hadis, Fatwa MUI, Ketentuan BAZNAS, Lainnya |
| Jenis zakat terkait | `jenis_zakat` | array enum | Ya | Minimal 1: Penghasilan, Tabungan, Emas, Perak, Investasi, Perdagangan |
| Referensi | `referensi` | string | Ya | 3–150 karakter (nama dan nomor sumber) |
| Isi / penjelasan | `isi` | text | Ya | 20–3000 karakter; teks biasa, skrip/HTML tidak dijalankan |
| Tautan sumber | `url_sumber` | string (URL) | Tidak | Diawali `https://`, maks. 300 karakter |
| Status | `status` | enum | Ya | Draf (default), Aktif, Nonaktif |

## Field Pencarian dan Filter
| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| Kata kunci | string | Tidak | Maks. 100 karakter; mencari judul dan referensi |
| Filter jenis zakat | enum | Tidak | Default "Semua" |
| Filter status | enum | Tidak | Default "Semua" |

## Pesan Kesalahan
| Kode | Field / kondisi | Pesan |
|---|---|---|
| E09-01 | Judul kosong atau panjang salah | Judul wajib diisi, 5 sampai 150 karakter. |
| E09-02 | Kategori belum dipilih | Pilih kategori sumber. |
| E09-03 | Jenis zakat belum dipilih | Pilih minimal satu jenis zakat. |
| E09-04 | Referensi tidak valid | Referensi wajib diisi, 3 sampai 150 karakter. |
| E09-05 | Isi tidak valid | Isi penjelasan wajib diisi, 20 sampai 3000 karakter. |
| E09-06 | Tautan tidak valid | Tautan harus diawali https:// dan maksimal 300 karakter. |
| E09-07 | Duplikat judul + referensi | Konten dengan judul dan referensi yang sama sudah ada. |
| E09-08 | Status tidak valid | Pilih status konten. |
| E09-09 | Konten Aktif terakhir | Tidak dapat dinonaktifkan. Ini satu-satunya dasar hukum aktif untuk jenis zakat terkait. |
| E09-10 | Konflik pengubahan | Konten sudah diubah pengguna lain. Muat ulang halaman. |
| E09-11 | Gagal simpan | Konten gagal disimpan. Isian Anda tidak hilang, silakan coba lagi. |

## Contoh Input
| Field | Valid | Tidak valid |
|---|---|---|
| Judul | `[Contoh] Zakat Penghasilan` | `abc` (E09-01) |
| Jenis zakat | `Penghasilan` | kosong (E09-03) |
| Tautan | kosong, atau `https://contoh.id/sumber` | `http://contoh.id` (E09-06) |
| Isi | teks 20 karakter atau lebih | hanya spasi (E09-05) |

Validasi dijalankan di sisi klien **dan** diulang di sisi server.
