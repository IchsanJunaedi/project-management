# Field, Tipe Data, dan Validasi — FR-003: Mengatur Nominal, Jadwal, dan Peruntukan

*Catatan: Tipe data pasti dan batas nilai rinci masih menunggu konfirmasi klien sesuai SRS/BRS Fitur 4 v1.0.*

| Nama Field | Tipe Data | Wajib (Required) | Aturan Validasi | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Nominal donasi** | `NUMERIC` / `DECIMAL` *(Usulan)* | Ya | Tidak boleh kosong; harus berupa angka valid; batas minimum dan maksimum nilai akan ditetapkan kemudian. | Perlu konfirmasi |
| **Jadwal / periode donasi** | `ENUM` / `DATE` *(Usulan)* | Ya | Tidak boleh kosong; harus sesuai dengan daftar frekuensi/periode dan tanggal mulai yang didukung sistem. | Perlu konfirmasi |
| **Peruntukan donasi** | `VARCHAR` / `ENUM` *(Usulan)* | Ya / Kondisional | Kelengkapan dan kesesuaian dengan daftar kategori/program peruntukan yang dikelola pengelola. | Perlu konfirmasi |
| **Pesan validasi** | `TEXT` / String | Sistem (Output) | Ditampilkan otomatis jika terjadi kegagalan validasi dengan bahasa yang jelas dan membantu perbaikan isian. | Perlu konfirmasi |
