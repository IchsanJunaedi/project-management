# FR-012 — Penyediaan Data Status Pencocokan & Setoran Tunai via API Hilir

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Kontrak Integrasi Kelompok Hilir

## User Story
Sebagai **Subsistem Hilir (Laporan Penghimpunan & Kas Booth)**, saya ingin mengakses data status pencocokan donasi digital dan baris mutasi setoran tunai melalui kontrak API terstandar, sehingga laporan tutup periode dan verifikasi kas booth akurat tanpa akses langsung ke basis data.

## Acceptance Criteria
1. Sistem menyediakan *endpoint* REST API terautentikasi untuk mengambil status pencocokan per transaksi donasi (`Tercocokkan` atau `Dalam Proses Settlement`).
2. Sistem menyediakan *endpoint* REST API untuk mengambil daftar baris mutasi rekening yang diklasifikasikan sebagai setoran tunai bagi modul *Serah Terima dan Setoran Kas Booth*.
3. Seluruh respons API mengikuti spesifikasi kontrak OpenAPI yang disepakati dengan waktu respons maksimal 2 detik.
