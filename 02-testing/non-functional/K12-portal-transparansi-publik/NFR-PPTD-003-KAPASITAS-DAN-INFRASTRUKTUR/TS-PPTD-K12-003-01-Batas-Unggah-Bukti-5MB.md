# TS-PPTD-K12-003-01 — Batas Unggah Berkas Bukti 5 MB

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-003-01 |
| Kategori | NFR-PPTD-003 — Kapasitas dan Infrastruktur |
| Metode Verifikasi | T (Test), I (Inspeksi) |
| Alat Bantu | cURL (`-F`), Postman, `dd`, `qpdf` atau editor PDF, Spring Actuator (`/actuator/configprops`), Docker Stats |
| Referensi FR | [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md), [FR-PPTD-003](../../../functional/K12-portal-transparansi-publik/FR-PPTD-003-Pencatatan-Pengeluaran/test-scenario.md), [FR-PPTD-005](../../../functional/K12-portal-transparansi-publik/FR-PPTD-005-Pencatatan-Penyaluran-Dana/test-scenario.md) |

## Prakondisi

1. Batas ditetapkan dalam satuan biner: 5 MB = 5 × 1024 × 1024 byte = **5.242.880 byte**. Dengan demikian batas tolak adalah 5.242.881 byte. Penjelasan ini mengikuti TS-PPTD-002-06 yang menyebut "5,1 MB" sebagai contoh tolak.
2. Berkas uji dibuat sebagai PDF valid dengan ukuran tepat. Cara: buat PDF minimal, lalu tambahkan padding byte setelah penanda `%%EOF` sampai ukuran target tercapai. Pembaca PDF mengabaikan byte setelah `%%EOF`.
   - Berkas uji A: 5.242.880 byte.
   - Berkas uji B: 5.242.881 byte.
3. Berkas DOCX uji berukuran 1 KB tersedia.
4. Direktori penyimpanan bukti di kontainer (`/data/bukti`) dapat diperiksa.

## Langkah Pengujian

1. Unggah berkas A (5.242.880 byte) melalui `POST /api/v1/pemasukan` (multipart, field `bukti`). Diharapkan HTTP 201.
2. Unggah berkas B (5.242.881 byte). Diharapkan HTTP 413, atau HTTP 400 dengan pesan "Ukuran berkas melebihi 5 MB".
3. Unggah berkas DOCX 1 KB. Diharapkan HTTP 415.
4. Lewati validasi di sisi klien dengan cURL langsung ke server berkas B. Diharapkan tetap HTTP 413 atau 400.
5. Ulangi langkah 1 dan 2 untuk `POST /api/v1/pengeluaran` dan `POST /api/v1/penyaluran`.
6. Periksa konfigurasi di `application.yml`: `spring.servlet.multipart.max-file-size` dan `max-request-size`. Nilai harus ≥ 5 MB dan tidak lebih dari 6 MB [USULAN].
7. Jalankan 10 unggahan berkas A secara paralel. Catat kenaikan RAM kontainer `app`.
8. Setelah langkah 2 dan 3, periksa direktori `/data/bukti`. Tidak boleh ada berkas parsial.

## Kriteria Lulus (Pass/Fail)

- Berkas 5.242.880 byte diterima pada 100% percobaan (HTTP 201).
- Berkas 5.242.881 byte ditolak pada 100% percobaan (HTTP 413 atau 400 dengan pesan batas).
- Berkas DOCX ditolak pada 100% percobaan (HTTP 415).
- Batas sisi server aktif pada ketiga endpoint.
- Konfigurasi multipart berada dalam rentang 5 MB s.d. 6 MB [USULAN].
- Berkas parsial atau yatim di `/data/bukti` setelah penolakan = 0.
- Kenaikan RAM kontainer akibat 10 unggahan paralel ≤ 200 MB [USULAN].
