# Skenario uji fungsional — FR-06 Pencatatan Koreksi Pasca-Tutup di Periode Berjalan

| Item | Keterangan |
|------|------------|
| ID repo | FR-06 (K11) |
| Modul | Laporan dan Penghimpunan Tutup Periode |
| Acuan | `01-requirements/functional/K11-laporan-penghimpunan-dan-tutup-periode/FR-6-Pencatatan-koreksi-pasca-tutup-di-periode-berjalan/` |
| Kontributor | Abrar Danendra Kurnia Putra |
| Tanggal | 23 Des 2026 |
| Status | Siap commit repo |
| Lingkung uji | Web aplikasi Baitulmal Tazkia; periode *Closed* & *Open*; peran **Staf Keuangan** & **PIC Keuangan** |

## Definisi singkat

| Istilah | Arti dalam uji |
|---------|----------------|
| Periode `Closed` | Periode tutup buku sebelumnya yang angkanya sudah disahkan dan tidak boleh diubah |
| Periode `Open` | Periode berjalan tempat jurnal koreksi/penyesuaian dicatat |
| Draf koreksi | Usulan jurnal penyesuaian oleh Staf Keuangan sebelum ditinjau PIC Keuangan |
| Referensi asal | ID transaksi atau paket dari periode `Closed` yang dikoreksi |

## Matriks pelacakan

| Sumber | Cakupan |
|--------|---------|
| Acceptance criteria | AC-01 … AC-06 |
| Aturan bisnis | RB-06-01 … RB-06-05 |
| Alur alternatif | ALT-01 … ALT-02 |
| Alur pengecualian | EXC-01 … EXC-03 |

| AC | Skenario utama |
|----|----------------|
| AC-01 | TC-06-01, TC-06-02 |
| AC-02 | TC-06-04, TC-06-05 |
| AC-03 | TC-06-06, TC-06-07 |
| AC-04 | TC-06-08, TC-06-INT-01 |
| AC-05 | TC-06-09, TC-06-10 |
| AC-06 | TC-06-11, TC-06-INT-02 |

## Prasyarat umum (positif)

| ID | Prasyarat |
|----|-----------|
| PRE-06-01 | User login dengan peran **Staf Keuangan** (atau **PIC Keuangan** untuk skenario tinjauan/pengesahan). |
| PRE-06-02 | Terdapat minimal satu periode sebelumnya berstatus **`Closed`** dengan snapshot yang sudah disahkan (mis. `SNP-2026-11`). |
| PRE-06-03 | Terdapat periode berjalan berstatus **`Open`**. |
| PRE-06-04 | Terdapat referensi transaksi asal pada periode `Closed` yang dapat dipilih. |

---

## 1. Alur utama & acceptance criteria

| ID skenario | Prioritas | AC / RB | Prasyarat | Langkah uji | Data uji | Hasil yang diharapkan |
|-------------|-----------|---------|-----------|-------------|----------|----------------------|
| TC-06-01 | Tinggi | AC-01, RB-06-01 | PRE-06-01 … 04 | 1. Buka menu **Koreksi**.<br>2. Pilih referensi transaksi dari periode `Closed`.<br>3. Isi nominal koreksi dan alasan koreksi.<br>4. Klik **Simpan Draf Koreksi**. | Referensi: Transaksi periode Nov 2026 (`Closed`); Nominal: **Rp 50.000**; Alasan: *"Penyesuaian selisih setoran booth 2"* | Draf koreksi tersimpan pada periode berjalan (`Open`) dengan status **Draf**; referensi transaksi asal dan alasan koreksi tercatat. |
| TC-06-02 | Tinggi | AC-01, RB-06-02 | PRE-06-01 … 04 | Periksa laporan/snapshot periode `Closed` setelah koreksi disimpan | Periode: Nov 2026 (`Closed`) | Angka total dan detail pada periode `Closed` (`SNP-2026-11`) **tidak berubah** sama sekali. |
| TC-06-03 | Tinggi | RB-06-03 | PRE-06-01 … 04 | Login sebagai **PIC Keuangan** → buka draf koreksi → pilih **Tinjau / Sahkan** | Draf koreksi dari TC-06-01 | Status draf berubah menjadi **Disahkan** di periode berjalan; aksi tercatat pada **Jejak audit** (FR-08). |
| TC-06-04 | Tinggi | AC-02, EXC-01 | PRE-06-01 … 04 | Kosongkan field **Referensi transaksi asal**, isi field lain, lalu simpan | Referensi: *(kosong)* | Simpan **ditolak**; tampil pesan validasi bahwa referensi transaksi asal wajib dipilih. |
| TC-06-05 | Tinggi | AC-02, EXC-02 | PRE-06-01 … 04 | Kosongkan field **Alasan koreksi**, isi referensi & nominal, lalu simpan | Alasan: *(kosong)* | Simpan **ditolak**; tampil pesan validasi bahwa alasan koreksi wajib diisi. |
| TC-06-06 | Tinggi | AC-03 | PRE-06-01 … 04 | Isi nominal koreksi bernilai **0** atau negatif / bukan angka valid | Nominal: **0** / **-10.000** | Simpan **ditolak**; tampil pesan validasi format/rentang nominal sesuai `field-validation.md`. |
| TC-06-07 | Sedang | AC-03 | PRE-06-01 … 04 | Isi nominal koreksi bilangan bulat valid di periode berjalan | Nominal: **25.000** | Draf koreksi **diterima** dan tersimpan dengan format rupiah yang sesuai. |
| TC-06-08 | Tinggi | AC-04, RB-06-04 | Login **Staf Keuangan** | Buka draf koreksi yang baru dibuat → cek tombol pengesahan / coba akses aksi pengesahan | Role: `Staf Keuangan` | Tombol **Sahkan** tidak tersedia atau aksi ditolak; Staf Keuangan hanya berhak menyiapkan draf koreksi. |
| TC-06-09 | Tinggi | AC-05 | Tidak ada periode `Open` | Buka menu **Koreksi** saat tidak ada periode berjalan berstatus `Open` | — | Tampil pesan terkontrol bahwa tidak ada periode terbuka; pembuatan draf koreksi dinonaktifkan. |
| TC-06-10 | Sedang | AC-05 | Periode asal masih `Open` | Coba pilih transaksi dari periode yang masih `Open` sebagai referensi koreksi pasca-tutup | Transaksi periode `Open` | Sistem menolak atau mengarahkan bahwa koreksi pasca-tutup hanya untuk referensi periode **`Closed`**. |
| TC-06-11 | Tinggi | AC-06, RB-06-05 | Login **Pimpinan** | Buka menu **Koreksi** sebagai Pimpinan | Role: `Pimpinan` | Pimpinan hanya dapat melihat ringkasan (read-only) dan tidak dapat membuat atau mengesahkan koreksi. |

