'use strict'
const toolsNeeded=['Mangkuk','Pengocok','Loyang']
const cooking=['Kocok telur dan gula','Masukkan tepung dan mentega','Panggang adonan','Hias dengan stroberi']
const roomNames={kamar:'Kamar tidur',dapur:'Dapur',taman:'Pintu taman',lorong:'Lorong',rahasia:'Ruang kerja'}
function spot(id,name,x,y,icon='look',done=false){
 return `<button data-action="${id}" class="spot ${done?'done':(['door','play'].includes(icon)?'go':'')} ${y>75?'high':''}" style="left:${x}%;top:${y}%"><span class="orb">${ico(done?'check':icon)}</span><strong>${name}</strong></button>`
}
function explore(){
 const art=s.room==='taman'?'sore0':s.room
 background(art)
 let task,spots=''
 switch(s.room){
  case 'kamar':{
   const count=Number(has('foto'))+Number(has('jendela'))
   task=count===2?'Keluar dari kamar':`Periksa kamar · ${count}/2`
   spots=spot('jendela','Jendela',17,37,'look',has('jendela'))+spot('foto','Foto',65,49,'look',has('foto'))+spot('pintu','Pintu',88,55,count===2?'door':'lock')
   break}
  case 'dapur':{
   const n=toolsNeeded.filter(has).length
   task=n===3?'Buka buku resep untuk membuat kue':`Kumpulkan alat kue · ${n}/3`
   spots=spot('alat-0','Mangkuk',11,20,'plus',has('Mangkuk'))+spot('alat-1','Pengocok',74,37,'plus',has('Pengocok'))+spot('alat-2','Loyang',93,39,'plus',has('Loyang'))+spot('resep','Buku resep',75,75,n===3?'play':'book')+spot('intip','Ponsel',91,91,'phone')
   break}
  case 'taman':
   task='Ambil ponsel saat Hamim lengah'
   spots=spot('ambil','Ambil ponsel',24,90,'phone')+spot('hamim','Hamim',69,35,'eye')
   break
  case 'lorong':
   task='Selidiki lorong atau keluar'
   spots=spot('kerja','Ruang kerja',10,53,has('kunci')?'key':'lock')+spot('pot','Bunga putih',31,40,'look',has('kunci'))+spot('radio','Radio',51,50,'radio',has('radio'))+spot('pagar','Ke pagar',83,48,'door')
   break
  case 'rahasia':
   task=has('bangku')?'Ambil kotak di atas lemari':'Cari cara meraih kotak'
   spots=spot('kotak','Kotak',89,18,'look')+spot('bangku','Bangku',49,80,'plus',has('bangku'))+spot('meja','Buku harian',20,65,'book',has('meja'))+spot('balik','Lorong',90,61,'door')
 }
 header(`<div class="glass mission">${ico('note')}<div><span class="eyebrow">${roomNames[s.room]}</span><b>${task}</b></div></div>`,square('bag','Tas dan petunjuk','bag'))
 stage.innerHTML=`<div class="world" style="background-image:url('${asset(art)}')">${spots}</div><div class="foot">${btn('hint','Petunjuk','hint')}${has('ponsel')?btn('lihat','Ponsel','phone'):''}</div>`
 const panel=document.createElement('div')
 panel.className='quick'
 for(const [i,marker] of [...stage.querySelectorAll('.spot')].entries()){
  const shortcut=marker.cloneNode(true)
  shortcut.classList.remove('spot')
  shortcut.classList.add('btn')
  shortcut.removeAttribute('style')
  shortcut.querySelector('.orb').innerHTML=marker.classList.contains('done')?ico('check'):i+1
  panel.append(shortcut)
  marker.querySelector('.orb').setAttribute('data-index',i+1)
 }
 stage.append(panel)
}
function clue(){
 const hints={
  kamar:'Periksa pengait jendela dan foto di atas laci, lalu coba pintu di sebelah kanan.',
  dapur:'Ambil mangkuk dari rak, pengocok yang tergantung, dan loyang di oven. Buka buku resep di meja.',
  taman:'Hamim sedang sibuk menyiram bunga. Ponselnya ada di dekat tepi meja.',
  lorong:'Ada tiga jalur. Dengarkan radio di meja, cari kunci ruang kerja di bawah bunga putih, atau gunakan jam pada foto untuk membuka pagar.',
  rahasia:'Geser bangku kayu ke depan lemari, lalu periksa kotak berpita.'
 }
 show(card('Petunjuk','hint',`<p>${hints[s.room]}</p>${primary('close','Mengerti','check')}`),'hint')
}
function bag(){
 const bagItems=[
  ['jendela','eye','Papan biru','Kantor polisi ada di ujung jalan menurun.'],
  ['foto','gallery','Belakang foto','Kunci ruang kerja ada di bawah bunga putih di lorong.'],
  ['ponsel','phone','Ponsel Hamim','Lihat tiga foto favorit dan jamnya.'],
  ['kunci','key','Kunci kuningan','Gunakan pada pintu ruang kerja.'],
  ['bangku','check','Bangku','Sudah digeser ke bawah kotak.'],
  ['radio','radio','Radio Pesisir','Rekaman dari studio Kak Sari.'],
  ['simpan','bag','Kotak makan','Dua potong kue untuk perjalanan.']
 ]
 if(s.ch===1)for(const name of toolsNeeded)bagItems.push([name,'check',name,'Siap untuk membuat kue.'])
 const html=bagItems.filter(a=>has(a[0])).map(([id,ic,t,desc])=>`<div class="choice">${ico(ic)}<div><b>${t}</b><small>${desc}</small></div></div>`).join('')
 show(card('Tas Chemila','bag',`<div class="stack">${html||'<p>Belum ada temuan. Periksa benda yang ditandai di ruangan.</p>'}</div>${has('ponsel')?primary('lihat','Buka Ponsel','phone'):''}`),'bag')
}
function baking(){
 background('dapur')
 stage.innerHTML=center(card('Kue stroberi','book',`<p class="intro">Ikuti resep Hamim dari awal hingga akhir.</p>
 <div class="recipe">Kocok bahan yang berbusa, campur bahan sisanya, panggang, lalu beri buah segar.</div>
 <div class="steps">${cooking.map((_,i)=>`<span class="${i<s.bake?'completed':''}">${i<s.bake?ico('check'):i+1}</span>`).join('')}</div>
 <div class="stack compact">${[2,1,3,0].map(i=>`<button data-action="cook-${i}" class="choice" ${i<s.bake?'disabled':''}>${ico(i<s.bake?'check':'plus')}${cooking[i]}</button>`).join('')}</div>`,'quitBake'))
}
function phone(){
 const a=album[activePhoto],reading=s.page==='phone'
 unlock(a[1])
 if(!s.photos.includes(activePhoto))s.photos.push(activePhoto)
 const complete=s.photos.length===3
 const html=`<div class="card device"><div class="deviceTop">${ico('phone')} <b>Favorit</b> <small>${s.photos.length} / 3 dilihat</small></div>
 <div class="phoneShot">${img(a[1],a[2])}<b>${a[0]}</b></div>
 <p>${a[2]}</p>
 <div class="thumbs">${album.map(([time,pic],i)=>`<button aria-label="Foto ${i+1} pukul ${time}" data-action="photo-${i}" class="${activePhoto===i?'selected':''}">${img(pic)}<span>${time}</span>${s.photos.includes(i)?ico('check'):''}</button>`).join('')}</div>
 ${reading?primary(complete?'read':'following',complete?'Tutup Ponsel':'Foto Berikutnya',complete?'check':'right'):primary('close','Kembali','back')}</div>`
 if(reading){stage.innerHTML=center(html);memory.save=clone(s)}
 else show(html,'phone')
 persist()
}
function keypad(){
 background('lorong')
 const numbers=[1,2,3,4,5,6,7,8,9,'hapus',0,'ok']
 stage.innerHTML=center(card('PIN pagar','lock',`<div class="pinBody"><div>
 <p>Urutkan tiga foto favorit dari <em>paling pagi</em>. Ambil <em>angka terakhir</em> dari jam di setiap foto.</p>
 <div class="row">${btn('lihat','Cek Foto','phone')}${btn('pinHint','Bantuan','hint')}</div>
 </div><div>
 <div class="digits">${[0,1,2].map(i=>`<b>${s.pin[i]??'·'}</b>`).join('')}</div>
 <div class="keypad">${numbers.map(n=>typeof n==='number'?btn('num-'+n,n,'','key'):square(n,n==='ok'?'Buka':'Hapus',n==='ok'?'check':'trash','key '+(n==='ok'?'primary':''))).join('')}</div>
 </div></div>`,'balik',true))
}
function pinInput(id){
 if(id==='ok'){
  if(s.pin==='257'){clickEffect(true);return page('wait')}
  notify(s.pin.length<3?'Masukkan tiga angka dulu.':'PIN salah. Periksa lagi urutan waktunya.')
  if(s.pin.length===3)s.pin=''
 }else if(id==='hapus')s.pin=s.pin.slice(0,-1)
 else if(s.pin.length<3)s.pin+=id.at(-1)
 document.querySelectorAll('.digits b').forEach((el,i)=>el.textContent=s.pin[i]??'·')
 memory.save=clone(s);persist()
}
function stealth(){
 background('sore0')
 stage.innerHTML=`<div class="challenge glass"><div class="eyebrow">Pagar terbuka</div><h2 id="watch">Tunggu Hamim berbalik…</h2>
 <p>Tekan <em>Menyelinap</em> saat penanda berada di area hijau.</p>
 <div class="meter"><span class="green" style="left:${memory.easy?25:54}%;right:${memory.easy?9:18}%"></span><i></i></div>
 <div class="row">${btn('balik','Kembali','back')}${btn('sneak','Menyelinap','door','btn primary')}</div></div>`
 timer={kind:'wait',elapsed:0,ok:false}
}
const runs=['Left','Up','Right','Right','Up','Left','Up']
const directions={Left:'Kiri',Up:'Lurus',Right:'Kanan'}
const lanes=['Gang kecil','Jalan menurun','Belokan pantai','Jalan utama','Toko roti','Simpang tiga','Kantor polisi']
function chase(){
 background('sore2')
 if(s.run!=='active'){
  const failed=s.run==='fail'
  stage.innerHTML=center(card(failed?'Hamim menyusulmu':'Lari ke kantor polisi','fast',`<p>${failed?'Jarak kalian terlalu dekat. Coba lagi dari ujung pagar.':'Ikuti rambu biru sebelum waktunya habis. Ketuk tombol arah atau gunakan tombol panah. Tiga kali salah, Hamim akan menyusul.'}</p><div class="stack actions">${primary('run',failed?'Coba Lagi':'Mulai Lari','play')}${btn('easyRun',memory.easy?'Mode Santai Aktif':'Main Tanpa Batas Waktu','clock')}${btn('balik','Kembali ke Lorong','back')}</div>`,''))
  return
 }
 stage.innerHTML=`<div class="road"><div class="signal">${ico(runs[s.step])}<b>${directions[runs[s.step]]}</b></div></div>
 <div class="challenge glass chase"><div class="cluster"><b>${lanes[s.step]} · ${s.step+1}/7</b><span class="tries">Peluang ${3-s.miss}/3</span></div>
 <div class="count"><i></i></div>
 <div class="row">${Object.entries(directions).map(([k,v])=>btn('go-'+k,v,k)).join('')}</div></div>`
 timer={kind:'run',elapsed:0,limit:Math.max(1600,3050-s.step*210)}
}
function move(direction){
 if(!timer||timer.kind!=='run'||!overlay.hidden)return
 if(direction===runs[s.step]){
  clickEffect(true)
  if(++s.step===runs.length){$('#message').classList.remove('show');return talk('polisi')}
 }else{
  s.miss++
  if(s.miss>=3)s.run='fail'
  else {
   render()
   notify(direction?'Salah belok! Ikuti rambu biru.':'Terlambat! Hamim makin dekat.')
   return
  }
 }
 render()
}
function tick(delta){
 if(!timer||!overlay.hidden||document.hidden)return
 timer.elapsed+=delta
 if(timer.kind==='wait'){
  const phase=(timer.elapsed/(memory.easy?5600:3400))%2
  const x=100*(phase<1?phase:2-phase)
  $('.meter i').style.left=x+'%'
  const ok=memory.easy?x>=25&&x<=91:x>=54&&x<=82
  if(ok!==timer.ok){
   timer.ok=ok
   $('#watch').textContent=ok?'Sekarang! Dia berbalik.':'Tunggu Hamim berbalik…'
   $('#watch').classList.toggle('safe',ok)
  }
 }else if(!memory.easy){
  $('.count i').style.width=Math.max(0,100-100*timer.elapsed/timer.limit)+'%'
  if(timer.elapsed>=timer.limit)move('')
 }
}
function medical(){
 background('kotak0')
 stage.innerHTML=center(`<article class="card report"><div class="eyebrow">Rumah Sakit Pesisir</div><h2>Ringkasan perawatan</h2>
 <p>Pasien <b>Chemila</b><br>Pendamping <b>Hamim (suami)</b></p><hr>
 <p>Pasien mengalami gangguan ingatan setelah kecelakaan. Ia kesulitan membentuk ingatan baru dan mengenali beberapa orang terdekatnya.</p>
 <p class="handwriting">“Malam ini, ceritakan lagi tentang hari piknik kita.”</p>
 ${primary('flashback','Buka Kenangan','flower')}</article>`)
}
function playAction(id){
 if(id.startsWith('alat-')){
  const tool=toolsNeeded[Number(id.at(-1))]
  if(has(tool))return notify(tool+' sudah diambil.')
  add(tool);clickEffect(true);render()
  return notify(toolsNeeded.every(has)?'Semua alat siap. Buka buku resep.':tool+' diambil')
 }
 if(id.startsWith('cook-')){
  if(+id.at(-1)!==s.bake)return notify(['Mulai dengan telur dan gula.','Masukkan tepung sebelum dipanggang.','Adonan harus masuk oven dulu.','Tinggal menambahkan buah.'][s.bake])
  clickEffect(true)
  if(++s.bake===4)return talk('jadi')
  return render()
 }
 if(id.startsWith('photo-')){activePhoto=+id.at(-1);phone();return}
 if(id.startsWith('num-')||id==='ok'||id==='hapus')return pinInput(id)
 if(id.startsWith('go-'))return move(id.slice(3))
 switch(id){
  case 'bag':return bag()
  case 'hint':return clue()
  case 'jendela':case 'foto':case 'meja':return talk(id)
  case 'pintu':return has('jendela')&&has('foto')?talk(id):notify('Aku harus memeriksa jendela dan foto dulu.')
  case 'intip':return notify('Hamim masih di dekatku. Jangan sekarang.')
  case 'resep':return toolsNeeded.every(has)?page('bake'):notify('Ambil ketiga alat kue dulu.')
  case 'quitBake':return room('dapur')
  case 'hamim':return notify('Dia sedang menyiram bunga dan membelakangiku.')
  case 'ambil':activePhoto=0;return page('phone')
  case 'following':activePhoto=album.findIndex((_,i)=>!s.photos.includes(i));return phone()
  case 'read':return talk('curiga')
  case 'lihat':activePhoto=0;return phone()
  case 'pot':return has('kunci')?notify('Kunci sudah ada di tas.'):talk('kunci')
  case 'kerja':
   if(!has('kunci'))return notify('Terkunci. Ingat tulisan di balik foto.')
   if(has('masuk')){s.ch=7;return room('rahasia')}
   return talk('masuk',7)
  case 'pagar':return page(s.pin==='257'?'wait':'pin')
  case 'balik':return hall()
  case 'pinHint':return show(card('Petunjuk PIN','hint','<p>Foto di halte diambil pukul 07.32, jadi angka pertamanya 2. Lanjutkan dengan foto di ruang baca, lalu foto di sofa.</p>'),'pinHint')
  case 'sneak':
   if(timer?.ok){$('#message').classList.remove('show');return talk('lari',5)}
   timer.elapsed=0;return notify('Hamim menoleh. Tunggu di balik pagar dan coba lagi.')
  case 'run':case 'easyRun':
   if(id==='easyRun')memory.easy=true
   s.run='active';s.step=0;s.miss=0;return render()
  case 'bangku':add('bangku');render();return notify('Bangku sudah di depan lemari.')
  case 'kotak':return has('bangku')?talk('kotak'):notify('Terlalu tinggi. Aku perlu pijakan.')
  case 'flashback':talk('kenangan',8);keep(2);return
  default:return journey(id)
 }
}
