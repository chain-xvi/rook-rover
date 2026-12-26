import {bridge as b,posts} from './bridge.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// X across the axle, Y up, Z forward. Approximate envelope in mm.
export function build(){
 const root=new T.Group(), layers=[]
 function group(layer=0,name='drive'){
   const g=new T.Group()
   g.name=name; root.add(g); layers.push([g,layer]); return g
 }
 const drive=group(), deck=group(1,'deck'), power=group(2,'power'), vision=group(3,'vision'), loom=group(1.5,'loom')
 const mounts=group(.5,'mounts')
 const lower=group(.48,'lower bolts'),upper=group(4.1,'upper bolts'), pillars=group(1.84,'posts')
 const rings=[group(.84,'lower washers'),group(3.55,'upper washers')]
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
 // Perforated plates. Extrude along local Z, then lay flat.
 function plate(g,w,d,y,z,color){
   const outline=new T.Shape(), a=w/2,h=d/2,r=3
   outline.moveTo(-a+r,-h)
   outline.lineTo(a-r,-h);outline.absarc(a-r,-h+r,r,-Math.PI/2,0,false)
   outline.lineTo(a,h-r);outline.absarc(a-r,h-r,r,0,Math.PI/2,false)
   outline.lineTo(-a+r,h);outline.absarc(-a+r,h-r,r,Math.PI/2,Math.PI,false)
   outline.lineTo(-a,-h+r);outline.absarc(-a+r,-h+r,r,Math.PI,1.5*Math.PI,false)
   for(const [x,v] of posts){
     const path=new T.Path()
     path.absarc(x,z-b.centerZ-v,b.clearance/2,0,Math.PI*2,true)
     outline.holes.push(path)
   }
   const geo=new T.ExtrudeGeometry(outline,{depth:b.thick,bevelEnabled:false})
   add(g,geo,0,y,z,color).rotation.x=-Math.PI/2
 }
 function ring(g,x,y,z,outer,inner,thickness,color,sides=48){
   const shape=new T.Shape(), hole=new T.Path()
   for(let i=0;i<=sides;i++){
     const a=i*2*Math.PI/sides
     shape[i?'lineTo':'moveTo'](outer*Math.cos(a),outer*Math.sin(a))
   }
   hole.absarc(0,0,inner,0,2*Math.PI,true)
   shape.holes.push(hole)
   const geo=new T.ExtrudeGeometry(shape,{depth:thickness,bevelEnabled:false})
   add(g,geo,x,y,z,color).rotation.x=-Math.PI/2
 }
 function bolt(g,x,y,z,sign){
   const joint=y+sign*b.washer
   cyl(g,x,joint-sign*b.screw/2,z,1.31,b.screw,alloy)
   for(let i=0;i<16;i++) cyl(g,x,joint-sign*(i+.5)*.5,z,1.5,.24,alloy,'y',12)
   cyl(g,x,joint+sign*1.5,z,2.75,3,alloy)
   cyl(g,x,joint+sign*3.01,z,1.44,.05,black,'y',6)
 }
 // All layout coordinates in mm, +Z forward. One small 360° servo per wheel.
 const wheels=group(0,'wheels'), hubs=group(0,'screws')
 for(const s of [-1,1]){
   const x=s*25
   box(drive,x,24,12,24,12.2,23,blue,1.3)
   box(drive,s*37.6,24,12,1.5,12,29,blue)
   // One moulded snap saddle per servo. Outer flanges grip the body.
   box(mounts,x,32,12,23,4,22,white,.6)
   for(const z of [-.6,24.6]){
     box(mounts,x,25,z,22,17,2,white,.5)
     box(mounts,x,17,z+(z<0?1:-1),22,2,4,white,.4)
   }
   box(drive,x,24,9,24.5,13,4,black,.4)
   cyl(drive,s*39,25,16,5.5,3.8,blue,'x')
   cyl(drive,s*41,25,16,2.4,4,alloy,'x')
   cyl(wheels,s*44.5,25,16,24,3,orange,'x',56)
   cyl(wheels,s*44.5,25,16,25,3.6,rubber,'x',56)
   cyl(wheels,s*46.4,25,16,23.5,.4,orange,'x',56)
   cyl(wheels,s*42.5,25,16,4,2.5,white,'x')
   for(let j=0;j<4;j++){
     const a=j*Math.PI/2
     box(wheels,s*42.5,25+8*Math.cos(a),16+8*Math.sin(a),1.2,11,3.8,white,.6).rotation.x=a
     cyl(wheels,s*46.7,25+17*Math.cos(a),16+17*Math.sin(a),2.1,.4,dark,'x',16)
   }
   cyl(wheels,s*46.7,25,16,5,.5,black,'x')
   cyl(hubs,s*46.9,25,16,1.8,1.2,alloy,'x')
   cyl(hubs,s*44,25,16,.9,5,alloy,'x')
   for(let j=0;j<2;j++)box(hubs,s*47.55,25,16,.15,j?2.6:.6,j?.6:2.6,black)
   for(let j=0;j<3;j++)cable([[s*15,23+j,3],[s*7,20,-7],[s*31,27,-19],[s*30,43,-33],[s*12+j-1,50,-38]], [black,0xe83221,orange][j],.62)
 }
 // Integral rear skid with a smooth foot.
 for(const s of [-1,1])box(drive,s*7,18,-34,3,32,14,dark,1)
 box(drive,0,2,-34,17,4,17,white,1.9)
 const base=34, tray=base+b.thick+b.post
 plate(deck,80,92,base,0,orange)
 plate(vision,b.width,b.depth,tray,b.centerZ,dark)
 for(const [x,v] of posts){
   const z=b.centerZ+v
   ring(pillars,x,37,z,3.18,1.5,b.post,gold,6)
   ring(rings[0],x,base-b.washer,z,3.5,1.6,b.washer,white)
   ring(rings[1],x,tray+b.thick,z,3.5,1.6,b.washer,white)
   bolt(upper,x,tray+b.thick,z,1)
   bolt(lower,x,base,z,-1)

 }
 // Prewired protected pack and a plug-in distribution module. Concept dimensions.
 box(power,0,42,-5,50,10,56,dark,2)
 box(power,0,47,-14,32,.5,14,alloy)
 for(const x of [-26,26]){
   box(power,x,42,-5,2,10,45,black,.4)
   box(power,x,47.5,-5,5,1,45,black,.4)
 }
 box(power,0,42,-38,46,9,10,pcb,1)
 for(const x of [-12,12])box(power,x,48,-38,9,5,6,white,.5)
 box(power,0,48,-39,8,4,6,black,.5)
 box(power,1,51,-39,4,3,4,orange,.4)
 box(power,0,42,-44,8,4,4,alloy,.6)
 for(const s of [-1,1]){
   cable([[s*12,50,-38],[s*9,55,-42],[s*7,63,-29],[s*15,59,5]],s===1?orange:black)
   box(vision,s*18,55,18,9,6,17,white)
   box(vision,s*18,58,2,8,12,2,white,.5)
   box(vision,s*18,62,4,8,2,4,white,.3)
 }
 box(vision,0,62,31,10,.5,10,gold)
 box(vision,0,59,18,65,2,29,black,1)
 box(vision,-15,62,18,19,4,19,alloy,1)
 for(let i=0;i<7;i++)box(vision,-19+i,64.1,18,.5,.3,9,dark)
 for(const s of [-1,1])for(let j=0;j<20;j++)cyl(vision,-25+j*2.54,60,18+s*12,1,1,gold,'y',8)
 for(const z of [12,24]){
   box(vision,31,62,z,8,4,9,alloy,.8)
   box(vision,35,62,z,.5,2.4,6,black)
 }
 box(vision,0,66,34,25,28,2,orange,1)
 box(vision,0,70,36,19,17,2,pcb,1)
 for(const s of [-1,1])box(vision,s*9,70,37,2,14,2,orange)
 box(vision,0,70,39,14,14,4,black,1)
 for(const [z,r,d,c] of [[42,6.6,4,dark],[45,6,3,black],[47,5,1,tread],[47.6,4,.7,black],[48,3,.5,0x183553],[48.3,2,.4,0x0b161f]])
   cyl(vision,0,70,z,r,d,c,'z',48)
 cyl(vision,-1,71,48.6,.65,.3,0x8abcdf,'z')
 return {root,explode(value,focus='all'){
   const names={mount:['posts','upper bolts','lower bolts','upper washers','lower washers','vision','deck'],drive:['drive','mounts','wheels','screws','deck'],power:['power','deck','loom'],vision:['vision','deck']}
   for(const [g,k] of layers){
     g.position.y=k*18*value
     g.visible=focus==='all' ? (g!==loom||value<.15) : names[focus].includes(g.name)
   }
   for(const g of [wheels,hubs])for(const mesh of g.children){
     if(mesh.userData.x===undefined)mesh.userData.x=mesh.position.x
     mesh.position.x=mesh.userData.x+Math.sign(mesh.userData.x)*value*(g===wheels?14:25)
   }
 }}
}
