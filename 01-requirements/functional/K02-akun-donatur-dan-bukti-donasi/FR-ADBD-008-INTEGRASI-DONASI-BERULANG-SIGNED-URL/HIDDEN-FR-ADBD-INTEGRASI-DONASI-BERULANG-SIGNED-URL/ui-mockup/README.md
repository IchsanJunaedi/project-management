# UI Mockup — Pengelolaan Donasi Berulang via Signed URL

## Tujuan
Mockup ini menunjukkan penempatan tindakan pengelolaan donasi berulang pada halaman riwayat donasi FR-011.

## Komponen layar
1. Kartu donasi berulang dengan nama program.
2. Informasi nominal dan frekuensi.
3. Status **Aktif**.
4. Tombol **Kelola Donasi Berulang**.
5. Keterangan bahwa donatur akan diarahkan ke halaman pengelolaan yang aman tanpa login ulang.
6. Status proses saat sistem meminta signed URL dan pesan jika tautan gagal/kedaluwarsa.

## Alur interaksi
- Donatur menekan tombol **Kelola Donasi Berulang**.
- Tombol berubah menjadi status memproses untuk mencegah klik berulang.
- Jika API mengembalikan signed URL yang valid, browser diarahkan ke halaman pengelolaan.
- Jika gagal, halaman tetap terbuka dan menampilkan pesan agar donatur mencoba lagi.

## Berkas
- `hidden-fr-donasi-berulang.png` — mockup layar desktop.
