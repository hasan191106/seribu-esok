# Seribu Esok

Game cerita berbahasa Indonesia tentang Chemila dan Hamim. Empat bab, dua akhir, dan dua puluh ilustrasi yang dapat dibuka di galeri.

## Mulai bermain

Buka **Seribu Esok.html** di Chrome atau Edge. Semua gambar, font, musik, dan logika permainan sudah ada di dalam satu file itu. File bisa dipindahkan sendiri tanpa instalasi atau jaringan.

- Klik atau ketuk **Mulai Cerita**. Suara mulai diputar setelah interaksi pertama.
- Ketuk layar atau tekan Spasi untuk menampilkan teks lengkap dan melanjutkan dialog. Gunakan **Riwayat** untuk membaca ulang percakapan.
- Ketuk penanda di ruangan untuk memeriksa benda. Lihat **Tas** untuk membaca ulang petunjuk yang ditemukan.
- Gunakan panah kiri, atas, dan kanan atau tombol di layar saat berlari. Tekan **Esc** untuk menjeda. Mode santai di Pengaturan meniadakan batas waktu berlari dan memperlebar kesempatan menyelinap.
- Sesudah tamat, pilih **Kembali ke Percabangan** untuk menjelajahi jalur lain.

Game menyimpan kemajuan di penyimpanan lokal browser. Untuk melanjutkan, gunakan profil browser dan lokasi file yang sama. Mode privat atau kebijakan browser tertentu dapat menghapus atau membatasi simpanan.

## Berkas proyek

- `index.html` menjalankan versi sumber yang memakai folder `assets`. Versi ini bisa dibuka secara lokal.
- `story.js` memuat naskah dan daftar foto. `game.js` mengelola alur cerita, penyimpanan, dialog, dan menu. `play.js` mengelola ruangan dan permainan kecil. `interface.js` mengelola panel dan kontrol.
- `style.css` dan `play.css` mengatur tampilan desktop dan ponsel.
- Jalankan `node tools/build.cjs` setelah mengubah sumber untuk membangun ulang file tunggal. Proses ini hanya membutuhkan Node.js dan berkas aset yang sudah tersedia.
- Untuk pengujian dengan Playwright dan Chrome, jalankan `node tools/check.cjs "Seribu Esok.html"` atau tambahkan `--mobile`. Pengujian menggunakan profil sementara.
- [ILUSTRASI.md](ILUSTRASI.md) memuat prompt ImageGen. Musik instrumental dibuat dengan Sound. Font Cormorant Garamond dan Nunito Sans berlisensi SIL Open Font License, disertakan di folder `assets`.

Format permainan adalah novel visual 2D dengan eksplorasi melalui penanda. Antarmuka terinspirasi dari panel misi dan tombol aksi di game Roblox. Game ini dijalankan di browser.

