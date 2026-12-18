# FR-001 — Field & Validasi (Pencatatan Donasi Offline)

| Item | Nilai |
|------|--------|
| ID SRS | FR-001 |
| Acuan | SRS BMTZ-SRS-BOOTH-001 **v2.1.0** — §3.1.1.2 (formulir), §3.5 (`donations`), BR-01, BR-07, BR-08 |
| Modul | M2 Pencatatan donasi |
| Kontributor | Naishyra Mazeela Putri Yusman |

---

## 1. Istilah: cache dan metadata (jawaban dosen)

**Cache** adalah salinan lokal **daftar program/peruntukan Kelompok 1** yang disimpan di perangkat (IndexedDB) agar form bisa dipakai **offline**. Field `id_program` hanya boleh memilih nilai yang ada di cache. Pengisian cache adalah tanggung jawab **FR-007** (usulan kelompok); FR-001 **mengonsumsi** cache tersebut.

**Metadata** (pada rekaman donasi) adalah data pelengkap yang **tidak diisi petugas di form**, tetapi disimpan bersama transaksi untuk audit dan sinkronisasi, antara lain:

| Field metadata | Sumber | Fungsi |
|----------------|--------|--------|
| `versi_data` | Cache program aktif saat simpan | Mengetahui versi daftar program yang dipakai |
| `diambil_pada_cache` | Cache program | Kapan daftar terakhir diunduh |
| `id_petugas` | Login / sesi | Siapa yang mencatat |
| `waktu_catat` | Jam perangkat | Waktu pencatatan klien (`recorded_at_client` di SRS) |

---

## 2. Konteks otomatis (bukan input petugas)

| Field kanonik | Padanan SRS | Nilai | Keterangan |
|---------------|-------------|-------|------------|
| `id_sesi` | `booth_session_id` | UUID v7 | Harus sesi berstatus **`OPEN`** (FR-002). |
| `id_petugas` | (audit) | UUID | Staf login pada tabel peran. |
| `id_donasi` | `donation_id` | UUID v7 | Dibuat saat simpan; sekaligus idempotency key. |
| `nomor_rujukan` | `reference_number` | String | Format kontrak Kelompok 1; ditampilkan ke petugas. |
| `versi_data` | — | String | Versi cache program saat simpan (RB-01-02). |
| `waktu_catat` | `recorded_at_client` | DateTime | Waktu perangkat saat simpan. |
| `status_sinkron` | `sync_status` | Enum | Awal: **`PENDING`**. |

---

## 3. Form — Layar 1: Catat Donasi

| Field kanonik | Label UI | Layar | Tipe | Wajib | Validasi | Pesan galat |
|---------------|----------|-------|------|-------|----------|-------------|
| `nominal` | Nominal (Rp) | 1 | Bilangan | Ya | 1.000 – 100.000.000; bilangan bulat | Nominal minimum donasi adalah Rp 1.000 / Nominal maksimum Rp 100.000.000 |
| `metode_pembayaran` | Metode Pembayaran | 1 | Pilihan | Ya | `CASH`, `QRIS`, `CARD_EDC` | Pilih metode pembayaran |
| `ref_eksternal` | ID Referensi Transaksi | 1 | Teks | Kondisional | Wajib jika `QRIS` atau `CARD_EDC`; maks. 100 karakter; unik per sesi | ID referensi wajib diisi |
| `id_program` | Program / Peruntukan | 1 | Pilihan | Ya **[USULAN SRS]** | Salah satu dari **cache** Kelompok 1 | Pilih peruntukan / Cache program kosong |
| `nama_donatur` | Nama Donatur | 1 | Teks | Tidak | Maks. 150; kosong → simpan **Hamba Allah** | — |
| `kontak_donatur` | Kontak | 1 | Teks | Tidak | Maks. 30; **E.164**; `08…` → `+62…` | Format nomor kontak tidak valid |
| `tampil_anonim` | Sembunyikan nama di tanda terima | 1 | Checkbox | Tidak | Bawaan `false`; lihat konvensi A/B/C | — |

**Label UI metode:** Tunai, QRIS, EDC/Kartu (bukan nilai enum).

**Tombol pilihan cepat nominal:** 50.000 · 100.000 · 200.000 · 500.000.

