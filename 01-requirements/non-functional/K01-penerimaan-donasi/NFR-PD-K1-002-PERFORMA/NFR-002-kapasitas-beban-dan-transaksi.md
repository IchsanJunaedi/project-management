# NFR-002: Kapasitas Beban dan Integritas Transaksi di Bawah Beban

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-002` |
| Kelompok | `NFR-PD-K1-002 (Performa)` |
| Kategori | Performance — kapasitas |
| Prioritas | `TBD` |
| Status | `USULAN` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-001–003, FR-013–014, FR-016–017, FR-021–023` |
| Standar Acuan | `ISO/IEC 25010` |
| Metode Verifikasi | T (Test), A (Analysis) |

## Deskripsi Kebutuhan
Sistem diuji pada beban dasar usulan 50 *request*/detik tanpa kehilangan atau menggandakan catatan donasi. Kapasitas puncak, jumlah pengguna bersamaan, DAU/MAU, dan pertumbuhan data ditetapkan sebelum uji kapasitas produksi.

## Ukuran / Kriteria Terukur
- **Status Target:** `TARGET USULAN` (`D-NFR-15`: `TBD`).
- Pada beban dasar uji `50 request/detik`, kehilangan catatan donasi = 0 dan penggandaan catatan donasi = 0.
- Kapasitas puncak aktual, pengguna bersamaan, DAU/MAU, transaksi harian, pola *peak load*, dan pertumbuhan data: `TBD` (`D-NFR-14`).
- Spesifikasi VPS dan kapasitas infrastruktur pendukung: `TBD` (`D-NFR-07`).

## Konsekuensi Teknis
- Aplikasi dan basis data harus menjaga atomisitas transaksi dan *connection pooling* agar lonjakan konkurensi pada uji beban tidak menyebabkan transaksi hilang, tersimpan parsial, atau terduplikasi.
- Spesifikasi VPS (`CPU`/`RAM`/`storage`/`bandwidth`) serta parameter pertumbuhan data harus dianalisis dan ditetapkan sebelum pembelian infrastruktur dan uji kapasitas produksi (`D-NFR-07`, `D-NFR-14`).

## Metode Verifikasi
- **Test (`T`):** *Load*/*stress test* pada beban dasar usulan 50 *request*/detik disertai pemantauan CPU, memori, *database*, antrean, serta hasil transaksi.
- **Analysis (`A`):** Analisis *throughput*, penggunaan sumber daya (*resource utilization*), dan rekonsiliasi jumlah permintaan masuk terhadap jumlah catatan donasi yang terbentuk untuk memastikan tidak ada transaksi hilang maupun ganda.
