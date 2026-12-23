# FR-007 — Impor Laporan Settlement Harian dari Payment Gateway Artivisi

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Workbook Modul K06

## User Story
Sebagai **Staf Keuangan**, saya ingin mengimpor laporan *settlement* harian dari Payment Gateway Artivisi baik melalui penarikan API otomatis maupun unggah file manual, sehingga rincian pencairan dana dan potongan biaya layanan tercatat di sistem.

## Acceptance Criteria
1. Sistem menyediakan opsi penarikan laporan *settlement* harian dari API Artivisi serta unggah manual berformat CSV/XLSX sebagai cadangan.
2. Sistem mem-parsing setiap baris transaksi *settlement* beserta nominal bruto, potongan biaya layanan (MDR), dan nominal bersih pencairan.
3. Sistem menampilkan ringkasan jumlah baris berhasil diimpor dan menolak baris dengan format kolom yang tidak sesuai standar.

## Aktor dan Hak Akses
| Aktor | Hak pada FR ini |
| :--- | :--- |
| Staf Keuangan | Memilih tanggal dan metode impor, menjalankan impor, melihat ringkasan dan rincian baris |
| Payment Gateway Artivisi | Menyediakan laporan *settlement* harian melalui API (sistem eksternal) |

## Prakondisi
* Pengguna sudah masuk (*login*) sebagai Staf Keuangan.
* Untuk metode unggah manual: staf memiliki file laporan *settlement* berformat CSV atau XLSX sesuai template Artivisi.

## Alur Utama
1. Staf membuka tab **Impor Settlement**, mengisi **Tanggal settlement**, dan memilih metode **Tarik otomatis dari Artivisi** (layar 01).
2. Staf menekan tombol **Impor laporan**.
3. Sistem memvalidasi tanggal settlement.
4. Sistem menarik laporan harian dari API Artivisi (layar 03).
5. Sistem mem-parsing setiap baris. Baris yang valid disimpan lengkap dengan nominal bruto, biaya layanan (MDR), dan nominal bersih.
6. Sistem menampilkan ringkasan jumlah baris berhasil dan ditolak (layar 04). Staf dapat membuka rincian baris yang berhasil diimpor (layar 05).

## Alur Alternatif
| Kode | Kondisi | Hasil | Layar |
| :--- | :--- | :--- | :--- |
| A1 | Staf memilih **Unggah file manual (cadangan)** | Kolom **File settlement** muncul. Sistem memvalidasi file lalu melanjutkan ke langkah 5 | 02 |
| A2 | Tanggal settlement tidak valid (format salah atau melebihi hari ini) | Pesan galat di bawah kolom. Impor tidak berjalan | 06 |
| A3 | File bukan CSV/XLSX, lebih dari 10 MB, atau header tidak sesuai template | Pesan galat di bawah kolom file. Impor tidak berjalan | 06 |
| A4 | Baris tanpa ID referensi gateway atau berformat kolom tidak sesuai standar | Baris ditolak dan dicantumkan beserta alasannya. Baris lain tetap diimpor | 04 |

## Pascakondisi
* Setiap baris valid tercatat dengan nominal bruto, biaya layanan (MDR), dan nominal bersih.
* Baris yang ditolak tidak disimpan dan tercantum pada ringkasan.

## Diagram Proses
Lihat [`bpmn.xml`](bpmn.xml) (BPMN 2.0, dapat dibuka di [bpmn.io](https://demo.bpmn.io)).

## UI Mockup
Mockup mengikuti *Design System dan Panduan UI BMTZ v0.1*.

| No | Layar | Keadaan | Berkas |
| :-- | :--- | :--- | :--- |
| 01 | Form impor: tarik API | Metode otomatis dipilih | [01-form-impor-tarik-api.png](ui-mockup/01-form-impor-tarik-api.png) |
| 02 | Form impor: unggah manual | Metode cadangan dipilih, file terpilih | [02-form-impor-unggah-manual.png](ui-mockup/02-form-impor-unggah-manual.png) |
| 03 | Impor berjalan | Isian hanya-baca, tombol nonaktif | [03-impor-berjalan.png](ui-mockup/03-impor-berjalan.png) |
| 04 | Ringkasan hasil impor | Jumlah baris berhasil dan ditolak, total nominal | [04-ringkasan-hasil-impor.png](ui-mockup/04-ringkasan-hasil-impor.png) |
| 05 | Rincian baris settlement | Bruto, MDR, dan bersih per baris | [05-rincian-baris-settlement.png](ui-mockup/05-rincian-baris-settlement.png) |
| 06 | Galat validasi form | Tanggal dan file tidak valid | [06-galat-validasi-form.png](ui-mockup/06-galat-validasi-form.png) |

![Layar 01 — Form impor: tarik API](ui-mockup/01-form-impor-tarik-api.png)
![Layar 02 — Form impor: unggah manual](ui-mockup/02-form-impor-unggah-manual.png)
![Layar 03 — Impor berjalan](ui-mockup/03-impor-berjalan.png)
![Layar 04 — Ringkasan hasil impor](ui-mockup/04-ringkasan-hasil-impor.png)
![Layar 05 — Rincian baris settlement](ui-mockup/05-rincian-baris-settlement.png)
![Layar 06 — Galat validasi form](ui-mockup/06-galat-validasi-form.png)

## Keterlacakan (Traceability)
| Acceptance Criteria | Layar | Aturan validasi | Elemen BPMN |
| :--- | :--- | :--- | :--- |
| AC-1 Opsi API dan unggah manual CSV/XLSX | 01, 02, 03 | `settlement_date`, `settlement_file` | `GW_Metode`, `Task_Api`, `Task_File` |
| AC-2 Parsing bruto, MDR, bersih per baris | 05 | `gateway_ref_id` | `Task_Parsing` |
| AC-3 Ringkasan dan penolakan baris | 04 | `gateway_ref_id`, B-05 | `Task_Ringkasan` |

## Asumsi yang Perlu Dikonfirmasi BA
* Alasan penolakan **Format kolom nominal tidak sesuai standar** adalah usulan teks saya. BA hanya menetapkan teks untuk ID referensi gateway kosong.
* Perilaku jika API Artivisi tidak merespons atau gagal belum ada di AC, sehingga belum dibuatkan layar.
* Impor tanggal yang sama untuk kedua kalinya tidak dibahas di FR ini. Diasumsikan ditangani FR-009 (pencegahan duplikasi file impor).
* Daftar kolom pada rincian baris dibatasi pada ID referensi gateway, bruto, MDR, dan bersih sesuai AC-2.
