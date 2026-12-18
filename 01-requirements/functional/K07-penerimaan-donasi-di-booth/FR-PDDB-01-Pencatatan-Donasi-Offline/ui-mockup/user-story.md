# FR-PDDB-01 — Pencatatan Donasi Secara Offline

| Item | Keterangan |
|------|------------|
| ID repo | FR-PDDB-01 |
| Padanan SRS | **FR-001** — Modul M2, UC-02 |
| Kontributor | Naishyra Mazeela Putri Yusman |
| Acuan | SRS Penerimaan Donasi di Booth Kelompok 7 **v2.1.0** |
| Status | Siap commit repo — revisi 17 Des 2026 |

## Diagram (preview di GitHub)

Buka `bpmn.xml` di [demo.bpmn.io](https://demo.bpmn.io). Mockup layar: folder `ui mockup/` (PNG).

## Narasi

Petugas booth mencatat donasi **tunai (`CASH`), QRIS, dan kartu/EDC (`CARD_EDC`)** pada perangkat **tanpa bergantung internet saat simpan**. Transaksi terikat satu sesi **`OPEN`** (FR-PDDB-02), disimpan lokal dengan status sinkron **`PENDING`**, **nomor rujukan**, dan metadata audit. Dropdown program memakai **cache** program Kelompok 1 (FR-PDDB-07). Tanpa **TRANSFER** dan **COD** (lingkup PDDB K7).

## User story

**Sebagai** petugas booth,  
**saya ingin** mengisi form donasi dengan validasi yang jelas saat offline,  
**agar** setiap donasi tercatat aman, dapat ditelusuri, dan siap disinkronkan ke pusat.

## Acceptance criteria

| ID | Kriteria |
|----|----------|
| AC-01 | Given sesi `OPEN` dan perangkat offline, When simpan donasi `CASH` Rp 100.000 dengan `id_program` valid, Then rekaman `PENDING` dengan `id_donasi` (UUID v7) dan `nomor_rujukan` ditampilkan. |
| AC-02 | Given metode `QRIS` atau `CARD_EDC`, When `ref_eksternal` kosong, Then simpan ditolak (BR-08). |
| AC-03 | Given nominal < 1.000 atau > 100.000.000, When simpan, Then ditolak dengan pesan rentang SRS. |
| AC-04 | Given tidak ada sesi `OPEN`, When buka Catat Donasi, Then layar tanpa sesi + arahan ke FR-PDDB-02. |
| AC-05 | Given cache program kosong, When buka form, Then galat terkontrol + arahan refresh cache (FR-PDDB-07). |
| AC-06 | Given `ref_eksternal` sudah dipakai dalam sesi yang sama, When simpan lagi, Then ditolak duplikat. |
| AC-07 | Given `nama_donatur` kosong, When simpan, Then tersimpan dan tampilan donatur memakai **Hamba Allah** (SRS §3.1.1.2). |
| AC-08 | Given `nama_donatur` terisi dan `tampil_anonim` = true, When simpan, Then nama asli tetap di rekaman internal; **tanda terima** (FR-005) menampilkan **Hamba Allah** **[ekstensi kelompok — selaras aturan Hamba Allah SRS]**. |

## Prakondisi

1. Petugas sudah login Google dengan peran booth (bagian FR-PDDB-02 / M1).  
2. Ada sesi booth berstatus **`OPEN`**.  
3. Cache program/peruntukan tersedia di perangkat (atau galat terkontrol).

## Alur utama

1. Dari sesi aktif, petugas membuka **Catat Donasi**.  
2. Sistem menampilkan identitas sesi, badge **offline/online**, dan form.  
3. Petugas mengisi nominal, metode, program wajib, nama donatur opsional, centang **Sembunyikan nama di tanda terima** jika perlu, serta `ref_eksternal` untuk QRIS/EDC.  
4. Petugas menekan **Simpan** → validasi field → tulis IndexedDB → konfirmasi sukses + nomor rujukan.  
5. Opsional: cetak/tampilkan tanda terima sementara (FR-005).

## Alur alternatif

**ALT-01 — Pilihan cepat nominal:** tombol 10rb / 25rb / 50rb / 100rb mengisi field nominal.

**ALT-02 — Donatur (tiga keadaan, selaras konvensi kelompok):**

| Keadaan | `nama_donatur` | `tampil_anonim` | Rekaman internal | Tanda terima |
|---------|----------------|-----------------|------------------|--------------|
| A | Terisi | true | Nama asli | Hamba Allah |
| B | Kosong | — | Hamba Allah | Hamba Allah |
| C | Terisi | false | Nama asli | Nama asli |

**ALT-03 — Field kondisional metode:** `ref_eksternal` wajib jika metode `QRIS` atau `CARD_EDC`.

## Alur pengecualian

**EXC-01:** Sesi bukan `OPEN` → blokir simpan.  
**EXC-02:** Validasi gagal → tampilkan pesan per field (lihat `field-validation.md`).  
**EXC-03:** Kegagalan penyimpanan lokal → pesan retry; data tidak hilang dari form.

## Integrasi FR lain

| FR | Hubungan |
|----|----------|
| FR-PDDB-02 | Menyediakan `id_sesi` status `OPEN`. |
| FR-PDDB-07 | Menyediakan cache `id_program`. |
| FR-003 | Antrean `PENDING` disinkron saat online. |
| FR-005 | Aturan tampilan nama/Hamba Allah pada tanda terima. |

## Lampiran

- Field & validasi: `field-validation.md`  
- Mockup: `ui mockup/layar-01-catat-donasi.png`, `layar-02-tanpa-sesi.png`, `layar-03-konfirmasi-simpan.png`  
- Uji: `../../02-testing/functional/FR-PDDB-01-Pencatatan-Donasi-Offline/test-scenario.md`
