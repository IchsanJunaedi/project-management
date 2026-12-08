# FR-PDDB-01 — Pencatatan Donasi Secara Offline

## Diagram (preview di GitHub)

File `bpmn.xml` adalah BPMN 2.0 standar (bukan format khusus Edge). GitHub **tidak** merender XML sebagai gambar; buka `bpmn.xml` di [demo.bpmn.io](https://demo.bpmn.io) (Chrome/Firefox) dengan drag-and-drop. Di bawah ini diagram yang **otomatis tampil** saat membuka file ini di GitHub:

```mermaid
flowchart LR
  A([Buka Catat Donasi]) --> B{Sesi aktif?}
  B -->|Tidak| C[Arahkan buka sesi booth]
  B -->|Ya| D[Isi form donasi]
  D --> E[Validasi field]
  E --> F{Valid?}
  F -->|Tidak| G[Perbaiki input]
  G --> D
  F -->|Ya| H[Generate no. rujukan lokal]
  H --> I[Simpan ke DB lokal]
  I --> J[Tampilkan nomor rujukan]
  J --> K([Donasi tersimpan])
```

| Item | Keterangan |
|------|------------|
| ID Dokumen | FR-001 (map repo: FR-PDDB-01) |
| Subsistem | Penerimaan Donasi Luring — BMTZ |
| Modul | Pencatatan Donasi Booth |
| Aktor utama | Petugas Booth |
| Prioritas | Tinggi |
| Referensi | SRS BMTZ-SRS-OFFLINE-001 v1.1.0; SRS Master FR-001 s/d FR-004 (form, validasi, referensi QRIS/EDC) |

## User story

**Sebagai** petugas booth,  
**saya ingin** mencatat donasi dari donatur pada perangkat ketika tidak ada koneksi internet,  
**agar** transaksi tetap tercatat dengan nomor rujukan donasi dan dapat disinkronkan ke sistem pusat saat online (FR-003) tanpa kehilangan data.

## Prakondisi

1. Petugas telah login (akun Google + peran petugas booth).
2. Terdapat **sesi booth berstatus Aktif** (FR-PDDB-02).
3. Daftar peruntukan/program tersedia di cache lokal (disinkronkan terakhir kali online — TBD kebijakan stale data).

## Alur utama

1. Petugas membuka menu **Catat Donasi** dari layar utama (indikator sesi aktif terlihat).
2. Sistem menampilkan form pencatatan donasi.
3. Petugas mengisi data donatur (nama, opsional nomor telepon), nominal, peruntukan/program, metode pembayaran (tunai, transfer, QRIS, EDC — sesuai kebijakan BMTZ), dan keterangan opsional.
4. Jika metode QRIS/EDC, petugas mengisi **ID referensi eksternal** transaksi (SRS Master FR-004).
5. Petugas menekan **Simpan**.
6. Sistem memvalidasi seluruh field wajib.
7. Sistem menghasilkan **nomor rujukan donasi lokal** (format unik per perangkat + antrian; akan dipetakan ke nomor pusat saat sync).
8. Sistem menyimpan donasi ke penyimpanan lokal dengan status **Tersimpan (belum sinkron)** dan menautkan ke `id_sesi_booth` aktif.
9. Sistem menampilkan notifikasi sukses beserta nomor rujukan; opsional: tawarkan cetak/tampilkan **tanda terima sementara** (FR-005, boleh dipicu dari sini tanpa implementasi penuh di FR ini).
10. Form direset atau petugas dapat mencatat donasi berikutnya.

## Alur alternatif

**ALT-1 — Simpan dan tambah lagi**  
Setelah sukses, petugas memilih **Catat Donasi Lagi**; form kosong, sesi tetap sama.

**ALT-2 — Donatur anonim**  
Petugas mencentang **Donatur tidak ingin disebutkan**; field nama disembunyikan atau diisi placeholder sesuai kebijakan privasi (integrasi akun donatur di subsistem lain).

**ALT-3 — Koreksi sebelum sinkron**  
Donasi belum disinkron; petugas membuka riwayat sesi dan mengoreksi field non-kunci (TBD apakah koreksi diizinkan atau hanya pembatalan).

## Alur pengecualian

**EXC-1 — Tidak ada sesi aktif**  
Sistem menolak akses form dan mengarahkan petugas untuk membuka sesi (FR-002).

**EXC-2 — Validasi gagal**  
Field wajib kosong atau nominal ≤ 0. Sistem menampilkan error per field; data tidak disimpan.

**EXC-3 — Penyimpanan lokal gagal**  
Sistem menampilkan error kritis; petugas diminta ulangi. Donasi tidak boleh hilang tanpa konfirmasi (TBD backup).

**EXC-4 — Sesi ditutup saat mengisi form**  
Sistem mendeteksi sesi tidak lagi aktif saat submit; simpan ditolak.

## Aturan bisnis

1. Setiap donasi **wajib** memiliki peruntukan (zakat/infak/sedekah/program).
2. Nominal donasi > 0; mata uang IDR (TBD multi-currency).
3. Nomor rujukan donasi lokal unik per perangkat sampai proses idempotency FR-004 pada sync.
4. Bukti donasi **resmi** bukan tanggung jawab subsistem ini.

## Kriteria penerimaan

1. Donasi dapat disimpan tanpa koneksi internet.
2. Setiap donasi terikat sesi aktif dan memiliki nomor rujukan lokal.
3. Validasi field wajib berjalan sebelum simpan.
4. Metode pembayaran dan referensi eksternal (jika QRIS/EDC) tercatat.

## Skenario uji (ringkas)

| No | Skenario | Hasil yang diharapkan |
|----|----------|----------------------|
| U-01-01 | Simpan donasi tunai valid offline | Tersimpan, nomor rujukan tampil |
| U-01-02 | Nominal 0 | Ditolak EXC-2 |
| U-01-03 | Tanpa sesi aktif | Ditolak EXC-1 |
| U-01-04 | QRIS tanpa ID referensi | Ditolak jika field wajib |

## Catatan / TBD

- Daftar peruntukan/program: sumber cache dan masa kedaluwarsa.
- Apakah pembatalan donasi offline diizinkan sebelum sync.
- Format final nomor rujukan donasi dari kontrak API Kelompok 1 (K1).
