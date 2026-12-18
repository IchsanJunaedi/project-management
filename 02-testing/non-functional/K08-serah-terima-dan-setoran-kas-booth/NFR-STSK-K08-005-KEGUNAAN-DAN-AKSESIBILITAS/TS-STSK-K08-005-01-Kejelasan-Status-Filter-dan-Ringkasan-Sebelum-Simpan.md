# TS-STSK-K08-005-01: Pengujian Kejelasan Status, Filter & Ringkasan Sebelum Simpan

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-005-01` |
| **NFR Terkait** | `NFR-STSK-K08-005-01` ([NFR-STSK-K08-005-01-Kejelasan-Status-Filter-dan-Ringkasan-Sebelum-Simpan.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-005-KEGUNAAN-DAN-AKSESIBILITAS/NFR-STSK-K08-005-01-Kejelasan-Status-Filter-dan-Ringkasan-Sebelum-Simpan.md)) |
| **ID SRS / TC Acuan** | `FR-02` s.d. `FR-08`, `US-05.1`, `US-05.3`, `US-06.2` |
| **Kategori** | `NFR-STSK-K08-005` (Kegunaan & Aksesibilitas) |
| **Metode Verifikasi** | **T** (Test/Uji), **D** (Demonstrasi) |
| **Alat Bantu** | Playwright / pengujian UI manual, Lighthouse / `axe-core` (kontras WCAG) |

---

## Prakondisi
1. Data uji sintetis mencakup seluruh variasi status (`MENUNGGU_KONFIRMASI`, `SELESAI`, `SESUAI`, `SELISIH`, `Draft`, `Menunggu Mutasi`, `Cocok`, `Perlu Pemeriksaan`, `Ditolak`, `Dibatalkan`, `TERBUKA`, `DALAM_PENELUSURAN`).

## Langkah Pengujian
1. Isi formulir pencatatan setoran (`FR-05`) dan klik simpan; verifikasi munculnya ringkasan konfirmasi sebelum data benar-benar tersimpan.
2. Pada daftar setoran (`FR-05`), uji filter berdasarkan **tanggal**, **rekening**, **status**, serta kombinasi filter yang tidak memiliki hasil (*empty state*).
3. Periksa seluruh badge status pada halaman serah terima, setoran, pencocokan mutasi, dan selisih kas menggunakan alat uji kontras `axe-core`/Lighthouse.
4. Uji aksi sensitif (konfirmasi dua pihak, pembatalan pasangan mutasi, penutupan selisih kas) untuk memastikan dialog konfirmasi tampil sebelum eksekusi.

## Kriteria Lulus (*Pass Criteria*)
- Ringkasan data tampil jelas sebelum simpan final pada `FR-05`.
- Daftar setoran menampilkan `ID Setoran`, tanggal, rekening tersamarkan, nominal, pengunggah, dan status; seluruh filter dan *empty state* bekerja akurat.
- Setiap badge status memakai warna kontras ≥ 4,5:1 **dan** label teks eksplisit (memenuhi WCAG 1.4.1).
- Seluruh aksi finansial sensitif dilindungi dialog konfirmasi.
