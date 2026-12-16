# TS-K8-021 Test Scenario Layanan data untuk Kelompok 9 dan Kelompok 12 (FR-K8-021)

Status: DRAF. Di SRS v2.0 bernama TS-VKPM-12 (FR-VKPM-12). Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-K8-021-01 | Benar (Right) | Rekap per asnaf dan wilayah dipanggil dengan kredensial Kelompok 12 | Jumlah sesuai data; tanpa identitas; waktu pembaruan ada | | Belum diuji |
| TS-K8-021-02 | Benar (Right) | Status penerima dipanggil dengan kredensial Kelompok 9 | Status, tanggal keputusan, dan masa berlaku sesuai | | Belum diuji |
| TS-K8-021-03 | Batas (Boundary) | Periode tanggal akhir sebelum awal | Respons 400 | | Belum diuji |
| TS-K8-021-04 | Batas (Boundary) | Kredensial salah atau kedaluwarsa | Respons 401 atau 403 | | Belum diuji |
| TS-K8-021-05 | Batas (Boundary) | Kode wilayah tidak dikenal | Respons 400 | | Belum diuji |
| TS-K8-021-06 | Silang (Cross-check) | Jumlah rekap API dibandingkan rekap layar FR-K8-019 | Sama untuk filter dan periode yang sama | | Belum diuji |
| TS-K8-021-07 | Silang (Cross-check) | Respons status dibandingkan keputusan terkini penerima | Status dan masa berlaku sama | | Belum diuji |
