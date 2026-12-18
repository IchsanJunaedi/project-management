# FR-002 — Field & Validasi (Pengelolaan Sesi Booth)

| Item | Nilai |
|------|--------|
| ID SRS | FR-002 |
| Acuan | SRS **v2.1.0** — M1, UC-01, §3.1.1.2 (form sesi), §3.5 (`booth_sessions`), BR-02, BR-07, KP-07 |
| Modul | M1 Sesi booth (termasuk **login Google** dan peran) |
| Kontributor | Naishyra Mazeela Putri Yusman |

---

## 1. Login (bagian FR-002, bukan FR terpisah)

| Field / langkah | Validasi |
|-----------------|----------|
| Akun Google (OpenID Connect) | ID token divalidasi server (issuer, audience, tanda tangan, masa berlaku). |
| Tabel peran | Email harus ada dengan peran `PETUGAS_BOOTH`, `KOORDINATOR_BOOTH`, atau `ADMIN_SUBSISTEM`. |
| Gagal | Halaman tanpa menu operasional (rubrik autentikasi). |

---

## 2. Form buka sesi — Layar 1

| Field kanonik | Label UI | Tipe | Wajib | Validasi | Pesan galat | Padanan SRS |
|---------------|----------|------|-------|----------|-------------|-------------|
| `id_sesi` | (sistem) | UUID v7 | Otomatis | Unik saat buka | — | `session_id` |
| `nama_booth` | Nama Booth | Teks | Ya | Maks. 100; tidak kosong | Nama booth wajib diisi | `booth_name` |
| `acara_lokasi` | Acara / Lokasi | Teks | Ya | Maks. 150; tidak kosong | Acara/lokasi wajib diisi | `event_name` |
| `ids_petugas_bertugas` | Petugas Bertugas | Multi-pilih | Ya | Min. 1; staf aktif | Petugas tidak terdaftar | **[USULAN]** banyak petugas; SRS kolom tunggal `assigned_officer_id` |
| `waktu_buka` | (sistem) | DateTime | Otomatis | Saat buka sukses | — | `opened_at` |
| `status_sesi` | (sistem) | Enum | Otomatis | Nilai awal **`OPEN`** | — | `session_status` |
| `id_petugas_pembuka` | (sistem) | UUID | Otomatis | Akun login | — | (audit) |

**RB-02-01:** Satu perangkat hanya boleh memiliki **satu** sesi `OPEN`.

---

## 3. Layar sesi aktif

| Elemen | Isi |
|--------|-----|
| Identitas | `nama_booth`, `acara_lokasi`, daftar petugas, `waktu_buka` |
| Status | Badge **OPEN** |
| Aksi | **Catat Donasi** (FR-001), **Tutup Sesi** |

---

## 4. Form tutup sesi — Layar 2

| Field kanonik | Tipe | Validasi | Padanan SRS |
|---------------|------|----------|-------------|
| `waktu_tutup` | DateTime | ≥ `waktu_buka` | `closed_at` |
| `status_sesi` | Enum | Berubah ke **`CLOSED`** | `session_status` |
| `id_petugas_penutup` | UUID | Akun login | (audit) |
| `konfirmasi_tutup` | Checkbox | Harus dicentang | — |

Ringkasan per metode (`CASH`, `QRIS`, `CARD_EDC`) ditampilkan read-only; perhitungan detail pada **FR-006**. Peringatan jika antrean `PENDING` masih ada (FR-003).

---

## 5. Output sesi (`booth_sessions`)

| Field kanonik | Padanan SRS | Keterangan |
|---------------|-------------|------------|
| `id_sesi` | `session_id` | PK UUID v7 |
| `nama_booth` | `booth_name` | |
| `acara_lokasi` | `event_name` | |
| `status_sesi` | `session_status` | OPEN / CLOSED |
| `waktu_buka` | `opened_at` | |
| `waktu_tutup` | `closed_at` | Nullable |
| `ids_petugas_bertugas` | `assigned_officer_id` | Usulan jamak → konfirmasi PIC |

---

## 6. Aturan bisnis

| ID | Aturan |
|----|--------|
| RB-02-01 | Tidak boleh buka sesi baru jika sudah ada sesi `OPEN` pada perangkat. |
| RB-02-02 | Tutup sesi hanya untuk status `OPEN`. |
| RB-02-03 | Setelah `CLOSED`, FR-001 menolak pencatatan baru (BR-02). |
| RB-02-04 | `id_sesi` disampaikan ke FR-001 selama `OPEN`. |
| RB-02-05 | `waktu_tutup` ≥ `waktu_buka`. |

---

## 7. Integrasi FR lain

| FR | Hubungan |
|----|----------|
| FR-001 | Mencatat donasi hanya saat `OPEN`; menerima `id_sesi`. |
| FR-003 | Peringatan antrean saat tutup sesi. |
| FR-006 | Ringkasan penutupan / serah terima. |