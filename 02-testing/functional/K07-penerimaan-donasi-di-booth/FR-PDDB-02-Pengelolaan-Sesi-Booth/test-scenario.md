# Skenario uji fungsional — FR-PDDB-02 (FR-002) Pengelolaan Sesi Booth dan Petugas

| Item | Keterangan |
|------|------------|
| ID repo | FR-PDDB-02 |
| Padanan SRS | FR-002 — Modul M1, UC-01 |
| Acuan SRS | BMTZ-SRS-BOOTH-001 **v2.1.0** |
| Kontributor | Naishyra Mazeela Putri Yusman |
| Tanggal | 21 Des 2026 |
| Status | Siap commit repo |
| Lingkung uji | Aplikasi booth native; login Google; status sesi **OPEN** / **CLOSED** |

## Definisi singkat

| Istilah | Arti dalam uji |
|---------|----------------|
| Sesi `OPEN` | Satu sesi aktif per perangkat; prasyarat FR-PDDB-01 |
| `CLOSED` | Sesi ditutup; pencatatan donasi baru ditolak (BR-02) |
| Peran | `PETUGAS_BOOTH`, `KOORDINATOR_BOOTH`, `ADMIN_SUBSISTEM` |

## Matriks pelacakan

| Sumber | Cakupan |
|--------|---------|
| Acceptance criteria | AC-01 … AC-06 |
| Aturan bisnis | RB-02-01 … RB-02-05 |
| Alur alternatif | ALT-01 … ALT-02 |
| Alur pengecualian | EXC-01 … EXC-03 |

| AC | Skenario utama |
|----|----------------|
| AC-01 | TC-02-04 |
| AC-02 | TC-02-05 |
| AC-03 | TC-02-18 |
| AC-04 | TC-02-20, TC-02-INT-01 |
| AC-05 | TC-02-02 |
| AC-06 | TC-02-16 |

## Prasyarat umum

| ID | Prasyarat |
|----|-----------|
| PRE-02-01 | Perangkat terdaftar; akun Google tersedia. |
| PRE-02-02 | Email terdaftar di tabel peran. |
| PRE-02-03 | Daftar staf aktif untuk multi-pilih **Petugas Bertugas**. |

---

## 1. Login & peran

| ID skenario | Prioritas | AC / RB | Langkah uji | Data uji | Hasil yang diharapkan |
|-------------|-----------|---------|-------------|----------|----------------------|
| TC-02-01 | Tinggi | Login §1 | Login Google sukses dengan email terdaftar | Akun valid | Token divalidasi; menu operasional booth tampil. |
| TC-02-02 | Tinggi | AC-05 | Login dengan email **tidak** di tabel peran | Email asing | Halaman **tanpa menu operasional**; tidak bisa buka sesi. |
| TC-02-03 | Tinggi | EXC-01 | Login gagal / token kadaluarsa / batalkan OAuth | — | Tidak masuk operasional; tidak ada sesi baru. |

---

## 2. Buka sesi (alur utama & BPMN)

| ID skenario | Prioritas | AC / RB | Langkah uji | Data uji | Hasil yang diharapkan |
|-------------|-----------|---------|-------------|----------|----------------------|
| TC-02-04 | Tinggi | AC-01, RB-02-04 | Pilih **Buka** → isi form → submit | `nama_booth`: "Booth A"; `acara_lokasi`: "Pengajian Minggu"; min. 1 petugas | `id_sesi` (UUID v7); `status_sesi` = **OPEN**; `waktu_buka` terisi; layar sesi aktif + badge **OPEN**. |
| TC-02-05 | Tinggi | RB-02-01, AC-02 | Sesi sudah **OPEN**, coba **buka sesi baru** | Form diisi | **Ditolak** (sesi ganda); kembali ke form (loop BPMN tolak buka). |
| TC-02-06 | Tinggi | EXC-03 | Buka sesi dengan field wajib kosong | Booth / acara / petugas kosong | Validasi gagal; pesan wajib isi sesuai field-validation. |
| TC-02-07 | Sedang | Validasi teks | `nama_booth` > 100 atau `acara_lokasi` > 150 karakter | String panjang | Ditolak sesuai batas maks. |
| TC-02-08 | Sedang | Multi petugas | Pilih 2+ petugas aktif | Multi-pilih | Semua id tersimpan; tampil di layar sesi (ALT-02). |
| TC-02-09 | Sedang | BPMN sukses | Setelah buka sukses | — | Konfirmasi sesi aktif; siap **Catat Donasi** (FR-001); `id_sesi` sama. |
| TC-02-10 | Sedang | ALT-01 | Petugas A logout; Petugas B login di tablet sama | — | `id_petugas` mengikuti akun baru. |

