# TS-VKPM-03 Test Scenario Pencatatan hasil survei tanpa koneksi dan sinkronisasi (FR-VKPM-03)

Status: DRAF. Dasar: acceptance criteria dan test scenario ringkas di SRS 3.2.2. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-VKPM-03-01 | Benar (Right) | Mencatat hasil survei saat tanpa koneksi | Tersimpan di perangkat dan "Menunggu dikirim" | | Belum diuji |
| TS-VKPM-03-02 | Benar (Right) | Koneksi pulih | Terkirim otomatis dan satu kali | | Belum diuji |
| TS-VKPM-03-03 | Kebalikan (Inverse) | Hasil terkirim lalu dibuka dari server | Sama dengan yang dicatat di perangkat | | Belum diuji |
| TS-VKPM-03-04 | Batas (Boundary) | Koneksi putus saat mengirim | Hasil tetap di perangkat dan dicoba lagi | | Belum diuji |
| TS-VKPM-03-05 | Batas (Boundary) | Pengiriman ganda | Server menolak catatan ganda | | Belum diuji |
| TS-VKPM-03-06 | Batas (Boundary) | Tiga hasil dan 15 foto menunggu | Seluruhnya terkirim tanpa ada yang hilang | | Belum diuji |
| TS-VKPM-03-07 | Silang (Cross-check) | Jumlah hasil di perangkat dibandingkan jumlah di server setelah sinkron | Sama | | Belum diuji |
