# TS-PPTD-014 Test Scenario Jejak audit perubahan data (FR-PPTD-014)

Status: DRAF. Dasar: acceptance criteria pada `user-story.md`. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-PPTD-014-01 | Benar (Right) | Mengubah data pemasukan, lalu membuka log | Entri log lengkap (pelaku, waktu, nilai lama dan baru) | | Belum diuji |
| TS-PPTD-014-02 | Silang (Cross-check) | Perubahan pada tiap objek (pemasukan, pengeluaran, program, penyaluran, laporan) | Setiap perubahan tercatat | | Belum diuji |
| TS-PPTD-014-03 | Benar (Right) | Pengguna aplikasi mengubah atau menghapus entri log | Ditolak | | Belum diuji |
| TS-PPTD-014-04 | Kebalikan (Inverse) | Menyaring log berdasarkan pengguna, objek, dan waktu | Hanya entri yang sesuai tampil | | Belum diuji |
