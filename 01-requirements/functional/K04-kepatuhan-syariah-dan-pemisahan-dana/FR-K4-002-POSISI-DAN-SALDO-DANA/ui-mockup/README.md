# UI Mockup — Posisi dan Saldo Dana

Rancangan low-fidelity berdasarkan field list MOD-02. Ini adalah spesifikasi/wireframe Markdown, bukan file desain Figma/Pencil.

## Layar 1 — Ringkasan Posisi Dana

```text
┌──────────────────────────────────────────────────────────────────────┐
│ BMTZ  | Kepatuhan Syariah & Pemisahan Dana                [Pengguna] │
├──────────────────────────────────────────────────────────────────────┤
│ Posisi dan Saldo Dana                                                │
│                                                                      │
│ Periode [01/12/2026 — 31/12/2026]  Peruntukan [Semua ▼] [Tampilkan]  │
│                                                                      │
│ POSISI SALDO PER PERUNTUKAN                                          │
│ ┌────────────────┐ ┌────────────────┐ ┌────────────────┐             │
│ │ Zakat          │ │ Infak          │ │ Sedekah        │             │
│ │ [Saldo*]       │ │ [Saldo*]       │ │ [Saldo*]       │             │
│ └────────────────┘ └────────────────┘ └────────────────┘             │
│ ┌────────────────────────────────────────────────────────────────┐  │
│ │ Program terikat: [Nama program] — [Saldo*]                      │  │
│ └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│ Terakhir diperbarui: [tanggal/waktu]                                 │
│ *Nilai saldo ditampilkan terpisah per peruntukan.                   │
└──────────────────────────────────────────────────────────────────────┘
```

## Layar 2 — Catat Perubahan Saldo

```text
┌──────────────────────────────────────────────────────────────────────┐
│ ‹ Kembali                 Catat Perubahan Saldo                      │
├──────────────────────────────────────────────────────────────────────┤
│ Peruntukan / program       [Pilih peruntukan                    ▼]  │
│ Jenis transaksi sumber     [Penerimaan / koreksi yang diizinkan  ▼]  │
│ Nominal                    [Rp ________________________________]    │
│ Periode / tanggal          [dd/mm/yyyy                         📅]  │
│ Referensi transaksi        [ID transaksi sumber _______________]    │
│                                                                      │
│ Saldo sebelum              [Read-only]                               │
│ Saldo sesudah              [Read-only]                               │
│                                                                      │
│ [Batal]                                           [Simpan perubahan] │
└──────────────────────────────────────────────────────────────────────┘
```

## Perilaku dan validasi
- Filter periode/peruntukan yang valid menampilkan saldo per kategori dan waktu pembaruan.
- Saldo zakat, infak, sedekah, dan masing-masing program terikat tidak boleh digabung.
- Peruntukan/program wajib dipilih.
- Jenis transaksi hanya menggunakan jenis yang diizinkan dan disepakati.
- Nominal penambahan harus lebih besar dari nol.
- Tanggal wajib sesuai transaksi.
- Referensi transaksi wajib diisi; jika kosong, simpan ditolak.
- Saldo sebelum dan sesudah bersifat read-only dan dihitung dari catatan transaksi.
- Perhitungan saldo tersedia/terikat/dapat disalurkan belum boleh difinalkan sebelum definisi BMTZ disetujui.

## Catatan visual
Gunakan tabel/ringkasan yang menonjolkan pemisahan kategori. Jangan menampilkan satu angka total gabungan yang dapat menimbulkan kesan dana lintas-peruntukan dapat dicampur. Warna dan detail visual belum ditentukan oleh dokumen FR sumber.
