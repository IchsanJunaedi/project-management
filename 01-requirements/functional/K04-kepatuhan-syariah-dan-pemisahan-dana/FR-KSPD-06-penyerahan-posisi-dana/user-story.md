# FR-K4-006 — Penyerahan Posisi Dana

| Atribut | Detail |
|---|---|
| ID FR | FR-K4-006 (FR-06 pada dokumen BMTZ-K4-FR-001 v0.2) |
| Modul | MOD-06 — Modul Penyerahan Posisi Dana |
| Klaster | K04 — Kepatuhan Syariah dan Pemisahan Dana |
| ID sumber (traceability) | FR-050 – FR-054 |
| Prioritas | Should |
| Status | Draf v0.2, belum baseline. Kontrak API **PERLU DISEPAKATI** dengan penerima |
| Skenario uji terkait | AT-19, AT-20, AT-21 |
| Aturan bisnis | INT-01, INT-02, INT-03, INT-04 |
| NFR terkait | NFR-002, NFR-005, NFR-006 |
| Diagram proses | [bpmn.xml](bpmn.xml) |
| Spesifikasi field | [field-validation.md](field-validation.md) |
| Mockup UI | [ui-mockup/](ui-mockup/) |

## 1. Deskripsi

Sistem menyediakan **posisi dana per peruntukan** untuk diserahkan kepada tiga sistem penerima:

- **Balaka**
- **Kelompok 11** (Laporan Penghimpunan dan Tutup Periode)
- **Kelompok 12** (Portal Transparansi Publik)

Struktur data, kontrak API, frekuensi, dan autentikasi **harus disepakati dengan penerima sebelum implementasi** (INT-04). Karena itu semua detail teknis integrasi pada dokumen ini bersifat tentatif dan ditandai USULAN atau PERLU KONFIRMASI.

## 2. Aktor dan Hak Akses

| Aktor | Peran pada FR ini |
|---|---|
| Sistem (BMTZ K4) | Menyiapkan payload, mencatat status, mengirim data ke penerima |
| Administrator / staf berwenang | Memantau status pengiriman dan menindaklanjuti kegagalan, termasuk kirim ulang |
| Auditor / pimpinan | Baca saja: melihat log pengiriman (sesuai kewenangan) |
| Sistem penerima (Balaka, Kelompok 11, Kelompok 12) | Menerima data posisi dana sesuai kontrak dan hak akses yang disepakati |

Siapa yang boleh memicu pengiriman manual dan mengirim ulang **PERLU KONFIRMASI** (dokumen sumber hanya menyebut "administrator atau staf berwenang").

## 3. User Story

### US-INT-001 — Menyiapkan data posisi dana

> Sebagai **sistem**, saya harus **menyediakan posisi dana per peruntukan**, agar **sistem penerima memperoleh data yang konsisten**.

**Acceptance criteria (dari dokumen sumber)**

- AC-1: Data yang disiapkan memuat identitas peruntukan, periode/waktu posisi, saldo sesuai definisi yang disepakati, dan metadata sumber.
- AC-2: Data yang diserahkan tidak boleh mencampur saldo antarperuntukan.

**Acceptance criteria tambahan (USULAN)**

- AC-3: Payload berisi satu blok data terpisah untuk setiap peruntukan (misalnya zakat, infak, sedekah, program terikat), tanpa total gabungan yang menyembunyikan pemisahan. (AT-21)
- AC-4: Penerima hanya memperoleh data sesuai ruang lingkup dan hak akses yang disepakati. (INT-01)
- AC-5: Sebelum dikirim, pengguna dapat melihat pratinjau payload per peruntukan.
- AC-6: Definisi "saldo" mengikuti definisi final dari BMTZ (isu terbuka FR-02).

```gherkin
Skenario: Posisi dana diserahkan ke penerima yang valid
  Diketahui kontrak integrasi dengan Kelompok 12 sudah disepakati
  Dan saya login sebagai staf berwenang
  Ketika saya memilih tujuan "Kelompok 12" dan periode posisi
  Dan saya memilih "Kirim"
  Maka sistem menyiapkan payload dengan satu blok per peruntukan
  Dan sistem mencatat pengiriman dengan status Menunggu dan waktu pengiriman
  Dan setelah penerima merespons berhasil, status menjadi Berhasil beserta ID referensi
```

### US-INT-002 — Memantau status penyerahan

> Sebagai **administrator atau staf berwenang**, saya ingin **melihat status pengiriman**, agar **kegagalan integrasi dapat ditindaklanjuti**.

**Acceptance criteria (dari dokumen sumber)**

- AC-1: Sistem mencatat tujuan, waktu, status berhasil/gagal, dan ringkasan respons.
- AC-2: Pengiriman ulang setelah kegagalan tidak boleh menggandakan pembaruan pada sistem penerima jika kontrak mendukung mekanisme idempotensi.

