# Skenario uji fungsional — FR-07 Penyusunan Laporan & Ekspor Data Siap-Jurnal Balaka

| Item | Keterangan |
|------|------------|
| ID repo | FR-07 (K11) |
| Modul | Laporan dan Penghimpunan Tutup Periode |
| Acuan | `01-requirements/functional/K11-laporan-penghimpunan-dan-tutup-periode/FR-7-Penyusunan-laporan-&-ekspor-data-siap-jurnal-Balaka/` |
| Kontributor | Abrar Danendra Kurnia Putra |
| Tanggal | 23 Des 2026 |
| Status | Siap commit repo |
| Lingkung uji | Web aplikasi Baitulmal Tazkia; menu **Laporan dan Balaka**; peran **PIC Keuangan**, **Staf Keuangan**, **Pimpinan** |

## Definisi singkat

| Istilah | Arti dalam uji |
|---------|----------------|
| Paket Balaka | Paket data laporan periode siap-jurnal untuk sistem akuntansi Balaka (mis. `PKT-2026-11`) |
| Validasi paket | Proses pemeriksaan kelengkapan, keseimbangan nominal, dan format kolom sebelum ekspor |
| Snapshot periode | Arsip data periode yang telah disahkan sebagai dasar penyusunan laporan (mis. `SNP-2026-11`) |

## Matriks pelacakan

| Sumber | Cakupan |
|--------|---------|
| Acceptance criteria | AC-01 … AC-06 |
| Aturan bisnis | RB-07-01 … RB-07-05 |
| Alur alternatif | ALT-01 … ALT-02 |
| Alur pengecualian | EXC-01 … EXC-03 |

| AC | Skenario utama |
|----|----------------|
| AC-01 | TC-07-01, TC-07-02 |
| AC-02 | TC-07-03, TC-07-04 |
| AC-03 | TC-07-05, TC-07-06 |
| AC-04 | TC-07-07, TC-07-INT-01 |
| AC-05 | TC-07-08, TC-07-09 |
| AC-06 | TC-07-10, TC-07-INT-02 |

## Prasyarat umum (positif)

| ID | Prasyarat |
|----|-----------|
| PRE-07-01 | User login dengan peran **PIC Keuangan** atau **Pimpinan** sesuai skenario. |
| PRE-07-02 | Data transaksi dan snapshot periode (mis. `SNP-2026-11`) sudah tersedia di sistem. |
| PRE-07-03 | Modul menu **Laporan dan Balaka** dapat diakses. |

---

## 1. Alur utama & acceptance criteria

| ID skenario | Prioritas | AC / RB | Prasyarat | Langkah uji | Data uji | Hasil yang diharapkan |
|-------------|-----------|---------|-----------|-------------|----------|----------------------|
| TC-07-01 | Tinggi | AC-01, RB-07-01 | PRE-07-01 … 03 (`PIC Keuangan`) | 1. Buka menu **Laporan dan Balaka**.<br>2. Pilih periode **Nov 2026**.<br>3. Jalankan **Susun Laporan / Paket Balaka**. | Periode: Nov 2026 (`SNP-2026-11`) | Sistem membentuk ringkasan laporan dan paket Balaka (mis. `PKT-2026-11`) sesuai data transaksi & snapshot. |
| TC-07-02 | Tinggi | AC-01 | PRE-07-01 … 03 | Periksa total nominal pada pratinjau laporan dibandingkan dengan rekap penghimpunan & snapshot | Periode: Nov 2026 | Total nominal debit/kredit dan peruntukan **sesuai/seimbang** dengan data sumber. |
| TC-07-03 | Tinggi | AC-02, RB-07-02 | Paket sudah tersusun (`PIC Keuangan`) | 1. Pilih `PKT-2026-11`.<br>2. Klik **Validasi Paket Balaka**. | Paket: `PKT-2026-11` | Status paket berubah menjadi **Tervalidasi / Siap Ekspor**; aksi tercatat di **Jejak audit** (FR-08). |
| TC-07-04 | Tinggi | AC-02, EXC-01 | Ada data akun/mapping tidak lengkap | Klik **Validasi Paket Balaka** pada paket dengan baris tidak lengkap/tidak seimbang | Data uji cacat | Validasi **gagal**; sistem menampilkan daftar baris/field yang perlu diperbaiki. |
| TC-07-05 | Tinggi | AC-03, RB-07-03 | Paket `PKT-2026-11` tervalidasi | 1. Klik **Ekspor Data Siap-Jurnal Balaka**.<br>2. Buka file hasil unduhan. | Paket: `PKT-2026-11` | File ekspor berhasil terunduh dengan struktur kolom, kode akun, tanggal, dan nominal sesuai format Balaka. |
| TC-07-06 | Tinggi | AC-03, EXC-02 | Paket **belum** tervalidasi | Coba klik **Ekspor Data Siap-Jurnal Balaka** pada paket yang belum divalidasi | Status: Belum Valid | Tombol ekspor tidak aktif atau proses ditolak dengan pesan bahwa paket wajib divalidasi terlebih dahulu. |
| TC-07-07 | Tinggi | AC-04, RB-07-04 | Login **Pimpinan** | Buka menu **Laporan dan Balaka** → pilih laporan periode → klik **Lihat** dan **Unduh** | Role: `Pimpinan` | Pimpinan dapat melihat dan mengunduh laporan periode tanpa bisa mengubah data atau mengesahkan tutup periode. |
| TC-07-08 | Tinggi | AC-05, RB-07-05 | Login **Staf Keuangan** | Coba akses aksi **Validasi Paket Balaka** / pengesahan final | Role: `Staf Keuangan` | Aksi validasi final/pengesahan ditolak atau tidak tersedia bagi Staf Keuangan. |
| TC-07-09 | Sedang | AC-05 | Login **Administrator** | Cek akses bisnis menu **Laporan dan Balaka** | Role: `Administrator` | Administrator tidak memiliki hak bisnis otomatis untuk memvalidasi atau mengesahkan laporan. |
| TC-07-10 | Sedang | AC-06 | Periode belum memiliki transaksi | Susun laporan pada periode kosong tanpa transaksi | Periode kosong | Sistem menampilkan pesan data kosong secara terkontrol (tidak error/crash) dan tidak menghasilkan file ekspor rusak. |

