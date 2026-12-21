# Skenario uji fungsional — FR-PDDB-01 (FR-001) Pencatatan Donasi Offline

| Item | Keterangan |
|------|------------|
| ID repo | FR-PDDB-01 |
| Padanan SRS | FR-001 — Modul M2, UC-02 |
| Acuan SRS | BMTZ-SRS-BOOTH-001 **v2.1.0** |
| Kontributor | Naishyra Mazeela Putri Yusman |
| Tanggal | 21 Des 2026 |
| Status | Siap commit repo |
| Lingkung uji | Aplikasi booth; data lokal; **tanpa** TRANSFER/COD |

## Definisi singkat

| Istilah | Arti dalam uji |
|---------|----------------|
| Sesi `OPEN` | Sesi booth aktif (FR-PDDB-02); prasyarat catat donasi |
| `PENDING` | Status sinkron awal donasi setelah simpan lokal |
| Cache program | Salinan daftar program di perangkat (FR-PDDB-07); `id_program` hanya dari cache |
| Hamba Allah | Nama default bila `nama_donatur` kosong (SRS §3.1.1.2) |

## Matriks pelacakan

| Sumber | Cakupan |
|--------|---------|
| Acceptance criteria | AC-01 … AC-08 |
| Aturan bisnis | RB-01-01 … RB-01-07 |
| Alur alternatif | ALT-01 … ALT-03 |
| Alur pengecualian | EXC-01 … EXC-03 |

| AC | Skenario utama |
|----|----------------|
| AC-01 | TC-01-01 |
| AC-02 | TC-01-04, TC-01-05 |
| AC-03 | TC-01-06, TC-01-07, TC-01-08 |
| AC-04 | TC-01-09, TC-01-INT-01 |
| AC-05 | TC-01-10, TC-01-INT-02 |
| AC-06 | TC-01-11, TC-01-12 |
| AC-07 | TC-01-13 |
| AC-08 | TC-01-14, TC-01-15 |

## Prasyarat umum (positif)

| ID | Prasyarat |
|----|-----------|
| PRE-01-01 | Petugas login Google dengan peran booth (FR-PDDB-02). |
| PRE-01-02 | Sesi `OPEN` aktif; `id_sesi` dikenali sistem. |
| PRE-01-03 | Cache program tidak kosong (minimal 1 program valid). |
| PRE-01-04 | Perangkat **offline** atau online (simpan lokal tidak bergantung jaringan). |

---

## 1. Alur utama & acceptance criteria