---

## 3. Layar sesi aktif

| ID skenario | Prioritas | Langkah | Hasil yang diharapkan |
|-------------|-----------|---------|----------------------|
| TC-02-11 | Tinggi | Buka layar sesi `OPEN` | Tampil booth, acara, petugas, `waktu_buka`, badge **OPEN**. |
| TC-02-12 | Tinggi | Tekan **Catat Donasi** | Masuk FR-PDDB-01; prasyarat sesi terpenuhi. |
| TC-02-13 | Tinggi | Tekan **Tutup Sesi** | Masuk alur tutup (ringkasan + konfirmasi). |

---

## 4. Tutup sesi (alur utama & BPMN)

| ID skenario | Prioritas | AC / RB | Langkah uji | Data uji | Hasil yang diharapkan |
|-------------|-----------|---------|-------------|----------|----------------------|
| TC-02-14 | Tinggi | Alur tutup | **Tutup Sesi** → centang konfirmasi → tutup | `konfirmasi_tutup` = true | `waktu_tutup` terisi; `status_sesi` = **CLOSED**. |
| TC-02-15 | Tinggi | EXC-02 | Tutup tanpa centang `konfirmasi_tutup` | Checkbox kosong | Penutupan **ditolak** / tombol tidak aktif. |
| TC-02-16 | Tinggi | AC-06, RB-02-05 | `waktu_tutup` < `waktu_buka` (uji unit/server) | Waktu invalid | Konfirmasi tutup **ditolak**. |
| TC-02-17 | Sedang | BPMN batal | Gateway **Konfirmasi tutup?** → **Tidak** / Batal | — | Kembali pilih aksi; sesi tetap **OPEN**. |
| TC-02-18 | Tinggi | AC-03, FR-003 | Ada donasi `PENDING` saat mulai tutup | Antrean tidak kosong | **Peringatan** + opsi sinkron. |
| TC-02-19 | Sedang | FR-006 | Tutup dengan donasi CASH/QRIS/EDC | Campuran metode | Ringkasan read-only per metode. |
| TC-02-20 | Tinggi | RB-02-03, AC-04 | Setelah `CLOSED`, simpan donasi dari FR-001 | Donasi baru | **Ditolak**. |
| TC-02-21 | Sedang | RB-02-02 | Tutup sesi yang sudah `CLOSED` | — | Aksi tutup tidak tersedia / ditolak. |

---

## 5. Integrasi & regresi silang

| ID skenario | Langkah | Hasil yang diharapkan |
|-------------|---------|----------------------|
| TC-02-INT-01 | Buka → catat 1 donasi (FR-01) → tutup | `id_sesi` pada donasi sesuai; tidak bisa catat lagi. |
| TC-02-INT-02 | Buka → tolak buka ganda → perbaiki → buka sukses | Loop BPMN tolak → form buka. |
| TC-02-INT-03 | Buka → batal tutup → catat → tutup sukses | Sesi OPEN setelah batal; tutup OK setelahnya. |

---

## Checklist eksekusi

| Ringkasan | Jumlah |
|-----------|--------|
| Kasus fungsional (TC-02-01 … TC-02-21) | 21 |
| Kasus integrasi (TC-02-INT-01 … 03) | 3 |
| **Total** | **24** |

| Prioritas (kasus fungsional) | Tinggi | Sedang | Rendah |
|------------------------------|--------|--------|--------|
| Jumlah | 14 | 7 | 0 |

## Catatan implementasi

1. **Login** bagian FR-002, bukan FR terpisah — uji otentikasi selalu sebagai bagian modul ini.
2. Ringkasan per metode saat tutup: tampilan di FR-002; perhitungan detail pada **FR-006**.
3. Sinkronisasi antrean saat tutup merujuk **FR-003** — uji peringatan, bukan kirim penuh di dokumen ini.

## Template catatan eksekusi

| ID skenario | Tanggal | Tester | Build/versi | Hasil | Bukti | Catatan |
|-------------|---------|--------|-------------|-------|-------|---------|
| TC-02-04 | | | | Lulus / Gagal | | |

**Lokasi repo:** `02-testing/functional/FR-PDDB-02-Pengelolaan-Sesi-Booth-dan-Petugas/test-scenario.md`