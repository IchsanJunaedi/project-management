# TS-PPTD-005 Test Scenario Pengelolaan data penyaluran dana (FR-PPTD-005)

Status: DRAF. Dasar: acceptance criteria pada `user-story.md`. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-PPTD-005-01 | Benar (Right) | Menyimpan penyaluran dengan data valid | Tersimpan dan terhubung ke program | | Belum diuji |
| TS-PPTD-005-02 | Batas (Boundary) | Nominal sama dengan saldo tersedia | Diterima | | Belum diuji |
| TS-PPTD-005-03 | Batas (Boundary) | Nominal melebihi saldo tersedia sebesar 1 | Ditolak sesuai kebijakan | | Belum diuji |
| TS-PPTD-005-04 | Benar (Right) | Menyimpan tanpa bukti atau tanpa program | Ditolak | | Belum diuji |
| TS-PPTD-005-05 | Silang (Cross-check) | Total tersalur per program dibandingkan dengan jumlah penyaluran terverifikasi pada program tersebut | Sama | | Belum diuji |
