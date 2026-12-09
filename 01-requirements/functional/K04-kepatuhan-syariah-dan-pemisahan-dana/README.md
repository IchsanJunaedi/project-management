# UI Mockup — Referensi Peruntukan dan Aturan Syariah

Rancangan low-fidelity berdasarkan field list MOD-01. Ini adalah spesifikasi/wireframe Markdown, bukan file desain Figma/Pencil.

## Layar 1 — Daftar Referensi Peruntukan

```text
┌──────────────────────────────────────────────────────────────────────┐
│ BMTZ  | Kepatuhan Syariah & Pemisahan Dana                [Pengguna] │
├──────────────────────────────────────────────────────────────────────┤
│ Referensi Peruntukan dan Aturan Syariah                              │
│                                                                      │
│ Cari peruntukan [____________________]  Jenis [Semua ▼] Status [▼]  │
│                                                                      │
│ Kode       Nama Peruntukan       Jenis Dana       Status    Sumber   │
│ REF-...    Zakat                 Zakat            Aktif     [Lihat]  │
│ REF-...    Infak                 Infak            Aktif     [Lihat]  │
│ REF-...    Sedekah               Sedekah          Aktif     [Lihat]  │
│ REF-...    Program ...           Program terikat  Nonaktif  [Lihat]  │
│                                                                      │
│ [Detail aturan]                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

## Layar 2 — Detail Aturan Syariah

```text
┌──────────────────────────────────────────────────────────────────────┐
│ ‹ Kembali                 Detail Peruntukan                          │
├──────────────────────────────────────────────────────────────────────┤
│ Kode peruntukan : [Kode referensi]                                   │
│ Nama            : [Nama peruntukan]                                  │
│ Jenis dana      : [Jenis dana]                                       │
│ Status          : [Aktif / Tidak aktif]                              │
│                                                                      │
│ Aturan / dokumen syariah                                             │
│ [Nama dokumen atau keterangan aturan]                                │
│ Sumber          : [Sumber resmi]                                     │
│ Versi/tanggal   : [Versi atau tanggal berlaku]                       │
│ Dokumen         : [Buka dokumen]                                     │
│                                                                      │
│ [Perlu Validasi] — tampilkan bila sumber/aturan belum dikonfirmasi  │
└──────────────────────────────────────────────────────────────────────┘
```

## Perilaku dan status
- Referensi aktif dapat dipilih untuk transaksi baru; referensi tidak aktif tidak dapat dipilih.
- Kategori yang tidak dikenal tidak boleh dipilih.
- Jika sumber resmi atau versi aturan tidak tersedia, tampilkan status **Perlu Validasi** dan jangan menandainya sebagai keputusan final.
- Identitas program dan pembatasan penggunaan wajib jelas untuk program terikat.

## Catatan visual
Gunakan gaya antarmuka administrasi BMTZ yang konsisten: navigasi sederhana, tabel data, label status yang jelas, dan tautan dokumen yang mudah ditelusuri. Warna dan detail visual belum ditentukan oleh dokumen FR sumber.
