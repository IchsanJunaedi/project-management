# DOKUMEN BUSINESS PROCESS MODEL AND NOTATION (BPMN)
## FR-PM-07: Antarmuka Pertukaran Data REST API Lintas Subsistem

| Atribut Dokumen | Keterangan |
| :--- | :--- |
| **ID Fitur** | FR-PM-07 |
| **Nama Proses** | Pertukaran Data Terautentikasi Lintas Subsistem (Kelompok 10 & Kelompok 12) |
| **Swimlanes (Aktor)** | 1. Klien API Mitra (Kelompok 10 / Portal Transparansi Kel. 12)<br>2. API Gateway & Auth Middleware (BMT Connect)<br>3. Service & Database Layer (Kelompok 9 + Audit Log) |

---

### 1. Diagram Alur BPMN (Mermaid Flowchart)

```mermaid
flowchart TD
    subgraph Lane1 [Klien API Mitra: Kelompok 10 & Kelompok 12]
        Start((Mulai)) --> ReqAPI[Kirim Request REST API + Bearer Token]
        Resp401[Terima HTTP 401 Unauthorized]
        Resp403[Terima HTTP 403 Forbidden]
        Resp4xx[Terima HTTP 400/422 Validation Error]
        Resp200[Terima HTTP 200 OK + JSON Payload]
    end

    subgraph Lane2 [API Gateway & Auth Middleware]
        ReqAPI --> CheckToken{Token Sah &<br/>Belum Kedaluwarsa?}
        CheckToken -- "Tidak" --> Resp401
        CheckToken -- "Ya" --> CheckScope{Scope Token Sesuai<br/>dengan Endpoint?}
        CheckScope -- "Tidak" --> Resp403
        CheckScope -- "Ya" --> RouteEP{Routing Endpoint}
    end

    subgraph Lane3 [Service & Database Layer - Kelompok 9]
        RouteEP -- "GET ready-for-verification<br/>(scope: verification:read)" --> FetchReady[Ambil Pemohon 'SiapVerifikasi' +<br/>Generate Pre-Signed URL 5 Menit]
        
        RouteEP -- "PATCH verification-status<br/>(scope: verification:write)" --> ValPatch{Status Valid?<br/>DalamVerifikasi / Layak / TidakLayak}
        ValPatch -- "Tidak" --> Resp4xx
        ValPatch -- "Ya" --> UpdateStat[Update Status & Catatan Verifikator]
        
        RouteEP -- "GET public-recap<br/>(scope: public:aggregate)" --> AggData[Hitung Agregasi Zero PII +<br/>Filter k-anonymity >= 3]
        
        FetchReady --> LogSync[Catat Jejak Audit 'API_SYNC'<br/>ke Tabel Audit Log]
        UpdateStat --> LogSync
        AggData --> LogSync
        
        LogSync --> Resp200
        Resp200 --> End((Selesai))
    end
```

---

### 2. Deskripsi Elemen Proses BPMN

| No | Jenis Elemen BPMN | Nama Aktivitas / Event | Swimlane | Deskripsi & Aturan Eksekusi |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Start Event** | Pengiriman Permintaan API | Klien API Mitra | Sistem mitra (Kelompok 10 atau Portal Transparansi Kelompok 12) memanggil *endpoint* `/api/v1/...` dengan menyertakan *Bearer Token*. |
| 2 | **Exclusive Gateway** | Validasi Autentikasi Token | API Gateway | Memeriksa keberadaan, tanda tangan kriptografis, dan masa berlaku token. Jika gagal, langsung mengembalikan `HTTP 401 Unauthorized`. |
| 3 | **Exclusive Gateway** | Validasi Otorisasi *Scope* | API Gateway | Memeriksa apakah token memiliki *scope* yang diizinkan (`verification:read`, `verification:write`, atau `public:aggregate`). Jika tidak cocok, mengembalikan `HTTP 403 Forbidden`. |
| 4 | **Service Task (A)** | Eksekusi `GET ready-for-verification` | Service & DB Layer | Mengambil data pemohon berstatus `'SiapVerifikasi'`, alasan duplikasi, serta menerbitkan *pre-signed URL* dokumen berlaku 5 menit. |
| 5 | **Service Task (B)** | Validasi & Eksekusi `PATCH verification-status` | Service & DB Layer | Memvalidasi nomor registrasi dan nilai status hasil verifikasi sebelum menyimpannya secara *read-only* di sistem Kelompok 9. |
| 6 | **Service Task (C)** | Eksekusi `GET public-recap` | Service & DB Layer | Menghitung statistik agregat tanpa data identitas pribadi (*Zero PII*) dan menyaring kelompok dengan jumlah $< 3$ (*k-anonymity* $\ge 3$). |
| 7 | **Service Task** | Pencatatan Log `API_SYNC` | Service & DB Layer | Merekam setiap pertukaran data API ke tabel Log Audit (`FR-PM-06`) dengan jenis aksi `API_SYNC` sebelum mengembalikan respons `HTTP 200 OK`. |