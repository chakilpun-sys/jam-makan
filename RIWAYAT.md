# RIWAYAT — Jam Makan

## 2026-12-24 — Versi 2.3: penguatan aturan hadiah (hasil audit menyeluruh)

- Dasar: `main` pada commit `ddb7431`. Semua butir disetujui pemilik sebelum dikerjakan.
- Hadiah butuh minimal 10 suapan. Kurang dari itu tetap tercatat, tanpa hadiah; dialog Selesai memberi tahu jumlahnya.
- Hanya makan pertama di tiap waktu (pagi, siang, sore) yang menentukan hadiah. Makan kedua di waktu yang sama tetap tercatat, tanpa hadiah.
- "Batal makan" saat bintang sudah habis tetap dicatat sebagai gagal. Kalau bintang masih ada, tetap dibuang tanpa catatan seperti sebelumnya.
- Makan yang lupa ditutup (lebih dari 2 jam tanpa tombol ditekan) ditutup otomatis: suapan yang sudah selesai dicatat, tanpa hadiah, dan suapan yang menggantung tidak dihitung.
- Tidak diubah atas keputusan pemilik: simpanan hadiah tetap maksimal 2 jatah dan hangus saat ganti hari; Pengaturan tetap tanpa kunci.
- Perbaikan kecil: ucapan gagal menjadi "Makan berikutnya coba lagi"; ukuran popup hadiah ikut layar yang diputar; gambar hadiah kosong diganti ayam murung dan kado putus-putus; kunci layar menyala tidak lagi terpasang dobel; nada diatur tetap terdengar saat iPhone senyap.
- Cache service worker: `jam-makan-v2.3-cache1`.
- Pemeriksaan: 32 skenario lulus di simulasi Chromium, termasuk data sesi dari v2.2 dan mode offline. Belum diuji pada Safari/PWA iPhone 11; suara saat senyap, layar tetap menyala, serta jeda/lanjut timer iPhone masih perlu dicek di perangkat.
- Pemulihan: kembalikan `index.html` dan `sw.js` ke commit `ddb7431`.

## 2026-12-20 — Pembersihan repositori GitHub

- Pemilik mengonfirmasi repositori uji `jam-makan-preview` telah dihapus.
- Cabang diagnosis `diagnosis/touch-ios` dan cabang kerja yang sudah digabung ke `main` telah dihapus oleh pemilik.
- Verifikasi daftar cabang repo utama melalui GitHub menunjukkan hanya cabang `main` yang tersisa.
- Repo utama `chakilpun-sys/jam-makan`, cabang `main`, riwayat commit, pull request, dan berkas riwayat ini dipertahankan.
- Repo lain, termasuk `tes`, tidak disentuh.
- Tidak ada perubahan pada kode aplikasi atau perilaku Jam Makan.

## 2026-12-20 — Perbaikan area sentuh tombol pembatalan (v2.2)

- Dasar perubahan: main sebelum perubahan, commit `a8eabf4ede3fd0ba2e478de603c3e21b15ef438f`.
- Gejala: pada iPhone, tombol Batal TELAN/Batal SUAP kadang tidak merespons; log diagnostik sebelumnya menunjukkan area timer menerima hit-test pada koordinat sentuhan yang dilaporkan.
- Perubahan terbatas pada CSS:
  - `#undo` diberi posisi dan lapisan sentuh eksplisit.
  - `#timeBox` menjadi konteks posisi.
  - `#time` tidak lagi menjadi target sentuhan.
- Tidak mengubah logika suapan, penghitung waktu, hadiah, suara, maupun mekanisme layar.
- Tidak membawa panel diagnostik dan tidak mengubah service worker dari repo pratinjau.
- Uji pratinjau oleh pemilik: tombol tidak macet pada pengujian yang dilaporkan. Penyebab teknis belum dipastikan; hasil ini merupakan validasi perilaku awal, bukan bukti uji menyeluruh.
- Status: sudah digabung ke `main` melalui PR #4. Deployment Pages tetap perlu diverifikasi pada perangkat pemilik.
- Pemulihan: kembali ke commit dasar `a8eabf4ede3fd0ba2e478de603c3e21b15ef438f` bila hasil uji cabang tidak sesuai.

## 2026-12-20 — Penguatan pondasi penyimpanan dan pemulihan (cabang kerja)

