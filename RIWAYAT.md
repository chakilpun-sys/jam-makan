# RIWAYAT.md — Jam Makan

Dokumen ini menjadi sumber kebenaran untuk keputusan, perubahan, status, dan pekerjaan berikutnya dalam pengembangan Jam Makan.

## 1. Tujuan proyek

Jam Makan adalah aplikasi sederhana untuk mendampingi anak membangun kebiasaan makan yang lebih mandiri. Aplikasi berangkat dari pengamatan bahwa anak dapat menahan makanan di mulut (ngemut) cukup lama dan cenderung mau makan ketika menonton TV atau bermain HP.

Prinsip utama:
- Membantu anak memahami aturan makan dan membangun kebiasaan makan yang lebih teratur.
- Mekanisme batas waktu suapan, bintang, kelulusan sesi, dan hadiah layar saat ini merupakan keputusan orang tua berdasarkan pengalaman sebelum aplikasi dibuat.
- Tujuan utama mekanisme saat ini adalah membatasi penggunaan HP/TV yang sebelumnya sulit dihentikan anak, sampai anak terbiasa dengan aturan.
- Mekanisme tersebut dipertahankan; evaluasi ulang mungkin dilakukan di masa depan setelah anak terbiasa, berdasarkan keputusan orang tua.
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
- Sistem bintang, batas waktu suapan, konsekuensi kelulusan, dan hadiah layar yang telah disepakati orang tua. Pertahankan sampai orang tua memutuskan evaluasi ulang.
- Batas penyimpanan dan kebijakan pemangkasan riwayat.
- Perilaku yang diharapkan ketika penyimpanan perangkat gagal.

## 6. Status dan pekerjaan berikutnya

**Status terbaru:** rancangan pondasi teknis telah disetujui pemilik dan implementasi awal sudah dilakukan pada branch `kerja/pondasi-awal`. Belum ada perubahan pada `main`. Pemeriksaan yang dilakukan sejauh ini bersifat statis; belum ada uji runtime di HP/browser.

Urutan kerja:
1. Pondasi: validasi dan penyimpanan lokal, efisiensi penyimpanan sesi aktif, serta cache PWA berversi. Selesaikan pemeriksaan dan uji perangkat sebelum dianggap tuntas.
2. Dinding: bahas dan putuskan perilaku bintang, timer suapan, serta hadiah layar bersama pemilik sebelum implementasi.
3. Atap: setelah pondasi dan perilaku inti stabil, pertimbangkan perbaikan pengalaman pengguna, statistik, dan kompatibilitas.

**Langkah berikutnya:** lanjutkan verifikasi pondasi di browser/HP, terutama pemulihan sesi, kegagalan localStorage, dan pembaruan PWA saat offline. Jangan gabungkan ke `main` sebelum hasil uji diperiksa dan disetujui pemilik.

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


### 2026-12-20 — Implementasi pondasi teknis (branch kerja)
- Pemilik menyetujui rancangan perbaikan pondasi teknis sebelum perubahan kode.
- `index.html`: menambahkan validasi bentuk data konfigurasi, riwayat, sesi aktif, dan hadiah; nilai konfigurasi dibatasi pada rentang yang didukung aplikasi.
- `index.html`: kegagalan baca/tulis penyimpanan dicatat ke console; kegagalan tulis memunculkan peringatan kepada pengguna.
- `index.html`: menghapus penulisan `jm-active` dari fungsi render/tick 200 ms. Sesi disimpan pada perubahan penting, setiap 2 detik, saat dokumen masuk latar belakang, dan pada `pagehide`.
- `sw.js`: menggunakan cache baru `jam-makan-v2`. Precache harus lengkap sebelum worker memanggil `skipWaiting()`; bila instalasi gagal, cache versi baru dihapus dan worker baru gagal dipasang. Cache lama hanya dibersihkan pada tahap aktivasi worker baru.
- Pemeriksaan statis: sintaks JavaScript `index.html` dan `sw.js` lulus melalui parser V8; pemeriksaan helper menerima data valid dan menolak contoh data rusak; pemeriksaan memastikan fungsi render cepat tidak lagi menulis ke localStorage; `main` tetap pada blob baseline.
- Batas pengujian: belum ada runtime test pada HP/browser, simulasi kuota localStorage, atau uji pembaruan/offline PWA. Jangan menyatakan pondasi selesai sebelum pengujian tersebut dilakukan.
- Catatan pemeliharaan: setiap rilis yang mengubah aset/service worker harus menaikkan konstanta cache `C` agar instalasi baru tidak menulis ke cache yang masih digunakan worker aktif.
- Commit implementasi saat ini: `index.html` commit `820eb9bad71cb3d810b6ec0f020b0435380ad3ae`; `sw.js` commit `96d36f04442bdbbc3e2c4add5648decd51d13064`.
- Tidak ada merge atau perubahan ke `main`.

