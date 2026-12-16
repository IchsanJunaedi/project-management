# TS-VKPM-02 Test Scenario Pencatatan hasil survei, izin, dan foto (FR-VKPM-02)

Status: DRAF. Dasar: acceptance criteria dan test scenario ringkas di SRS 3.2.2. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-VKPM-02-01 | Benar (Right) | Hasil survei dikirim dengan kolom wajib terisi | Tersimpan dan menunggu pemeriksaan | | Belum diuji |
| TS-VKPM-02-02 | Benar (Right) | Foto ditambahkan dengan izin dicentang | Foto tersimpan terkait hasil survei | | Belum diuji |
| TS-VKPM-02-03 | Benar (Right) | Foto ditambahkan tanpa izin | Ditolak | | Belum diuji |
| TS-VKPM-02-04 | Kebalikan (Inverse) | Hasil disimpan lalu dibuka kembali | Seluruh isian sama | | Belum diuji |
| TS-VKPM-02-05 | Batas (Boundary) | Foto 5 MB tepat | Diterima | | Belum diuji |
| TS-VKPM-02-06 | Batas (Boundary) | Foto lebih dari 5 MB | Ditolak | | Belum diuji |
| TS-VKPM-02-07 | Batas (Boundary) | Foto keenam | Ditolak | | Belum diuji |
| TS-VKPM-02-08 | Batas (Boundary) | Catatan: kosong | Ditolak | | Belum diuji |
| TS-VKPM-02-09 | Silang (Cross-check) | Jumlah foto di aplikasi dibandingkan jumlah foto pada rekap pendamping | Sama | | Belum diuji |
