# FR-PDDB-02 — Field & Validasi (Pengelolaan Sesi Booth)

## Form: Buka Sesi Booth

| Field | Label UI | Tipe | Wajib | Validasi | Pesan error (contoh) | Keterangan |
|-------|----------|------|-------|----------|----------------------|------------|
| `id_booth` | Lokasi Booth | Select / lookup | Ya | Harus dipilih dari daftar booth yang diizinkan untuk petugas | Pilih lokasi booth. | Single booth boleh auto-fill & readonly (TBD). |
| `tanggal_operasional` | Tanggal Operasional | Date | Ya | Format `YYYY-MM-DD`; tidak boleh tanggal > hari ini + 1 (TBD kebijakan) | Tanggal tidak valid. | Default: hari ini. |
| `waktu_buka` | Waktu Buka | DateTime (auto) | Ya | Diisi sistem saat konfirmasi | — | Read-only. |
| `petugas_utama` | Petugas Utama | Text / user ref | Ya | Harus sama dengan user login atau staf terdaftar | Petugas tidak valid. | Default: akun login. |
| `petugas_tambahan` | Petugas Tambahan | Multi-select | Tidak | Maks. 5 orang; harus staf terdaftar | Maksimal 5 petugas tambahan. | Opsional. |
| `catatan_buka` | Catatan | Textarea | Tidak | Maks. 500 karakter | Maksimal 500 karakter. | Opsional. |

### Aksi tombol

| Tombol | Validasi sebelum submit |
|--------|-------------------------|
| Mulai Sesi | Semua field wajib terisi; tidak ada sesi aktif lain (EXC-1). |
| Batal | Tidak ada. |

---

## Form: Tutup Sesi Booth

| Field | Label UI | Tipe | Wajib | Validasi | Pesan error | Keterangan |
|-------|----------|------|-------|----------|-------------|------------|
| `id_sesi` | ID Sesi | UUID (hidden) | Ya | Sesi harus status Aktif | Sesi tidak ditemukan atau sudah ditutup. | Dari konteks sesi aktif. |
| `waktu_tutup` | Waktu Tutup | DateTime (auto) | Ya | ≥ `waktu_buka` | — | Read-only. |
| `petugas_penutup` | Petugas Penutup | User ref | Ya | User login | — | Auto. |
| `konfirmasi_tutup` | Saya yakin menutup sesi | Checkbox | Ya | Harus dicentang | Centang konfirmasi untuk melanjutkan. | Mencegah tutup tidak sengaja. |
| `alasan_tutup` | Alasan (jika tutup dini) | Textarea | Kondisional | Wajib jika tutup sebelum jam operasional standar (TBD) | Isi alasan penutupan dini. | Opsional di MVP. |

### Ringkasan read-only (sebelum tutup)

| Field | Sumber |
|-------|--------|
| `jumlah_donasi` | Hitung donasi lokal pada `id_sesi` |
| `durasi_sesi` | `waktu_tutup` − `waktu_buka` |
| `total_nominal` | Agregasi nominal (preview) |

---

## Output data (entitas Sesi Booth)

| Atribut | Tipe | Keterangan |
|---------|------|------------|
| `id_sesi` | UUID | Primary key lokal |
| `id_booth` | String/UUID | Referensi booth |
| `status` | Enum | `AKTIF`, `DITUTUP` |
| `waktu_buka` | DateTime | ISO 8601 |
| `waktu_tutup` | DateTime | Nullable sampai tutup |
| `petugas_ids` | Array | Daftar petugas sesi |
| `sync_status` | Enum | `PENDING`, `SYNCED` (untuk FR-003) |

---

## Aturan validasi lintas field

1. **RB-02-01:** `status = AKTIF` → maksimal satu rekaman per `id_booth` pada perangkat (kecuali multi-booth TBD).
2. **RB-02-02:** Setelah `DITUTUP`, `id_sesi` immutable (tidak boleh dibuka ulang; sesi baru = UUID baru).
3. **RB-02-03:** Field `petugas_utama` harus memiliki peran `PETUGAS_BOOTH` di subsistem (validasi saat online; offline: cache role TBD).