---

## 2. Alur alternatif & UI

| ID skenario | Prioritas | AC / ALT | Langkah uji | Data uji | Hasil yang diharapkan |
|-------------|-----------|----------|-------------|----------|----------------------|
| TC-07-11 | Sedang | ALT-01 | Gunakan filter **Periode** untuk melihat laporan bulan sebelumnya | Periode lain | Tabel/pratinjau laporan berubah sesuai periode yang dipilih. |
| TC-07-12 | Sedang | ALT-02 | Unduh ulang laporan yang sudah pernah diekspor | `PKT-2026-11` | File dapat diunduh ulang dengan isi data yang konsisten dan tidak menggandakan record paket. |
| TC-07-13 | Rendah | UI | Periksa informasi header & status di halaman **Laporan dan Balaka** | — | Periode aktif, waktu terakhir diperbarui, dan status paket terbaca jelas. |

---

## 3. Alur pengecualian & NFR

| ID skenario | Prioritas | AC / EXC | Langkah uji | Hasil yang diharapkan |
|-------------|-----------|----------|-------------|----------------------|
| TC-07-14 | Tinggi | EXC-03 | Simulasi gagal unduh / timeout server saat ekspor | Tampil pesan galat & opsi coba lagi; status paket tetap **Tervalidasi**. |
| TC-07-15 | Sedang | Keamanan | Periksa isi file ekspor Balaka | Tidak mengandung data pribadi mentah donatur yang tidak diperlukan dalam jurnal. |

---

## 4. Integrasi (smoke antar-FR)

| ID skenario | FR terkait | Langkah | Hasil yang diharapkan |
|-------------|------------|---------|----------------------|
| TC-07-INT-01 | FR-08 | Validasi `PKT-2026-11` → buka **Audit dan peran** | Muncul log: Pelaku `PIC Keuangan`, Aksi `Validasi paket Balaka`, Objek `PKT-2026-11`, Hasil `Berhasil`. |
| TC-07-INT-02 | FR-06 | Sahkan koreksi pasca-tutup di periode berjalan → susun laporan periode berjalan | Nominal koreksi FR-06 ikut tercermin dalam laporan & paket ekspor periode berjalan. |

---

## Checklist eksekusi

| Ringkasan | Jumlah |
|-----------|--------|
| Kasus fungsional (TC-07-01 … TC-07-15) | 15 |
| Kasus integrasi (TC-07-INT-01 … 02) | 2 |
| **Total** | **17** |

| Prioritas (kasus fungsional) | Tinggi | Sedang | Rendah |
|------------------------------|--------|--------|--------|
| Jumlah | 9 | 5 | 1 |

## Catatan implementasi

1. Format kolom file ekspor Balaka harus divalidasi kembali terhadap template aktual dari tim keuangan Baitulmal Tazkia.
2. Setiap pengunduhan atau validasi paket dicatat pada **Jejak audit** tanpa menyertakan data pribadi mentah.

## Template catatan eksekusi

| ID skenario | Tanggal | Tester | Build/versi | Hasil | Bukti | Catatan |
|-------------|---------|--------|-------------|-------|-------|---------|
| TC-07-01 | | | | Lulus / Gagal | | |

**Lokasi repo:** `02-testing/functional/FR-7-Penyusunan-laporan-&-ekspor-data-siap-jurnal-Balaka/test-scenario.md`
