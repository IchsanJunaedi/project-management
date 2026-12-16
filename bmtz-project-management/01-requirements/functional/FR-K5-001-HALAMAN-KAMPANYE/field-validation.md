# Field Validation — FR-001: Halaman Kampanye

> Daftar berikut mengikuti usulan awal FR-001. Field dan aturannya belum menjadi keputusan final.

| Field konseptual | Tipe data | Validasi awal | Status |
|---|---|---|---|
| Judul kampanye | VARCHAR / String | Tidak kosong; batas panjang ditetapkan kemudian | Perlu konfirmasi |
| Deskripsi kampanye | TEXT | Tidak kosong jika ditetapkan sebagai informasi wajib | Perlu konfirmasi |
| Gambar kampanye | URL / String | Format dan ukuran jika unggah gambar didukung | Perlu konfirmasi |
| Tautan/slug kampanye | VARCHAR / String | Unik dan format URL valid | Perlu konfirmasi |
| Status kampanye | ENUM / String | Nilai status ditentukan pengelola | Perlu konfirmasi |

## Perilaku validasi / kondisi
- Tautan valid dan kampanye tersedia: sistem menampilkan informasi kampanye.
- Tautan tidak valid, kampanye tidak aktif, atau informasi belum tersedia: penanganannya belum ditentukan dan perlu konfirmasi.
- Calon donatur hanya melihat informasi; tidak mengubah data kampanye.

## Catatan
Nama field, tipe data, field wajib, batas panjang, nilai status, dan aturan akses belum ditetapkan secara final dalam FR.
