# Field Validation FR-PPTD-002 Logout

Status: DRAF. Panjang, rentang, dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: **Beranda (tombol Keluar)** ([ui-mockup/beranda.png](ui-mockup/beranda.png)).

## Field masukan

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Perintah keluar | Tombol | Ya (aksi pengguna) | - | Hanya sesi aktif yang dapat diakhiri | - |
| Inaktivitas | Aturan sistem | - | 30 menit (AS-04) | Sesi berakhir otomatis bila tidak ada aktivitas | "Sesi Anda berakhir karena tidak ada aktivitas selama 30 menit." |
| Peringatan formulir belum disimpan | Dialog konfirmasi | - | - | Muncul bila ada isian yang belum disimpan | "Ada data yang belum disimpan. Yakin ingin keluar?" |

## Data yang ditampilkan (hanya baca)

| Data | Sumber | Aturan |
|---|---|---|
| Pesan konfirmasi logout | Sistem | "Anda telah keluar." |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Hanya sesi aktif yang dapat diakhiri. |
| 2 | Formulir yang belum disimpan memunculkan peringatan sebelum keluar. |
| 3 | Peristiwa logout dicatat pada riwayat. |

## Elemen layar

| Elemen | Jenis | Perilaku |
|---|---|---|
| Tombol Keluar | Tombol | Mengakhiri sesi |
| Dialog peringatan | Dialog | Meminta konfirmasi bila ada data belum disimpan |
