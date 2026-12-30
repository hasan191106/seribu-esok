// Setiap baris berisi latar, pembicara, dan dialog. Latar kosong memakai gambar sebelumnya.
const chapters = [
  ["Pagi yang Asing", "pagi0", "Kamar tidur"],
  ["Resep untuk Dua", "pagi2", "Dapur"],
  ["Di Balik Layar", "sore0", "Dapur"],
  ["Negatif yang Hilang", "lorong", "Lorong"],
  ["Suara di Udara", "suara0", "Radio di lorong"],
  ["Di Ujung Gang", "sore2", "Jalan menuju laut"],
  ["Peron Tiga", "rel1", "Stasiun Pesisir"],
  ["Kotak di Lemari", "rahasia", "Ruang kerja"],
  ["Satu Garpu", "janji0", "Setahun yang lalu"],
  ["Bingkai ke-36", "film0", "Kamar gelap"]
]
const endings = [
  ["Sampai Besok", "sore3", "Di saku jaket itu, kutemukan secarik kertas dengan tulisan tanganku sendiri.", "Pulanglah dari kantor polisi."],
  ["Seribu Esok", "kotak3", "Ada dua garpu di meja. Kami tetap memakai satu.", "Sesudah membaca surat di dalam kotak, bagilah kue."],
  ["Kamar Sebelah", "suara2", "Tiga ketukan pelan. Kakakku masih bangun.", "Ikuti siaran sampai Sari datang, lalu pulang bersamanya."],
  ["Mengudara", "suara3", "Setiap Selasa, seseorang di kota ini mendengar namanya disebut.", "Cari suara di radio dan balas lewat mikrofon."],
  ["Tiket Sekali Jalan", "rel2", "Hari itu aku duduk dekat jendela. Aku sendiri yang memilih arahnya.", "Dari kantor polisi, temukan kereta ke Teluk dan naik sendiri."],
  ["Kenalan Lagi", "rel3", "Janji temu pertama kami berlangsung enam bulan setelah perpisahan.", "Buat janji baru di peron."],
  ["Di Balik Kamera", "film2", "Di bawah tiga puluh lima foto itu, akhirnya tertulis namaku.", "Sesudah piknik, ikuti jejak rol film dan cetak pameran."],
  ["Kunci Cadangan", "esok2", "Besok, kalau aku ingin bertemu, aku bisa mengetuk pintunya.", "Bicarakan kunci rumah setelah membuka kotak."],
  ["Giliranmu Tidur", "esok3", "Hari ini, aku yang akan bercerita.", "Kumpulkan tiga kenang-kenangan dari jalur berbeda lalu buka bingkai terakhir."]
]
const mementos=[
  ["Rekaman", "suara1", "Temukan siaran Chemila di radio lorong."],
  ["Tiket", "rel0", "Gunakan telepon di kantor polisi."],
  ["Surat", "kotak0", "Baca surat rumah sakit dari kotak."]
]
const galleryArt=['pagi','kenangan','sore','suara','rel','kotak','janji','film','esok'].flatMap(key=>[0,1,2,3].map(n=>key+n))
const scripts = {
  pagi: [
    ["pagi0","Chemila","Ada orang di sebelahku."],
    ["","Chemila","Aku menahan napas. Lengannya terulur ke arah wajahku… lalu berhenti di ujung bantal."],
    ["","Hamim","Ketemu. Jepit bungamu jatuh lagi waktu tidur."],
    ["","Chemila","Kamu siapa?"],
    ["","Chemila","Senyumnya hilang sebentar. Cuma sebentar."],
    ["","Hamim","Aku Hamim. Selamat pagi, Chemila."],
    ["pagi1","Chemila","Klik. Dia mengunci jendela di samping tempat tidur. Klik. Lalu satu lagi."],
    ["","Hamim","Aku mulai masak dulu, ya. Kalau mau lihat-lihat rumah, silakan. Tapi jangan keluar dulu. Tunggu aku."],
    ["kamar","Chemila","Dia tahu namaku. Dia bahkan tahu di mana aku menyimpan jepit rambut. Kenapa aku sama sekali nggak ingat wajahnya?"]
  ],
  jendela: [
    ["kamar","Chemila","Kutarik kedua pengait kuningan itu. Terkunci rapat. Di bawah jendela, jalan setapak menurun ke arah laut."],
    ["","Chemila","Ada papan biru di ujung jalan. Dari sini aku bisa membaca satu kata. POLISI."]
  ],
  foto: [
    ["kenangan0","Chemila","Itu aku. Lesung di pipi kiri, bekas luka kecil di dagu. Dan laki-laki tadi… Hamim."],
    ["","Chemila","Kok aku bisa tertawa lepas begitu di dekatnya? Cahaya di tepi rambutku aneh. Apa foto ini hasil editan?"],
    ["","Chemila","Di balik bingkai ada tulisan pensil. “Kalau lupa kunci ruang kerja, lihat di bawah bunga putih di lorong.”"]
  ],
  pintu: [
    ["lorong","Chemila","Aku berjingkat ke pintu depan. Baru saja tanganku menyentuh gagang, suara dari dapur membuatku tersentak."],
    ["","Hamim","Chemila? Tolong, jangan pergi sendirian dulu."],
    ["","Chemila","Aku mau pulang."],
    ["","Hamim","Kita… kita bisa bicara setelah sarapan. Boleh bantu aku sebentar?"]
  ],
  dapur: [
    ["pagi2","Hamim","Hari ini kita bikin kue stroberi. Kamu biasanya selalu minta bagian menghias."],
    ["","Chemila","Biasanya?"],
    ["","Hamim","Maaf. Boleh ambilkan mangkuk biru, pengocok, sama loyang? Aku siapkan bahannya."],
    ["dapur","Chemila","Dari sini dia bisa mengawasi pintu depan. Untuk sekarang, lebih baik aku ikuti dulu permintaannya."]
  ],
  jadi: [
    ["pagi3","Chemila","Tanpa berpikir, kusisihkan satu stroberi yang paling kecil. Hamim menatapnya lama sekali."],
    ["","Hamim","Kamu selalu menyimpan yang kecil buatku."],
    ["","Chemila","Ada sedikit tepung di ujung hidungnya. Hampir saja aku mengulurkan tangan untuk menghapusnya."],
    ["","Hamim","Kalau kamu mau, kita bisa duduk sebentar sambil menunggu kuenya dingin."]
  ],
  taman: [
    ["sore0","Chemila","Katanya dia mau menyiram bunga. Kudengar pintu depan terbuka. Dari dapur aku melihat punggung Hamim bergerak menjauh di antara pot bunga."],
    ["","Chemila","Dia meninggalkan ponselnya. Layarnya masih menyala."]
  ],
  curiga: [
    ["sore1","Chemila","Ratusan foto. Aku di halte. Aku membaca. Aku tidur. Sebagian diambil dari balik pintu, sedekat itu sampai bulu mataku terlihat."],
    ["","Chemila","Sejak kapan dia mengikutiku?"],
    ["","Chemila","Sebuah pengingat muncul di layar. “Ganti PIN pagar. Pakai jam di tiga foto favorit.”"],
    ["sore1","Chemila","Di sudut tiap foto ada pantulan benda biru. Warnanya sama dengan kamera yang dipakai perempuan di foto kamar. Kamera yang kupegang sendiri."]
  ],
  jendelaBuka: [
    ["pagi1","Chemila","Kalau kamu mau aku tinggal, buka dulu satu jendelanya."],
    ["","Hamim","Yang dekat bantal? Kaitnya agak macet. Sebentar."],
    ["kamar","Chemila","Dia membuka jendela itu selebar-lebarnya. Dari luar terdengar suara seorang penyiar membacakan surat."],
    ["","Penyiar","…untuk perempuan yang selalu menyisakan stroberi kecil. Kalau kamu dengar ini, aku masih di frekuensi kita."],
    ["","Chemila","Hamim meraih gagang jendela lagi. Saat aku menatapnya, tangannya turun."]
  ],
  rahasiakan: [
    ["lorong","Chemila","Aku bilang aku cuma sedang mencari kamar kecil. Hamim menunjukkan arahnya, lalu berjalan duluan."],
    ["","Chemila","Di dekat pintu ada radio berwarna biru telur asin. Di bawahnya terselip kartu pos bertanda dua angka delapan."],
    ["","Chemila","Kuputar radio itu sedikit ke arahku. Nanti, kalau dia sudah tak di sini."]
  ],
  beri: [
    ["pagi3","Chemila","Ini. Yang kecil buat kamu. Tapi kenapa yang kecil?"],
    ["","Hamim","Waktu kencan pertama, kamu bilang yang kecil paling manis. Aku percaya sampai tahun ketiga."],
    ["","Chemila","Terus?"],
    ["","Hamim","Aku lihat kamu menukar stroberi kita waktu kupikir kamu lagi berdoa."],
    ["","Chemila","Aku tertawa sebelum sempat menahannya. Ternyata aku curang juga."]
  ],
  simpan: [
    ["pagi3","Chemila","Kumasukkan stroberi kecil itu ke dalam kotak makan. Hamim meliriknya."],
    ["","Hamim","Mau dibawa ke mana?"],
    ["","Chemila","Nggak tahu. Aku cuma mau punya sesuatu untuk kubawa."],
    ["","Chemila","Dia mengangguk. Tanpa bertanya lagi, dia membungkus dua potong kue."]
  ],
  negatif: [
    ["film0","Chemila","Di lorong ada kamera biru. Tali koralnya disambung dengan benang gigi. Aku kenal jahitan jelek itu. Jahitanku."],
    ["","Chemila","Ada amplop foto di bawah kamera. Nomor satu sampai tiga puluh lima. Potongan negatif nomor tiga puluh enam hilang."],
    ["","Chemila","Di sisi dalam amplop, tulisan tanganku lagi. “Kalau kamu ingin tahu siapa yang memotret siapa, dengarkan sampai selesai.”"],
    ["lorong","Chemila","Radio di atas meja mendesis. Di luar, suara selang air berhenti sebentar. Masih ada waktu untuk memilih."]
  ],
  radio: [
    ["suara0","Chemila","Ada kartu pos bergambar sepasang kacamata di bawah radio. Prangkonya belum pernah dicap."],
    ["","Chemila · Kartu pos","Frekuensi kita sama dengan nomor rumah lama. Dua angka delapan, lalu koma, lalu jumlah kaki kursi kayu di dapur."],
    ["","Chemila","Di balik kartu ada gambar kursi berkaki empat. Dan tanda tangan seseorang bernama Sari."]
  ],
  siaran: [
    ["suara0","Sari","…sudah tujuh kali aku putar rekaman ini. Adikku pesan delapan kali. Kalau dengar, Mil, ini yang terakhir."],
    ["","Chemila","Ada bunyi ketukan di mikrofon. Tiga ketukan. Lalu suaraku sendiri."],
    ["suara1","Chemila · Rekaman","Hai, aku. Sebelum kamu tanya, iya, suara kita memang begitu. Tolong berhenti mengeluh soal itu."],
    ["","Chemila · Rekaman","Kalau kamu sedang takut pada Hamim, boleh kok. Aku juga pernah takut. Di teleponnya ada foto-foto kita yang bikin aku marah."],
    ["","Chemila · Rekaman","Minta dia memperlihatkan hasil kamera biru. Dan kalau kamu capek, telepon Kak Sari. Kamarmu masih kosong."],
    ["suara0","Sari","Nomor studio ada di balik kartu pos. Aku masih di sini sampai jarum panjangnya turun ke angka enam."],
    ["","Chemila","Di tempat tanda tangan itu, ada nomor telepon. Seharusnya aku langsung mengenalinya. Dua detik kemudian, jariku sudah menekan tombol panggil."]
  ],
  jemput: [
    ["suara0","Sari","Halo, Radio Pesisir. Mau titip salam untuk siapa?"],
    ["","Chemila","Kalau aku ketuk tiga kali…"],
    ["","Sari","…aku ketuk balik dua kali. Mil?"],
    ["","Chemila","Kak, bisa jemput aku?"],
    ["suara2","Chemila","Ketika mobilnya berhenti di pagar, aku langsung tahu di bahu mana harus meletakkan daguku. Bahu kiri. Yang kanan kena gagang kacamatanya."],
    ["","Sari","Kamu pingin pulang? Atau ikut aku ke studio? Kita masih punya enam menit sebelum siaran selesai."],
    ["","Chemila","Hamim membawakan sepatuku. “Bilang kalau kamu butuh baju ganti,” katanya. Dia menunggu sampai aku mengangguk, lalu masuk."]
  ],
  kakak: [
    ["suara2","Chemila","Aku mau pulang, Kak. Tapi jangan ceritakan apa pun tentang aku dulu, ya."],
    ["","Sari","Boleh. Kalau tentang aku? Aku baru beli mesin cuci. Bunyi pengeringnya persis pesawat mau lepas landas."],
    ["","Chemila","Sampai rumah, kami duduk bersila di depan mesin cuci untuk membuktikannya."],
    ["esok2","Chemila","Pagi-pagi aku terbangun di tempat asing lagi. Di samping kasur ada catatan, singkat sekali. “Kalau takut, ketuk dinding tiga kali.”"],
    ["","Chemila","Tok. Tok. Tok."],
    ["","Sari","Tok. Tok."],
    ["","Chemila","Aku belum ingat siapa yang di sebelah. Tapi sekarang aku tahu cara memanggilnya."]
  ],
  udara: [
    ["suara3","Sari","Tiga puluh detik sebelum iklan. Sebut namamu kalau mau."],
    ["","Chemila","Lampu merah menyala. Lewat kaca, Kak Sari mengangkat kedua ibu jarinya."],
    ["","Chemila","Aku Chemila. Hari ini aku ketemu laki-laki yang bisa bikin kue enak. Katanya kami sudah menikah. Jujur, aku masih perlu waktu."],
    ["","Chemila","Kalau kamu dengar ini besok pagi, coba tanya dulu apa yang kamu mau untuk sarapan. Jangan langsung ikut jawaban orang lain."],
    ["","Sari","Mil, ada penelepon. Namanya Hamim. Mau kuangkat?"],
    ["","Chemila","Dari pengeras suara terdengar tiga ketukan ragu-ragu. Kubalas dua kali."],
    ["","Chemila","Seminggu kemudian, studio menerima delapan belas surat. Semua ditujukan kepada diri mereka sendiri. Kak Sari akhirnya memberiku satu jam penuh tiap Selasa."]
  ],
  dengar: [
    ["suara0","Chemila","Kak, aku masih ingin cari tahu soal kamera itu. Boleh aku telepon lagi nanti?"],
    ["","Sari","Kapan pun. Dengar, kunci ruang kerja itu kamu sendiri yang minta ditaruh di pot. Coba mulai dari situ."]
  ],
  kunci: [
    ["lorong","Chemila","Kuselipkan jari di bawah alas pot bunga putih. Ada kunci kecil yang direkatkan dengan selotip."],
    ["","Chemila","Tag kuningannya bertuliskan “Ruang kerja”. Persis seperti catatan di balik foto."]
  ],
  masuk: [
    ["rahasia","Chemila","Kuncinya pas. Bau kertas tua langsung menyergapku."],
    ["","Chemila","Di atas lemari, ada kotak dengan pita yang warnanya sama seperti blusku. Terlalu tinggi untuk kuraih."]
  ],
  meja: [
    ["rahasia","Chemila","Sebuah buku terbuka di meja. Semua halaman diawali kalimat yang sama."],
    ["","Hamim · Catatan","Pagi ini dia bertanya siapa namaku."],
    ["","Chemila","Tulisan di halaman terakhir masih basah."]
  ],
  lari: [
    ["sore2","Chemila","Begitu selang airnya berdesis, aku menyelinap melewati pagar. Lalu kakiku menyenggol pot kosong."],
    ["","Hamim","Chemila! Tunggu!"],
    ["","Chemila","Aku berlari. Langkahnya menyusul. Di mana papan biru yang kulihat dari jendela tadi?"]
  ],
  polisi: [
    ["sore3","Chemila","Tolong, Pak. Ada orang yang mengunci saya di rumah. Dia punya banyak sekali foto saya."],
    ["","Petugas","Duduk di sini dulu, Bu Chemila. Mau air putih hangat seperti kemarin?"],
    ["","Chemila","Kemarin?"],
    ["","Chemila","Petugas itu terdiam. Di balik pintu kaca, Hamim berdiri kehabisan napas, memeluk jaket yang kukenal."],
    ["","Hamim","Aku cuma mau mengantar jaketmu. Boleh aku menunggu di luar?"],
    ["","Petugas","Ibu boleh tetap di sini. Apa Ibu kenal orang yang datang menjemput itu?"],
    ["","Chemila","Aku menggeleng. Saat merogoh saku jaket, jemariku menyentuh lipatan kertas."],
    ["","Chemila · Catatan","Kalau kamu membaca ini di kantor polisi, minta Hamim membukakan ruang kerja. Jangan lupa periksa atas lemari."],
    ["","Chemila","Tulisan tanganku. Di bawahnya ada tujuh tanggal yang dicoret. Hari ini tanggal kedelapan. Ada sesuatu yang tebal di balik lipatan kertas itu."]
  ],
  kotak: [
    ["kotak0","Chemila","Kutarik simpulnya. Dua cincin bergulir ke pangkuanku. Di bagian dalamnya terukir nama kami."],
    ["kenangan0","Chemila","Tiket kereta. Resep kue yang penuh noda. Foto yang sama seperti di kamar, tapi kali ini ada tulisan di belakangnya."],
    ["","Chemila · Catatan","Untuk suamiku, Hamim. Tahun depan kita piknik lagi di sini. Aku janji kali ini bawa dua garpu."],
    ["kotak0","Chemila","Di dasar kotak ada selembar surat rumah sakit. Nama pasiennya… Chemila."]
  ],
  kenangan: [
    ["janji0","Hamim · Setahun lalu","Satu garpu lagi? Aku yakin kamu sengaja."],
    ["","Chemila","Biar kamu yang nyuapin. Enak, kan, kuenya?"],
    ["","Hamim","Aku mengambil suapan paling besar. Chemila tertawa sampai matanya menyipit. Lalu angin menerbangkan serbet kami ke jalan."],
    ["janji1","Hamim","Ada bunyi klakson. Derit rem. Saat aku menoleh, jepit bunga putihnya tergeletak di aspal."],
    ["janji2","Hamim","Di ruang tunggu rumah sakit, jam dinding itu berdetak terlalu keras. Dari tadi aku masih menggenggam garpu plastik."],
    ["","Perawat","Pak Hamim? Istri Bapak sudah sadar. Mari, saya antar. Pelan-pelan dulu saat mengajaknya bicara, ya."],
    ["","Perawat","Sejak kecelakaan, Chemila kesulitan menyimpan ingatan baru. Sebagian ingatan lamanya juga hilang. Besok, mungkin ia tidak ingat percakapan hari ini."],
    ["janji3","Hamim","Tadi, saat aku masuk, dia bertanya siapa aku. Sekarang dia tertidur lagi. Aku duduk di sampingnya sampai pagi."],
    ["","Hamim","Aku akan tetap mencintaimu meskipun kamu melupakanku. Aku akan terus mengulangi tiap hari bersamamu, meskipun kamu melihatku seperti orang asing."],
    ["","Hamim","Akan selalu kujelaskan setiap malam, meskipun esoknya kamu akan melupakannya."],
    ["","Hamim","Tidak masalah meskipun aku harus mengulangnya seribu atau sepuluh ribu kali."],
    ["kotak1","Hamim · Hari ini","Chemila…"],
    ["","Chemila","Hamim berdiri di ambang pintu. Ujung lengan bajunya basah. Aku menunjukkan surat di tanganku."],
    ["","Chemila","Kenapa kamu sembunyikan ini? Karena aku yang lari ke jalan itu?"],
    ["kotak2","Hamim","Setiap kali kamu baca surat itu, kamu minta maaf sampai suaramu habis. Kupikir kalau kusimpan, kamu nggak perlu merasa bersalah lagi."],
    ["","Hamim","Chemila, kecelakaan itu bukan salahmu. Bukan salah siapa pun."],
    ["","Chemila","Terus foto-foto di ponselmu? Jendela yang dikunci? Kamu tahu betapa takutnya aku tadi pagi?"],
    ["","Hamim","Dulu kamu minta kubuatkan album tentang hari-hari kita. Lama-lama aku terus memotret tanpa bertanya. Dan sejak kamu pernah tersesat, aku takut kamu pergi sendiri."],
    ["","Hamim","Maaf. Aku seharusnya mendengarkanmu. Ini kuncinya. Kamu yang putuskan apa yang mau kamu simpan."],
    ["","Chemila","Aku mengambil tangannya. Hangat. Aku belum ingat kapan aku jatuh cinta pada laki-laki ini."],
    ["","Chemila","Aku meletakkan cincin itu di telapak tanganku. Di dapur, kue kami sudah dingin. Aku belum harus menjawab semuanya malam ini."]
  ]
}
const album = [
  ["16.47","kenangan1","Sofa • Dia sedekat ini saat aku tertidur?"],
  ["07.32","kenangan2","Halte • Diambil dari seberang kaca."],
  ["12.15","kenangan3","Ruang baca • Dari celah pintu."]
]
