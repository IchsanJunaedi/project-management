# DOKUMEN BUSINESS PROCESS MODEL AND NOTATION (BPMN)
## FR-PM-06: Pencatatan Log Audit Akses Data Pribadi (Immutable & Fail-Closed)

| Atribut Dokumen | Keterangan |
| :--- | :--- |
| **ID Fitur** | FR-PM-06 |
| **Nama Proses** | Pencatatan Jejak Audit Data Pribadi, Mekanisme *Fail-Closed*, dan Pemantauan Log Audit (`UI-08`) |
| **Swimlanes (Aktor)** | 1. Pengguna / Klien API (Pemicu Aksi)<br>2. Sistem Aplikasi BMT Connect (Service Layer)<br>3. Basis Data Audit Log (Append-Only Store)<br>4. Auditor / Admin (Peninjau Log) |

---

### 1. Diagram Alur BPMN (Mermaid Flowchart)

```mermaid
flowchart TD
    subgraph Lane1 [Pengguna / Klien API]
        Start((Mulai)) --> Trigger[Memicu Aksi Data Pribadi:<br/>VIEW_DOC / VIEW_DETAIL / CREATE / UPDATE / API_SYNC]
        ErrOut[Menerima Pesan Galat:<br/>Akses Dokumen Dibatalkan]
        DocOut[Menerima Pre-Signed URL /<br/>Data Pemohon]
    end

    subgraph Lane2 [Sistem Aplikasi BMT Connect]
        Trigger --> GatewayJenis{Jenis Aksi?}
        GatewayJenis -- "Akses Dokumen (VIEW_DOC)" --> WriteSync[Tulis Log Audit secara Sinkron<br/>Timestamp WIB, Aktor, No. Reg, IP]
        GatewayJenis -- "Aksi Lainnya (CREATE/UPDATE/<br/>VIEW_DETAIL/API_SYNC)" --> WriteGeneral[Tulis Log Audit & Eksekusi Transaksi]
        
        WriteSync --> GatewayStatus{Penulisan Log<br/>Berhasil?}
        GatewayStatus -- "Tidak (Fail-Closed)" --> AbortDoc[Batalkan Penerbitan Pre-Signed URL]
        GatewayStatus -- "Ya" --> GenURL[Terbitkan Pre-Signed URL<br/>Berumur Pendek]
        
        AbortDoc --> ErrOut
        GenURL --> DocOut
        WriteGeneral --> DocOut
    end

    subgraph Lane3 [Basis Data Audit Log - Immutable]
        WriteSync -.-> DBInsert[(INSERT ke Tabel Audit_Log<br/>Hak Akses: INSERT & SELECT Only)]
        WriteGeneral -.-> DBInsert
        DBInsert --> BlockMod{Upaya UPDATE /<br/>DELETE Log?}
        BlockMod -- "Ya" --> RejectDB[Tolak Operasi di Tingkat DB & UI]
    end

    subgraph Lane4 [Auditor / Admin]
        ViewUI[Buka Halaman Log Audit UI-08] --> FetchLog[Tampilkan Tabel Log Read-Only]
        DBInsert -.-> FetchLog
        FetchLog --> End((Selesai))
    end
```

---

### 2. Deskripsi Elemen Proses BPMN

| No | Jenis Elemen BPMN | Nama Aktivitas / Event | Swimlane | Deskripsi & Aturan Eksekusi |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Start Event** | Pemicu Aksi Data Pribadi | Pengguna / Klien API | Aktor internal (Admin/Petugas) atau klien API eksternal melakukan operasi terhadap data pribadi calon penerima manfaat. |
| 2 | **Exclusive Gateway** | Evaluasi Jenis Aksi | Sistem Aplikasi | Sistem membedakan apakah permintaan berupa pembukaan dokumen lampiran sensitif (`VIEW_DOC`) atau operasi data lainnya (`CREATE`, `UPDATE`, `VIEW_DETAIL`, `API_SYNC`). |
| 3 | **Service Task** | Penulisan Log Sinkron (`VIEW_DOC`) | Sistem Aplikasi | Sistem mengirimkan perintah `INSERT` log audit berisi Timestamp WIB, Aktor, No. Registrasi, Jenis Aksi, dan Alamat IP sebelum memberikan akses berkas. |
| 4 | **Exclusive Gateway** | Validasi Status Penulisan Log (*Fail-Closed*) | Sistem Aplikasi | Mengecek keberhasilan penyimpanan ke basis data audit. Jika gagal (timeout/error DB), proses langsung diarahkan ke pembatalan akses. |
| 5 | **Error / End Event** | Pembatalan Akses (*Fail-Closed*) | Sistem Aplikasi | Sistem memblokir penerbitan *pre-signed URL* dan mengembalikan pesan galat kepada pengguna agar tidak terjadi akses tanpa bukti audit. |
| 6 | **Data Store Task** | Penyimpanan *Append-Only* | Basis Data Audit | Data masuk secara permanen. Skema basis data menolak segala perintah `UPDATE` atau `DELETE` untuk menjamin sifat *immutable*. |
| 7 | **User Task** | Pemantauan Log Audit (`UI-08`) | Auditor / Admin | Pengguna berwenang meninjau daftar aktivitas dalam format tabel *read-only* tanpa tombol ubah maupun hapus. |