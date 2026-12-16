# TS-VKPM-05 Test Scenario Penilaian kelayakan menurut kriteria (FR-VKPM-05 / FR-K10-005)

Status: DRAF. Dasar: user story, field validation, dan acceptance criteria FR-VKPM-05 (SRS v2.0). Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

- **Prakondisi umum:** Pengguna login sebagai **Petugas verifikasi**; tersedia pemohon berstatus `"Survei selesai"` dari FR-K10-002 dan kriteria versi aktif dari FR-VKPM-04.

| ID | Teknik | Skenario | Data uji / Langkah | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|---|
| TS-VKPM-05-01 | Benar (Right) | Menilai seluruh kriteria wajib dengan catatan penilai | Nilai `KR-01` (`Memenuhi`), `KR-02` (`Memenuhi`), `KR-03` (`Tidak memenuhi`), isi catatan, lalu tekan "Simpan penilaian" | Penilaian tersimpan beserta versi kriteria, penilai, dan waktu simpan | | Belum diuji |
| TS-VKPM-05-02 | Benar (Right) | Seluruh kriteria bernilai "Memenuhi" | Nilai semua kriteria `Memenuhi`, isi catatan, lalu simpan | Penilaian tersimpan, namun status pemohon **tidak** otomatis berubah menjadi `"Layak"` | | Belum diuji |
| TS-VKPM-05-03 | Kebalikan (Inverse) | Membuka kembali penilaian yang sudah disimpan | Buka halaman detail penilaian pemohon setelah disimpan | Seluruh nilai kriteria, catatan, dan versi kriteria tampil sama | | Belum diuji |
| TS-VKPM-05-04 | Batas (Boundary) | Satu kriteria wajib tidak diisi | Kosongkan pilihan pada `KR-01` (wajib), isi `KR-02` dan catatan, lalu simpan | Ditolak dengan pesan: `"Nilai kriteria KR-01."` | | Belum diuji |
| TS-VKPM-05-05 | Batas (Boundary) | Catatan penilai kosong | Nilai seluruh kriteria wajib, kosongkan `Catatan penilai`, lalu simpan | Ditolak dengan pesan: `"Catatan wajib diisi."` | | Belum diuji |
| TS-VKPM-05-06 | Integrasi (Read-only) | Tampilan ringkasan hasil survei dan foto berizin | Buka pemohon dengan izin foto dicentang vs tidak dicentang | 6 field survei (tanggal, orang ditemui, tempat tinggal, sos-ek, catatan) tampil baca saja; foto hanya tampil jika izin dicentang | | Belum diuji |
| TS-VKPM-05-07 | Silang (Cross-check) | Ringkasan jumlah terpenuhi dibandingkan baris yang dinilai | 2 kriteria `Memenuhi`, 1 `Tidak memenuhi` | Teks ringkasan menampilkan `"2 dari 3"` sesuai jumlah baris `Memenuhi` | | Belum diuji |