### 2026-12-20 — Pengujian otomatis lanjutan (branch kerja)
- Berkas terbaru diambil langsung dari GitHub cabang `kerja/pondasi-awal`; SHA `index.html` tetap `8a06dac64c1879a27f1a3fe194876d4e26e95a1e` dan SHA `sw.js` tetap `739aa8746238150b63320d980bf2f5caf536bb85`.
- Uji parser JavaScript: skrip pada `index.html` dan `sw.js` berhasil diparse.
- Uji helper data: data riwayat valid diterima; riwayat tidak valid ditolak; sesi valid diterima; fase sesi tidak dikenal ditolak; durasi suapan negatif ditolak; batas konfigurasi diuji.
- Uji kegagalan penyimpanan: jalur baca/tulis yang melempar error dapat ditangani tanpa exception tak tertangani pada harness; peringatan penyimpanan menggunakan mekanisme satu kali tampil.
- Uji simulasi service worker: instalasi berhasil menyimpan 8 aset ke cache `jam-makan-v2` lalu memanggil `skipWaiting()`; ketika satu aset gagal diambil, instalasi ditolak dan cache versi baru dibersihkan.
- Verifikasi pembanding: SHA `index.html` pada `main` masih sama dengan baseline `ac48bf1d78ab565194db1d7ee31fb68d1ed38e86`.
- Batas: ini pengujian otomatis terisolasi dengan mock, bukan uji browser/HP sungguhan. Integrasi DOM, perilaku timer ketika aplikasi benar-benar masuk latar belakang, kuota localStorage browser, dan pembaruan/offline PWA di perangkat belum diverifikasi. Tidak ada merge ke `main`.


### 2026-12-20 — Penegasan keputusan orang tua untuk mekanisme inti
- Pemilik menegaskan bahwa sistem batas waktu suapan, bintang, kelulusan sesi, dan hadiah layar adalah keputusan orang tua berdasarkan rangkaian pengalaman sebelum aplikasi dibuat.
- Tujuan langsungnya adalah membantu anak memahami aturan dan menjaga penggunaan HP/TV yang sebelumnya sulit dibatasi.
- Mekanisme tetap dipertahankan selama masa pembiasaan. Evaluasi ulang mungkin diperlukan di masa depan, tetapi hanya berdasarkan keputusan orang tua.
- Tidak ada perubahan kode perilaku inti pada tahap ini.


### 2026-12-20 — Aturan hadiah tidak melewati hari
- Pemilik menegaskan hadiah dapat diakumulasi maksimal dua jatah, tetapi seluruh sisa hadiah harus hangus saat tanggal berganti agar tidak menjadi celah memperpanjang waktu layar.
- Pemberian hadiah mempertimbangkan waktu dan situasi. Jika mendekati jam tidur, orang tua dapat mengganti hadiah layar dengan bentuk kompensasi lain; keputusan ini berada pada orang tua dan tidak dipaksakan menjadi fitur otomatis.
- `index.html`: fungsi `rwDay()` kini mengosongkan `bank`, `cur`, `endAt`, dan `warned` ketika tanggal berubah. Timer hadiah yang masih berjalan tidak lagi terbawa ke hari berikutnya di dalam aplikasi.
- `sw.js`: nama cache dinaikkan menjadi `jam-makan-v3` agar perangkat mengambil `index.html` versi baru.
- Verifikasi: skrip utama berhasil diparse oleh V8; uji terisolasi fungsi pergantian hari memastikan saldo bank/jeda/timer dihapus dan status peringatan direset. Ini bukan pengujian browser/HP langsung.
- Commit kode: `75eb40336495f88d3a18af6e90b874d02ca687e0`.


