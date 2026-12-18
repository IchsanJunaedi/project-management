# FR-PDDB-02 — Pengelolaan Sesi Booth dan Petugas

| Item | Keterangan |
|------|------------|
| ID repo | FR-PDDB-02 |
| Padanan SRS | **FR-002** — Modul M1, UC-01 |
| Kontributor | Naishyra Mazeela Putri Yusman |
| Acuan | SRS Penerimaan Donasi di Booth Kelompok 7 **v2.1.0** |
| Status | Siap commit repo — revisi 17 Des 2026 |

## Diagram (preview di GitHub)

Buka `bpmn.xml` di [demo.bpmn.io](https://demo.bpmn.io). Mockup layar: folder `ui mockup/` (PNG).

## Narasi

Subsistem mengelola **login Google (OpenID Connect)**, **pemeriksaan peran**, **pembukaan** dan **penutupan** sesi booth. Satu perangkat hanya boleh memiliki satu sesi **`OPEN`**. Status sesi hanya **`OPEN`** atau **`CLOSED`**. Login **bukan FR terpisah** — menjadi bagian M1 menurut SRS. Tanpa sesi `OPEN`, FR-PDDB-01 tidak dapat mencatat donasi.

## User story

**Sebagai** petugas booth,  
**saya ingin** membuka dan menutup sesi dengan data booth, acara, dan petugas yang jelas,  
**agar** setiap donasi dapat dilacak ke sesi dan petugas yang bertugas.

## Acceptance criteria

| ID | Kriteria |
|----|----------|
| AC-01 | Given login valid dan tidak ada sesi `OPEN` di perangkat, When buka sesi dengan field wajib terisi, Then `id_sesi` (UUID v7) dibuat dan `status_sesi` = **`OPEN`**. |
| AC-02 | Given sudah ada sesi `OPEN`, When mencoba buka sesi baru, Then ditolak (RB-02-01). |
| AC-03 | Given sesi `OPEN` dan antrean donasi `PENDING`, When menuju tutup sesi, Then peringatan antrean + opsi sinkron (FR-003). |
| AC-04 | Given sesi `CLOSED`, When FR-PDDB-01 mencoba simpan donasi, Then ditolak (BR-02). |
| AC-05 | Given email tidak terdaftar di tabel peran, When login Google, Then tanpa menu operasional. |
| AC-06 | Given `waktu_tutup` < `waktu_buka`, When konfirmasi tutup, Then ditolak (RB-02-05). |

## Prakondisi

Perangkat terdaftar; petugas memiliki akun Google yang tercatat di tabel peran (`PETUGAS_BOOTH`, `KOORDINATOR_BOOTH`, atau `ADMIN_SUBSISTEM`).

## Alur utama — Buka sesi

1. Petugas login Google → sistem validasi token dan peran.  
2. Jika belum ada sesi `OPEN`, tampilkan form: `nama_booth`, `acara_lokasi`, `ids_petugas_bertugas` **[USULAN SRS — multi petugas]**.  
3. Setelah validasi, sistem set `waktu_buka`, `status_sesi` = `OPEN`, tampilkan layar sesi aktif.  
4. Navigasi ke **Catat Donasi** (FR-PDDB-01).

## Alur utama — Tutup sesi

1. Dari sesi `OPEN`, petugas pilih **Tutup Sesi**.  
2. Sistem menampilkan ringkasan read-only per metode (`CASH`, `QRIS`, `CARD_EDC`) — detail FR-006.  
3. Petugas centang konfirmasi → sistem set `waktu_tutup`, `status_sesi` = **`CLOSED`**.

## Alur alternatif

**ALT-01 — Ganti petugas di satu tablet (workbook):** Jika tablet dipakai bergantian, petugas sebelumnya **logout** dan petugas baru **login** sebelum mencatat atas identitas baru.

**ALT-02 — Koordinator membuka sesi** dengan beberapa petugas pada `ids_petugas_bertugas`.

## Alur pengecualian

**EXC-01:** Login gagal / token tidak valid.  
**EXC-02:** Tutup sesi tanpa centang `konfirmasi_tutup`.  
**EXC-03:** Buka sesi dengan field wajib kosong.

## Integrasi FR lain

| FR | Hubungan |
|----|----------|
| FR-PDDB-01 | Memerlukan `id_sesi` + `OPEN`. |
| FR-003 | Peringatan antrean saat tutup. |
| FR-006 | Ringkasan penutupan sesi. |

## Lampiran

- Field & validasi: `field-validation.md`  
- Mockup: `ui mockup/mockup.png`  
- Uji: `../../02-testing/functional/FR-PDDB-02-Pengelolaan-Sesi-Booth-dan-Petugas/test-scenario.md`
