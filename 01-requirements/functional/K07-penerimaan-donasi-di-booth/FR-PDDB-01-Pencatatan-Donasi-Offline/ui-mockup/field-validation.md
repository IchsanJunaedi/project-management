# FR-PDDB-01 — Field & Validasi (Pencatatan Donasi Offline)

## Form: Catat Donasi (Booth Offline)

| Field | Label UI | Tipe | Wajib | Validasi | Pesan error (contoh) | Keterangan |
|-------|----------|------|-------|----------|----------------------|------------|
| `id_sesi` | Sesi Booth | Hidden | Ya | Harus sesi status `AKTIF` | Sesi tidak aktif. | Dari konteks app. |
| `nama_donatur` | Nama Donatur | Text | Kondisional | Wajib kecuali anonim; min 2, maks 120 char | Nama donatur wajib diisi. | |
| `anonim` | Donasi Anonim | Checkbox | Tidak | Jika true, `nama_donatur` dikosongkan/disembunyikan | — | |
| `no_hp_donatur` | No. Telepon | Text | Tidak | Format digit 10–15; hanya angka | Nomor telepon tidak valid. | Opsional. |
| `peruntukan` | Peruntukan | Select | Ya | Nilai dari daftar ter-cache | Pilih peruntukan donasi. | zakat, infak, sedekah, program. |
| `program_id` | Program | Select | Kondisional | Wajib jika peruntukan = program tertentu | Pilih program. | |
| `jenis_harta_zakat` | Jenis Harta (Zakat) | Select | Kondisional | Wajib jika peruntukan = zakat | Pilih jenis harta. | penghasilan, emas, dagang, pertanian (TBD). |
| `nominal` | Nominal (Rp) | Currency | Ya | Integer > 0; maks 12 digit | Nominal harus lebih dari 0. | |
| `metode_pembayaran` | Metode Pembayaran | Select | Ya | `TUNAI`, `TRANSFER`, `QRIS`, `EDC` | Pilih metode pembayaran. | Tanpa COD. |
| `ref_eksternal` | ID Referensi Transaksi | Text | Kondisional | Wajib jika QRIS atau EDC; maks 64 char | ID referensi wajib untuk QRIS/EDC. | SRS FR-004. |
| `keterangan` | Keterangan | Textarea | Tidak | Maks 300 char | Maksimal 300 karakter. | |

### Aksi tombol

| Tombol | Validasi |
|--------|----------|
| Simpan | Semua rule di atas; sesi aktif. |
| Batal / Kembali | Konfirmasi jika form sudah terisi (TBD). |
| Reset | Kosongkan form (konfirmasi). |

---

## Output (rekaman donasi lokal)

| Atribut | Tipe | Keterangan |
|---------|------|------------|
| `id_donasi_lokal` | UUID | Primary key lokal |
| `nomor_rujukan_lokal` | String | Ditampilkan ke petugas/donatur (sementara) |
| `id_sesi` | UUID | FK sesi booth |
| `status` | Enum | `TERSIMPAN`, `DALAM_ANTREAN_SYNC`, `TERSINKRON`, `GAGAL_SYNC` |
| `idempotency_key` | String | Untuk FR-004 / FR-003 |
| `created_at` | DateTime | Waktu perangkat |
| `payload` | JSON | Salinan field form |

---

## Aturan validasi khusus

1. **RB-01-01:** `metode_pembayaran ∈ {TUNAI, TRANSFER, QRIS, EDC}`.
2. **RB-01-02:** Jika `metode_pembayaran` ∈ {QRIS, EDC} → `ref_eksternal` wajib, tidak boleh duplikat dalam sesi yang sama (warning TBD).
3. **RB-01-03:** `nominal` dibulatkan ke rupiah utuh (tanpa desimal).
4. **RB-01-04:** Simpan hanya jika `id_sesi.status = AKTIF`.
5. **RB-01-05:** Field `peruntukan` harus selaras dengan daftar peruntukan acuan tunggal (K1) — versi cache dicatat di metadata.

---

## Pesan sukses (UI)

- Teks: *Donasi tersimpan. No. rujukan: {nomor_rujukan_lokal}.*
- Subteks: *Data akan dikirim ke sistem pusat saat koneksi tersedia.*
