import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// X across the axle, Y up, Z forward. Approximate envelope in mm.
export function build(){
 const root=new T.Group(), layers=[]
 function group(layer=0){
   const g=new T.Group()
   root.add(g); layers.push([g,layer]); return g
 }
 const drive=group(), deck=group(1), power=group(2), vision=group(3), loom=group(1.5)
 const rubber=0x202329, tread=0x303239, black=0x131519, white=0xe6e5d9, alloy=0xb3b6b9,
       orange=0xff5216, dark=0x363941, gold=0xcd954a, pcb=0x124b4a, blue=0x2050ae
 const materials=new Map()
 function add(g,geometry,x,y,z,color){
   if(!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({
     color,roughness:color===alloy?.33:.66, metalness:color===alloy?.52:.08
   }))
   const m=new T.Mesh(geometry,materials.get(color))
   m.castShadow=m.receiveShadow=true
   g.add(m); m.position.set(x,y,z); return m
 }
 function box(g,x,y,z,w,h,d,c,r=0){
   return add(g,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),x,y,z,c)
 }
 function cyl(g,x,y,z,r,h,c,axis='y',n=32){
   const m=add(g,new T.CylinderGeometry(r,r,h,n),x,y,z,c)
   if(axis==='x') m.rotation.z=Math.PI/2
   if(axis==='z') m.rotation.x=Math.PI/2
   return m
 }
 function cable(points,c,r=.88){
   const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
   add(loom,new T.TubeGeometry(path,34,r,8,false),0,0,0,c)
 }
 // Two gearmotors, chunky split tread, recessed hubs and fasteners.
 for(const side of [-1,1]){
   const x=side*63
   box(drive,side*33,33,-7,23,20,45,0xf5ab12,2)
   cyl(drive,side*32,33,-37,10,26,alloy,'z')
   cyl(drive,side*48,33,7,5,21,alloy,'x')
   cyl(drive,x,33,7,30,24,rubber,'x',56)
   for(let j=0;j<32;j++) for(const s of [-1,1]){
     const a=2*Math.PI*(j+s*.11)/32
     const m=box(drive,x+s*6.3,33+30.7*Math.cos(a),7+30.7*Math.sin(a),12,4.6,4.4,tread,.7)
     m.rotation.order='XYZ';m.rotation.x=a;m.rotation.y=s*.21
   }
   for(const [offset,r,w,c] of [[12,27,1,rubber],[13,21,1.8,orange],[14,18,1,dark],[15,8,3,orange],[17,4,2,alloy],[18,2,1,black]]){
     cyl(drive,x+side*offset,33,7,r,w,c,'x',48)
   }
   for(let j=0;j<8;j++){
     const a=j*Math.PI/4
     box(drive,x+side*15,33+13*Math.cos(a),7+13*Math.sin(a),2.6,12,4,orange,.6).rotation.x=a
   }
 }
 cyl(drive,0,32,-62,12,22,alloy)
 box(drive,0,16,-62,22,15,20,dark,2)
 add(drive,new T.SphereGeometry(10,24,16),0,10,-62,alloy)
 box(deck,0,46,0,95,5,162,dark,2)
 box(deck,0,49,0,94,2,161,orange,1)
 for(const x of [-39,39]) for(const z of [-71,16,69]){
   cyl(deck,x,51,z,3.8,2,alloy,'y',6); cyl(deck,x,52,z,1.8,1,black,'y',6)
 }
 for(const s of [-1,1]) for(let i=0;i<6;i++) box(deck,s*42,50,27+i*5,5,1,2,black)
 // Battery pack and retention straps.
 box(power,0,62,-41,64,24,64,rubber,4)
 for(let i=-1;i<=1;i++){
   cyl(power,i*18,70,-41,8,50,black,'z')
   cyl(power,i*18,70,-58,8.1,13,orange,'z')
   cyl(power,i*18,70,-15,4,3,alloy,'z')
 }
 for(const z of [-69,-13]) box(power,0,71,z,63,15,5,dark,1)
 box(power,0,79,-41,64,2,10,dark,.8)
 box(power,33,66,-51,6,9,16,black,1)
 box(power,37,66,-51,4,6,10,0xdf3022,1)
 box(drive,0,30,0,34,21,90,dark,2)
 // Driver and camera board
 box(power,0,57,6,42,3,25,pcb,1)
 box(power,0,60,6,13,3,9,black)
 for(const s of [-1,1]){
   box(power,s*15,63,6,8,10,19,blue,1)
   for(let j=-1;j<2;j++) cyl(power,s*15,68,6+j*6,2,1,alloy)
   for(let j=0;j<8;j++) box(power,s*8,59, j*2,3,1,1,alloy)
   cyl(vision,s*28,69,44,3.5,38,gold,'y',6)
   cyl(vision,s*28,89,44,4,3,alloy,'y',6)
 }
 box(vision,0,86,44,68,3,32,black,1)
 box(vision,-15,90,44,19,5,22,alloy,1)
 box(vision,-15,92.6,44,12,.5,12,dark)
 for(let j=0;j<7;j++) box(vision,-18+j,93,44,.4,.3,9,alloy)
 for(const s of [-1,1]) for(let j=0;j<20;j++){
   cyl(vision,-25+j*2.6,88,44+s*13,1,1.5,gold,'y',8)
 }
 for(const z of [38,50]) {
   box(vision,31,90,z,8,4,9,alloy,.8)
   box(vision,35,90,z,.5,2.4,6,black)
 }
 for(const s of [-1,1]) box(vision,s*16,100,57,4,25,7,orange,1)
 box(vision,0,105,60,37,31,4,orange,2)
 box(vision,0,105,63,29,25,3,pcb,1)
 box(vision,0,105,66,21,21,6,black,1)
 for(const [z,r,d,c] of [[70,10,6,dark],[74,9,5,black],[77,8,2,tread],[78,6.6,2,black],[79,4.8,1,0x163657],[79.6,3,.6,0x0b161f]])
   cyl(vision,0,105,z,r,d,c,'z',48)
 cyl(vision,-1.7,107,80,1,.4,0x8abcdf,'z')
 for(const x of [-12,12]) for(const y of [95,115]) cyl(vision,x,y,65,1.4,1,alloy,'z',8)
 box(deck,0,59,76,27,20,5,orange,2)
 box(deck,0,60,79,22,14,2,blue)
 box(deck,0,60,81,12,7,3,black)
 for(const x of [-3,3]) cyl(deck,x,60,83,1.9,1,0x786080,'z')
 for(const x of [-9,9]) cyl(deck,x,60,81,1.3,1,gold,'z')
 for(let j=0;j<4;j++){
   cable([[15-j*3,63,14],[26-j*2,75,14],[43-j*2,81,18],[29-j*3,90,31]],[orange,black,0xe6b128,blue][j])
   cable([[-12+j*2,64,6],[-42,67+j*2,2],[-39,82+j*2,29],[-23+j*3,89,31]],[black,orange,white,black][j])
 }
 cable([[0,62,75],[-13,69,64],[-10,86,59]],black,1.6)
 return {root,explode(value){
   layers.forEach(([g,k])=>{g.position.y=k*26*value;g.visible=g!==loom||value<.15})
 }}
}
