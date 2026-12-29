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
   await img.webp({quality:panels?95:92}).toFile("assets/"+key+(panels?k:"")+".webp")
 }
}
async function pack(){
 await save("cover","20563ac5")
 await save("pagi","c59cc4c3",true)
 await save("sore","2343392c",true)
 await save("kenangan","8a189db9",true)
 await save("janji","56f9c716",true)
 await save("kotak","97f7ee65",true)
 await save("kamar","8fc424c4")
 await save("dapur","461f5ec2")
 await save("lorong","c1e5bfc6")
 await save("rahasia","278ac76b")
}
pack()