- Dasar: `main` pada commit `d45e970a2e33bfd41f79dc8acc63410354231ea4`.
- Perubahan dikerjakan pada cabang `foundation/storage-recovery` dan sudah digabung ke `main` melalui PR #5 pada 2026-12-20 (squash commit `f74641366e8b8241e333d92c4990c8504a606845`).
- Pengaturan dibaca dengan validasi tipe dan rentang; nilai yang rusak/tidak sesuai kembali ke nilai bawaan.
- Riwayat hanya menerima catatan dengan struktur dan angka yang valid; catatan rusak diabaikan dan data yang sudah tersimpan tidak dihapus berdasarkan umur.
- Data sesi aktif divalidasi sebelum pemulihan. Sesi yang sedang mengunyah saat aplikasi ditutup dipulihkan dalam keadaan jeda, dengan waktu dihitung sampai checkpoint terakhir.
- Data hadiah divalidasi sebelum dipakai.
- Penulisan sesi tidak lagi dilakukan pada setiap pembaruan tampilan 200 ms. Perubahan tombol disimpan langsung; checkpoint otomatis dilakukan tiap 5 detik serta saat halaman disembunyikan/ditutup.
- Kegagalan menyimpan riwayat sekarang diberi pemberitahuan; aplikasi tidak diam-diam menganggap catatan sudah tersimpan.
- Kebijakan retensi: riwayat lama tidak dihapus otomatis agar data pemilik tidak hilang. Bila penyimpanan perangkat mencapai batas, aplikasi memberi tahu kegagalan simpan; pengelolaan/penghapusan riwayat tetap melalui kontrol pemilik.
- Pemeriksaan sintaks JavaScript dan uji logika lokal lulus. Belum dilakukan uji pada iPhone/Safari; karena itu perilaku pada perangkat belum terverifikasi. Tidak ada perubahan tampilan, aturan suapan, bintang, hadiah, atau karakter.
- Pemulihan kode: bila ditemukan masalah, pulihkan `index.html` dari commit sebelum PR #5 atau buat commit perbaikan yang membalikkan perubahan terkait.

## 2026-12-20 — Jeda hadiah membatalkan timer iPhone

- Dasar perubahan: `main` setelah commit `391c68c41e6a3f010c5e0c89cf0f8bd41dd77b4a`.
- Saat tombol Jeda ditekan, aplikasi menyimpan sisa waktu dan menghentikan hitung mundur internal seperti sebelumnya, lalu memanggil Pintasan iPhone bernama `Batalkan Timer Hadiah`.
- Tombol Lanjut tetap memakai Pintasan `Timer Hadiah` dan mengirim sisa waktu yang tersimpan sebagai input baru.
- Perubahan kode hanya pada `index.html`; aturan hadiah dan tampilan tidak diubah.
- Status saat perubahan dibuat: kode sudah masuk langsung ke `main`. Pintasan `Batalkan Timer Hadiah` sudah dikonfirmasi pemilik tersedia di iPhone. Pengujian jeda/lanjut secara terpisah belum dicatat.
- Pemulihan: pulihkan `index.html` ke commit sebelum perubahan ini atau buat commit pembalik jika pengujian perangkat menunjukkan masalah.

## 2026-12-20 — Informasi versi di layar tudung saji

- Menambahkan informasi versi yang sama dengan Pengaturan ("Versi 2.2 · nama pintasan: Timer Hadiah") tepat di bawah ilustrasi tudung saji pada layar pembuka.
- Informasi versi di bagian paling bawah Pengaturan tetap dipertahankan.
- Tidak mengubah fungsi, aturan makan, hadiah, atau tampilan layar lain.
- Perubahan masuk langsung ke `main`. Verifikasi sumber dilakukan setelah commit; pada saat itu belum diuji pada iPhone/Safari.

## 2026-12-20 — Pembaruan cache aplikasi terpasang

