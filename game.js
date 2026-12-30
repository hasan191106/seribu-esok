'use strict'
const $=q=>document.querySelector(q)
const stage=$('#stage'),hud=$('#hud'),overlay=$('#overlay'),game=$('#game')
const icons={
 play:'<path fill="currentColor" stroke="none" d="M5 4.7c0-1.7 1.7-2.6 3.1-1.8L21 10.3a2 2 0 0 1 0 3.4L8.1 21.1C6.7 22 5 21 5 19.3z"/>',
 book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
 gallery:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5-11 11"/>',
 sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
 settings:'<path d="m10 2-.5 2.3-2.7 1.5-2.3-.5-2 3.5L4.1 11v2l-1.6 2.2 2 3.5 2.3-.5 2.7 1.5L10 22h4l.5-2.3 2.7-1.5 2.3.5 2-3.5-1.6-2.2v-2l1.6-2.2-2-3.5-2.3.5-2.7-1.5L14 2z"/><circle cx="12" cy="12" r="3.4"/>',
 screen:'<path d="M9 4H5a1 1 0 0 0-1 1v4m11-5h4a1 1 0 0 1 1 1v4M9 20H5a1 1 0 0 1-1-1v-4m11 5h4a1 1 0 0 0 1-1v-4"/>',
 trophy:'<path d="M7 4h10v5a5 5 0 1 1-10 0zM7 6H3q0 6 5 6m9-6h4q0 6-5 6m-4 2v4m-4 3h8l-1-2H9z"/>',
 right:'<path d="m9 5 7 7-7 7"/>',back:'<path d="M20 12H4l7-7M4 12l7 7"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',check:'<path d="m5 12 5 5L20 7"/>',
 spark:'<path fill="currentColor" stroke="none" d="M12 0q1 11 11 12-10 1-11 12Q11 13 1 12 11 11 12 0"/>',
 flower:[0,72,144,216,288].map(n=>`<path fill="currentColor" stroke="none" transform="rotate(${n} 12 12)" d="M12 11C8 9 6 4 10 1l2 1.5L14 1c4 3 2 8-2 10"/>`).join(''),
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
 bag:'<rect x="4" y="6" width="16" height="15" rx="5"/><path d="M9 6a3 3 0 0 1 6 0M8 21v-6q0-2 2-2h4q2 0 2 2v6m-6-11h4"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
 look:'<circle cx="10.5" cy="10.5" r="6.7"/><path d="m16 16 5 5"/>',
 door:'<path d="M11 3H4v18h7m3-13 5 4-5 4m5-4H9"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
 home:'<path d="m2 11 10-8 10 8M5 9v12h5v-7h4v7h5V9"/>',
 note:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 11h6m-6 5h4"/>',
 key:'<circle cx="8" cy="8" r="5"/><path d="M12 12l9 9m-3-3 3-3m-6 0 2-2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',hint:'<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zm1 4h4"/>',
 replay:'<path d="M4 4v6h6m-6 0a8 8 0 1 1 1 7"/>',
 eye:'<path d="M2 12q10-16 20 0-10 16-20 0Z"/><circle cx="12" cy="12" r="3"/>',
 fast:'<path d="m4 6 8 6-8 6zM13 6l8 6-8 6z"/>',
 Left:'<path d="M21 12H3l7-7M3 12l7 7"/>',Right:'<path d="M3 12h18l-7-7m7 7-7 7"/>',Up:'<path d="M12 21V3l-7 7m7-7 7 7"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
 trash:'<path d="M21 5H9l-7 7 7 7h12zM12 10l4 4m0-4-4 4"/>',
 radio:'<rect x="2" y="8" width="20" height="13" rx="3"/><circle cx="8" cy="14.5" r="3"/><path d="M5 8l14-6m-5 11h5m-5 3h3"/>',
 camera:'<path d="M4 7h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2z"/><circle cx="12" cy="13" r="4"/>',
 ticket:'<path d="M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zm13 0v3m0 3v2m0 3v3"/>',
 letter:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
 paths:'<path d="M12 21v-8m0 0L5 6m7 7 7-7M4 11V5h6m4 0h6v6"/>'
}
function ico(name,cls=''){return `<svg aria-hidden="true" class="${cls}" viewBox="0 0 24 24">${icons[name]}</svg>`}
function btn(id,label,icon='',cls='btn'){return `<button data-action="${id}" class="${cls}">${icon?ico(icon):''}${label}</button>`}
function square(id,name,icon=id,cls='square'){return `<button class="${cls}" data-action="${id}" aria-label="${name}" title="${name}">${ico(icon)}</button>`}
const actionMenu=(id,label,icon,primary=false)=>btn(id,label+ico('right'),icon,'menuBtn'+(primary?' primary':''))
const asset=name=>'assets/'+name+'.webp'
const img=(name,alt='')=>`<img src="${asset(name)}" alt="${alt}">`
const card=(title,icon,body,close='close',big=false)=>`<section class="card ${big?'big':''}"><header>${ico(icon)}<h2>${title}</h2>${close?square(close,'Tutup','close','plain'):''}</header>${body}</section>`
const center=html=>`<div class="center">${html}</div>`
const primary=(id,label,icon)=>btn(id,label,icon,'btn primary wide')
const storage='seribu-esok:1'
const clone=obj=>JSON.parse(JSON.stringify(obj))
const countLabel=n=>String(n).padStart(2,'0')
let memory={save:null,chapters:[null],ends:[],seen:[],vol:45,mute:false,speed:22,easy:false,fx:true,animate:!matchMedia('(prefers-reduced-motion: reduce)').matches}
let persistent=true
try{Object.assign(memory,JSON.parse(localStorage.getItem(storage)||'{}'))}catch{persistent=false}
memory.keeps??=[]
memory.decisions??=[]
// Retain prior achievements and keep old in-progress conversations playable.
for(const old of [memory.save,...memory.chapters].filter(Boolean)){
 if(old.page==='talk'&&scripts[old.node])old.line=Math.min(old.line,scripts[old.node].length-1)
 if(old.node==='kenangan'&&old.page==='talk'&&!memory.keeps.includes(2))memory.keeps.push(2)
}
let s=null,letterTimer,completeText='',lastArt='',noticeTimer,modalId='',timer=null,activePhoto=0,lastFocus
const music=new Audio('assets/esok.mp3')
music.loop=true
music.preload='auto'
let audioContext
function setAudio(){
 music.volume=memory.mute?0:memory.vol/100*(s?.page==='chase'?.27:.68)
 if(memory.mute||document.hidden||!memory.vol)music.pause()
 else if(music.paused)music.play().catch(()=>{})
}
function clickEffect(good=false){
 if(memory.mute||!memory.fx||!window.AudioContext)return
 audioContext??=new AudioContext()
 if(audioContext.state==='suspended')audioContext.resume()
 const c=audioContext,o=c.createOscillator(),v=c.createGain()
 o.type='sine'
 o.connect(v);v.connect(c.destination)
 o.frequency.setValueAtTime(good?820:510,c.currentTime)
 o.frequency.exponentialRampToValueAtTime(good?1300:290,c.currentTime+.06)
 v.gain.setValueAtTime(.046,c.currentTime)
 v.gain.exponentialRampToValueAtTime(.0001,c.currentTime+(good?.25:.09))
 o.start();o.stop(c.currentTime+.28)
}
function persist(){
 try{localStorage.setItem(storage,JSON.stringify(memory))}catch{persistent=false}
}
function notify(msg){
 const note=$('#message')
 clearTimeout(noticeTimer)
 note.textContent=msg;note.classList.add('show')
 noticeTimer=setTimeout(()=>note.classList.remove('show'),2450)
}
function show(html,id){
 if(overlay.hidden)lastFocus=document.activeElement
 overlay.innerHTML=html;overlay.hidden=false;modalId=id
 stage.inert=true;hud.inert=true
 overlay.querySelector('button:not(:disabled)')?.focus({preventScroll:true})
}
function hide(){
 overlay.hidden=true;overlay.innerHTML='';modalId=''
 stage.inert=false;hud.inert=false
 if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})
}
function background(name){
 if(name===lastArt)return
 lastArt=name
 const parent=$('#landscape'),layer=document.createElement('div')
 layer.className='art'
 layer.dataset.art=name
 layer.style.backgroundImage=`url("${asset(name)}")`
 parent.style.setProperty('--scenery',layer.style.backgroundImage)
 parent.append(layer)
 while(parent.childElementCount>2)parent.firstChild.remove()
 setTimeout(()=>{if(parent.lastChild===layer)while(layer.previousSibling)layer.previousSibling.remove()},650)
}
function chapterInfo(){
 return `<div class="chapter glass">${ico('book')}<div><small>Bab ${countLabel(s.ch+1)}</small><b>${chapters[s.ch][0]}</b></div></div>`
}
function header(left='',extras=''){
 hud.innerHTML=left+`<div class="tools">${extras}${square('sound',memory.mute?'Nyalakan suara':'Bisukan suara',memory.mute?'mute':'sound')}${s?square('pause','Jeda'):square('settings','Pengaturan')+square('screen','Layar penuh')}</div>`
}
function home(){
 $('#message').classList.remove('show')
 clearInterval(letterTimer);timer=null;s=null;hide()
 game.dataset.page='menu';background('cover');header()
 const ongoing=memory.save&&memory.save.page!=='end'
 stage.innerHTML=`<section class="menu">
   <h1 class="title" aria-label="Seribu Esok"><span>Seribu</span><i>Esok</i>${ico('flower','floret')}${ico('spark','shimmer')}</h1>
   <div class="subtitle">Chemila ${ico('spark')} Hamim</div>
   <nav class="menuList" aria-label="Menu utama">
     ${actionMenu(ongoing?'resume':'start',ongoing?'Lanjutkan':'Mulai Cerita','play',true)}
     ${actionMenu('chapters','Pilih Bab','book')}
     ${actionMenu('gallery','Galeri','gallery')}
   </nav>
 </section>
 <button class="collection glass" data-action="gallery">${ico('trophy')} <b>${memory.ends.length} / ${endings.length}</b> Akhir ditemukan</button>`
}
function start(){
 s={page:'talk',ch:0,node:'pagi',line:0,items:[],log:[],room:'kamar',bake:0,photos:[],pin:'',failed:0}
 memory.chapters[0]=clone(s);render()
 if(!persistent)notify('Progres hanya tersimpan selama tab ini terbuka.')
}
function checkpoint(ch){
 s.ch=ch;memory.chapters[ch]=clone(s)
}
function talk(node,ch){
 s.page='talk';s.node=node;s.line=0
 if(ch!==undefined)checkpoint(ch)
 render()
}
function room(name,ch){
 s.page='room';s.room=name
 if(ch!==undefined)checkpoint(ch)
 render()
}
function page(name){s.page=name;render()}
function add(item){if(!has(item))s.items.push(item)}
function has(item){return s.items.includes(item)}
function unlock(name){if(!memory.seen.includes(name))memory.seen.push(name)}
function render(){
 $('#message').classList.remove('show')
 clearInterval(letterTimer);completeText='';timer=null
 hide()
 game.dataset.page=s.page;setAudio()
 header(chapterInfo())
 switch(s.page){
  case 'talk':dialogue();break
  case 'room':explore();break
  case 'bake':baking();break
  case 'phone':background('sore1');phone();break
  case 'pin':keypad();break
  case 'wait':stealth();break
  case 'chase':chase();break
  case 'paper':medical();break
  case 'end':finale();break
  case 'choose':showChoices();break
  case 'radio':tuner();break
  case 'trains':departures();break
  case 'film':darkroom();break
 }
 memory.save=clone(s);persist()
}
function dialogue(){
 const lines=scripts[s.node],i=s.line
 const [,speaker,line]=lines[i]
 const words=personalLine(s.node,i,line)
 const art=lines.slice(0,i+1).reverse().find(row=>row[0])[0]
 background(art)
 if(galleryArt.includes(art))unlock(art)
 const key=s.node+'-'+i
 if(s.log.at(-1)?.[0]!==key)s.log.push([key,speaker,words])
 stage.innerHTML=`<div class="speech" data-action="next"><article class="dialogue glass">
 <div class="speaker ${speaker.startsWith('Hamim')?'blue':''}">${ico('flower')}${speaker}</div>
 ${btn('history','Riwayat','book','plain history')}
 <p id="words" aria-live="polite"></p>
 <button class="next" data-action="next">Lanjut ${ico('right')}</button>
 </article></div>`
 const target=$('#words')
 completeText=words
 if(!memory.speed||!memory.animate)target.textContent=words
 else{
  const started=performance.now()
  letterTimer=setInterval(()=>{
   const n=1+Math.floor((performance.now()-started)/memory.speed)
   target.textContent=words.slice(0,n)
   if(n>=words.length)clearInterval(letterTimer)
  },16)
 }
}
function next(){
 if(s.page!=='talk')return
 const p=$('#words')
 if(p.textContent!==completeText){clearInterval(letterTimer);p.textContent=completeText;return}
 if(++s.line<scripts[s.node].length)return render()
 switch(s.node){
  case 'pagi':return room('kamar')
  case 'jendela':case 'foto':add(s.node);return room('kamar')
  case 'pintu':return choose('pintu')
  case 'jendelaBuka':case 'rahasiakan':return talk('dapur',1)
  case 'dapur':return room('dapur')
  case 'jadi':return choose('jadi')
  case 'beri':case 'simpan':return talk('taman',2)
  case 'taman':return room('taman')
  case 'curiga':add('ponsel');return talk('negatif',3)
  case 'negatif':return room('lorong')
  case 'kunci':add('kunci');return room('lorong')
  case 'masuk':case 'meja':add(s.node);return room('rahasia')
  case 'kotak':return page('paper')
  case 'lari':s.run='intro';return page('chase')
  default:return continueRoute(s.node)
 }
}
function finale(){
 const n=s.ending
 if(!memory.ends.includes(n))memory.ends.push(n)
 background(endings[n][1]);header()
 stage.innerHTML=center(`<section class="card centerText"><div class="eyebrow">${n===8?'Akhir rahasia':'Akhir '+countLabel(n+1)} · ${memory.ends.length} dari ${endings.length} ditemukan</div><h2>${endings[n][0]}</h2><p>${endings[n][2]}</p><div class="stack">${s.lastChoice?primary('again','Ulangi Pilihan Terakhir','replay'):''}${memory.chapters[3]?btn('chapter-3','Kembali ke Bab 4','paths'):''}${btn('home','Menu Utama','home')}</div></section>`)
}

