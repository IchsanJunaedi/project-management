# TS-PPTD-K12-006-03 — Penanda Waktu Terakhir Diperbarui (Last Updated Timestamp)

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-006-03 |
| Kategori | NFR-PPTD-006 — Kegunaan dan Kompatibilitas (transparansi informasi) |
| Metode Verifikasi | T (Test), I (Inspeksi) |
| Alat Bantu | Chrome DevTools, `psql`, cURL (`-I`), Postman |
| Referensi FR | [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-012](../../../functional/K12-portal-transparansi-publik/FR-PPTD-012-Pencarian-dan-Filter-Laporan/test-scenario.md) |

## Prakondisi

1. Setiap halaman publik menampilkan teks "Terakhir diperbarui: DD MMM YYYY, HH:mm WIB". Waktu ini adalah waktu perubahan data publik terakhir, yaitu verifikasi atau penarikan transaksi.
2. Server dan basis data disinkronkan dengan NTP.
3. Zona waktu tampilan adalah Asia/Jakarta (UTC+7). Basis data menyimpan waktu dalam UTC.

## Langkah Pengujian

1. Catat waktu server dengan `date` dan `SELECT now();`.
2. Buka halaman transparansi. Baca nilai "Terakhir diperbarui". Bandingkan dengan `SELECT MAX(verified_at) FROM pemasukan WHERE status = 'TERVERIFIKASI';`, dengan konversi UTC ke WIB.
3. Verifikasi satu transaksi baru oleh verifikator. Muat ulang halaman publik. Waktu pada penanda harus sama dengan waktu verifikasi, dengan selisih maksimal 1 menit.
4. Tarik kembali transaksi tersebut. Penanda harus berubah ke waktu penarikan.
5. Muat ulang halaman tanpa perubahan data selama satu jam. Penanda tidak boleh berubah.
6. Periksa format teks dengan inspeksi visual. Format harus `DD MMM YYYY, HH:mm WIB`, dan nama bulan dalam bahasa Indonesia (misalnya Agu, Okt, Des).
7. Jalankan `curl -I https://staging/api/v1/transparansi/pemasukan`. Header `Last-Modified` harus ada dalam format GMT yang valid.
8. Bandingkan nilai `Last-Modified` dengan penanda pada halaman. Keduanya harus mewakili waktu perubahan yang sama dalam zona berbeda.

## Kriteria Lulus (Pass/Fail)

- Penanda sama dengan `MAX(verified_at)` yang dikonversi ke WIB (selisih 0 menit pada 100% halaman uji).
- Perubahan terlihat di halaman publik dalam 60 detik [USULAN].
- Format teks sesuai pola pada 100% halaman publik.
- Konversi zona waktu UTC ke WIB benar (selisih +7 jam) pada 100% sampel.
- Header `Last-Modified` valid dan ada pada 100% endpoint publik JSON.
- Penanda tidak berubah saat tidak ada perubahan data (100%).
