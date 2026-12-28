# Dokumentasi Functional Requirement: BMT Connect (FR-PM-06 & FR-PM-07)

Paket arsip ini berisi dokumen spesifikasi lengkap yang telah disusun dan dikelompokkan berdasarkan modul fitur pada **Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ)** — versi 2.0.

## Struktur Folder

```text
BMT-Connect-Dokumentasi-FR-PM-06-dan-07/
├── README.md
├── FR-PM-06_Log-Audit-Akses-Data-Pribadi/
│   ├── 01_FR-PM-06_Functional-Requirement.md
│   ├── 02_US-PM-06_User-Stories-dan-Acceptance-Criteria.md
│   ├── 03_BPMN-PM-06_Diagram-Alur-Proses.md
│   └── 04_Validasi-PM-06_Spesifikasi-Field-dan-Validasi.md
└── FR-PM-07_REST-API-Lintas-Subsistem/
    ├── 01_FR-PM-07_Functional-Requirement.md
    ├── 02_US-PM-07_User-Stories-dan-Acceptance-Criteria.md
    ├── 03_BPMN-PM-07_Diagram-Alur-Proses.md
    └── 04_Validasi-PM-07_Spesifikasi-Field-dan-Validasi.md
```

## Ringkasan Modul

### 1. FR-PM-06: Pencatatan Log Audit Akses Data Pribadi (Immutable & Fail-Closed)
* **Referensi:** SRS-REQ-06 / NFR-S3 · Mockup UI-08 · Skenario Uji TS-PM-06
* **Daftar Dokumen:**
  1. `01_FR-PM-06_Functional-Requirement.md` — Spesifikasi kebutuhan fungsional utama (berasal dari `FR-PM-06.md`).
  2. `02_US-PM-06_User-Stories-dan-Acceptance-Criteria.md` — 3 User Stories dan Acceptance Criteria (berasal dari `user stories-06.md`).
  3. `03_BPMN-PM-06_Diagram-Alur-Proses.md` — Diagram alur BPMN (Mermaid) & deskripsi elemen (berasal dari `BPMN-06.md`).
  4. `04_Validasi-PM-06_Spesifikasi-Field-dan-Validasi.md` — Struktur field log audit & matriks validasi (berasal dari `field dan validasi-06.md`).

### 2. FR-PM-07: Antarmuka Pertukaran Data REST API Lintas Subsistem
* **Referensi:** SRS-REQ-07 / BRS-05 · Non-UI (API) · Skenario Uji TS-PM-07
* **Daftar Dokumen:**
  1. `01_FR-PM-07_Functional-Requirement.md` — Spesifikasi kebutuhan fungsional utama & kontrak endpoint (berasal dari `fr-07.md`).
  2. `02_US-PM-07_User-Stories-dan-Acceptance-Criteria.md` — 3 User Stories dan Acceptance Criteria (berasal dari `user stories-07.md`).
  3. `03_BPMN-PM-07_Diagram-Alur-Proses.md` — Diagram alur BPMN (Mermaid) & deskripsi elemen (berasal dari `bpmn-07.md`).
  4. `04_Validasi-PM-07_Spesifikasi-Field-dan-Validasi.md` — Spesifikasi header, payload, & matriks validasi API (berasal dari `field dan validasi-07.md`).

## Lampiran UI Mockup (06 & 07)
- `FR-PM-06_Log-Audit-Akses-Data-Pribadi/UI-Mockup/UI_08_Log_Audit_Akses.png`
- `FR-PM-07_REST-API-Lintas-Subsistem/UI-Mockup/UI_06_Daftar_Pemohon.png`
- `FR-PM-07_REST-API-Lintas-Subsistem/UI-Mockup/UI_07_Rekap_Pendataan.png`