| ID skenario | Prioritas | AC / RB | Prasyarat | Langkah uji | Data uji | Hasil yang diharapkan |
|-------------|-----------|---------|-----------|-------------|----------|----------------------|
| TC-01-01 | Tinggi | AC-01, RB-01-04 | PRE-01-01 … 04, offline | 1. Buka **Catat Donasi** dari sesi aktif.<br>2. Isi nominal, metode **Tunai**, pilih program.<br>3. Tekan **Simpan**. | Nominal: **100.000**; metode: `CASH`; `id_program`: valid dari cache; nama: "Ahmad" | Rekaman tersimpan; `status_sinkron` = **PENDING**; `id_donasi` (UUID v7) terbentuk; **nomor rujukan** ditampilkan di layar konfirmasi; label *Tersimpan lokal*; subteks FR-003. |
| TC-01-02 | Tinggi | RB-01-02 | PRE-01-02, 03 | Simpan donasi sukses seperti TC-01-01 | Program versi tertentu di cache | Rekaman menyertakan **`versi_data`** dan metadata cache (`diambil_pada_cache` jika diimplementasi); `id_program` cocok dengan cache. |
| TC-01-03 | Tinggi | RB-01-01 | PRE-01-02 | Periksa opsi metode di form | — | Hanya **Tunai, QRIS, EDC/Kartu** (`CASH`, `QRIS`, `CARD_EDC`); tidak ada TRANSFER/COD. |
| TC-01-04 | Tinggi | AC-02, RB-01-06, BR-08 | PRE-01-02, 03 | 1. Pilih metode **QRIS**.<br>2. Kosongkan **ID Referensi Transaksi**.<br>3. Simpan. | Nominal 50.000; program valid | Simpan **ditolak**; pesan: *ID referensi wajib diisi*. Ulangi dengan metode **EDC/Kartu** (`CARD_EDC`) → hasil sama. |
| TC-01-05 | Tinggi | AC-02 (positif) | PRE-01-02, 03 | Pilih QRIS/EDC, isi `ref_eksternal`, simpan | `ref_eksternal`: "QRIS-2026-001" | Simpan **berhasil**; `ref_eksternal` tersimpan. |
| TC-01-06 | Tinggi | AC-03, RB-01-03 | PRE-01-02, 03 | Simpan dengan nominal di bawah minimum | Nominal **500** | Ditolak: *Nominal minimum donasi adalah Rp 1.000*. |
| TC-01-07 | Tinggi | AC-03 | PRE-01-02, 03 | Simpan dengan nominal di atas maksimum | Nominal **100.000.001** atau **150.000.000** | Ditolak: *Nominal maksimum Rp 100.000.000*. |
| TC-01-08 | Sedang | RB-01-03 | PRE-01-02, 03 | Simpan nominal tepat batas | **1.000** dan **100.000.000** | Keduanya **diterima** (bilangan bulat). |
| TC-01-09 | Tinggi | AC-04, RB-01-04, Layar 2 | Tidak ada sesi `OPEN` | 1. Tanpa buka sesi (atau setelah sesi `CLOSED`), buka menu **Catat Donasi**. | — | Tampil layar tanpa sesi; pesan *Sesi booth tidak aktif…*; tombol **Ke Pengelolaan Sesi** menuju FR-PDDB-02. Simpan donasi tidak tersedia. |
| TC-01-10 | Tinggi | AC-05 | PRE-01-01, 02; cache **kosong** | Buka form **Catat Donasi** | — | Galat terkontrol (*Cache program kosong* atau setara); arahan refresh cache (FR-PDDB-07); simpan ditolak. |
| TC-01-11 | Tinggi | AC-06, RB-01-06 | PRE-01-02, 03, satu sesi | 1. Simpan donasi QRIS dengan `ref_eksternal` = "REF-A".<br>2. Simpan donasi kedua dengan `ref_eksternal` = "REF-A" pada **sesi yang sama**. | Dua transaksi | Transaksi pertama sukses; kedua **ditolak** (duplikat `ref_eksternal` per sesi). |
| TC-01-12 | Sedang | AC-06 | PRE-01-02, 03 | Ulangi TC-01-11 dengan `ref_eksternal` sama di **sesi berbeda** | REF sama | Simpan **diperbolehkan** (unik per `id_sesi`). |
| TC-01-13 | Tinggi | AC-07, RB-01-05, ALT-02-B | PRE-01-02, 03 | Simpan dengan **nama donatur kosong** | CASH 25.000 | Sukses; `nama_donatur` tersimpan sebagai **Hamba Allah**. |
| TC-01-14 | Tinggi | AC-08, ALT-02-A | PRE-01-02, 03 | Isi nama "Siti Aminah"; centang **Sembunyikan nama di tanda terima**; simpan | `tampil_anonim` = true | Rekaman internal nama asli; tanda terima (FR-005): **Hamba Allah**; petugas lihat nama asli di daftar operasional. |
| TC-01-15 | Sedang | ALT-02-C | PRE-01-02, 03 | Nama terisi; centang anonim **tidak** aktif | Nama "Budi" | Rekaman dan bukti memakai **Budi**. |

---

## 2. Alur alternatif & UI

