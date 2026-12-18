# NFR-001: Waktu Respons Operasi Aplikasi K1

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-001` |
| Kelompok | `NFR-PD-K1-002 (Performa)` |
| Kategori | Performance — waktu respons |
| Prioritas | `TBD` |
| Status | `USULAN` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-001–003, FR-013–014, FR-016–017, FR-021–023` |
| Standar Acuan | `ISO/IEC 25010` |
| Metode Verifikasi | T (Test), A (Analysis) |

## Deskripsi Kebutuhan
Operasi K1 dalam kendali aplikasi (validasi, pencatatan, pencarian, pembacaan riwayat) ditargetkan mencapai persentil ke-95 (`p95`) ≤ 2 detik pada beban uji 50 *request*/detik selama minimal 15 menit. Waktu tunggu layanan eksternal dikecualikan dan diukur terpisah.

## Ukuran / Kriteria Terukur
- **Status Target:** `TARGET USULAN` (angka `50 rps` menggantikan usulan `20 rps` pada v1.0; belum menjadi komitmen produksi sebelum kapasitas infrastruktur dan persetujuan BMT ditetapkan — `D-NFR-15`: `TBD`).
- Waktu respons `p95 ≤ 2 detik` untuk operasi internal K1 pada beban `50 request/detik` selama minimal `15 menit`.
- Waktu tunggu layanan eksternal (penyedia status pembayaran dan WhatsApp) dikecualikan dari batas 2 detik dan diukur terpisah.
- Kapasitas puncak aktual, pengguna bersamaan, DAU/MAU, transaksi harian, dan pola *peak load* untuk validasi target: `TBD` (`D-NFR-14`).

## Konsekuensi Teknis
- Pengukuran kinerja harus memisahkan latensi pemrosesan internal K1 dari latensi panggilan ke layanan eksternal sehingga waktu tunggu pihak ketiga tidak mengaburkan evaluasi kinerja aplikasi K1.
- Target usulan `p95 ≤ 2 detik` pada `50 rps` menuntut optimasi *query* basis data, pengindeksan pencarian/riwayat, serta kesesuaian spesifikasi VPS sebelum uji beban produksi (`D-NFR-07`, `D-NFR-14`, `D-NFR-15`).

## Metode Verifikasi
- **Test (`T`):** *Load test* selama minimal 15 menit pada beban 50 *request*/detik menggunakan data sintetis/anonim; catat *endpoint*, *payload*, konfigurasi *server*, profil beban, dan persentil respons (`p95`).
- **Analysis (`A`):** Analisis *response time*, *throughput*, serta pemisahan waktu tunggu layanan eksternal dari hasil uji beban.
