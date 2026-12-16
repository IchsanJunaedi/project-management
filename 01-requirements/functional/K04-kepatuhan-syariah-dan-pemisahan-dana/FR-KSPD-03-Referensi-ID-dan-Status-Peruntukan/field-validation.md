# Field Validation — FR-KSPD-03

| Field | Tipe/format usulan | Validasi | Pesan/hasil |
|---|---|---|---|
| ID Referensi | String | Wajib tersedia dari sumber pemilik; tidak boleh kosong; harus dapat dibedakan secara unik dalam cakupan sumber | “ID referensi belum tersedia/ tidak valid.” |
| Nama Peruntukan | String | Ditampilkan sesuai data sumber; tidak boleh dibuat sebagai pengganti data sumber | “Nama peruntukan belum tersedia.” |
| Sumber/Pemilik Data | String/identifier | Wajib dapat ditelusuri ke subsistem pemilik | “Sumber data belum teridentifikasi.” |
| Status Peruntukan | Nilai status dari sumber | Wajib tersimpan sesuai nilai sumber; pemetaan nilai status harus disepakati dengan pemilik | “Status belum tersedia dari sumber.” |
| Waktu Pembaruan | Tanggal-waktu | Jika disediakan sumber, simpan dengan format dan zona waktu yang disepakati | “Waktu pembaruan tidak valid.” |

## Aturan Validasi
- Jangan menetapkan daftar nilai status final sebelum kontrak dengan subsistem pemilik disepakati.
- Jangan mengubah ID atau status sumber secara manual melalui layar ini, kecuali kewenangan tersebut disepakati kemudian.
- Data tanpa ID referensi atau tanpa status yang dapat dipastikan ditandai belum lengkap dan tidak boleh dianggap valid.
- Setiap referensi harus dapat ditelusuri ke sumber datanya.

**Catatan:** Format field dan aturan di atas merupakan rancangan implementasi awal untuk memenuhi FR-003; perlu divalidasi bersama pemilik subsistem.
