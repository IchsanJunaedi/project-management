# Field Validation FR-PPTD-013 Pengaduan atau pertanyaan publik (tentatif)

Status: DRAF. Panjang dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: [ui-mockup/pengaduan-publik.png](ui-mockup/pengaduan-publik.png).

## Field dan aturan

| Field | Tipe | Wajib | Aturan validasi | Pesan galat |
|---|---|---|---|---|
| Nama | Teks | Tidak | Maksimum 100 karakter (usulan) | - |
| Surel atau kontak | Teks | Tidak | Bila berupa surel, formatnya harus valid | Format surel tidak valid. |
| Isi pesan | Teks panjang | Ya | 1 sampai 1.000 karakter (AS-07) | Isi pesan wajib diisi. / Isi pesan tidak boleh lebih dari 1.000 karakter. |
| Tautan laporan terkait | Pilihan atau tautan | Tidak | Mengarah ke laporan terpublikasi | - |
| Perlindungan pengiriman otomatis | Aturan sistem | - | CAPTCHA atau pembatasan frekuensi | Verifikasi gagal atau terlalu banyak pengiriman. Coba lagi nanti. |
| Status tiket (staf) | Pilihan | Ya | Mis. Baru, Diproses, Selesai (ditetapkan saat perancangan) | Status tiket wajib dipilih. |
| Tanggapan (staf) | Teks panjang | Ya, saat menanggapi | Maksimum 1.000 karakter (usulan) | Tanggapan wajib diisi. |

## Aturan dari SRS

- Isi pesan wajib dan maksimum 1.000 karakter (AS-07); perlindungan dari pengiriman otomatis (CAPTCHA atau pembatasan frekuensi)
