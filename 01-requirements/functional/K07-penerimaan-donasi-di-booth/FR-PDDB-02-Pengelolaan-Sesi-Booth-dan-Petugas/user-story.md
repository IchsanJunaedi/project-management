# FR-PDDB-02 — Pengelolaan Sesi Booth dan Petugas

## Diagram (preview di GitHub)

File `bpmn.xml` adalah BPMN 2.0 + diagram layout (BPMNDI). Buka di [demo.bpmn.io](https://demo.bpmn.io) dengan browser apa pun (bukan wajib Edge). Preview cepat di GitHub — diagram Mermaid di bawah:

```mermaid
flowchart TB
  S([Petugas login]) --> G{Pilih aksi}
  G -->|Buka sesi| F1[Isi form buka sesi]
  F1 --> V1[Validasi buka sesi]
  V1 --> G2{Sesi aktif sudah ada?}
  G2 -->|Ya| X[Tolak: sesi ganda]
  G2 -->|Tidak| OK[Simpan sesi Aktif]
  OK --> E1([Sesi aktif])
  G -->|Tutup sesi| F2[Minta tutup sesi]
  F2 --> R[Tampilkan ringkasan]
  R --> K[Konfirmasi tutup]
  K --> D[Simpan sesi Ditutup]
  D --> E2([Sesi ditutup])
```

| Item | Keterangan |
|------|------------|
| ID Dokumen | FR-002 (map repo: FR-PDDB-02) |
| Subsistem | Penerimaan Donasi Luring — BMTZ |
| Modul | Pengelolaan Sesi Booth |
| Aktor utama | Petugas Booth |
| Aktor pendukung | Penanggung Jawab Booth (opsional, TBD konfirmasi dosen) |
| Prioritas | Tinggi (prasyarat FR-001 pencatatan donasi) |
| Referensi | SRS BMTZ-SRS-OFFLINE-001 v1.1.0; SRS Master FR-005 |

## User story

**Sebagai** petugas booth,  
**saya ingin** membuka dan menutup sesi booth serta mencatat petugas yang bertugas pada sesi tersebut,  
**agar** setiap pencatatan donasi luring terikat pada sesi operasional yang jelas dan dapat dipertanggungjawabkan pada penutupan atau serah terima kas.

## Prakondisi

1. Petugas telah login ke aplikasi booth menggunakan akun Google yang terdaftar pada peran subsistem Penerimaan Donasi Luring.
2. Perangkat petugas siap digunakan (aplikasi booth terbuka).
3. **Tidak** ada sesi booth berstatus *Aktif* untuk booth/lokasi yang sama pada perangkat atau identitas booth yang sama (satu sesi aktif per booth).

## Alur utama

### A. Membuka sesi booth

1. Petugas memilih menu **Buka Sesi Booth**.
2. Sistem menampilkan form pembukaan: lokasi/nama booth (jika lebih dari satu booth), tanggal operasional, dan daftar petugas yang bertugas (minimal petugas yang login; dapat menambah petugas lain dari daftar staf terdaftar — TBD konfirmasi).
3. Petugas mengisi field wajib dan menekan **Mulai Sesi**.
4. Sistem memvalidasi input; bila valid, sistem membuat rekaman sesi dengan status **Aktif**, menyimpan waktu buka, petugas, dan identitas perangkat booth.
5. Sistem mengarahkan petugas ke layar utama pencatatan donasi (FR-001) dengan indikator **Sesi Aktif** di header.

### B. Menutup sesi booth

1. Petugas memilih **Tutup Sesi** dari layar utama.
2. Sistem menampilkan ringkasan awal: waktu buka, durasi, jumlah transaksi donasi tercatat pada sesi (angka sementara dari penyimpanan lokal).
3. Sistem meminta konfirmasi penutupan (dialog: sesi tidak dapat menerima donasi baru setelah ditutup).
4. Petugas mengonfirmasi penutupan.
5. Sistem mengubah status sesi menjadi **Ditutup**, mencatat waktu tutup dan petugas penutup.
6. Sistem menonaktifkan menu pencatatan donasi baru untuk sesi tersebut; data sesi siap menjadi dasar **ringkasan penutupan per metode pembayaran** (FR-006, subsistem lain) dan proses serah terima (kelompok terkait).

## Alur alternatif

**ALT-1 — Petugas membatalkan pembukaan sesi**  
Pada langkah 3 alur buka, petugas menekan **Batal**. Sistem kembali ke layar sebelumnya; tidak ada sesi baru dibuat.

**ALT-2 — Penutupan sesi ditunda**  
Pada langkah 3 alur tutup, petugas menekan **Kembali**. Sesi tetap **Aktif**.

**ALT-3 — Menambah petugas pada sesi aktif (jika disepakati tim)**  
Selama sesi aktif, penanggung jawab booth menambah petugas pengganti. Sistem mencatat perubahan dengan jejak waktu (detail TBD konfirmasi).

## Alur pengecualian

**EXC-1 — Sesi aktif sudah ada**  
Saat membuka sesi, sistem mendeteksi sesi **Aktif** untuk booth yang sama. Sistem menolak pembukaan baru dan menampilkan pesan: *Selesaikan atau tutup sesi yang sedang berjalan.* Petugas dapat lanjut ke sesi aktif atau menutup sesi lama (hak tutup TBD).

**EXC-2 — Tutup sesi dengan donasi draft**  
Saat tutup sesi, masih ada donasi berstatus *Draft* / belum disimpan. Sistem memperingatkan; petugas harus menyelesaikan atau membatalkan draft sebelum tutup (kebijakan TBD).

**EXC-3 — Gagal menyimpan sesi secara lokal**  
Penyimpanan lokal gagal. Sistem menampilkan error; sesi tidak diubah statusnya.

## Aturan bisnis

1. Setiap donasi offline (FR-001) **wajib** terikat pada `id_sesi_booth` sesi berstatus Aktif.
2. Setelah sesi **Ditutup**, tidak boleh ada pencatatan donasi baru pada sesi itu.
3. Waktu buka/tutup dicatat menggunakan waktu perangkat; selisih dengan server disesuaikan pada sinkronisasi (FR-003).
4. Identitas booth/lokasi harus konsisten untuk pelaporan ke koordinator.

## Kriteria penerimaan

1. Petugas dapat membuka satu sesi aktif per booth dan melihat indikator sesi di UI.
2. Petugas dapat menutup sesi dengan konfirmasi; setelah tutup, form donasi baru dinonaktifkan untuk sesi tersebut.
3. Data sesi (waktu, petugas, status) tersimpan di perangkat tanpa koneksi internet.
4. Sistem menolak pembukaan sesi ganda untuk booth yang sama.

## Skenario uji (ringkas)

| No | Skenario | Hasil yang diharapkan |
|----|----------|----------------------|
| U-02-01 | Buka sesi dengan semua field valid | Sesi Aktif, redirect ke home pencatatan |
| U-02-02 | Buka sesi kedua saat sesi pertama masih aktif | Ditolak, pesan EXC-1 |
| U-02-03 | Tutup sesi dengan konfirmasi | Status Ditutup, pencatatan baru terkunci |
| U-02-04 | Tutup sesi tanpa internet | Penutupan tersimpan lokal |

## Catatan / TBD

- Apakah **Penanggung Jawab Booth** wajib menyetujui pembukaan/penutupan.
- Apakah satu perangkat boleh mengganti booth tanpa restart aplikasi.
- Integrasi eksplisit dengan login Google (subsistem identitas) — asumsi: sudah login sebelum buka sesi.
