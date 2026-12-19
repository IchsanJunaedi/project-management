# FR-STKB-04 (FR-04): Serah Terima Kas Tahap 2 (Koordinator Booth ke Bagian Keuangan)

**Modul:** K6 Penerimaan Donasi Luring — Subsistem Serah Terima dan Setoran Kas Booth (Kelompok 8)  
**Penanggung Jawab:** Anggota 1 — Anisa Aulia (Penyesuaian pembagian: FR-01 & FR-04; FR-02 & FR-03 dikerjakan/di-push Anggota 2)  
**Prioritas MoSCoW:** Must Have  
**Tingkat Kesulitan:** 3/5 (Medium)  
**Referensi Dokumen:** SKPL-BMTZ-K08-2026-v1.1 | Elemen BPMN: T-04, T-05 (Gambar 1) | Test Case: TC-04  

## User Story

**Sebagai** Koordinator Booth dan Bagian Keuangan BMTZ,  
**Saya ingin** mencatat penyerahan uang tunai lanjutan dari Koordinator Booth kepada Bagian Keuangan BMTZ beserta validasi ulang rincian per pecahan uang dan menyelesaikannya melalui konfirmasi kedua belah pihak,  
**Sehingga** dana yang berpindah ke Bagian Keuangan tercatat akurat lintas peran dan sah berstatus siap setor ke rekening bank (FR-05).

## Deskripsi Kebutuhan

Sistem harus mencatat penyerahan uang tunai lanjutan dari Koordinator Booth kepada Bagian Keuangan BMTZ beserta rincian per pecahan uang. Sama seperti Tahap 1, serah terima Tahap 2 mewajibkan konfirmasi dari Koordinator Booth sebagai pihak yang menyerahkan dan Bagian Keuangan BMTZ sebagai pihak yang menerima sebelum status transaksi ditetapkan `SELESAI` dan dana dinyatakan siap setor ke bank.

## Aturan Bisnis & Batasan

1. Entitas penyimpanan menggunakan `serah_terima_kas` dengan `tahap_serah_terima = TAHAP_2` dan tabel rincian `rincian_pecahan_kas`.
2. Rincian jumlah lembar/keping wajib dicatat dan divalidasi ulang per pecahan uang lintas peran; total seluruh subtotal pecahan wajib sama dengan `nominal_total` pada `serah_terima_kas`.
3. Pengajuan sepihak belum dapat menyelesaikan transaksi (`MENUNGGU_KONFIRMASI`); status hanya berubah menjadi `SELESAI` (dana siap setor ke bank) setelah Koordinator Booth (penyerah) dan Bagian Keuangan BMTZ (penerima) sama-sama mengonfirmasi.
4. Seluruh operasi serah terima dan penyimpanan rincian pecahan wajib dijalankan dalam transaksi ACID (kegagalan di tengah proses melakukan *rollback* 100%).
5. **Keamanan & Privasi:** Autentikasi Google OIDC (+ TOTP untuk akses data pribadi spesifik), otorisasi RBAC terpusat (`HTTP 403` jika peran tidak sesuai), dan seluruh data pengembangan/pengujian wajib menggunakan data sintetis sesuai UU No. 27 Tahun 2022 (UU PDP).
6. **Usability (USA-01 & USA-02):** Formulir serah terima dapat diselesaikan dalam maksimal 3 langkah layar pada perangkat ponsel pintar (viewport >= 360 px) tanpa gulir horizontal; pesan kesalahan wajib berbahasa Indonesia tanpa *stack trace*.
7. **Kinerja (NFR-01):** Waktu respons transaksi <= 2,0 detik (p95) pada beban 50 pengguna bersamaan.
8. **Jejak Audit (FR-08):** Perubahan status serah terima Tahap 2 tercatat dalam jejak audit permanen (*append-only*) beserta identitas pelaku dan waktu perubahan.

## Kriteria Penerimaan (Acceptance Criteria)

- **Given** Koordinator Booth (`KOORD-SINTETIS-002`) menyerahkan kas hasil pengumpulan booth ke Bagian Keuangan BMTZ (`KEU-SINTETIS-001`) dengan rincian pecahan uang (contoh: 50 × Rp 100.000 + 20 × Rp 50.000 = Rp 6.000.000),  
  **When** Bagian Keuangan belum memeriksa dan mengonfirmasi penerimaan fisik,  
  **Then** status transaksi tetap `MENUNGGU_KONFIRMASI` dan dana belum dinyatakan siap setor ke bank.
- **Given** transaksi `ST2-20261203-01` telah dikonfirmasi oleh Koordinator Booth (`KOORD-SINTETIS-002`) sebagai penyerah,  
  **When** Bagian Keuangan BMTZ (`KEU-SINTETIS-001`) memeriksa rincian pecahan uang, melakukan konfirmasi penerimaan, dan menekan **Selesaikan Serah Terima & Tandai Siap Setor**,  
  **Then** status serah terima Tahap 2 berubah menjadi `SELESAI`, waktu konfirmasi kedua pihak tersimpan, dan dana berstatus siap setor ke bank (untuk dilanjutkan ke FR-05).
- **Given** pengguna dengan peran selain pihak yang berwenang mencoba melakukan konfirmasi penerimaan Bagian Keuangan,  
  **When** permintaan diterima server,  
  **Then** server menolak operasi dengan status `HTTP 403`.

## Contoh Data Sintetis (Sesuai UI Mockup)

| Atribut | Nilai Contoh Sintetis |
| --- | --- |
| ID Serah Terima Tahap 2 | `ST2-20261203-01` |
| Penyerah (Koordinator Booth) | `KOORD-SINTETIS-002` (dikonfirmasi `03/12/2026 16:30 WIB`) |
| Penerima (Bagian Keuangan BMTZ) | `KEU-SINTETIS-001` (dikonfirmasi `03/12/2026 16:40 WIB`) |
| Rincian Pecahan Rp 100.000 | 50 lembar — Subtotal Rp 5.000.000 |
| Rincian Pecahan Rp 50.000 | 20 lembar — Subtotal Rp 1.000.000 |
| Total Kas Diterima Bagian Keuangan | Rp 6.000.000 |

## Artefak Perancangan & Pengujian Terkait

- **Class / Service (RTM):** `SerahTerimaKas` (Tahap 2), `HandoverService`
- **Skenario Uji (TC-04):** Pengujian unit & integrasi pencatatan serah terima Tahap 2 dari koordinator ke bagian keuangan dan konfirmasi dua pihak — status berubah menjadi `SELESAI` setelah kedua pihak mengonfirmasi.
- **UI Mockup:** `ui-mockup/fr-04-serah-terima-kas-tahap-2-ke-keuangan.png` (serta versi `.html` dan `.svg`)
