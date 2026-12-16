# TS-VKPM-04 Test Scenario Pengelolaan kriteria kelayakan tertulis (FR-VKPM-04 / FR-K10-004)

Status: DRAF. Dasar: user story, field validation, dan acceptance criteria FR-VKPM-04 (SRS v2.0). Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

- **Prakondisi umum:** Pengguna login sebagai **Pihak berwenang** (kecuali pada skenario uji hak akses).

| ID | Teknik | Skenario | Data uji / Langkah | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|---|
| TS-VKPM-04-01 | Benar (Right) | Menambah kriteria valid dan menerbitkan versi baru | Tambah `KR-04` (uraian valid, wajib dinilai `Ya`), lalu tekan "Terbitkan versi baru" | Versi 2 berlaku untuk penilaian baru; riwayat Versi 1 tetap tersimpan | | Belum diuji |
| TS-VKPM-04-02 | Kebalikan (Inverse) | Membuka kembali versi baru yang telah diterbitkan | Buka daftar kriteria Versi 2 setelah diterbitkan | Seluruh butir kriteria dan atributnya sama persis | | Belum diuji |
| TS-VKPM-04-03 | Batas (Boundary) | Kode kriteria batas bawah (2 karakter) | Kode: `K1`, uraian: `Penghasilan di bawah batas` | Kriteria diterima dan tersimpan | | Belum diuji |
| TS-VKPM-04-04 | Batas (Boundary) | Kode kriteria melebihi batas (11 karakter) | Kode: `KRITERIA-01` (11 karakter) | Ditolak dengan pesan: `"Kode kriteria harus 2 sampai 10 karakter."` | | Belum diuji |
| TS-VKPM-04-05 | Kesalahan (Error) | Kode kriteria ganda pada versi yang sama | Masukkan kode `KR-01` yang sudah ada di versi aktif | Ditolak dengan pesan: `"Kode kriteria sudah dipakai."` | | Belum diuji |
| TS-VKPM-04-06 | Batas (Boundary) | Uraian kriteria kosong | Kode: `KR-05`, uraian: `""` (kosong) | Ditolak dengan pesan: `"Uraian wajib diisi."` | | Belum diuji |
| TS-VKPM-04-07 | Keamanan (Access) | Pengguna selain Pihak berwenang mencoba mengubah kriteria | Login sebagai Petugas verifikasi lalu kirim permintaan ubah kriteria | Sistem menolak dengan status `403 Forbidden` | | Belum diuji |
| TS-VKPM-04-08 | Silang (Cross-check) | Penilaian lama dibandingkan dengan versi kriteria yang tercatat | Cek penilaian yang dibuat saat Versi 1 setelah Versi 2 diterbitkan | Penilaian lama tetap mengacu ke Versi 1 | | Belum diuji |