### 2026-12-20 — Perangkat sasaran dan integrasi Pintasan iPhone
- Pemilik menetapkan iPhone 11 milik anak sebagai perangkat sasaran utama. Penyesuaian antarmuka, kompatibilitas, dan pengujian harus mengutamakan Safari/iOS pada iPhone 11.
- Integrasi Pintasan iOS yang sudah ada wajib dipertahankan. Saat hadiah mulai dijalankan dari aplikasi, fungsi `callShortcut()` memanggil Pintasan bernama `Timer Hadiah` melalui URL `shortcuts://run-shortcut` dengan durasi sebagai input.
- Fitur ini bukan pekerjaan baru untuk dibuat ulang. Tahap berikutnya adalah memastikan alur tombol hadiah dan timer eksternal tersebut tetap berfungsi pada iPhone 11, termasuk izin/konfirmasi iOS dan perilaku saat aplikasi berpindah ke latar belakang.
- Jangan menganggap pengujian Android atau desktop mewakili hasil pada perangkat sasaran. Belum ada pengujian langsung pada iPhone 11 yang tercatat.


### 2026-12-20 — Audit kompatibilitas iPhone 11: timer hadiah
- Pemeriksaan kode main: tombol Mulai/Lanjut memulai timer internal lalu memanggil Pintasan Timer Hadiah melalui URL scheme resmi Shortcuts dengan durasi sebagai input.
- Pola URL yang digunakan sesuai format resmi Apple: shortcuts://run-shortcut?name=...&input=text&text=...
- Temuan untuk keputusan pemilik: tombol Jeda saat ini hanya menyimpan sisa waktu dan menghentikan timer internal (rwPause()); tidak ada pemanggilan Pintasan untuk menghentikan atau menjeda timer eksternal. Karena itu, perilaku kedua timer saat jeda perlu dipastikan sebelum perubahan.
- Pertimbangan iOS: aplikasi web dapat ditangguhkan saat di latar belakang. Pengujian timer harus mencakup keluar-masuk aplikasi, penguncian layar, dan pemulihan setelah aplikasi dibuka kembali.
- Belum ada perubahan kode pada audit ini. Belum diuji langsung pada iPhone 11.


### 2026-12-20 — Keputusan perilaku Jeda dan timer Pintasan hadiah
- Pemilik menetapkan timer aplikasi sebagai pencatat resmi sisa jatah hadiah. Timer internal dihitung dari waktu akhir (endAt), tidak mengandalkan aplikasi tetap aktif di layar.
- Saat tombol Jeda ditekan, timer internal dihentikan dan sisa jatah disimpan. Timer Pintasan pertama yang sudah berjalan sengaja dibiarkan terus berjalan; bunyi/notifikasi dari timer pertama saat jeda dianggap pengingat yang tidak mengubah hitungan hadiah aplikasi.
- Saat tombol Lanjut ditekan, aplikasi melanjutkan hitungan internal berdasarkan sisa jatah dan memanggil kembali Pintasan Timer Hadiah dengan durasi sisa tersebut. Timer Pintasan lanjutan menjadi pengingat berikutnya.
- Tidak perlu membuat perintah pembatalan/penghentian untuk timer Pintasan pertama. Perilaku ini adalah keputusan sadar orang tua untuk mengatasi keterbatasan aplikasi web iPhone saat di latar belakang dan kebutuhan memakai HP yang sama.
- Kode saat ini sudah sesuai dengan alur dasar tersebut: rwPause() menyimpan sisa waktu internal tanpa memanggil Pintasan; rwStart() memulai kembali dari sisa waktu dan memanggil Pintasan. Belum ada perubahan kode.
- Pengujian langsung pada iPhone 11 tetap diperlukan untuk memastikan notifikasi Pintasan berjalan saat layar terkunci/aplikasi di latar belakang.


