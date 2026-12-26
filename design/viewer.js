import * as T from 'three'
import {walkthrough} from './walkthrough.js'
import {build} from './model.js'

const stage=document.querySelector('#stage'),canvas=stage.querySelector('canvas')
const ctx=canvas.getContext('webgl2',{alpha:true,antialias:true})
if (!ctx){
 document.querySelectorAll('a[href^="#step-"]').forEach(link=>link.href='https://github.com/chain-xvi/rook-rover/blob/main/ASSEMBLY.md')
 document.querySelector('#note').textContent='3D requires WebGL 2. Open Assembly steps for the numbered guide.'
} else {
 const renderer=new T.WebGLRenderer({canvas,context:ctx,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,2))
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,1800)
 const model=build()
 const sun=new T.DirectionalLight(0xfff9f2,2.4)
 sun.position.set(-100,260,150)
 const rim=new T.DirectionalLight(0xe4eeff,1.65)
 rim.position.set(200,150,-150)
 scene.add(model.root,sun,rim,new T.HemisphereLight(0xffffff,0xdfd7d2,1.83))
 const select=document.querySelector('#focus'), note=document.querySelector('#note')
 const notes={
   all:'M1 · 80 × 92 mm platform with rear skid. Concept only. Exploded gaps are exaggerated. Select a module for its parts list.',
   mount:'M2 · Four 12 mm M3 posts, eight M3 × 8 screws and eight washers. Confirm the kit hole pattern and thread depth.',
   vision:'E1 · Disconnect power and unplug the harness. Release the board clips and camera bracket together. Protect the ribbon.',
   drive:'D1 · Two snap saddles, two continuous servos, two matching horns, two 50 mm wheels with tyres and two centre screws. Integral rear skid.',
   power:'P1 · Protected battery in side clips, switched power module and factory harnesses. Cable routes are schematic.'
 }
 let yaw=.66,pitch=.41,amount=0,target=0,raf=0
 let guide
 function draw(){
   const w=stage.clientWidth,h=stage.clientHeight
   if(!w||!h)return
   const focus=select.value
   if(guide?.active)guide.place()
   else model.explode(amount,focus)
   const bounds=new T.Box3()
   model.root.updateMatrixWorld()
   for(const mesh of model.meshes)if(mesh.visible && mesh.parent.visible)bounds.expandByObject(mesh)
   const center=bounds.getCenter(new T.Vector3())
   const size=bounds.getSize(new T.Vector3())
   const width=Math.abs(size.x*Math.cos(yaw))+Math.abs(size.z*Math.sin(yaw))
   const depth=Math.abs(size.z*Math.cos(yaw))+Math.abs(size.x*Math.sin(yaw))
   const height=size.y*Math.cos(pitch)+depth*Math.abs(Math.sin(pitch))
   let scale=Math.max(height,width*h/w)*1.09
   if(guide?.active)scale=guide.fit(center,scale,h/w)
   const unit=[1,2,5,10,20,40,50,100].find(n=>n*h/scale>=46)||100
   const ruler=document.querySelector('#ruler')
   ruler.style.width=(unit*h/scale)+'px'
   ruler.textContent=unit+' mm'
   camera.top=scale/2;camera.bottom=-scale/2
   camera.right=scale*w/h/2;camera.left=-camera.right
   camera.updateProjectionMatrix()
   const cy=center.y
   camera.position.set(center.x+600*Math.sin(yaw)*Math.cos(pitch),cy+600*Math.sin(pitch),center.z+600*Math.cos(yaw)*Math.cos(pitch))
   camera.lookAt(center)
   renderer.render(scene,camera)
   if(guide?.active)guide.markers(camera,w,h)
 }
 function fit(){
   renderer.setSize(stage.clientWidth,stage.clientHeight,false)
   draw()
 }
 fit()
 new ResizeObserver(fit).observe(stage)
 stage.classList.add('ready')
 const button=document.querySelector('#layers')
 function update(){
   amount+=(target-amount)*.18
   if(Math.abs(target-amount)<.005 || matchMedia('(prefers-reduced-motion: reduce)').matches)amount=target
   draw()
   raf=amount===target?0:requestAnimationFrame(update)
 }
 function split(n){
   target=n
   button.textContent=n?'Assemble':'Explode'
   button.setAttribute('aria-pressed',String(!!n))
   if(!raf)update()
 }
 button.onclick=()=>split(1-target)
 select.onchange=()=>{
   if(guide?.active)guide.exit()
   note.textContent=notes[select.value]
   yaw=.66
   pitch=select.value==='drive'?-.46:select.value==='mount'?.23:.41
   split(['all','power'].includes(select.value)?0:1)
 }
 document.querySelector('#home').onclick=()=>{select.value='all';select.onchange()}
 note.textContent=notes.all
 guide=walkthrough(model,(y,p)=>{yaw=y;pitch=p},draw,()=>document.querySelector('#home').onclick())
 guide.sync()
 let prev=null
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);prev=e}
 canvas.onlostpointercapture=()=>prev=null
 canvas.onpointermove=e=>{
   if(!prev)return
   yaw-=(e.clientX-prev.clientX)*.011
   pitch=Math.max(-1.38,Math.min(1.38,pitch+(e.clientY-prev.clientY)*.008))
   prev=e;draw()
 }
 canvas.onkeydown=e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     e.preventDefault();yaw+=e.key==='ArrowRight'?.2:-.2;draw()
   }
 }
}