---

## 2. Alur alternatif & UI

| ID skenario | Prioritas | AC / ALT | Langkah uji | Data uji | Hasil yang diharapkan |
|-------------|-----------|----------|-------------|----------|----------------------|
| TC-06-12 | Sedang | ALT-01 | Isi sebagian form koreksi → klik **Batal** | — | Muncul konfirmasi bila ada perubahan; kembali tanpa menyimpan draf. |
| TC-06-13 | Sedang | ALT-02 | PIC Keuangan **menolak** draf koreksi dengan catatan alasan penolakan | Catatan: *"Bukti setoran belum sesuai"* | Status draf berubah menjadi **Ditolak**; catatan penolakan tampil agar Staf Keuangan dapat merevisi. |
| TC-06-14 | Rendah | Daftar draf | Simpan beberapa draf koreksi lalu buka daftar koreksi | 2+ draf | Daftar menampilkan kolom: ID Koreksi, Periode Berjalan, Referensi Asal, Nominal, Alasan, Status. |

---

## 3. Alur pengecualian & NFR

| ID skenario | Prioritas | AC / EXC | Langkah uji | Hasil yang diharapkan |
|-------------|-----------|----------|-------------|----------------------|
| TC-06-15 | Tinggi | EXC-03 | Simulasi gagal simpan (server/jaringan terputus) saat klik Simpan | Pesan galat tampil; **isi form yang sudah diketik tidak hilang**. |
| TC-06-16 | Tinggi | Integritas | Coba ubah/hapus koreksi yang sudah berstatus **Disahkan** | Aksi ubah/hapus ditolak atau tombol tidak tersedia. |
| TC-06-17 | Sedang | Metadata | Cek rekaman koreksi setelah simpan sukses | `waktu_catat`, `id_pelaku`, dan `id_periode_berjalan` terisi otomatis. |

---

## 4. Integrasi (smoke antar-FR)

| ID skenario | FR terkait | Langkah | Hasil yang diharapkan |
|-------------|------------|---------|----------------------|
| TC-06-INT-01 | FR-08 | Simpan draf & sahkan koreksi → buka menu **Audit dan peran** | Kedua aktivitas tercatat di tabel **Jejak audit** dengan hasil `Berhasil`. |
| TC-06-INT-02 | FR-07 | Sahkan koreksi → buka menu **Laporan dan Balaka** | Jurnal koreksi di periode berjalan ikut terhitung dalam penyusunan paket laporan periode baru. |

---

## Checklist eksekusi

| Ringkasan | Jumlah |
|-----------|--------|
| Kasus fungsional (TC-06-01 … TC-06-17) | 17 |
| Kasus integrasi (TC-06-INT-01 … 02) | 2 |
| **Total** | **19** |

| Prioritas (kasus fungsional) | Tinggi | Sedang | Rendah |
|------------------------------|--------|--------|--------|
| Jumlah | 11 | 5 | 1 |

## Catatan implementasi

1. Koreksi pasca-tutup **tidak boleh** melakukan `UPDATE` langsung ke record transaksi atau snapshot periode `Closed`.
2. Verifikasi otorisasi (TC-06-08, TC-06-11) idealnya juga diuji pada sisi server/API, bukan hanya menyembunyikan tombol di UI.

## Template catatan eksekusi

| ID skenario | Tanggal | Tester | Build/versi | Hasil | Bukti | Catatan |
|-------------|---------|--------|-------------|-------|-------|---------|
| TC-06-01 | | | | Lulus / Gagal | | |

**Lokasi repo:** `02-testing/functional/FR-6-Pencatatan-koreksi-pasca-tutup-di-periode-berjalan/test-scenario.md`