### 2026-12-20 — Perubahan keputusan: timer iPhone dibatalkan saat Jeda
- Pemilik mengubah keputusan sebelumnya: timer Pintasan pertama tidak lagi dibiarkan berjalan ketika hadiah dijeda. Tujuannya agar tidak ada timer pengingat yang tetap berjalan saat jatah hadiah resmi sedang berhenti.
- Pemeriksaan referensi tindakan Shortcuts menemukan tindakan Clock **Cancel Timer**, yang membatalkan timer paling awal/berikutnya yang sedang berjalan. Karena iPhone 11 ini belum digunakan untuk timer lain, risiko membatalkan timer yang keliru dinilai rendah. Tindakan ini tersedia di iOS 17 dan lebih baru.
- `index.html`: menambahkan `cancelShortcut()` untuk menjalankan Pintasan bernama `Batalkan Timer Hadiah`; `rwPause()` memanggilnya setelah menyimpan sisa waktu hadiah. Jika integrasi Pintasan dinonaktifkan di pengaturan, pembatalan juga tidak dipanggil.
- Alur Lanjut tidak berubah: timer internal dimulai dari sisa jatah, lalu Pintasan `Timer Hadiah` dijalankan kembali dengan durasi sisa.
- Pemilik perlu membuat Pintasan iOS bernama tepat `Batalkan Timer Hadiah` dengan satu tindakan **Cancel Timer**. Tanpa Pintasan ini, timer internal tetap dijeda tetapi timer Jam iPhone tidak akan dibatalkan.
- `sw.js`: cache dinaikkan menjadi `jam-makan-v4` agar iPhone mengambil kode terbaru.
- Belum dilakukan uji langsung pada iPhone 11. Perlu uji: mulai hadiah, jeda, pastikan timer di aplikasi Jam hilang/berhenti; lanjutkan, pastikan timer baru berjalan sesuai sisa waktu.
- Commit kode: `index.html` `2a06cff8f0446e4fdb65c099712d0e5af94b8624`; `sw.js` `87877a8b8b1e6bb19f10833dab969c4f0c78b921`.


