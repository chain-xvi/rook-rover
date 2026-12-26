// Orthographic CPU render for browsers without WebGL.
import * as T from 'three'
import {PNG} from 'pngjs'
import {writeFileSync} from 'node:fs'
import {build} from './model.js'
const model=build()
const W=1440,H=1152, png=new PNG({width:W,height:H})
const depth=new Float32Array(W*H).fill(Infinity)
const camera=new T.OrthographicCamera(-135,135,108,-108,1,1600)
camera.position.set(380,310,490)
camera.lookAt(0,55,0)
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
 if(!m.isMesh)return
 const pos=m.geometry.attributes.position, index=m.geometry.index
 const vertex=i=>new T.Vector3().fromBufferAttribute(pos,index?index.getX(i):i).applyMatrix4(m.matrixWorld)
 for(let i=0;i<(index||pos).count;i+=3) triangle(vertex(i),vertex(i+1),vertex(i+2),m.material)
})
writeFileSync('docs/rook.png',PNG.sync.write(png))
