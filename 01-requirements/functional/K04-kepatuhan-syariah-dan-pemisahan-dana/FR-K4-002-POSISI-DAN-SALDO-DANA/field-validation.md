# Field List & Validasi — Posisi dan Saldo Dana

**Modul:** MOD-02 · **Rentang ID:** FR-010–FR-013

## Field dan komponen UI

| Field/Komponen | Tipe/Kontrol | Sumber/Data | Keterangan/Validasi |
|---|---|---|---|
| Peruntukan / program | Select | Master peruntukan | Wajib dipilih |
| Jenis transaksi sumber | Dropdown | Penerimaan / koreksi yang diizinkan | Nilai mengikuti proses yang disepakati |
| Nominal | Angka mata uang | Input / sumber transaksi | Harus lebih besar dari nol untuk transaksi penambahan |
| Periode / tanggal | Date picker | Input sistem/pengguna | Wajib sesuai transaksi |
| Saldo sebelum dan sesudah | Read-only | Hasil sistem | Dihitung dari catatan transaksi |
| Referensi transaksi | Teks / tautan | ID transaksi sumber | Wajib untuk penelusuran |

## Aturan bisnis dan validasi

| ID | Aturan | Pesan/hasil validasi |
|---|---|---|
| BAL-01 | Saldo setiap peruntukan disimpan dan ditampilkan secara terpisah. | Saldo tidak boleh tercampur antarperuntukan. |
| BAL-02 | Setiap perubahan saldo harus memiliki referensi transaksi dan audit trail. | Referensi transaksi wajib diisi. |
| BAL-03 | Definisi saldo tersedia, saldo terikat, dan saldo dapat disalurkan harus dikonfirmasi sebelum implementasi final. | Definisi saldo belum ditetapkan. |

## Skenario pengujian

| ID | Deskripsi | Jenis |
|---|---|---|
| AT-04 | Melihat posisi dana beberapa peruntukan secara terpisah. | Happy Path |
| AT-05 | Mencatat perubahan saldo dengan referensi valid. | Happy Path |
| AT-06 | Mencoba menyimpan perubahan tanpa referensi transaksi. | Negative |

## Catatan implementasi
- Perhitungan saldo tersedia harus mengikuti definisi yang disetujui BMTZ.
- Jangan mengasumsikan rumus saldo tersedia, saldo terikat, atau saldo dapat disalurkan sebelum definisinya disahkan.
- Setiap perubahan saldo harus dapat ditelusuri ke transaksi sumber, waktu, dan identitas pelaku.
- Dokumen sumber adalah draf v0.1 dan belum baseline. Validasi BMTZ/pihak berwenang diperlukan sebelum implementasi final.
