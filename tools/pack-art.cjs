// Convert the full-resolution paintings to browser assets. Panels have a small bleed around each frame.
const sharp=require("sharp")
const path=require("node:path")
const root=process.argv[2]
async function save(key,prefix,panels=false,cx=.5,cy=.5) {
 const file=path.join(root,require("node:fs").readdirSync(root).find(s=>s.startsWith("exec-"+prefix)))
 const {width:w,height:h}=await sharp(file).metadata()
 console.log(key,w,h)
 const x=Math.round(cx*w),y=Math.round(cy*h)
 for(let k=0;k<(panels?4:1);k++){
   const img=sharp(file)
   if(panels)img.extract({left:k%2?x+6:3,top:k>1?y+5:3,width:(k%2?w-x:x)-10,height:(k>1?h-y:y)-9})
   const name=key==="rumah"?["kamar","dapur","lorong","rahasia"][k]:key+(panels?k:"")
   await img.webp({quality:panels?95:92}).toFile("assets/"+name+".webp")
 }
}
async function pack(){
 await save("cover","e0a8e7c0")
 await save("rumah","96ef024f",true)
 await save("pagi","ed3d602a",true)
 await save("sore","f53fb0ca",true)
 await save("kenangan","a8084331",true)
 await save("janji","787ec75a",true)
 await save("kotak","8b913eb3",true)
 await save("suara","906c5fb3",true)
 await save("rel","cd319e08",true)
 await save("film","73dc3e38",true)
 await save("esok","062f450f",true)
}
pack()