### 2026-12-20 — Audit statis kesiapan iPhone 11 setelah perubahan timer jeda
- Audit membaca versi terbaru `main` secara langsung. SHA berkas saat audit: `index.html` `ef2aef9595f6d11f9c77f12e3968cb9311e6e5dc`, `sw.js` `ea3013dc336a8266fe7d138b1b61d863f5c8bd31`, `manifest.json` `af9c696a02655d70fe28e7be3929299cc992fd14`.
- Integrasi timer: `rwPause()` menyimpan sisa jatah dan memanggil Shortcut `Batalkan Timer Hadiah`; `rwStart()` memulai timer internal dari sisa jatah dan memanggil Shortcut `Timer Hadiah`. Keduanya hanya memanggil Shortcut bila opsi integrasi Pintasan aktif (`cfg.sc`). Kode sesuai keputusan terbaru pemilik.
- Pemulihan sesi makan: sesi disimpan berkala setiap 2 detik ketika terlihat, saat `visibilitychange` ke latar belakang, dan pada `pagehide`. Jika aplikasi dibuka kembali saat fase mengunyah masih aktif, sesi dipulihkan dalam keadaan jeda dan waktu dihitung sampai checkpoint terakhir. Jika event penutupan tidak sempat berjalan, selisih maksimum normal dari checkpoint berkala sekitar 2 detik; perlu konfirmasi pada iPhone.
- Timer hadiah memakai timestamp akhir (`endAt`), sehingga hitungan resmi tidak bergantung pada interval JavaScript terus aktif. `rwCheck()` dipanggil kembali saat aplikasi terlihat dan memeriksa kedaluwarsa setelah kembali dari latar belakang.
- PWA: service worker memakai cache `jam-makan-v4`, mengunduh aset baru sebelum aktivasi, membersihkan cache versi lama setelah aktivasi, dan menyajikan cache ketika tersedia. Pemeriksaan daftar repository memastikan seluruh 8 jalur precache (`./`, `index.html`, `manifest.json`, dua ikon, dan tiga font) tersedia pada `main`.
- Antarmuka iOS: viewport memakai `viewport-fit=cover`, metadata Apple web app, pengaturan safe-area, dan fallback rotasi CSS ke lanskap. Manifest meminta `fullscreen` dan `landscape`; penerapan nyata tetap bergantung pada Safari/iOS dan harus diuji di iPhone 11.
- Fitur yang masih bergantung pada runtime iOS: pemanggilan URL scheme `shortcuts://`, Shortcut pembatal timer yang dibuat pengguna, izin/konfirmasi iOS, Wake Lock, Speech Synthesis, audio Web Audio, rotasi layar, safe-area, dan pemulihan setelah aplikasi benar-benar ditutup. Pemeriksaan source code tidak dapat membuktikan semua ini berjalan di perangkat.
- Tidak ditemukan alasan kuat untuk mengubah mekanisme makan, bintang, atau hadiah berdasarkan audit statis ini. Tidak ada perubahan pada `index.html`, `sw.js`, atau `manifest.json` dalam tahap audit.
- Status: audit statis selesai; belum ada uji runtime pada Safari/PWA iPhone 11. Pengujian gabungan seluruh alur Jam Makan dan Shortcut tetap menjadi gerbang verifikasi berikutnya.

### 2026-12-20 — Pemolesan animasi bintang (tahap visual 1)
- Pemilik menyetujui pemolesan animasi dan efek suara yang sudah ada; seluruh aturan makan, perhitungan bintang, hadiah, tata letak, tema, dan font tetap dipertahankan.
- Perubahan pertama dipusatkan pada indikator bintang di layar makan: ketika bintang berkurang, bintang yang terdampak membesar sebentar, berubah warna, lalu menjadi abu-abu. Jika tindakan TELAN dibatalkan dan bintang kembali, bintang tersebut muncul dengan animasi pulih singkat.
- Animasi hanya dipicu ketika jumlah bintang berubah, bukan setiap pembaruan timer 200 ms. Ini menghindari animasi berulang dan pekerjaan DOM yang tidak perlu.
- Tidak mengubah nilai atau aturan bintang; hanya presentasi visual.
- Pemeriksaan JavaScript: blok script berhasil dikompilasi tanpa kesalahan sintaks setelah perubahan. Belum diuji di Safari/PWA atau iPhone 11.
- Service worker dinaikkan ke cache `jam-makan-v5` agar perangkat mengambil aset HTML terbaru.
- Commit `index.html`: 92bf383765d85152193f0d93b47cd87bed2370fd.
- Commit `sw.js`: 917a8e93062a4ab99a0baa061d8f9c27131ff665.
- Tahap berikutnya: poles respons animasi karakter ayam, tombol SUAP/TELAN, sendok, dan transisi pembuka; setelah tahap visual diuji, lanjutkan pembenahan efek suara.



### 2026-12-20 — Pemolesan tampilan saat hadiah berakhir (tahap visual 2)
- Pemilik meminta tampilan ketika durasi hadiah habis dibuat lebih ramah untuk anak, bersamaan dengan kelanjutan pemolesan animasi.
- Dialog generik saat hadiah berakhir kini memakai tampilan khusus: latar biru lembut, panel krem berbingkai kuning, karakter anak ayam dengan gerakan ringan, teks yang lebih bersahabat, dan tombol konfirmasi yang lebih jelas.
- Pesan membedakan kondisi ketika masih ada saldo hadiah untuk kesempatan berikutnya dan ketika seluruh hadiah sudah habis. Tidak mengubah saldo, batas akumulasi, timer, aturan hadiah, atau keputusan orang tua.
- Dialog umum lain tetap menggunakan tampilan semula; penanda gaya khusus dibersihkan ketika dialog ditutup atau dialog lain dibuka.
- Service worker dinaikkan ke `jam-makan-v6` agar perangkat mengambil HTML terbaru.
- Pemeriksaan sintaks JavaScript: blok script utama berhasil dikompilasi setelah perubahan. Belum diuji secara visual di Safari/PWA atau iPhone 11.


