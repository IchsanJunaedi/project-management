# Field List & Validasi — Referensi Peruntukan dan Aturan Syariah

**Modul:** MOD-01 · **Rentang ID:** FR-001–FR-004

## Field dan komponen UI

| Field/Komponen | Tipe/Kontrol | Sumber/Data | Keterangan/Validasi |
|---|---|---|---|
| Kode peruntukan | Teks / referensi | Dari sumber referensi | Wajib tersedia dan unik pada sumber |
| Nama peruntukan | Teks | Dari sumber referensi | Wajib tersedia |
| Jenis dana | Dropdown / referensi | Zakat, infak, sedekah, program terikat | Nilai mengikuti master resmi |
| Status | Badge / status | Aktif / tidak aktif | Hanya referensi aktif dapat dipilih untuk transaksi baru |
| Aturan/dokumen syariah | Tautan / dokumen | Referensi resmi | Sumber dan versi harus dapat ditelusuri |

## Aturan bisnis dan validasi

| ID | Aturan | Pesan/hasil validasi |
|---|---|---|
| REF-01 | Peruntukan harus berasal dari master data yang disepakati. | Kategori tidak dikenal tidak dapat dipilih. |
| REF-02 | Program terikat wajib memiliki identitas program dan pembatasan penggunaan yang jelas. | Referensi program belum lengkap. |
| REF-03 | Perubahan aturan harus memiliki sumber, versi atau tanggal berlaku sesuai kebijakan pemilik. | Aturan belum tervalidasi. |

## Skenario pengujian

| ID | Deskripsi | Jenis |
|---|---|---|
| AT-01 | Menampilkan daftar peruntukan valid. | Happy Path |
| AT-02 | Mencoba memilih peruntukan yang tidak aktif/tidak dikenal. | Negative |
| AT-03 | Membuka aturan yang belum memiliki sumber resmi. | Negative |

## Catatan implementasi
- Master peruntukan dan aturan harus berasal dari pihak/sumber yang berwenang.
- Sistem hanya menampilkan dan menerapkan referensi yang disediakan; sistem tidak menyusun atau menetapkan aturan syariah.
- Status aktif menjadi syarat pemilihan untuk transaksi baru.
- Dokumen sumber adalah draf v0.1 dan belum baseline. Validasi BMTZ/pihak berwenang diperlukan sebelum implementasi final.
