# Testing FR-003 — Pengelolaan Status Tautan

| ID | Tipe | Skenario | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| `TC-003-01` | Positive | Menonaktifkan tautan yang masih aktif | 1. Cari tautan berstatus `Aktif`<br>2. Klik **Nonaktifkan**<br>3. Konfirmasi pada dialog | Kode: `BMTZ-TAHFIDZ-001` | Status tautan berubah menjadi `Nonaktif` dan tautan tidak dapat menerima pembayaran baru. | Pending |
| `TC-003-02` | Positive | Membatalkan proses nonaktifkan | 1. Klik **Nonaktifkan** pada tautan `Aktif`<br>2. Klik **Batal** pada konfirmasi | Kode: `BMTZ-INFAK-002` | Status tautan tetap `Aktif` tanpa ada perubahan data. | Pending |
| `TC-003-03` | Negative | Aksi nonaktifkan tidak tersedia pada status nonaktif/kedaluwarsa | 1. Cek baris berstatus `Nonaktif` atau `Kedaluwarsa` | Kode: `BMTZ-ZAKAT-014` | Tombol **Nonaktifkan** tidak ditampilkan / dinonaktifkan, hanya tersedia **Buka Detail**. | Pending |
| `TC-003-04` | Positive | Filter berdasarkan Status & Program | 1. Pilih **Status Tautan** dan **Program Donasi**<br>2. Klik **Filter** | Status: `Aktif`<br>Program: `Beasiswa Tahfidz` | Tabel hanya menampilkan tautan yang sesuai dengan kedua filter. | Pending |
