# FR-PD-03 — Pencegahan Duplikasi Transaksi API (Idempotensi)

## Diagram Alur & Transisi Status (Preview di GitHub)
> Catatan: Fitur ini menangani pencegahan duplikasi transaksi API melalui validasi `Idempotency-Key` dan *replay* respons tersimpan. File `bpmn.xml` dapat dibuka menggunakan *editor* BPMN 2.0 (seperti `demo.bpmn.io`).

![Alur Validasi Idempotensi API](ui-mockup/ui-mockup-alur-validasi-idempotensi-api.png)
![Monitor Idempotency-Key dan Konflik](ui-mockup/ui-mockup-monitor-idempotency-key-dan-konflik.png)

## Ringkasan Fitur
- **ID FR:** FR-PD-03
- **Nama Folder:** `FR-PD-03-pencegahan-duplikasi-transaksi-API-(Idempotensi)`
- **Subsistem:** Kelompok 1 — Penerimaan Donasi (K01)
- **Prioritas (MoSCoW):** Must Have
- **Tipe Antarmuka:** API / Backend Service

## User Story
- **Sebagai** sistem pencatatan donasi / pengirim data transaksi (kanal atau layanan pemanggil API),
- **Saya ingin** sistem mendeteksi dan menangani permintaan transaksi berulang menggunakan `Idempotency-Key`,
- **Agar** satu donasi tidak tercatat dua kali dan pemanggil menerima hasil yang konsisten saat terjadi *retry* atau *timeout*.

## Acceptance Criteria (Given - When - Then)

### Skenario 1: Permintaan baru dengan Idempotency-Key yang belum pernah dipakai
- **Given** sebuah permintaan pencatatan transaksi masuk dengan `Idempotency-Key` yang valid dan belum tercatat dalam periode aktif,
- **When** sistem memproses permintaan tersebut,
- **Then** transaksi diproses dan dicatat satu kali, hasil respons disimpan bersama `Idempotency-Key`, dan sistem mengembalikan respons hasil transaksi beserta kode referensi donasi.

### Skenario 2: Permintaan berulang (retry) dengan Idempotency-Key dan payload identik
- **Given** permintaan dengan `Idempotency-Key` yang sama dan *payload* identik sudah pernah diproses sebelumnya,
- **When** pemanggil mengirim ulang permintaan yang sama (misalnya karena *timeout* jaringan),
- **Then** sistem tidak membuat catatan transaksi baru dan mengembalikan respons yang sama persis seperti permintaan pertama.

### Skenario 3: Konflik payload dengan Idempotency-Key yang sudah terpakai
- **Given** sebuah `Idempotency-Key` sudah pernah digunakan untuk transaksi tertentu,
- **When** permintaan baru masuk menggunakan `Idempotency-Key` yang sama tetapi dengan *payload*/isi transaksi yang berbeda,
- **Then** sistem menolak permintaan tersebut dengan status konflik (misalnya HTTP `409 Conflict` / pesan kesalahan konflik *payload*) dan tidak mengubah transaksi yang sudah ada.

### Skenario 4: Idempotency-Key kosong atau tidak sesuai format
- **Given** permintaan API dikirim tanpa `Idempotency-Key` atau dengan format kunci yang tidak valid,
- **When** validasi *request* dijalankan,
- **Then** sistem menolak permintaan dengan pesan kesalahan validasi yang jelas sebelum transaksi dicatat.
