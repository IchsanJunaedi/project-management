# FR-PDDB-04 — Penanganan Pengiriman Data Duplikat

| Informasi | Keterangan |
|---|---|
| ID Requirement | FR-PDDB-04 (di dokumen requirement: FR-004) |
| Subsistem | Penerimaan Donasi Luring — Baitulmaal Tazkia (BMTZ) |
| Referensi | SRS BMTZ-SRS-OFFLINE-001 v1.1.0; pemetaan SRS Master FR-009 (Penolakan Duplikasi / Idempotency) |
| Modul | TBD |
| Prioritas | TBD |
| Status | Draft |

## 1. Deskripsi

Dalam sinkronisasi, satu donasi bisa terkirim lebih dari satu kali, misalnya karena respons sistem pusat hilang saat jaringan buruk lalu perangkat mengirim ulang, atau petugas menekan sinkronisasi manual saat pengiriman otomatis berjalan. Sistem harus mengenali kiriman yang sama dan **tidak menyimpannya dua kali**, sehingga total donasi tidak menggelembung dan ringkasan penutupan sesi tetap benar.

Pengenalan dilakukan dengan `idempotency_key`: kunci unik yang dibuat perangkat saat donasi disimpan dan dibawa pada setiap pengiriman donasi tersebut.

## 2. Aktor

| Aktor | Peran dalam FR ini | Status |
|---|---|---|
| Aplikasi Perangkat | Membuat dan membawa `idempotency_key`; mengirim ulang dengan key yang sama | — |
| Sistem Pusat | Mendeteksi duplikat, menolak penyimpanan ganda, membalas hasil, mencatat log | Perlu konfirmasi integrasi |
| Petugas Booth | Menerima informasi hasil; tidak perlu melakukan tindakan untuk duplikat biasa | Perlu konfirmasi kewenangan |
| Peninjau (Penanggung Jawab Booth / Admin) | Meninjau kasus konflik | Perlu konfirmasi keberadaan peran |

## 3. Prakondisi

1. Donasi sudah tersimpan di perangkat dengan `idempotency_key` (dibuat sekali, tidak berubah).
2. Sinkronisasi berjalan (FR-PDDB-03): pengiriman pertama maupun pengiriman ulang.

## 4. Cara Sistem Memutuskan

| Kasus | Kondisi di sistem pusat | Hasil | Status di perangkat |
|---|---|---|---|
| Donasi baru | Key belum pernah ada | Simpan donasi, balas `DITERIMA` | `SYNCED` |
| **Duplikat** | Key sudah ada **dan** isi donasi sama | Jangan simpan lagi, balas `DUPLIKAT` + ID donasi asli | `DUPLICATE` (dianggap sudah terkirim) |
| **Konflik** | Key sudah ada **tetapi** isi donasi berbeda | Jangan timpa data lama, tandai `KONFLIK`, balas 409, beri tahu peninjau | `CONFLICT` |

Isi dibandingkan lewat `payload_hash` (SHA-256 atas field inti donasi).

## 5. User Story

### US-PDDB-04-01 — Kiriman ulang tidak membuat data ganda

**Sebagai** Petugas Booth, **saya ingin** donasi yang terkirim dua kali tetap tersimpan sekali, **agar** total donasi di sistem pusat sama dengan uang yang benar-benar diterima.

**Kriteria penerimaan**
1. **Diberikan** donasi dengan key K sudah tersimpan di sistem pusat, **ketika** perangkat mengirim donasi yang sama dengan key K dan isi sama, **maka** sistem tidak menyimpan catatan baru dan membalas `DUPLIKAT` beserta ID donasi asli.
2. Jumlah catatan donasi untuk key K di sistem pusat tetap 1.
3. Total donasi dan jumlah transaksi pada ringkasan penutupan tidak bertambah akibat kiriman ulang.
4. Aturan berlaku untuk semua metode pembayaran (Tunai, QRIS, EDC).

### US-PDDB-04-02 — Aman mengirim ulang saat respons hilang

**Sebagai** Petugas Booth, **saya ingin** pengiriman ulang setelah timeout aman dilakukan, **agar** saya tidak ragu menekan "Coba lagi" ketika tidak yakin donasi sudah sampai.

**Kriteria penerimaan**
1. **Diberikan** pengiriman pertama berhasil diproses sistem pusat tetapi respons tidak sampai ke perangkat, **ketika** perangkat mengirim ulang, **maka** hasilnya `DUPLIKAT` dan donasi di perangkat berubah menjadi `DUPLICATE` (dianggap sudah terkirim).
2. Percobaan ulang otomatis dan manual selalu memakai key yang sama dengan pengiriman pertama.
3. Dua pengiriman bersamaan untuk key yang sama (misalnya otomatis dan manual) menghasilkan satu catatan saja.

### US-PDDB-04-03 — Petugas diberi tahu hasil duplikat tanpa perlu bertindak

**Sebagai** Petugas Booth, **saya ingin** tahu bahwa suatu kiriman terdeteksi duplikat, **agar** saya tidak bingung melihat jumlah kiriman yang berbeda dari jumlah donasi.

