# RIWAYAT.md — Jam Makan

Dokumen ini menjadi sumber kebenaran untuk keputusan, perubahan, status, dan pekerjaan berikutnya dalam pengembangan Jam Makan.

## 1. Tujuan proyek

Jam Makan adalah aplikasi sederhana untuk mendampingi anak membangun kebiasaan makan yang lebih mandiri. Aplikasi berangkat dari pengamatan bahwa anak dapat menahan makanan di mulut (ngemut) cukup lama dan cenderung mau makan ketika menonton TV atau bermain HP.

Prinsip utama:
- Membantu membangun kebiasaan makan, bukan memaksa anak menelan.
- Waktu suapan dan bintang bukan ukuran mutlak keberhasilan menelan.
- Sistem penghargaan tidak boleh mendorong anak terburu-buru atau mengabaikan kesiapan tubuhnya.
- Utamakan solusi sederhana, gratis, hemat kuota, dan mudah digunakan melalui HP.
- Keputusan produk berada pada pemilik proyek.

## 2. Aturan kerja

1. Diskusikan rencana dan dampaknya terlebih dahulu. Tidak ada perubahan tanpa persetujuan pemilik.
2. Kerjakan bertahap: pondasi, dinding, lalu atap.
3. Selesaikan dan uji satu tahap sebelum melanjutkan.
4. Gunakan dokumen ini untuk mencatat keputusan, perubahan, hasil pemeriksaan, status, dan pekerjaan berikutnya.
5. Jangan mengubah `main` secara langsung. Gunakan branch kerja, periksa versi terbaru, dan sediakan jalur pemulihan.
6. Pemilik bekerja melalui HP; perubahan harus disiapkan sebagai berkas utuh siap pakai bila diperlukan.
7. Jangan menganggap akses API, layanan, atau pengujian tersedia sebelum diverifikasi.
8. Laporkan hasil pengujian secara jujur. Pemeriksaan statis tidak boleh disebut sebagai pengujian runtime.

## 3. Baseline repository

Pemeriksaan awal pada 20 Desember 2026:
- Repository: `chakilpun-sys/jam-makan` (public).
- Branch utama: `main`.
- Commit dasar: `75fe9e76c81b79ac67de23035bdf041e8f727f11`.
- Commit dasar bertanggal 18 Desember 2026, dengan pesan: `v2.1: angka font Baloo 2 (4 tertutup), sendok kuning per 5 satu baris, sfx ayam senang/sedih, ayam sedih setelah suapan lewat batas`.
- Berkas utama: `index.html`, `manifest.json`, `sw.js`, aset font, dan ikon.
- README saat pemeriksaan hanya berisi judul repository.
- Belum ada `RIWAYAT.md` pada baseline yang diperiksa.

Branch kerja awal:
- Nama: `kerja/pondasi-awal`.
- Dibuat dari commit dasar di atas.
- Pembuatan branch telah diverifikasi; pada saat verifikasi, HEAD branch sama dengan commit dasar `main`.

## 4. Hasil audit awal

**Ruang lingkup:** pembacaan source code secara statis. Belum dilakukan pengujian langsung di perangkat atau browser. Temuan berikut adalah hal yang perlu diperiksa/ditangani, bukan bukti bahwa aplikasi telah gagal saat runtime.

### Pondasi teknis
- Pembacaan data `localStorage` menangani JSON yang gagal diparse, tetapi belum memvalidasi bentuk dan tipe data setelah parsing.
- Fungsi penyimpanan menelan error secara diam-diam; kegagalan penyimpanan berpotensi tidak terlihat oleh pengguna.
- Riwayat tersimpan tanpa batas yang jelas sehingga berpotensi memenuhi kuota penyimpanan.
- Sesi aktif disimpan dengan interval sekitar 200 ms; frekuensi penulisan dapat dikurangi dengan penyimpanan pada transisi atau interval yang lebih wajar.
- Service worker memakai nama cache tetap (`jam-makan`) dan proses instalasi memperbarui cache yang sama. Kegagalan precache sebagian berpotensi meninggalkan campuran aset lama dan baru.
- Aplikasi menggunakan PWA/offline dan penyimpanan lokal. Audit ini bukan audit keamanan atau privasi menyeluruh.

### Perilaku dan penghargaan
- Mekanisme bintang dan batas waktu suapan perlu ditinjau agar tidak membuat anak merasa harus menelan dengan cepat.
- Integrasi hadiah waktu layar perlu ditinjau karena tujuan kebiasaan makan mandiri juga mencakup pengurangan ketergantungan pada layar.
- Fungsi reset harian hadiah tampak mengatur saldo dan nilai saat ini, tetapi perlu pemeriksaan terhadap nilai `endAt` agar timer tidak terbawa melewati pergantian hari.
- Pemeriksaan hadiah setelah aplikasi lama berada di latar belakang perlu diuji, termasuk apakah waktu tetap dihitung dan pemberitahuan kedaluwarsa tetap benar.

### Batasan pemeriksaan
- Belum ada pengujian runtime pada HP atau browser.
- Belum ada pengujian lintas perangkat maupun pengujian offline setelah pembaruan.
- Belum ada perubahan kode yang dilakukan sebagai bagian dari audit awal ini.

## 5. Keputusan yang belum ditetapkan

Hal-hal berikut tidak boleh diubah sepihak:
- Apakah sistem bintang, batas waktu suapan, dan konsekuensinya akan diubah.
- Bagaimana hadiah waktu layar seharusnya bekerja dan hubungannya dengan tujuan mengurangi ketergantungan layar.
- Batas penyimpanan dan kebijakan pemangkasan riwayat.
- Perilaku yang diharapkan ketika penyimpanan perangkat gagal.

## 6. Status dan pekerjaan berikutnya

**Status saat dokumen dibuat:** pondasi dokumentasi dimulai. Branch kerja tersedia. Belum ada perubahan pada kode aplikasi.

Urutan kerja yang diusulkan:
1. Pondasi: sepakati rancangan perbaikan penyimpanan lokal, validasi data, frekuensi simpan, dan strategi cache PWA. Setelah disetujui, ubah satu bagian secara terukur dan uji.
2. Dinding: bahas dan putuskan perilaku bintang, timer suapan, serta hadiah layar bersama pemilik sebelum implementasi.
3. Atap: setelah pondasi dan perilaku inti stabil, pertimbangkan perbaikan pengalaman pengguna, statistik, dan kompatibilitas.

**Langkah berikutnya:** diskusikan rancangan teknis pondasi penyimpanan dan cache. Jangan mulai mengubah kode sebelum rancangan disetujui pemilik.

## 7. Log perubahan

### 2026-12-20
- Membuat branch kerja `kerja/pondasi-awal` dari baseline `main`.
- Menyiapkan dokumen awal `RIWAYAT.md` sebagai catatan baseline, hasil audit statis, aturan kerja, keputusan tertunda, dan urutan pekerjaan.
- Upaya pengiriman awal melalui integrasi GitHub ditolak (HTTP 403); pada saat itu dokumen masih tersimpan lokal.
- Tidak mengubah berkas aplikasi.

### 2026-12-20 — Percobaan ulang
- Izin repository diperiksa ulang dan `push` terbaca aktif.
- Branch `kerja/pondasi-awal` diverifikasi tersedia dan `RIWAYAT.md` belum ada di branch tersebut.
- Percobaan pengiriman ulang dokumen dilakukan setelah verifikasi ini.
