# TS-VKPM-06 Test Scenario Penggolongan menurut delapan asnaf (FR-VKPM-06 / FR-K10-006)

Status: DRAF. Dasar: user story, field validation, dan acceptance criteria FR-VKPM-06 (SRS v2.0). Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

- **Prakondisi umum:** Pengguna login sebagai **Petugas verifikasi**; penilaian kriteria pemohon (FR-VKPM-05) sudah disimpan.

| ID | Teknik | Skenario | Data uji / Langkah | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|---|
| TS-VKPM-06-01 | Benar (Right) | Sumber dana zakat dengan asnaf dan dasar valid | Sumber dana: `Zakat`, Asnaf: `Miskin`, Dasar: `Penghasilan tidak mencukupi` | Penggolongan tersimpan dan status pemohon menjadi `"Dinilai"` | | Belum diuji |
| TS-VKPM-06-02 | Benar (Right) | Sumber dana infak tanpa mengisi asnaf | Sumber dana: `Infak`, Asnaf: kosong, Dasar: kosong | Diterima, tersimpan, dan status pemohon menjadi `"Dinilai"` | | Belum diuji |
| TS-VKPM-06-03 | Benar (Right) | Sumber dana sedekah tanpa mengisi asnaf | Sumber dana: `Sedekah`, Asnaf: kosong, Dasar: kosong | Diterima, tersimpan, dan status pemohon menjadi `"Dinilai"` | | Belum diuji |
| TS-VKPM-06-04 | Batas (Boundary) | Sumber dana zakat tanpa memilih asnaf | Sumber dana: `Zakat`, Asnaf: tidak dipilih, isi dasar | Ditolak dengan pesan: `"Pilih golongan asnaf."` | | Belum diuji |
| TS-VKPM-06-05 | Batas (Boundary) | Sumber dana zakat dengan dua pilihan asnaf | Coba pilih lebih dari satu golongan asnaf pada sumber dana `Zakat` | Kontrol pilihan hanya mengizinkan tepat satu golongan asnaf | | Belum diuji |
| TS-VKPM-06-06 | Batas (Boundary) | Sumber dana zakat dengan dasar penggolongan kosong | Sumber dana: `Zakat`, Asnaf: `Fakir`, Dasar: `""` (kosong) | Ditolak dengan pesan: `"Dasar wajib diisi."` | | Belum diuji |
| TS-VKPM-06-07 | Silang (Cross-check) | Jumlah per asnaf di rekap dibandingkan dengan daftar | Simpan 1 penerima `Miskin` lalu cek halaman rekap (FR-K10-010) | Jumlah golongan `Miskin` di rekap sama dengan jumlah pada daftar | | Belum diuji |