**Kriteria penerimaan**
1. Setelah sinkronisasi, hasil menampilkan jumlah **Diterima**, **Duplikat diabaikan**, dan **Gagal**.
2. Baris duplikat berstatus "Duplikat" dengan keterangan "Sudah diterima pada {jam}. Tidak dihitung dua kali."
3. Petugas tidak diminta melakukan apa pun untuk duplikat biasa.
4. Donasi duplikat tidak muncul lagi di antrean aktif.

### US-PDDB-04-04 — Konflik data ditandai dan ditinjau

**Sebagai** Peninjau, **saya ingin** kasus key yang sama tetapi isi berbeda ditandai dan tidak menimpa data lama, **agar** tidak ada perubahan nominal tanpa sepengetahuan.

**Kriteria penerimaan**
1. **Diberikan** key K sudah tersimpan dengan Rp 100.000, **ketika** diterima kiriman key K dengan Rp 150.000, **maka** data lama tidak berubah, kiriman baru ditandai `KONFLIK`, dan perangkat menerima status `CONFLICT`.
2. Layar tinjau konflik menampilkan kedua versi berdampingan: nominal, metode, waktu, petugas, dan key.
3. Peninjau dapat memberi catatan (maks 500 karakter) lalu menandai "sudah ditinjau".
4. Kasus konflik tidak ikut dihitung di total ringkasan sampai ditinjau. Alur penyelesaian lengkap (mana yang dipakai) masih usulan dan perlu dikonfirmasi.

### US-PDDB-04-05 — Jejak log duplikat dan konflik

**Sebagai** Penanggung Jawab Booth, **saya ingin** ada catatan setiap kiriman duplikat dan konflik, **agar** kejadian dapat ditelusuri saat ada selisih.

**Kriteria penerimaan**
1. Setiap kiriman duplikat dan konflik tercatat: waktu, key, nomor rujukan, perangkat, hasil, dan hash kedua versi.
2. Log hanya dapat ditambah, tidak dapat diubah atau dihapus oleh petugas.
3. Log dapat difilter per sesi dan per hasil (duplikat / konflik).

## 6. Aturan Bisnis (usulan)

| ID | Aturan |
|---|---|
| BR-004-01 | Satu donasi punya satu `idempotency_key` seumur hidupnya; tidak berubah walau dikirim ulang. |
| BR-004-02 | Sistem pusat menyimpan paling banyak satu donasi untuk setiap key. |
| BR-004-03 | Kiriman duplikat tidak pernah mengubah data tersimpan dan tidak dihitung pada total. |
| BR-004-04 | Key sama dengan isi berbeda tidak boleh menimpa data lama; dicatat sebagai konflik. |
| BR-004-05 | Duplikat bukan kesalahan: perangkat memperlakukannya sebagai "sudah terkirim". |
| BR-004-06 | Setiap duplikat dan konflik dicatat pada log yang tidak dapat diubah. |

## 7. Di Luar Cakupan FR Ini

- Alur pengiriman, retry, dan status jaringan (FR-PDDB-03).
- Pencatatan donasi yang sengaja dua kali oleh donatur berbeda: itu dua donasi dengan key berbeda dan keduanya sah.
- Perhitungan ringkasan penutupan (FR-PDDB-06).
- Penanganan selisih kas.

## 8. Skenario Pengujian

| ID | Skenario | Hasil yang diharapkan |
|---|---|---|
| TS-004-01 | Kirim donasi K, lalu kirim ulang K dengan isi sama | Catatan di pusat tetap 1; respons `DUPLIKAT`; status perangkat `DUPLICATE` |
| TS-004-02 | Respons hilang setelah pengiriman pertama, perangkat kirim ulang | Tidak ada data ganda; perangkat menjadi `DUPLICATE` |
| TS-004-03 | Sinkronisasi otomatis dan manual berjalan bersamaan untuk K | Hanya satu catatan tersimpan |
| TS-004-04 | Satu batch berisi 3 donasi, 1 di antaranya sudah ada | 2 `DITERIMA`, 1 `DUPLIKAT`; total tambah dua donasi saja |
| TS-004-05 | Kirim ulang K tetapi nominal berubah (100.000 → 150.000) | Data lama tidak berubah; `KONFLIK`; masuk antrean tinjau |
| TS-004-06 | Dua donatur menyumbang nominal dan metode sama pada jam sama | Dua key berbeda, dua catatan tersimpan (bukan duplikat) |
| TS-004-07 | Ringkasan penutupan setelah ada duplikat | Total dan jumlah transaksi tidak menghitung duplikat |
| TS-004-08 | Petugas membuka log duplikat | Kejadian tercatat lengkap dan tidak dapat diubah |

## 9. Hal yang Perlu Dikonfirmasi

1. Apakah `idempotency_key` dibuat oleh perangkat (usulan) atau cara lain yang ditetapkan sistem pusat.
2. Apakah kasus konflik (key sama, isi beda) memang perlu ditangani, dan bagaimana alur penyelesaiannya.
3. Siapa peninjau konflik dan kewenangannya.
4. Berapa lama sistem pusat menyimpan key untuk pengecekan duplikat.
5. Apakah petugas perlu diberi notifikasi untuk duplikat, atau cukup tercatat di hasil sinkronisasi.
6. Field mana yang masuk perhitungan `payload_hash`.