### 2026-12-20 — Pemolesan animasi karakter, tombol, dan sendok (tahap visual 3)
- Melanjutkan pemolesan visual yang telah disetujui pemilik tanpa menambah fitur atau mengubah mekanisme makan.
- Respons tombol dibuat lebih halus saat disentuh; tombol SUAP/TELAN juga mendapat transisi warna dan tekanan yang lebih jelas.
- Gerakan kepala anak ayam saat mengunyah dibuat lebih lembut dan teratur; gerakan melompat serta kepakan sayap saat berhasil menelan dibuat lebih hidup tetapi tetap singkat.
- Sendok baru mendapat gerakan muncul dengan sedikit putaran dan pantulan. Animasi tetap dipicu hanya ketika jumlah suapan bertambah.
- Animasi bintang, pembukaan tudung saji, ukuran, font, tema, tata letak, dan perilaku timer tidak diubah pada tahap ini.
- Pemeriksaan sintaks JavaScript: blok script utama berhasil dikompilasi. Belum ada uji visual runtime di Safari/PWA atau iPhone 11.
- Service worker dinaikkan ke `jam-makan-v7`.


### 2026-12-20 — Rilis aplikasi v2.2 dan penanda versi di layar pembuka
- Pemilik menetapkan aturan rilis: setiap perubahan aplikasi yang diterbitkan harus menaikkan nomor versi aplikasi. Versi v2.1 dinaikkan menjadi v2.2 pada rilis ini.
- Layar pembuka kini menampilkan tulisan "Jam Makan v2.2" tepat di bawah ilustrasi tudung saji, sehingga versi terbaru dapat dikenali langsung dari ikon aplikasi tanpa membuka menu pengaturan.
- Nomor versi di halaman pengaturan juga disamakan menjadi v2.2.
- Cache service worker dinaikkan dari `jam-makan-v7` ke `jam-makan-v8` agar perangkat mengambil HTML terbaru. Nomor cache teknis tetap terpisah dari nomor versi aplikasi.
- Perubahan ini hanya menyentuh informasi versi dan penempatannya; mekanisme makan, hadiah, timer, tampilan lain, dan Pintasan iOS tidak diubah.
- Pemeriksaan statis penanda perubahan dilakukan sebelum penulisan. Belum ada uji visual langsung pada Safari/PWA iPhone 11.

## 2026-12-20 — Rilis v2.3: pemolesan dan penambahan efek suara
- Versi aplikasi dinaikkan dari v2.2 ke v2.3; label versi di bawah tudung saji dan pengaturan diperbarui.
- Sistem nada Web Audio diperhalus dengan envelope lebih lembut, volume puncak lebih rendah, dan karakter suara yang dibedakan.
- Efek lama dipoles: buka aplikasi, tombol, peringatan, suapan terlambat, hasil berhasil/gagal, dan hadiah berakhir.
- Efek baru ditambahkan untuk bintang berkurang, bintang kembali, sendok bertambah, dan anak ayam bersorak. Pemicu hanya berjalan saat perubahan terkait terjadi, bukan setiap siklus timer.
- Tombol “Tes suara” kini mendemonstrasikan efek lama dan baru.
- Tidak ada perubahan pada aturan suapan, batas waktu, bintang, jatah hadiah, timer, atau pintasan iPhone.
- Service worker cache dinaikkan ke jam-makan-v9.
- Verifikasi: JavaScript inline lolos pemeriksaan sintaks sebelum commit; belum diuji langsung pada iPhone 11/Safari. Volume dan karakter suara masih perlu didengar di perangkat.


