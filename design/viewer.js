import * as T from 'three'
import {build} from './model.js'

const stage=document.querySelector('#stage'),canvas=stage.querySelector('canvas')
const ctx=canvas.getContext('webgl2',{alpha:true,antialias:true})
if (ctx) {
 const renderer=new T.WebGLRenderer({canvas,context:ctx,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,2))
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,1800)
 const model=build()
 const sun=new T.DirectionalLight(0xfff9f2,2.4)
 sun.position.set(-100,260,150)
 const rim=new T.DirectionalLight(0xe4eeff,1.65)
 rim.position.set(200,150,-150)
 scene.add(model.root,sun,rim,new T.HemisphereLight(0xffffff,0xdfd7d2,1.83))
 let yaw=.66,pitch=.41,amount=0,target=0,raf=0
 function draw(){
   const w=stage.clientWidth,h=stage.clientHeight
   if(!w||!h)return
   const scale=Math.max(210+amount*68,258*h/w)
   camera.top=scale/2;camera.bottom=-scale/2
   camera.right=scale*w/h/2;camera.left=-camera.right
   camera.updateProjectionMatrix()
   const cy=55+amount*39
   camera.position.set(600*Math.sin(yaw)*Math.cos(pitch),cy+600*Math.sin(pitch),600*Math.cos(yaw)*Math.cos(pitch))
   camera.lookAt(0,cy,0)
   model.explode(amount)
   renderer.render(scene,camera)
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
 document.querySelector('#home').onclick=()=>{yaw=.66;pitch=.41;split(0);draw()}
 let prev=null
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);prev=e}
 canvas.onlostpointercapture=()=>prev=null
 canvas.onpointermove=e=>{
   if(!prev)return
   yaw-=(e.clientX-prev.clientX)*.011
   pitch=Math.max(.08,Math.min(1.38,pitch+(e.clientY-prev.clientY)*.008))
   prev=e;draw()
 }
 canvas.onkeydown=e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     e.preventDefault();yaw+=e.key==='ArrowRight'?.2:-.2;draw()
   }
 }
}
