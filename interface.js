'use strict'
function menuChapters(){
 const list=chapters.map(([title,pic,roomName],i)=>{
  const open=i===0||memory.chapters[i]
  return `<button class="choice" data-action="chapter-${i}" ${open?'':'disabled'}>
   ${open?img(pic):'<span class="locked">'+ico('lock')+'</span>'}
   <div><small>Bab ${countLabel(i+1)}</small><b>${open?title:'Terkunci'}</b><small>${open?roomName:chapterClues[i]}</small></div>
   ${ico(open?'right':'lock')}</button>`
 }).join('')
 show(card('Pilih Bab','book',`<div class="chapterList">${list}</div>`,'close',true),'chapters')
}
const chapterClues=['','Keluar dari kamar','Selesaikan kue','Lihat semua foto','Periksa radio','Lewati pagar','Pinjam telepon','Cari kunci','Baca surat rumah sakit','Cari rol film']
function gallery(){
 const list=endings.map(([title,pic],i)=>{
  const open=memory.ends.includes(i)
  return `<button class="endTile" data-action="end-${i}">
  ${open?img(pic):'<div class="lock">'+ico(i===8?'spark':'lock')+'</div>'}<small>${i===8?'Rahasia':'Akhir '+countLabel(i+1)}</small>${open?title:'Lihat petunjuk'}</button>`
 }).join('')
 const scenes=galleryArt
 show(card('Galeri','gallery',`<div class="cluster"><b>Akhir cerita</b><small>${memory.ends.length} / ${endings.length}</small></div>
 ${keepsakes()}<div class="grid endGrid">${list}</div>
 <div class="cluster heading"><b>Kenangan</b><small>${memory.seen.length} / ${scenes.length}</small></div>
 <div class="collectionGrid">${scenes.map((art,i)=>memory.seen.includes(art)?btn('cg-'+art,img(art,'Kenangan '+(i+1)),'','thumb'):'<button disabled aria-label="Terkunci">'+ico('lock')+'</button>').join('')}</div>`,'close',true),'gallery')
}
function settings(){
 const option=(key,label)=>`<label class="setting">${label}<button class="toggle ${memory[key]?'on':''}" role="switch" aria-checked="${memory[key]}" data-action="set-${key}"></button></label>`
 show(card('Pengaturan','settings',`<label class="setting">Volume musik <input type="range" min="0" max="100" value="${memory.vol}" id="volume"></label>
 ${option('fx','Efek suara')}
 <label class="setting">Teks dialog <select id="speed">${[[35,'Perlahan'],[22,'Normal'],[10,'Cepat'],[0,'Langsung']].map(([v,t])=>`<option value="${v}" ${memory.speed===v?'selected':''}>${t}</option>`).join('')}</select></label>
 ${option('animate','Animasi')}
 ${option('easy','Mode santai')}
 <p><small>Area hijau lebih lebar dan kejar-kejaran tanpa batas waktu.</small></p>
 <div class="row">${btn('screen','Layar Penuh','screen')}${btn('help','Panduan','hint')}</div>`,s?'pause':'close'),'settings')
}
function pause(){
 show(card('Jeda','pause',`<div class="stack">
 ${primary('close','Lanjut Bermain','play')}
 ${btn('settings','Pengaturan','settings')}
 ${btn('help','Panduan','hint')}
 ${btn('home','Menu Utama','home')}
 <small>${persistent?'Progres tersimpan otomatis di browser ini.':'Progres hanya tersedia selama tab ini terbuka.'}</small>
 </div>`,'close'),'pause')
}
function help(){
 show(card('Panduan bermain','hint',`<p>Ketuk layar atau tekan <em>Spasi</em> untuk melanjutkan dialog. Ketuk sekali saat teks muncul untuk membacanya langsung.</p><p>Periksa tanda di ruangan. Lihat kembali temuan di <em>Tas</em> atau tekan <em>Petunjuk</em> jika buntu.</p>
 <p>Gunakan tombol panah saat berlari. Mode santai di Pengaturan menghapus batas waktu lari.</p><p><em>Esc</em> untuk jeda atau menutup panel. Bab 4 membuka tiga jalur. Tekan akhir yang terkunci di Galeri untuk melihat petunjuknya.</p><p>Rekaman, tiket, dan surat tetap tersimpan saat mengulang bab. Kumpulkan ketiganya untuk membuka pilihan rahasia di Bab 10.</p>`,'returnHelp'),'help')
}
let previousHelp=''
function handle(id){
 if(!id)return
 clickEffect()
 setAudio()
 if(id.startsWith('set-')){
  const k=id.slice(4);memory[k]=!memory[k];persist();settings()
  if(k==='animate')document.body.classList.toggle('still',!memory.animate)
  if(s?.page==='wait'&&k==='easy')stealth()
  if(s?.page==='chase'&&k==='easy'&&s.run==='active'){$('.count i').style.width='100%';timer.elapsed=0}
  return
 }
 if(id.startsWith('chapter-')){
  const idx=Number(id.slice(8))
  if(memory.save&&memory.save.page!=='end'&&modalId!=='confirm')
   return show(card('Mulai dari bab ini?','replay',`<p>Progres aktif akan diganti. Bab, ilustrasi, dan akhir yang sudah terbuka akan tetap tersimpan.</p><div class="row">${btn('chapters','Batal')}${btn(id,'Mulai Bab','play','btn primary')}</div>`,'chapters'),'confirm')
  if(!idx)return start()
  s=clone(memory.chapters[idx]);return render()
 }
 if(id.startsWith('cg-'))return show(`<div class="viewCG">${img(id.slice(3),'Kenangan')+square('gallery','Kembali ke galeri','close')}</div>`,'picture')
 if(id.startsWith('end-')){
  const n=+id.at(-1)
  if(!memory.ends.includes(n))return show(card('Petunjuk akhir '+countLabel(n+1),'hint',`<p>${endings[n][3]}</p>${n===8?keepsakes()+mementos.map(([name,,hint],i)=>memory.keeps.includes(i)?'':`<p class="aside">${hint}</p>`).join(''):''}${primary('gallery','Kembali ke Galeri','back')}`,'gallery'),'picture')
  return show(`<div class="card centerText">${img(endings[n][1])}<h2>${endings[n][0]}</h2><p>${endings[n][2]}</p>${primary('gallery','Kembali','back')}</div>`,'picture')
 }
 switch(id){
 case 'start':return start()
 case 'resume':s=clone(memory.save);return render()
 case 'home':return home()
 case 'next':return next()
 case 'pause':return pause()
 case 'close':return hide()
 case 'gallery':return gallery()
 case 'again':return repeatChoice()
 case 'chapters':return menuChapters()
 case 'settings':return settings()
 case 'help':previousHelp=modalId;return help()
 case 'returnHelp':return previousHelp==='settings'?settings():pause()
 case 'history':
  show(card('Riwayat dialog','book',s.log.map(([,who,words])=>`<div class="historyLine"><em>${who}</em><p>${words}</p></div>`).join(''),'close',true),'history')
  $('.historyLine:last-child').scrollIntoView({block:'nearest'})
  return
 case 'sound':{
  memory.mute=!memory.mute
  if(!memory.mute&&!memory.vol)memory.vol=45
  persist();setAudio()
  const el=$('[data-action="sound"]')
  el.innerHTML=ico(memory.mute?'mute':'sound')
  el.title=memory.mute?'Nyalakan suara':'Bisukan suara'
  el.setAttribute('aria-label',el.title)
  return}
 case 'screen':
  try{
   const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
   p.catch(()=>notify('Layar penuh tidak tersedia di browser ini.'))
  }catch{notify('Layar penuh tidak tersedia di browser ini.')}
  return
 default:return playAction(id)
 }
}
function dismiss(){
 const close={picture:'gallery',confirm:'chapters',help:'returnHelp',settings:s?'pause':'close'}
 handle(close[modalId]||'close')
}
document.addEventListener('click',e=>{
 if(e.target===overlay)return dismiss()
 const el=e.target.closest('[data-action]')
 if(el&&!el.disabled)handle(el.dataset.action)
})
document.addEventListener('input',e=>{
 if(e.target.id==='frequencyBar'){
  updateFrequency(e.target.value)
  memory.save.freq=s.freq;persist()
 }
 if(e.target.id==='volume'){
  memory.vol=+e.target.value;memory.mute=false;setAudio();persist()
  const snd=$('[data-action="sound"]');snd.innerHTML=ico('sound');snd.title='Bisukan suara';snd.setAttribute('aria-label',snd.title)
 }
 if(e.target.id==='speed'){memory.speed=+e.target.value;persist()}
})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&timer&&overlay.hidden)pause()
 setAudio()
})
document.addEventListener('keydown',e=>{
 if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='Escape'){
  if(!overlay.hidden)dismiss()
  else if(s)handle('pause')
  return
 }
 if(!overlay.hidden||!s)return
 if(s.page==='choose'&&/^[123]$/.test(e.key)){
  const option=decisions[s.choice][2][+e.key-1]
  if(option)handle('pick-'+option[0])
  return
 }
 const focused=e.target.closest('button')&&e.target.matches(':focus-visible')
 if(s.page==='talk'&&[' ','Enter','ArrowRight'].includes(e.key)&&(!focused||e.key==='ArrowRight')){e.preventDefault();return handle('next')}
 if(s.page==='chase'&&s.run==='active'&&['ArrowRight','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();return move(e.key.slice(5))}
 if(s.page==='pin'){
  if(/^\d$/.test(e.key))return handle('num-'+e.key)
  if(e.key==='Backspace')return handle('hapus')
  if(e.key==='Enter'&&!focused)return handle('ok')
 }
 if(s.page==='wait'&&e.code==='Space'&&!focused){e.preventDefault();return handle('sneak')}
})
// Petals and dust are drawn separately, keeping every illustration still.
const canvas=$('#petals'),ctx=canvas.getContext('2d')
const particles=Array.from({length:53},(_,n)=>({x:Math.random(),y:Math.random(),sz:2+Math.random()*5,spin:Math.random()*6,v:.5+Math.random(),dust:n>17}))
function resize(){
 const d=Math.min(devicePixelRatio,2)
 canvas.width=innerWidth*d;canvas.height=innerHeight*d;ctx.scale(d,d)
}
function draw(dt){
 const w=innerWidth,h=innerHeight
 ctx.clearRect(0,0,w,h)
 if(!memory.animate||s&&!['talk','end'].includes(s.page))return
 for(const p of particles){
  if(s&&(!p.dust||lastArt==='janji2'||lastArt==='janji3'))continue
  p.spin+=dt*.001*p.v
  p.x+=dt*.000021*p.v*(p.dust?.3:1)+Math.cos(p.spin)*.000004*dt
  p.y+=dt*(p.dust?-.000014:.000046)*p.v
  if(p.y>1.03||p.y<-.03){p.y=p.dust?1.02:-.02;p.x=Math.random()}
  if(p.x>1.02)p.x=-.01
  ctx.save()
  ctx.translate(p.x*w,p.y*h);ctx.rotate(p.spin)
  ctx.globalAlpha=.5+.25*Math.sin(p.spin)
  ctx.beginPath()
  if(p.dust){ctx.arc(0,0,p.sz*.28,0,Math.PI*2);ctx.fillStyle='#ffe9ab'}
  else{const r=p.sz*1.22;ctx.scale(1,.62+Math.cos(p.spin)*.35);ctx.moveTo(-r,0);ctx.bezierCurveTo(-r*1.4,-r,r*.2,-r,r*1.6,0);ctx.bezierCurveTo(0,r,-r,r,-r,0);ctx.fillStyle='#ff99b5'}
  ctx.fill();ctx.restore()
 }
}
let lastTime=performance.now()
function loop(now){
 const dt=Math.min(100,now-lastTime)
 lastTime=now;tick(dt);draw(dt);requestAnimationFrame(loop)
}
window.addEventListener('resize',resize)
document.body.classList.toggle('still',!memory.animate)
home();resize();requestAnimationFrame(loop)

