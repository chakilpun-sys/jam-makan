# RIWAYAT — Jam Makan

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