- Gejala: label versi baru terlihat di Safari, tetapi belum terlihat saat aplikasi Jam Makan dibuka dari ikon layar utama iPhone.
- Penyebab yang ditangani: service worker memakai nama cache tetap dan pencarian cache global, sehingga aplikasi terpasang berpotensi tetap membaca aset dari cache lama.
- Service worker kini memakai cache bernama `jam-makan-v2`, hanya membaca cache aktif tersebut, dan menghapus cache lama dengan awalan `jam-makan` saat aktivasi versi baru.
- Tidak mengubah `index.html`, data localStorage, riwayat, pengaturan, aturan makan, atau hadiah.
- Status saat perubahan dibuat: perubahan masuk ke `main`; pembaruan aplikasi terpasang masih menunggu konfirmasi pemilik.
- Konfirmasi lanjutan pemilik pada 2026-12-20: label versi sudah terlihat pada aplikasi yang dibuka dari ikon layar utama.
- Pemulihan: pulihkan `sw.js` ke versi sebelumnya jika pembaruan service worker menimbulkan masalah; data aplikasi tidak disentuh oleh perubahan ini.

## 2026-12-20 — Verifikasi Timer Hadiah pada iPhone

- Pemilik mengonfirmasi Timer Hadiah berhasil berfungsi pada iPhone.
- Pemilik juga menambahkan tindakan/aksi ke Layar Utama setelah timer dipanggil; tindakan tambahan tersebut dikonfirmasi berfungsi.
- Status integrasi pemanggilan Timer Hadiah dan tindakan tambahan Layar Utama: berhasil diuji oleh pemilik pada perangkat.

## 2026-12-20 — Pengujian alur makan dan hadiah terpadu

- Pemilik mengonfirmasi pengujian alur makan dan hadiah telah dilakukan pada perangkat; jatah hadiah dari sesi makan dipakai langsung untuk menguji Timer Hadiah.
- Hasil yang dilaporkan: pengujian berjalan dan Timer Hadiah dapat digunakan.
- Label versi juga telah dikonfirmasi tampil pada aplikasi terpasang, bukan hanya di Safari.
- Catatan ini mencatat hasil uji yang dilaporkan pemilik. Pengujian jeda dan lanjut secara terpisah tidak dinyatakan selesai di sini.
- Tidak ada perubahan kode aplikasi pada pembaruan catatan ini.

## 2026-12-20 — Animasi dan popup hadiah bergambar
- Perubahan langsung pada `main`, sesuai persetujuan pemilik.
- Penyempurnaan animasi ayam saat diam/mengunyah/berhasil/kehilangan bintang, animasi bintang berkurang dan bertambah, respons tekan tombol SUAP/TELAN, kemunculan sendok, dan gerakan tudung saji.
- Efek suara tidak diubah.
- Popup hadiah kosong kini menggunakan ilustrasi anak ayam dan kotak hadiah kosong; popup waktu hadiah habis menggunakan ilustrasi anak ayam mengantuk dan layar TV bertanda silang. Keduanya memakai tombol Oke tanpa mengandalkan kalimat yang harus dibaca anak.
- Aturan hadiah, timer, jeda/lanjut, batas akumulasi, dan masa berlaku tidak diubah.
- Pemeriksaan: perubahan sumber tersimpan di GitHub `main`; belum diuji pada Safari/PWA iPhone 11. Belum menyatakan animasi atau popup terverifikasi di perangkat.
- Pemulihan: perubahan dapat dibatalkan dengan mengembalikan `index.html` dan `RIWAYAT.md` ke commit sebelum perubahan ini.

## 2026-12-20 — Menghapus petunjuk teks di bawah timer
- Menghapus tulisan petunjuk seperti “Yuk, suapan pertama”, “Kunyah sampai habis”, dan “Sedang jeda” beserta ruang tampilnya di bawah timer utama.
- Tombol Batal SUAP dan Batal TELAN tetap dipertahankan; suara narator tidak diubah.
- Tidak mengubah timer, aturan makan, tombol SUAP/TELAN, animasi, maupun tata letak lainnya.
- Perubahan diterapkan langsung ke main. Sumber `index.html` dan catatan riwayat diperbarui; belum diuji pada Safari/PWA iPhone 11.

## 2026-12-20 — Menyederhanakan label versi
- Label versi di bawah tudung saji dan di bagian paling bawah Pengaturan kini hanya menampilkan “Versi 2.2”.
- Keterangan nama pintasan di belakang label dihapus; tidak mengubah nama pintasan atau fungsi timer hadiah.
- Perubahan diterapkan langsung ke `main`. Belum diuji ulang pada Safari/PWA iPhone 11.

