// Setiap baris berisi latar, pembicara, dan dialog. Latar kosong memakai gambar sebelumnya.
const chapters = [
  ["Pagi yang Asing", "pagi0", "Kamar tidur"],
  ["Resep untuk Dua", "pagi2", "Dapur"],
  ["Di Balik Layar", "sore0", "Dapur"],
  ["Dua Pintu", "lorong", "Lorong"]
]
const endings = [
  ["Sampai Besok", "sore3", "Di saku jaket itu, kutemukan secarik kertas dengan tulisan tanganku sendiri."],
  ["Seribu Esok", "kotak3", "Untuk pertama kalinya, aku yang bercerita lebih dulu."]
]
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
    ["","Hamim","Chemila? Jangan pergi sendirian dulu. Please."],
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
    ["","Hamim","Tunggu sampai dingin, ya. Aku mau menyiram bunga di luar. Sebentar saja."]
  ],
  taman: [
    ["sore0","Chemila","Kudengar pintu depan terbuka. Dari dapur aku melihat punggung Hamim bergerak menjauh di antara pot bunga."],
    ["","Chemila","Dia meninggalkan ponselnya. Layarnya masih menyala."]
  ],
  curiga: [
    ["sore1","Chemila","Ratusan foto. Aku di halte. Aku membaca. Aku tidur. Sebagian diambil dari balik pintu, sedekat itu sampai bulu mataku terlihat."],
    ["","Chemila","Sejak kapan dia mengikutiku?"],
    ["","Chemila","Sebuah pengingat muncul di layar. “Ganti PIN pagar. Pakai jam di tiga foto favorit.”"],
    ["lorong","Chemila","Aku bisa ke kantor polisi lewat pagar. Atau… cari tahu apa yang dia simpan di ruang kerja. Hamim masih di taman."]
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
    ["","Chemila","Tulisan tanganku. Di bawahnya ada tujuh tanggal yang dicoret. Hari ini tanggal kedelapan."],
    ["","Chemila","Aku keluar menemuinya. “Antar aku pulang, Hamim. Ada sesuatu yang mau kulihat.”"],
    ["pagi0","Hamim","Selamat pagi, Chemila."],
    ["","Chemila","…Kamu siapa?"]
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
    ["","Chemila","Besok, taruh kotaknya di samping tempat tidur. Dan kalau aku tanya kamu siapa, mulai dari cerita soal garpu itu, ya?"],
    ["kotak3","Hamim","Boleh. Tapi yang itu ceritanya lumayan panjang."],
    ["","Chemila","Kita punya waktu. Sekarang buka mulutmu. Stroberi kecil ini punyamu."]
  ]
}
const album = [
  ["16.47","kenangan1","Sofa • Dia sedekat ini saat aku tertidur?"],
  ["07.32","kenangan2","Halte • Diambil dari seberang kaca."],
  ["12.15","kenangan3","Ruang baca • Dari celah pintu."]
]
