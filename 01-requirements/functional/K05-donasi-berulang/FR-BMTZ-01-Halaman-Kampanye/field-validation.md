# Field, Tipe Data, dan Validasi — FR-001: Halaman Kampanye

*Catatan: Berdasarkan SRS Draft v0.1, daftar berikut merupakan usulan awal dan masih memerlukan konfirmasi final dari pihak Baitulmal Tazkia.*

| Nama Field | Tipe Data | Wajib (Required) | Aturan Validasi | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Judul kampanye** | `VARCHAR` / String | Ya | Tidak boleh kosong; batas panjang karakter ditetapkan kemudian. | Perlu konfirmasi |
| **Deskripsi kampanye** | `TEXT` | Kondisional | Tidak boleh kosong jika ditetapkan sebagai informasi wajib. | Perlu konfirmasi |
| **Gambar kampanye** | `URL` / String | Tidak / Kondisional | Validasi format file (mis. JPG/PNG) dan ukuran maksimal jika fitur unggah gambar didukung. | Perlu konfirmasi |
| **Tautan/slug kampanye** | `VARCHAR` / String | Ya | Harus unik (*unique*) dan mengikuti format URL slug yang valid. | Perlu konfirmasi |
| **Status kampanye** | `ENUM` / String | Ya | Hanya menerima nilai status yang ditentukan pengelola (mis. Aktif / Nonaktif). | Perlu konfirmasi |
