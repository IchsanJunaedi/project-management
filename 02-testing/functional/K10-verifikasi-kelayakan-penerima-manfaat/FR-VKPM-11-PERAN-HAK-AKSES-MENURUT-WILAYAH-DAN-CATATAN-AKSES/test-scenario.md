# TS-K8-020 Test Scenario Peran, hak akses menurut wilayah, dan catatan akses (FR-K8-020)

Status: DRAF. Di SRS v2.0 bernama TS-VKPM-11 (FR-VKPM-11). Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-K8-020-01 | Benar (Right) | Pendamping membuka penerima di wilayahnya | Berhasil | | Belum diuji |
| TS-K8-020-02 | Benar (Right) | Admin menambah akun Google dan peran valid | Akun tersimpan dan hanya menu perannya tampil | | Belum diuji |
| TS-K8-020-03 | Benar (Right) | Pendamping memanggil endpoint peran tinggi langsung | Ditolak 403 | | Belum diuji |
| TS-K8-020-04 | Batas (Boundary) | Akun Google sudah terdaftar | Ditolak dengan pesan akun sudah terdaftar | | Belum diuji |
| TS-K8-020-05 | Batas (Boundary) | Peran belum dipilih | Ditolak dengan pesan pilih peran | | Belum diuji |
| TS-K8-020-06 | Batas (Boundary) | Akun dinonaktifkan | Login ditolak | | Belum diuji |
| TS-K8-020-07 | Silang (Cross-check) | Catatan akses dibandingkan aksi yang dilakukan pada uji | Pengguna, penerima, dan waktu sama | | Belum diuji |
