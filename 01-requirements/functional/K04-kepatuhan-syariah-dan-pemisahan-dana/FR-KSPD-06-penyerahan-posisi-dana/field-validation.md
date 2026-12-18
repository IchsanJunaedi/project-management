# FR-K4-006 — Field dan Validasi: Penyerahan Posisi Dana

Legenda status: **SUMBER** = tertulis di dokumen BMTZ-K4-FR-001 v0.2. **USULAN** = penjelasan tambahan dari penyusun dokumen ini, perlu ditinjau. **PERLU KONFIRMASI** = menunggu kesepakatan dengan penerima atau BMTZ.

> Struktur payload, endpoint, dan autentikasi **belum ditetapkan** (INT-04). Bagian payload di bawah hanya gambaran isi minimum dari US-INT-001 dan bukan kontrak.

## 1. Formulir Penyerahan Baru

| No | Field | Tipe/kontrol | Wajib | Sumber data | Validasi | Pesan galat | Status |
|---|---|---|---|---|---|---|---|
| 1 | Tujuan integrasi | Select | Ya | Balaka / Kelompok 11 / Kelompok 12 | Wajib dipilih; harus salah satu penerima terdaftar dan sesuai hak akses | Tujuan integrasi tidak valid. | SUMBER |
| 2 | Periode posisi | Date / period | Ya | Periode laporan | Wajib. USULAN: tanggal akhir tidak boleh sebelum tanggal awal; tidak boleh di masa depan | Periode posisi wajib diisi. / Periode posisi tidak valid. | SUMBER (wajib); relasi tanggal USULAN |
| 3 | Data peruntukan | Payload terstruktur | Ya | Sumber posisi dana (FR-02) | Wajib sesuai kontrak; setiap peruntukan terpisah, tanpa pencampuran saldo | Kontrak integrasi belum dikonfirmasi. | SUMBER |
| 4 | Waktu pengiriman | Datetime | Otomatis | Sistem | Dibuat saat pengiriman dicatat; tidak dapat diubah pengguna | — | SUMBER |
| 5 | Status pengiriman | Status | Otomatis | Menunggu / Berhasil / Gagal | Diisi sistem; tidak dapat diubah pengguna | — | SUMBER |
| 6 | ID referensi pengiriman | Text | Tidak | Sistem / penerima | Disimpan jika tersedia dari penerima | — | SUMBER |

### Field tambahan pada log (USULAN)

| Field | Tipe | Keterangan |
|---|---|---|
| Ringkasan respons | Text | Ringkasan kode dan pesan dari penerima; dipakai pada US-INT-002 (sumber menyebut "ringkasan respons") |
| Kunci idempotensi | Text (otomatis) | Dibuat sistem untuk satu penyerahan; dipakai ulang saat kirim ulang bila kontrak mendukung |
| Nomor percobaan | Angka (otomatis) | Percobaan ke-1, ke-2, dan seterusnya |
| Dipicu oleh | Text (otomatis) | Jadwal atau akun pengguna (akun Google) |
| Versi kontrak | Text (otomatis) | Versi kontrak API yang dipakai saat pengiriman |

## 2. Isi Minimum Payload (dari AC US-INT-001)

| Elemen | Keterangan | Status |
|---|---|---|
| Identitas peruntukan | Kode dan nama peruntukan (zakat, infak, sedekah, program terikat) | SUMBER |
| Periode/waktu posisi | Periode atau titik waktu posisi saldo | SUMBER |
| Saldo | Nilai sesuai definisi yang disepakati | SUMBER; definisi **PERLU KONFIRMASI** |
| Metadata sumber | Asal data, waktu penyusunan | SUMBER |
| Satu blok per peruntukan | Tidak ada pencampuran saldo antarperuntukan | SUMBER (AT-21) |

## 3. Daftar dan Pemantauan (USULAN)

| Komponen | Tipe | Keterangan |
|---|---|---|
| Ringkasan status | Kartu | Jumlah Berhasil, Gagal, Menunggu pada filter aktif |
| Filter tujuan | Select | Semua / Balaka / Kelompok 11 / Kelompok 12 |
| Filter periode | Date / period | Berdasarkan periode posisi |
| Filter status | Select | Semua / Menunggu / Berhasil / Gagal |
| Tabel log | Tabel | ID referensi, tujuan, periode, waktu pengiriman, status, ringkasan respons, aksi |
| Aksi Detail | Tombol | Membuka riwayat percobaan, pratinjau payload, ringkasan respons |
| Aksi Kirim ulang | Tombol | Hanya untuk status Gagal; meminta konfirmasi |

## 4. Aturan Validasi

| ID | Aturan | Pemicu | Hasil |
|---|---|---|---|
| INT-01 | Penerima hanya memperoleh data sesuai ruang lingkup dan hak akses yang disepakati | Pilih tujuan, kirim | Tolak dengan "Tujuan integrasi tidak valid." |
| INT-02 | Setiap pengiriman memiliki catatan status dan waktu | Setiap pengiriman | Bila catatan gagal dibuat, pengiriman dibatalkan: "Status pengiriman wajib tercatat." |
| INT-03 | Kegagalan dapat diidentifikasi dan ditindaklanjuti | Respons gagal / timeout | Status Gagal + ringkasan respons; pesan "Pengiriman gagal; lakukan pemeriksaan sebelum mencoba ulang." |
| INT-04 | Format payload dan endpoint tidak ditetapkan sebelum kontrak disepakati | Aktivasi tujuan integrasi | Tujuan yang kontraknya belum dikonfirmasi tidak dapat dikirimi: "Kontrak integrasi belum dikonfirmasi." |
| USULAN | Payload tidak mencampur saldo antarperuntukan | Penyusunan payload | Penyusunan dihentikan dan dicatat bila ada blok yang menggabungkan lebih dari satu peruntukan |
| USULAN | Kirim ulang memakai kunci idempotensi yang sama | Aksi Kirim ulang | Tidak menggandakan pembaruan pada penerima bila kontrak mendukung |
| SEC-02 | Setiap aksi dibatasi RBAC | Semua aksi | "Anda tidak memiliki hak akses untuk tindakan ini." dan dicatat audit |
| AUD-01 | Pengiriman dan kirim ulang tercatat di audit trail | Kirim, kirim ulang | Entri audit: pelaku, waktu, tindakan, objek, hasil |

## 5. Matriks Aksi dan Peran (USULAN, perlu validasi BMTZ)

| Aksi | Administrator | Staf berwenang | Auditor | Sistem (jadwal) |
|---|---|---|---|---|
| Melihat log pengiriman | Ya | Ya | Ya (baca) | — |
| Memicu penyerahan manual | PERLU KONFIRMASI | Ya | Tidak | — |
| Kirim ulang | Ya | Ya | Tidak | — |
| Mengirim terjadwal | — | — | — | Ya (frekuensi PERLU KONFIRMASI) |
| Mengubah status atau log | Tidak | Tidak | Tidak | Hanya sistem |
