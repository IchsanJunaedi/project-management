# Testing FR-001 — Pembuatan Tautan Pembayaran

| ID | Tipe | Skenario | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| `TC-001-01` | Positive | Buat tautan dengan nominal tetap valid | 1. Pilih Program Donasi<br>2. Pilih **Nominal Tetap**<br>3. Isi nominal & batas waktu<br>4. Klik **Buat Tautan** | Program: Beasiswa Santri Tahfidz<br>Nominal: `250.000`<br>Exp: `31/12/2026 23:59` | Tautan pembayaran berhasil dibuat, kode rujukan unik ter-generate otomatis, dan data tersimpan. | Pending |
| `TC-001-02` | Positive | Buat tautan dengan nominal bebas | 1. Pilih Program Donasi<br>2. Pilih **Nominal Bebas**<br>3. Isi batas waktu<br>4. Klik **Buat Tautan** | Program: Infak Kemanusiaan<br>Exp: `31/12/2026 23:59` | Tautan pembayaran berhasil dibuat tanpa mengunci nominal donasi. | Pending |
| `TC-001-03` | Negative | Nominal di bawah batas minimum | 1. Pilih **Nominal Tetap**<br>2. Isi nominal kurang dari Rp 10.000<br>3. Klik **Buat Tautan** | Nominal: `5.000` | Sistem menolak submit dan menampilkan pesan validasi *"Nominal minimal Rp 10.000"*. | Pending |
| `TC-001-04` | Negative | Field wajib dikosongkan | 1. Kosongkan Program Donasi / Nominal / Batas Waktu<br>2. Klik **Buat Tautan** | Kosong | Sistem mencegah submit dan menandai field wajib yang harus diisi. | Pending |
| `TC-001-05` | Negative | Batas waktu kedaluwarsa sudah lewat | 1. Isi semua field valid<br>2. Isi tanggal kedaluwarsa ke masa lalu<br>3. Klik **Buat Tautan** | Exp: `01/01/2020 00:00` | Sistem menolak dan menampilkan peringatan tanggal kedaluwarsa tidak valid. | Pending |
| `TC-001-06` | Positive | Batal membuat tautan | 1. Isi sebagian formulir<br>2. Klik **Batal** | - | Data tidak tersimpan dan pengguna diarahkan kembali ke halaman daftar tautan. | Pending |

