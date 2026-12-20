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
- Status: perubahan tersedia di cabang `fix/ios-undo-tap-area`; belum digabung ke `main`.
- Pemulihan: kembali ke commit dasar `a8eabf4ede3fd0ba2e478de603c3e21b15ef438f` bila hasil uji cabang tidak sesuai.
