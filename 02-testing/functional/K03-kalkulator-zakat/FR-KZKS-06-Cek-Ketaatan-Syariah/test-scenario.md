# Test Skenario FR-KZKS-06 — Cek Ketaatan Syariah

| Item | Keterangan |
|---|---|
| FR | FR-KZKS-06 |
| Dasar | `user-story.md` (acceptance criteria) dan `field-validation.md` di `01-requirements` |
| Jenis uji | P = positif, N = negatif, B = batas nilai |
| Status awal | Belum diuji |

## Prasyarat

- Parameter uji: harga emas Rp1.500.000/gram, nisab 85 gram (Rp127.500.000), tarif 2,5%, haul 1 tahun hijriah.
- Pengguna tidak perlu login.

## Skenario

| ID | Jenis | Skenario dan langkah | Data uji | Hasil yang diharapkan | Ref. | Hasil aktual | Status |
|---|---|---|---|---|---|---|---|
| TS-06-01 | P | Isi data wajib zakat yang benar lalu periksa. | Tabungan Rp150.000.000, sudah haul, tarif 2,5, nominal Rp3.750.000 | Status **Sesuai**, tiap pemeriksaan punya hasil dan alasan | AC-01, AC-02, AC-03 |  | Belum |
| TS-06-02 | P | Periksa harta di bawah nisab dengan zakat Rp0. | Tabungan Rp90.000.000, nominal 0 | **Sesuai** | Aturan nisab |  | Belum |
| TS-06-03 | B | Periksa nilai tepat di nisab dan 1 rupiah di bawahnya (sudah haul). | Rp127.500.000 → Rp3.187.500; Rp127.499.999 → Rp0 | Keduanya **Sesuai**: tepat nisab wajib, di bawahnya belum wajib | Aturan nisab |  | Belum |
| TS-06-04 | N | Harta di atas nisab tetapi zakat Rp0. | Rp150.000.000, sudah haul, nominal 0 | **Perlu Ditinjau** dengan alasan | A3 |  | Belum |
| TS-06-05 | N | Zakat dihitung padahal belum haul. | Tanggal milik 1 bulan lalu, nominal Rp3.750.000 | **Perlu Ditinjau**, alasan haul | Aturan haul |  | Belum |
| TS-06-06 | N | Isi tarif berbeda dari parameter. | Tarif 2,0 | **Perlu Ditinjau**, alasan tarif | Aturan tarif |  | Belum |
| TS-06-07 | N | Isi nominal yang salah. | Rp150.000.000, nominal Rp3.000.000 | **Perlu Ditinjau**, alasan nominal | Aturan nominal |  | Belum |
| TS-06-08 | P | Pilih jenis Penghasilan. | Penghasilan | Field tanggal mulai milik disembunyikan, haul tidak diperiksa | field-validation.md |  | Belum |
| TS-06-09 | N | Kosongkan jenis harta. | — | "Pilih jenis harta." | A1 |  | Belum |
| TS-06-10 | B | Isi nilai harta 0, negatif, dan 1. | 0, -1, 1 | 0 dan negatif ditolak, 1 diterima | field-validation.md |  | Belum |
| TS-06-11 | N | Isi tanggal mulai milik di masa depan. | Besok | Pesan tanggal tidak boleh di masa depan | A1 |  | Belum |
| TS-06-12 | B | Isi tarif -1, 0, 100, 101. | -1, 0, 100, 101 | -1 dan 101 ditolak; 0 dan 100 diterima sebagai input | field-validation.md |  | Belum |
| TS-06-13 | N | Hapus parameter berlaku lalu periksa. | Parameter kosong | "Parameter belum tersedia. Pemeriksaan tidak dapat dilakukan." Tidak ada status | A2 |  | Belum |
| TS-06-14 | P | Ubah parameter tarif lewat data, periksa ulang. | Tarif uji 3,0 | Hasil mengikuti parameter baru tanpa ubah kode | AC-04 |  | Belum |
| TS-06-15 | P | Periksa saat parameter belum diverifikasi. | Parameter draf | Tampil penanda "menunggu validasi ahli syariah" | AC-05 |  | Belum |
| TS-06-16 | P | Ukur waktu tampil hasil sebagai tamu. | Data TS-06-01 | Hasil tampil maksimal 2 detik tanpa login | AC-06 |  | Belum |

## Catatan dan Asumsi

- Semua angka parameter wajib divalidasi ahli syariah sebelum rilis.
- Nisab perak belum ditetapkan, jadi belum diuji. Sistem tidak boleh memakai angka asumsi.

Kolom *Hasil aktual* dan *Status* (Lulus / Gagal / Belum) diisi saat pengujian. Data pada kolom *Data uji* adalah contoh fiktif.