| ID skenario | Prioritas | AC / ALT | Langkah uji | Data uji | Hasil yang diharapkan |
|-------------|-----------|----------|-------------|----------|----------------------|
| TC-01-16 | Sedang | ALT-01 | Tekan tombol cepat nominal | **50.000**, **100.000**, **200.000**, **500.000** | Field **Nominal (Rp)** terisi sesuai tombol. |
| TC-01-17 | Sedang | Field `id_program` | Buka form | — | **Program / Peruntukan** hanya dari cache; tidak bisa nilai bebas. |
| TC-01-18 | Sedang | `kontak_donatur` | Simpan kontak valid/invalid | `08123456789`; string tidak E.164 | Valid → tersimpan; invalid → *Format nomor kontak tidak valid*. |
| TC-01-19 | Sedang | Tombol Batal | Isi sebagian form → **Batal** | — | Konfirmasi jika ada isian; kembali tanpa menyimpan. |
| TC-01-20 | Sedang | Layar 3 | Setelah simpan sukses | — | No. rujukan, **PENDING** (*Tersimpan lokal*), subteks FR-003. |
| TC-01-21 | Rendah | Layar 4 | Setelah beberapa simpan | — | Daftar read-only: No. rujukan, Waktu, Nominal, Metode, Status sinkron. |

---

## 3. Alur pengecualian & NFR

| ID skenario | Prioritas | AC / EXC | Langkah uji | Hasil yang diharapkan |
|-------------|-----------|----------|-------------|----------------------|
| TC-01-22 | Tinggi | EXC-01 | Coba simpan saat sesi bukan `OPEN` | Simpan ditolak; tidak ada rekaman baru. |
| TC-01-23 | Tinggi | EXC-02 | Field wajib kosong (nominal, metode, program) | Pesan galat per field sesuai `field-validation.md`. |
| TC-01-24 | Sedang | EXC-03 | Simulasi gagal tulis penyimpanan lokal | Pesan retry; **isi form tidak hilang**. |
| TC-01-25 | Sedang | Offline | Simpan tanpa jaringan → nyalakan jaringan | Data tetap `PENDING` sampai FR-003. |
| TC-01-26 | Rendah | Metadata | Simpan sukses | `id_petugas`, `waktu_catat`, `id_sesi` terisi otomatis. |

---

## 4. Integrasi (smoke antar-FR)

| ID skenario | FR terkait | Langkah | Hasil yang diharapkan |
|-------------|------------|---------|----------------------|
| TC-01-INT-01 | FR-PDDB-02 | Tutup sesi → coba catat donasi | Ditolak (selaras AC-04 / BR-02). |
| TC-01-INT-02 | FR-PDDB-07 | Hapus cache → buka form | AC-05. |
| TC-01-INT-03 | FR-005 | Simpan → minta tanda terima | Alur lanjut FR-005. |

---

## Checklist eksekusi

| Ringkasan | Jumlah |
|-----------|--------|
| Kasus fungsional (TC-01-01 … TC-01-26) | 26 |
| Kasus integrasi (TC-01-INT-01 … 03) | 3 |
| **Total** | **29** |

| Prioritas (kasus fungsional) | Tinggi | Sedang | Rendah |
|------------------------------|--------|--------|--------|
| Jumlah | 14 | 10 | 2 |

## Catatan implementasi

1. **Penyimpanan:** dokumen asli menyebut **IndexedDB**; pada aplikasi native ganti verifikasi ke SQLite/Room — perilaku uji tetap sama.
2. **Nominal cepat:** TC-01-16 memakai **50k–500k** (`field-validation.md`).
3. **RB-01-07:** ulangi kasus tinggi (TC-01-01, 04, 06, 11) pada validasi server/API bila ada.

## Template catatan eksekusi

| ID skenario | Tanggal | Tester | Build/versi | Hasil | Bukti | Catatan |
|-------------|---------|--------|-------------|-------|-------|---------|
| TC-01-01 | | | | Lulus / Gagal | | |

**Lokasi repo:** `02-testing/functional/FR-PDDB-01-Pencatatan-Donasi-Offline/test-scenario.md`