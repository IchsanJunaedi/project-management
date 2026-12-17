# NFR-016: Anonimitas Keluaran dan Pembatasan Akses Laporan Khusus

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-016` |
| Kelompok | `NFR-PD-K1-001 (Keamanan dan Privasi)` |
| Kategori | Privacy — anonimitas keluaran |
| Prioritas | `TBD` |
| Status | `DRAF` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-006–012, FR-015–016, FR-019–023` |
| Standar Acuan | `UU PDP No. 27 Tahun 2022`, `ISO/IEC 27001` |
| Metode Verifikasi | T (Test) |

## Deskripsi Kebutuhan
Donasi berstatus anonim tidak boleh menampilkan identitas donatur pada tampilan publik atau keluaran yang tidak berwenang. Laporan khusus dan dokumentasi foto hanya dapat diakses oleh peran yang berhak sesuai tujuan penggunaan yang disetujui.

## Ukuran / Kriteria Terukur
- Identitas donatur pada donasi berstatus anonim tidak tampil pada halaman publik, portal/daftar umum, maupun ekspor/keluaran bagi pihak yang tidak berwenang.
- Laporan khusus dan dokumentasi foto hanya dapat diakses oleh peran berhak sesuai tujuan penggunaan yang disetujui (matriks hak akses rinci dan persetujuan BMT: `TBD`, `D-NFR-12`).

## Konsekuensi Teknis
- Seluruh *query* tampilan publik, API keluaran ringkas, *dashboard*, dan modul ekspor wajib melakukan penyamaran/penghilangan identitas donatur ketika status donasi bersifat anonim.
- Berkas dokumentasi foto dan *endpoint* laporan khusus tidak boleh disajikan melalui URL publik statis tanpa otorisasi; akses harus melewati pemeriksaan peran sesuai matriks RBAC yang disetujui BMT (`D-NFR-12`).

## Metode Verifikasi
- **Test (`T`):** Uji tampilan publik, portal, *dashboard*, dan hasil ekspor menggunakan data donasi berstatus anonim untuk memastikan identitas donatur tidak terekspos, serta uji otorisasi akses dokumentasi foto dan laporan khusus lintas peran.