### Aksi tombol (Layar 1)

| Tombol | Perilaku |
|--------|----------|
| Simpan | Validasi; tolak bila sesi bukan `OPEN` atau cache program kosong. |
| Batal | Kembali; konfirmasi jika form terisi. |

---

## 4. Layar 2: Tanpa sesi OPEN

Ditampilkan bila `id_sesi` tidak ada atau status bukan `OPEN`.

| Elemen | Perilaku |
|--------|----------|
| Pesan | Sesi booth tidak aktif. Buka sesi terlebih dahulu (FR-002). |
| Tombol | **Ke Pengelolaan Sesi** |

---

## 5. Layar 3: Konfirmasi sukses

| Elemen | Sumber field |
|--------|----------------|
| No. rujukan | `nomor_rujukan` |
| Status | `PENDING` (label layar: *Tersimpan lokal*) |
| Subteks | Data akan dikirim saat koneksi tersedia (FR-003). |

---

## 6. Layar 4: Daftar donasi sesi (read-only)

| Kolom tampilan | Field |
|----------------|-------|
| No. rujukan | `nomor_rujukan` |
| Waktu | `waktu_catat` |
| Nominal | `nominal` |
| Metode | label UI |
| Status sinkron | label dari `status_sinkron` |

*Kandidat KP-06; detail cetak ulang: FR-008 (usulan).*

---

## 7. Output penyimpanan lokal

| Field kanonik | Padanan SRS | Tipe | Keterangan |
|---------------|-------------|------|------------|
| `id_donasi` | `donation_id` | UUID v7 | PK |
| `nomor_rujukan` | `reference_number` | String | Unik |
| `id_sesi` | `booth_session_id` | UUID | FK sesi |
| `nominal` | `amount` | Decimal | |
| `metode_pembayaran` | `payment_method` | Enum | CASH, QRIS, CARD_EDC |
| `id_program` | `program_id` | Ref | Dari cache |
| `versi_data` | (metadata) | String | Versi cache |
| `ref_eksternal` | `external_reference` | String | Nullable |
| `nama_donatur` | `donor_name` | String | Default Hamba Allah |
| `kontak_donatur` | `donor_contact` | String | Enkripsi AES-256-GCM |
| `status_sinkron` | `sync_status` | Enum | PENDING, SYNCED, FAILED, CONFLICT |
| `waktu_catat` | `recorded_at_client` | DateTime | |

Penyimpanan: **IndexedDB** (NFR-007, DC-06).

---

## 8. Aturan bisnis

| ID | Aturan |
|----|--------|
| RB-01-01 | `metode_pembayaran` ∈ {CASH, QRIS, CARD_EDC}; **tanpa** TRANSFER/COD. |
| RB-01-02 | `id_program` dari cache; `versi_data` wajib tersimpan pada rekaman. |
| RB-01-03 | `nominal` bilangan bulat dalam rentang SRS. |
| RB-01-04 | Simpan hanya jika sesi **`OPEN`**. |
| RB-01-05 | `nama_donatur` kosong → **Hamba Allah**. |
| RB-01-06 | BR-08: `ref_eksternal` wajib untuk QRIS dan CARD_EDC; unik per `id_sesi`. |
| RB-01-07 | Validasi di **browser dan server**. |

---

## 9. Pesan sukses

- *Donasi tersimpan. No. rujukan: {nomor_rujukan}.*
- *Data akan dikirim ke sistem pusat saat koneksi tersedia.*

---

## 10. `tampil_anonim` — jejak SRS dan ekstensi kelompok

| Aspek | Ketentuan |
|-------|----------|
| SRS v2.1.0 | Nama kosong → **Hamba Allah** di pencatatan dan bukti (§3.1.1.2). |
| Ekstensi `[KELOMPOK]` | Field `tampil_anonim`: nama asli **tetap disimpan** di rekaman internal; **tanda terima** (FR-005) memakai **Hamba Allah** bila centang aktif (keadaan A di `konvensi.md`). |
| Bukan pengganti | Aturan SRS untuk nama kosong (keadaan B) **tetap berlaku**. |
| Akses | Nama asli saat `tampil_anonim = true` hanya untuk layar operasional petugas, bukan tampilan publik ke donatur. |