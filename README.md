# Seribu Esok

![Chemila dan Hamim di bawah sakura](assets/cover.webp)

Chemila terbangun di samping pria yang tahu di mana ia menyimpan jepit rambutnya. Pria itu bilang namanya Hamim. Sebelum menyiapkan sarapan, ia mengunci jendela satu per satu.

Saat Hamim menyiram tanaman, Chemila menemukan ponselnya. Ada ratusan foto dirinya, sebuah kamera biru, dan pesan yang sepertinya ia tulis sendiri.

**Seribu Esok** adalah novel visual interaktif berbahasa Indonesia dengan 10 bab bercabang, 9 akhir cerita, dan 36 ilustrasi yang bisa dikumpulkan. Dua akhir dari edisi pertama tetap bisa dimainkan.

## Mainkan secara offline

Unduh [Seribu Esok.html](Seribu%20Esok.html) melalui tombol **Download raw file** di GitHub. Buka file itu di Chrome atau Edge dan pilih **Mulai Cerita**. Semua gambar, font, musik, dan logika permainan sudah ada di dalam satu file.

- Ketuk layar atau tekan Spasi untuk melanjutkan dialog. Ketuk satu kali saat teks muncul untuk langsung membaca seluruh baris. Tekan **Riwayat** untuk melihat percakapan sebelumnya.
- Pilih jawaban dengan klik, ketukan, atau angka 1–3. Tanda centang menandai pilihan yang pernah kamu ambil.
- Periksa penanda di ruangan, baca ulang temuan di **Tas**, atau tekan **Petunjuk** jika buntu.
- Gunakan panah kiri, atas, dan kanan atau tombol di layar saat berlari. Tekan **Esc** untuk menjeda. Mode santai menghapus batas waktu berlari dan memperlebar kesempatan menyelinap.
- Sesudah tamat, pilih **Ulangi Pilihan Terakhir** untuk mencoba jawaban lain atau kembali ke **Bab 4** untuk berpindah jalur.

## Menjelajahi cerita

Setiap permainan mengikuti sebagian bab. Mulai Bab 4, kamu bisa memilih radio, pagar, atau ruang kerja. Pilihanmu menentukan siapa yang ditemui Chemila dan petunjuk yang bisa ia temukan. Coba dengarkan siaran Radio Pesisir, baca jadwal kereta, dan susun foto di kamar gelap.

Buka **Galeri** dan pilih salah satu akhir yang terkunci untuk melihat petunjuk. Ada satu akhir rahasia. Tiga kenang-kenangan yang diperlukan tetap tersimpan saat kamu berganti jalur dan mengulang bab.

Progres disimpan otomatis di penyimpanan lokal browser. Gunakan profil browser dan lokasi file yang sama untuk melanjutkan permainan. Penyimpanan di mode privat dapat hilang ketika sesi ditutup.

## Pengembangan

- `index.html` menjalankan versi sumber dengan gambar, font, dan musik di `assets`.
- `story.js` dan `routes.js` berisi naskah. `journey.js` mengatur pilihan, kenang-kenangan, dan teka-teki tambahan. `game.js` menangani dialog dan penyimpanan. `play.js` mengatur eksplorasi dan permainan kecil. `interface.js` mengurus menu dan kontrol.
- `style.css`, `play.css`, dan `spring.css` mengatur tampilan desktop dan ponsel.
- Jalankan `node tools/build.cjs` setelah mengubah sumber untuk memperbarui versi HTML tunggal. Proses ini hanya memerlukan Node.js dan aset dalam repositori.
- Dengan Playwright dan Chrome terpasang, jalankan `node tools/check.cjs "Seribu Esok.html" --regular` dan `node tools/check.cjs "Seribu Esok.html" --mobile`. Tes memakai profil sementara dan mencakup sembilan akhir, bab, galeri, penyimpanan, dan audio.
- [ILUSTRASI.md](ILUSTRASI.md) memuat prompt untuk alat bawaan ImageGen. Musik instrumental dibuat dengan Sound. Font Cormorant Garamond dan Nunito Sans berlisensi SIL Open Font License. Salinan lisensi disertakan di folder `assets`.

