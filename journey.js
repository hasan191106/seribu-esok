'use strict'
// Keputusan dan nomor akhir memakai ID tetap supaya simpanan lama masih terbaca.
const decisions={
 pintu:['lorong','Apa yang harus kukatakan?',[
  ['jendelaBuka','Minta Hamim membuka jendela','Aku ingin tahu apa yang ada di luar.'],
  ['rahasiakan','Rahasiakan niatku','Cari petunjuk diam-diam.']
 ]],
 jadi:['pagi3','Satu stroberi kecil tersisa.',[
  ['beri','Berikan pada Hamim','Kenapa aku selalu menyisihkannya?'],
  ['simpan','Simpan untuk perjalanan','Aku masih berniat pergi.']
 ]],
 siaran:['suara0','Teleponnya tersambung.',[
  ['jemput','Minta Kak Sari menjemputku','Temui perempuan di balik siaran itu.'],
  ['dengar','Tanyakan soal kamera','Tetap di rumah dan lanjutkan pencarian.']
 ]],
 jemput:['suara2','Mobil Kak Sari menunggu.',[
  ['kakak','Pulang ke rumah kakakku','Aku ingin tidur di tempat yang tenang.'],
  ['udara','Ikut ke studio','Aku punya pesan untuk diriku besok.']
 ]],
 polisi:['sore3','Apa yang kulakukan dengan kertas ini?',[
  ['pulang','Minta Hamim mengantarku pulang','Ada sesuatu di atas lemari.'],
  ['telepon','Periksa lipatannya dan pinjam telepon','Ada dua sobekan kertas di dalamnya.']
 ]],
 peron:['rel1','Kereta akan berangkat.',[
  ['sendiri','Pamitan tanpa membuat janji','Aku ingin mencoba bepergian sendiri.'],
  ['enamBulan','Ajak bertemu enam bulan lagi','Di bangku keenam, sebelum kereta terakhir.']
 ]],
 kenangan:['kotak2','Apa yang kuinginkan malam ini?',[
  ['piknik','Bagi kue dengannya','Minta Hamim mengulang cerita soal garpu.'],
  ['beranda','Minta kunci rumah','Ajak dia bicara di beranda.'],
  ['rol','Cari negatif yang hilang','Buka halaman terakhir buku harian.']
 ]],
 tercetak:['film1','Satu bingkai tersisa.',[
  ['pameran','Pajang tiga puluh lima foto','Tandatangani hasil karyaku.'],
  ['rahasiaFilm','Temukan bingkai ke-36','Satukan tiga kenang-kenangan dari jalur berbeda.']
 ]]
}
const finalNodes=['pulang','piknik','kakak','udara','sendiri','enamBulan','pameran','beranda','rahasiaFilm']
const canOpenLast=()=>mementos.every((_,i)=>memory.keeps.includes(i))
function keep(index){
 if(!memory.keeps.includes(index)){
  memory.keeps.push(index)
  clickEffect(true)
  notify(mementos[index][0]+' tersimpan di Galeri · '+memory.keeps.length+'/3')
 }
 persist()
}
function keepsakes(){
 return `<div class="keeps">${mementos.map(([name,pic,hint],i)=>{
  const unlocked=memory.keeps.includes(i)
  return `<div class="${unlocked?'found':''}">${ico(['radio','ticket','letter'][i])}<span>${name}</span>${ico(unlocked?'check':'lock')}</div>`
 }).join('')}</div>`
}
function personalLine(node,i,line){
 if(node==='siaran'&&i===1&&has('jendelaBuka'))return 'Penyiar yang kudengar dari jendela! Lalu terdengar tiga ketukan. Dan setelahnya… suaraku sendiri.'
 if(node==='radio'&&i===0&&has('rahasiakan'))return 'Kutarik kartu pos dengan dua angka delapan yang kulihat pagi tadi. Gambar kacamata itu digambar pakai spidol biru.'
 if(node==='jemput'&&i===6&&has('simpan'))return 'Hamim mengantarkan sepatuku dan kotak makan berisi kue. Aku memberikan potongan kedua kepada Kak Sari.'
 if(node==='sendiri'&&i===3&&has('simpan'))return 'Kubuka kotak makanku. Di bawah dua potong kue ada kartu penginapan dan nomor Kak Sari. Stroberi kecil itu masih utuh.'
 if(node==='piknik'&&i===2&&has('beri'))return 'Hamim mengangkat stroberi kecil yang kuberikan tadi. “Kali ini kita bagi dua. Soalnya ini yang paling manis, kan?”'
 if(node==='piknik'&&i===2&&has('simpan'))return 'Kubuka kotak makan dan kusodorkan stroberi kecil itu. “Kayaknya yang ini memang buat kamu.”'
 if(node==='rol'&&i===0&&has('meja'))return 'Aku kembali ke buku yang tintanya masih basah. Di bawah tulisannya ada denah. Kugeser buku di rak dan kutemukan pintu kecil.'
 if(node==='beranda'&&i===2&&has('jendelaBuka'))return 'Pagi tadi kamu buka satu jendela waktu kuminta. Sekarang aku mau pegang kunci rumah. Dan tolong hapus foto-foto waktu aku tidur.'
 return line
}
function choose(node){
 s.choice=node
 s.lastChoice={node,ch:s.ch,logLength:s.log.length,items:[...s.items]}
 page('choose')
}
function showChoices(){
 const [pic,title,opts]=decisions[s.choice]
 background(pic)
 const secret=s.choice==='tercetak'
 stage.innerHTML=`<div class="decision"><section class="glass">
 <div class="eyebrow">${ico('paths')} Pilihan Chemila</div>
 <h2>${title}</h2>
 ${secret?keepsakes():''}
 <div class="stack">${opts.map(([node,label,desc],i)=>{
   const locked=node==='rahasiaFilm'&&!canOpenLast()
   const visited=memory.decisions.includes(node)
   const detail=locked?'Buka Galeri untuk melihat lokasi yang belum dikunjungi.':desc
   return `<button class="choice ${locked?'sealed':''}" data-action="pick-${node}"><span class="ordinal">${locked?ico('lock'):visited?ico('check'):i+1}</span><span><b>${label}</b><small>${detail}</small></span>${ico('right')}</button>`
 }).join('')}</div></section></div>`
}
function decide(node){
 if(s.page!=='choose'||!decisions[s.choice][2].some(([n])=>n===node))return
 if(node==='rahasiaFilm'&&!canOpenLast())return explainKeeps()
 if(!memory.decisions.includes(node))memory.decisions.push(node)
 add(node)
 if(node==='telepon')return talk(node,6)
 if(node==='rol')return talk(node,9)
 talk(node)
}
function explainKeeps(){
 show(card('Bingkai ke-36','camera',keepsakes()+`<div class="stack">${mementos.map(([name,,hint],i)=>`<p><b>${name}</b> · ${memory.keeps.includes(i)?'Sudah tersimpan.':hint}</p>`).join('')}</div><p class="aside">Benda tetap tersimpan saat mengulang bab. Setelah lengkap, lanjutkan Bab 10.</p>`),'keeps')
}
function repeatChoice(){
 const {node,ch,logLength,items}=s.lastChoice
 s.ch=ch;s.items=[...items];s.log.length=logLength;delete s.ending
 choose(node)
}
function hall(){s.ch=3;room('lorong')}
function continueRoute(node){
 if(decisions[node]){
  choose(node)
  if(node==='siaran')keep(0)
  return
 }
 const n=finalNodes.indexOf(node)
 if(n!==-1){s.ending=n;return page('end')}
 switch(node){
  case 'radio':s.freq=876;return page('radio')
  case 'dengar':return hall()
  case 'telepon':page('trains');keep(1);return
  case 'rol':s.order=[];return page('film')
 }
 throw new Error('Adegan tanpa tujuan: '+node)
}
function tuner(){
 background('suara0')
 stage.innerHTML=center(card('Radio Pesisir','radio',`<p class="recipe">“Dua angka delapan, lalu koma, lalu jumlah kaki kursi.” Di kartu tergambar kursi berkaki empat.</p>
 <div class="receiver"><div class="channel"><b id="frequency"></b> MHz</div>
 <div class="dial"><span>87,5</span><span>89,0</span><span>90,5</span></div>
 <input aria-label="Frekuensi radio" id="frequencyBar" type="range" min="875" max="905" step="1" value="${s.freq}">
 <div class="row">${btn('minus','− 0,1')}${btn('plus','+ 0,1')}</div></div>
 <p id="signal" role="status"></p>${primary('tune','Dengarkan','radio')}`,'balik'))
 updateFrequency(s.freq)
}
function updateFrequency(value){
 s.freq=Math.min(905,Math.max(875,Number(value)))
 $('#frequencyBar').value=s.freq
 $('#frequency').textContent=(s.freq/10).toFixed(1).replace('.',',')
 const gap=Math.abs(s.freq-884)
 $('#signal').textContent=gap===0?'Jernih. Seseorang mengetuk mikrofon.':gap<=2?'Hampir terdengar…':'Hanya ada suara desis.'
}
function departures(){
 background('rel1')
 stage.innerHTML=center(card('Jadwal keberangkatan','ticket',`<p class="recipe">Sekarang pukul 17.30. Cari kereta langsung pertama ke Teluk yang masih bisa kunaiki.</p>
 <div class="stack timetable">${[['17.25','Teluk','Langsung'],['17.35','Bukit','Transit ke Teluk'],['17.45','Teluk','Langsung'],['18.00','Teluk','Langsung']].map(([time,stop,type],i)=>`<button data-action="train-${i}" class="choice"><b>${time}</b><span>${stop}<small>${type}</small></span><span>Peron ${i+1}</span></button>`).join('')}</div><p class="aside" id="trainHint" role="status">Ketuk jadwal yang sesuai dengan catatan.</p>`,''))
}
const prints=[['Piknik','janji0'],['Tertawa','kenangan0'],['Di dapur','pagi2'],['Di peron','rel1']]
function darkroom(){
 background('film1')
 stage.innerHTML=center(card('Susun foto','camera',`<p class="recipe">“Kita membuat kue, naik kereta, lalu piknik. Foto terakhir saat kita tertawa di bawah sakura.”</p>
 <div class="prints">${prints.map(([label,pic],i)=>{
  const index=s.order.indexOf(i)
  return `<button class="${index>=0?'picked':''}" data-action="print-${i}">${img(pic,label)}<span>${label}</span><b>${index<0?'+':index+1}</b></button>`
 }).join('')}</div>
 <p id="photoHint" class="aside" role="status">Ketuk foto sesuai urutan. Ketuk lagi untuk melepas.</p>
 <div class="row">${btn('resetPrint','Ulangi','replay')}${btn('printNow','Cuci film','camera','btn primary')}</div>`,''))
}
function journey(id){
 if(id.startsWith('pick-'))return decide(id.slice(5))
 if(id.startsWith('train-')){
  const i=+id.at(-1)
  if(i===2){clickEffect(true);return talk('peron')}
  $('#trainHint').textContent=['Kereta ini sudah berangkat.','Kereta ini perlu transit.','','Ada yang lebih awal, setelah 17.30.'][i]
  return
 }
 if(id.startsWith('print-')){
  const ix=+id.at(-1)
  s.order=s.order.includes(ix)?s.order.filter(n=>n!==ix):[...s.order,ix]
  return render()
 }
 switch(id){
  case 'radio':return talk('radio',4)
  case 'plus':case 'minus':updateFrequency(s.freq+(id==='plus'?1:-1));memory.save.freq=s.freq;persist();return
  case 'tune':
   if(s.freq===884){clickEffect(true);add('radio');return talk('siaran')}
   $('#signal').textContent=s.freq<884?'Geser sedikit ke kanan.':'Geser sedikit ke kiri.'
   return
  case 'resetPrint':s.order=[];return render()
  case 'printNow':
   if(s.order.join()==='2,3,0,1'){clickEffect(true);return talk('tercetak')}
   $('#photoHint').textContent=s.order.length<4?'Pilih empat foto terlebih dahulu.':'Belum pas. Ikuti urutan yang tertulis di atas.'
   return
 }
}
