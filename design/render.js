// Orthographic CPU render for browsers without WebGL.
import * as T from 'three'
import {PNG} from 'pngjs'
import {writeFileSync} from 'node:fs'
import {build} from './model.js'
const model=build()
model.explode(0)
const W=1440,H=1152, png=new PNG({width:W,height:H})
const depth=new Float32Array(W*H).fill(Infinity)
const camera=new T.OrthographicCamera(-90,90,72,-72,1,1600)
camera.position.set(380,310,490)
camera.lookAt(0,38,0)
camera.updateMatrixWorld()
model.root.updateMatrixWorld()
const sun=new T.Vector3(-.25,1,.6).normalize()
function triangle(a,b,c,material){
 const ab=b.clone().sub(a), ac=c.clone().sub(a)
 const normal=ab.cross(ac).normalize()
 const intensity=.49+.88*Math.max(0,normal.dot(sun))+.27*Math.max(0,normal.x)
 const color=material.color.clone().multiplyScalar(intensity).convertLinearToSRGB()
 for(const p of [a,b,c]){
   p.project(camera);p.x=(p.x+1)*W/2;p.y=(1-p.y)*H/2
 }
 const det=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y)
 if(det>=0)return
 const l=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x))),r=Math.min(W-1,Math.ceil(Math.max(a.x,b.x,c.x)))
 const t=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y))),d=Math.min(H-1,Math.ceil(Math.max(a.y,b.y,c.y)))
 for(let y=t;y<=d;y++)for(let x=l;x<=r;x++){
    let u=((b.y-c.y)*(x-c.x)+(c.x-b.x)*(y-c.y))/det
    let v=((c.y-a.y)*(x-c.x)+(a.x-c.x)*(y-c.y))/det
    if(u<0||v<0||u+v>1)continue
    let z=a.z*u+b.z*v+c.z*(1-u-v),i=y*W+x
    if(z>=depth[i])continue
    depth[i]=z
    png.data[i*4]=Math.min(255,color.r*255);png.data[i*4+1]=Math.min(255,color.g*255)
    png.data[i*4+2]=Math.min(255,color.b*255);png.data[i*4+3]=255
 }
}
model.root.traverse(m=>{
 if(!m.isMesh || !m.visible || !m.parent.visible)return
 const pos=m.geometry.attributes.position, index=m.geometry.index
 const vertex=i=>new T.Vector3().fromBufferAttribute(pos,index?index.getX(i):i).applyMatrix4(m.matrixWorld)
 for(let i=0;i<(index||pos).count;i+=3) triangle(vertex(i),vertex(i+1),vertex(i+2),m.material)
})
// At 1440 px across 180 model mm the 20 mm scale spans exactly 160 pixels.
function ink(x,y,w,h){
 for(let u=x;u<x+w;u++)for(let v=y;v<y+h;v++)
   png.data.set([40,41,38,255],4*(u+W*v))
}
ink(60,H-56,160,6)
for(const x of [60,140,220])ink(x-3,H-66,6,26)
const letters=['11110/00001/00001/01110/10000/10000/11111','01110/10001/10001/10001/10001/10001/01110','00000/00000/11010/10101/10101/10101/10101']
for(const [x,i] of [[68,0],[104,1],[147,2],[183,2]]) letters[i].split('/').forEach((row,r)=>[...row].forEach((v,c)=>{if(v==='1')ink(x+c*6,H-122+r*6,6,6)}))
writeFileSync('docs/rook.png',PNG.sync.write(png))