## 2026-12-20 — Memaksa pembaruan cache aplikasi terpasang
- Setelah label versi diubah, pemilik melaporkan aplikasi yang dibuka ulang beberapa kali masih menampilkan label lama.
- Pemeriksaan menemukan nama cache service worker masih tetap `jam-makan-v2`, sehingga perubahan aset tidak memicu cache baru.
- Nama cache dinaikkan menjadi `jam-makan-v3`. Saat service worker baru aktif, cache lama dengan awalan `jam-makan` akan dihapus sesuai mekanisme aktivasi yang sudah ada.
- Daftar aset, aturan hadiah, pengaturan, riwayat, dan data localStorage tidak diubah.
- Perubahan diterapkan langsung ke `main`; perlu menunggu Safari/iOS mengambil dan mengaktifkan service worker baru. Belum diverifikasi pada perangkat.
- Pemulihan: kembalikan `sw.js` ke versi sebelumnya jika aktivasi cache baru menimbulkan masalah.

## 2026-12-20 — Menyamakan penamaan cache dengan versi aplikasi
- Nama cache service worker diubah dari `jam-makan-v3` menjadi `jam-makan-v2.2-cache3` agar versi aplikasi dan nomor revisi cache terbaca jelas.
- Nomor aplikasi tetap 2.2; nomor cache 3 tetap menjadi penanda pembaruan aset berikutnya.
- Mekanisme instalasi cache baru, aktivasi, dan penghapusan cache lama tidak diubah.
- Tidak mengubah data hadiah, pengaturan, riwayat, maupun tampilan aplikasi.
- Perubahan diterapkan langsung ke `main`; aktivasi di perangkat belum diuji.

## 2026-12-20 — Memulihkan tulisan tombol Batal SUAP/Batal TELAN
- Pemilik melaporkan tombol Batal hanya terlihat sebagai gelembung kecil tanpa tulisan setelah petunjuk di bawah timer dihapus.
- Penyebab: masih ada satu baris kode lama yang mengakses elemen `hint` yang sudah dihapus; kesalahan ini menghentikan pembaruan label tombol.
- Baris akses lama tersebut dihapus. Logika penentuan jenis pembatalan, fungsi tombol, timer, dan suara narator tidak diubah.
- Petunjuk teks di bawah timer tetap dihapus.
- Perubahan kode diterapkan langsung ke `main`. Sumber diperiksa; belum diuji pada Safari/PWA iPhone 11.

## 2026-12-20 — Cache baru untuk memuat perbaikan label tombol Batal
- Setelah perbaikan label tombol Batal diterapkan, pemilik melaporkan tampilan di aplikasi masih sama.
- Pemeriksaan menunjukkan aplikasi terpasang masih menggunakan revisi cache `jam-makan-v2.2-cache3`; revisi tersebut belum diganti setelah perubahan `index.html` terakhir.
- Nama cache dinaikkan menjadi `jam-makan-v2.2-cache4` agar service worker mengambil ulang aset terbaru dan membersihkan cache lama saat aktivasi.
- Nomor versi aplikasi tetap 2.2. Data hadiah, pengaturan, dan riwayat tidak diubah.
- Kode sumber sudah diperbarui di `main`; aktivasi cache dan tampilan tombol di iPhone masih perlu diuji.

## 2026-12-20 — Memindahkan tombol Batal dan memperluas area sendok
- Tombol Batal SUAP/Batal TELAN dipindahkan dari bawah timer ke area anak ayam, tepat di atas ilustrasi.
- Ukuran tombol diperkecil, dengan tinggi sentuh minimum agar tetap mudah ditekan di iPhone.
- Area sendok diperbesar menjadi sekitar seperempat tinggi layar makan. Sendok ditata dalam kelompok maksimal lima; tiga kelompok mengisi satu baris, sehingga 20 sendok tampil dalam dua baris dan jumlah lebih banyak menambah baris berikutnya.
- Ukuran sendok diperkecil bertahap hanya bila tinggi area yang tersedia tidak mencukupi.
- Logika tombol Batal, penghitung suapan, timer, narator, aturan makan, animasi, hadiah, dan tombol SUAP/TELAN tidak diubah.
- Cache service worker dinaikkan ke `jam-makan-v2.2-cache5` agar aplikasi terpasang mengambil HTML terbaru. Versi aplikasi tetap 2.2.
- Pemeriksaan pola sumber dilakukan sebelum commit. Belum diuji pada Safari/PWA iPhone 11; tampilan pada perangkat masih perlu diverifikasi.
