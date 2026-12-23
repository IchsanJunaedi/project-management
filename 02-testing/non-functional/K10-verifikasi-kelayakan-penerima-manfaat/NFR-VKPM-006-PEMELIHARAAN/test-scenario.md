# Test Scenario NFR-VKPM-006-PEMELIHARAAN

Status: DRAF. Data uji memakai data sintetis.

## NFR-M1: Kebijakan Diubah Tanpa Ubah Kode

**Kriteria lulus:** Perubahan kriteria, lama berlaku (1-60 bulan), dan peringatan (0-180 hari) tanpa deploy ulang.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-M1-01 | Positif | Login pihak berwenang | Terbitkan kriteria baru dan ubah masa berlaku | Berlaku tanpa deploy ulang | | Belum diuji |

## NFR-M2: Dokumentasi Instalasi dan Kontrak API

**Kriteria lulus:** Anggota baru dapat menjalankan aplikasi dari README; seluruh endpoint tercantum di dokumen OpenAPI berversi.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-M2-01 | Positif | Komputer bersih, anggota baru | Pasang aplikasi hanya dari README; cocokkan endpoint dengan OpenAPI | Aplikasi jalan; semua endpoint tercantum | | Belum diuji |

## NFR-M3: Logging dan Health Check

**Kriteria lulus:** Tersedia endpoint health check; galat sinkronisasi dan panggilan API tercatat; log tidak memuat data pribadi atau kredensial.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-M3-01 | Positif | Aplikasi berjalan | Panggil health check; picu galat sinkronisasi; periksa log | Health check sehat; galat tercatat; tanpa data pribadi atau kredensial | | Belum diuji |

## NFR-M4: Uji Otomatis Aturan Bisnis

**Kriteria lulus:** Aturan hak akses, atomisitas, masa berlaku, dan sinkronisasi punya uji otomatis; cakupan modul aturan bisnis >= 80%.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-M4-01 | Positif | Pipeline uji tersedia | Jalankan seluruh uji otomatis dengan laporan cakupan | Semua lulus; cakupan modul aturan bisnis >= 80% | | Belum diuji |
