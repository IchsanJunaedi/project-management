# Field Validation — FR-001 Halaman Kampanye

> Seluruh field di bawah merupakan usulan awal dari dokumen FR-001, bukan keputusan final.

| Field konseptual | Tipe data usulan | Validasi usulan | Status |
|---|---|---|---|
| Judul kampanye | VARCHAR / String | Tidak kosong; batas panjang ditetapkan kemudian | Perlu konfirmasi |
| Deskripsi kampanye | TEXT | Tidak kosong jika ditetapkan sebagai informasi wajib | Perlu konfirmasi |
| Gambar kampanye | URL / String | Format dan ukuran jika unggah gambar didukung | Perlu konfirmasi |
| Tautan/slug kampanye | VARCHAR / String | Unik dan format URL valid | Perlu konfirmasi |
| Status kampanye | ENUM / String | Nilai status ditentukan pengelola | Perlu konfirmasi |

## Pertanyaan terbuka
- Informasi apa yang wajib ditampilkan?
- Siapa yang dapat membuat/mengubah/mengaktifkan kampanye?
- Apa respons untuk tautan tidak valid atau kampanye tidak aktif?