## 2026-12-20 — Rilis v2.4: efek suara non-melodis
- Versi aplikasi dinaikkan dari v2.3 ke v2.4; label layar pembuka dan pengaturan diperbarui.
- Pemilik menilai demo suara v2.3 terdengar seperti alunan nada/ringtone lama. Sistem suara dirancang ulang menjadi efek pendek berbasis perubahan frekuensi: bunyi pop, klik, kilau, jatuh, pulih, peringatan, dan penanda hasil.
- Efek dibuat lebih singkat dan tidak membentuk rangkaian melodi; volume utama diturunkan agar tidak terlalu keras.
- Tombol Tes suara mendemonstrasikan seluruh kategori efek secara berurutan dengan jeda singkat.
- Pemicu suara dan aturan makan/bintang/hadiah tetap sama; tidak ada perubahan animasi atau perilaku aplikasi.
- Service worker cache dinaikkan dari jam-makan-v9 ke jam-makan-v10.
- Pemeriksaan sintaks JavaScript dan konsistensi label/cache dilakukan setelah perubahan. Belum ada uji audio runtime di iPhone 11/Safari; karakter suara dan volumenya perlu didengar kembali di perangkat.


## 2026-12-20 — Rilis v2.5: penggantian sistem suara dengan rekaman
- Versi aplikasi dinaikkan dari v2.4 ke v2.5; label layar pembuka dan pengaturan diperbarui.
- Sistem suara berbasis oscillator Web Audio dihapus seluruhnya. Efek kini diputar dari berkas WAV rekaman, bukan nada yang dibentuk saat aplikasi berjalan.
- Menambahkan sembilan potongan rekaman Kenney dari paket Impact Sounds dan RPG Audio. Catatan sumber, pemetaan berkas, dan lisensi CC0 1.0 disimpan di `audio/SOURCES.md`.
- Memetakan rekaman untuk pembukaan, sentuhan, peringatan, terlambat, hasil berhasil/gagal, bintang berkurang/kembali, sendok, sorakan anak ayam, dan hadiah berakhir. Pemicu peristiwa tidak berubah.
- Tombol Tes suara tetap mendemonstrasikan seluruh kategori, dengan jeda lebih panjang agar bunyi tidak saling bertumpuk.
- Service worker dinaikkan dari jam-makan-v10 ke jam-makan-v11 dan sembilan berkas audio dimasukkan ke precache agar tersedia saat offline.
- Tidak mengubah aturan makan, batas suapan, bintang, hadiah, timer, animasi, atau Pintasan iPhone.
- Pemeriksaan statis: sintaks JavaScript inline dan service worker, konsistensi versi/cache, serta keberadaan seluruh jalur aset diperiksa sebelum commit.
- Batas pengujian: belum diuji runtime di Safari/PWA iPhone 11. Kecocokan karakter suara dan volume tetap perlu didengar pada perangkat sasaran.


## 2026-12-20 — Rilis v2.6: mengembalikan efek suara asli
- Versi aplikasi dinaikkan dari v2.5 ke v2.6; label layar pembuka dan pengaturan diperbarui.
- Sistem suara rekaman WAV v2.5 dikembalikan ke sistem efek suara asli sebelum v2.3, menggunakan Web Audio API seperti versi v2.2.
- Efek tambahan untuk bintang, sendok, dan sorakan anak ayam dihentikan; animasinya tetap dipertahankan.
- Tombol Tes suara dikembalikan ke demonstrasi bunyi peringatan asli.
- Service worker dinaikkan ke jam-makan-v12 dan aset WAV tidak lagi dimasukkan ke precache.
- Tidak ada perubahan pada aturan makan, waktu suapan, animasi, bintang, hadiah, timer, atau pintasan iPhone.
- Verifikasi statis: sintaks JavaScript inline, sintaks service worker, label versi, dan referensi audio diperiksa. Pengujian suara tetap perlu dilakukan pada iPhone 11/Safari.
