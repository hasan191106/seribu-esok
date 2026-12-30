// Bundle all runtime files for a single offline HTML. Requires only Node.js.
const fs=require('node:fs')
const path=require('node:path')
process.chdir(path.resolve(__dirname,'..'))
const text=file=>fs.readFileSync(file,'utf8')
const data=(file,mime)=>'data:'+mime+';base64,'+fs.readFileSync(file).toString('base64')
const bitmaps={}
for(const file of fs.readdirSync('assets')){
 if(file.endsWith('.webp'))bitmaps[path.basename(file,'.webp')]=data('assets/'+file,'image/webp')
}
const licenses=['CormorantGaramond','NunitoSans'].map(f=>text('assets/'+f+'.txt')).join('\n')
const bundle=text('index.html')
 .replace('<head>','<head>\n<!--\n'+licenses.replaceAll('--','—')+'\n-->')
 .replace(/<link rel="stylesheet" href="(.*?)">/g,(_,file)=>'<style>\n'+text(file)
   .replace(/url\((assets\/\w+\.woff2)\)/g,(_,src)=>'url('+data(src,'font/woff2')+')')+'\n</style>')
 .replace(/<script src="(.*?)"><\/script>/g,(_,file)=>{
  let js=text(file)
  if(file==='game.js'){
   js=js.replace("const asset=name=>'assets/'+name+'.webp'",'const bitmaps='+JSON.stringify(bitmaps)+';const asset=name=>bitmaps[name]')
        .replace('assets/esok.mp3',data('assets/esok.mp3','audio/mpeg'))
  }
  return '<script>\n'+js+'\n</script>'
 })
if(/assets\//.test(bundle)||Object.keys(bitmaps).length!==41)throw new Error('Periksa kembali aset game.')
fs.writeFileSync('Seribu Esok.html',bundle)
console.log('Seribu Esok.html',Math.round(Buffer.byteLength(bundle)/1024),'KiB')