**Acceptance criteria tambahan (USULAN)**

- AC-3: Daftar pengiriman dapat difilter menurut tujuan, periode, dan status (Menunggu, Berhasil, Gagal).
- AC-4: Untuk pengiriman Gagal, sistem menampilkan ringkasan penyebab dan menyediakan aksi Kirim ulang.
- AC-5: Kirim ulang memakai kunci idempotensi yang sama dengan pengiriman awal, dan setiap percobaan tercatat sebagai riwayat.
- AC-6: Kirim ulang meminta konfirmasi pengguna: "Lakukan pemeriksaan sebelum mencoba ulang." (INT-03)

```gherkin
Skenario: Kegagalan dicatat lalu dikirim ulang
  Diketahui pengiriman ke Balaka berstatus Gagal dengan ringkasan respons
  Ketika saya membuka detail pengiriman dan memilih "Kirim ulang"
  Dan saya mengonfirmasi dialog pemeriksaan
  Maka sistem mengirim ulang dengan kunci idempotensi yang sama
  Dan sistem mencatat percobaan baru pada riwayat pengiriman
  Dan status menjadi Berhasil bila penerima merespons berhasil
```

## 4. Alur Proses

Diagram lengkap ada di [bpmn.xml](bpmn.xml). Alur utamanya:

1. Penyerahan dimulai (jadwal atau manual; frekuensi **PERLU KONFIRMASI**).
2. Staf memilih tujuan integrasi dan periode posisi.
3. Sistem memvalidasi tujuan dan ruang lingkup penerima (INT-01). Jika tidak valid, ditolak dengan "Tujuan integrasi tidak valid."
4. Sistem menyiapkan payload posisi dana per peruntukan.
5. Sistem mencatat pengiriman dengan status **Menunggu** dan waktu (INT-02).
6. Sistem mengirim data ke penerima.
7. Bila berhasil: status **Berhasil** dan ID referensi disimpan. Bila gagal: status **Gagal** dan ringkasan respons dicatat (INT-03), staf meninjau penyebab, lalu **kirim ulang**.

### Alur alternatif

| Kondisi | Hasil |
|---|---|
| Tujuan integrasi tidak valid atau di luar hak akses | Ditolak: "Tujuan integrasi tidak valid." |
| Kontrak API belum dikonfirmasi | Pengiriman tidak dapat diaktifkan: "Kontrak integrasi belum dikonfirmasi." (INT-04) |
| Penerima tidak merespons atau menolak | Status Gagal, ringkasan respons dicatat, pesan "Pengiriman gagal; lakukan pemeriksaan sebelum mencoba ulang." |
| Kirim ulang untuk pengiriman yang sebenarnya sudah diterima | Tidak menggandakan data jika kontrak mendukung idempotensi |

## 5. Status Pengiriman

| Status | Arti | Pengisian |
|---|---|---|
| Menunggu | Pengiriman dicatat, respons penerima belum diterima | Otomatis |
| Berhasil | Penerima merespons berhasil | Otomatis |
| Gagal | Penerima menolak, tidak merespons, atau terjadi galat | Otomatis |

## 6. Aturan Bisnis

| ID | Aturan | Pesan / hasil validasi |
|---|---|---|
| INT-01 | Penerima hanya memperoleh data sesuai ruang lingkup dan hak akses yang disepakati. | Tujuan integrasi tidak valid. |
| INT-02 | Setiap pengiriman harus memiliki catatan status dan waktu. | Status pengiriman wajib tercatat. |
| INT-03 | Kegagalan pengiriman harus dapat diidentifikasi dan ditindaklanjuti. | Pengiriman gagal; lakukan pemeriksaan sebelum mencoba ulang. |
| INT-04 | Format payload dan endpoint tidak ditetapkan sebelum kontrak API disepakati. | Kontrak integrasi belum dikonfirmasi. |

## 7. Keterkaitan dengan FR Lain

- Data posisi bersumber dari **FR-02 Posisi dan Saldo Dana**.
- Autentikasi, RBAC, dan audit trail memakai **FR-07**.
- Penerima: Balaka, Kelompok 11 (Laporan Penghimpunan dan Tutup Periode), Kelompok 12 (Portal Transparansi Publik).

## 8. Isu Terbuka (PERLU KONFIRMASI)

1. Struktur payload, endpoint, dan metode autentikasi untuk masing-masing penerima.
2. Frekuensi penyerahan (terjadwal, saat tutup periode, atau manual).
3. Mekanisme retry dan idempotensi yang didukung masing-masing penerima.
4. Definisi saldo yang diserahkan (tersedia, terikat, hak amil, dapat disalurkan).
5. Ruang lingkup data per penerima, terutama untuk portal publik Kelompok 12.
6. Siapa yang berhak memicu pengiriman manual dan kirim ulang.
7. Masa simpan log pengiriman (NFR-007).
