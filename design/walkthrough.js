import * as T from 'three'
import {steps} from './steps.js'

const el=id=>document.getElementById(id)
const labels=[...el('markers').querySelectorAll('g')]
const clamp=(v,min,max)=>Math.max(min,Math.min(v,max))
const pad=n=>String(n).padStart(2,'0')
const startHash=()=>location.hash.match(/^#step-(\d+)$/)

export function walkthrough(model,rotate,draw,reset){
 let index=-1,spread=0,ghost=false,detail='',frame=0
 const jump=el('jump')
 let traceFrame=0,route=null,position=null,cameraRef
 function stopTrace(){
   cancelAnimationFrame(traceFrame)
   position=null
   el('tracer').setAttribute('visibility','hidden')
   el('trace').textContent='Trace cable'
 }
 function projectTrace(){
   if(!position)return
   const pt=position.clone().project(cameraRef)
   const marker=el('tracer')
   marker.setAttribute('cx',(1+pt.x)*el('stage').clientWidth/2)
   marker.setAttribute('cy',(1-pt.y)*el('stage').clientHeight/2)
   marker.setAttribute('visibility','visible')
 }
 el('trace').onclick=()=>{
   if(position){stopTrace();return}
   detail='joint'
   update()
   el('trace').textContent='Stop trace'
   const start=performance.now()
   const reverse=['usb','charge'].includes(steps[index].id)
   function tick(t){
     const u=Math.min(1,(t-start)/2400)
     position=route.getPointAt(reverse?1-u:u)
     projectTrace()
     if(t-start<2720)traceFrame=requestAnimationFrame(tick)
     else stopTrace()
   }
   tick(start)
 }
 labels.forEach((g,i)=>g.addEventListener('click',()=>el(i?'point-b':'point-a').click()))
 steps.forEach((s,i)=>jump.add(new Option(pad(i+1)+'   /   '+s.title,String(i))))
 const controls=['guide','guide-tools','markers']
 function update(){
   const s=steps[index]
   el('seat').textContent=spread>.5?'Fit parts':'Separate'
   el('seat').hidden=!s.move
   el('zoom').textContent=detail?'Full view':'Close-up'
   el('ghost').setAttribute('aria-pressed',String(ghost))
   for(const p of ['a','b'])el('point-'+p).setAttribute('aria-pressed',String(detail===p))
   draw()
 }
 function home(){
   stopTrace()
   const s=steps[index]
   rotate(...s.angle)
   detail=s.depth && s.depth<=50 && s.wire?'joint':''
   spread=s.move?1:0
   ghost=s.id==='leadL'||s.id==='leadR'
   cancelAnimationFrame(frame)
   update()
 }
 function show(i){
   index=clamp(i,0,steps.length-1)
   const s=steps[index]
   controls.forEach(id=>el(id).removeAttribute('hidden'))
   el('walkthrough').classList.add('guided')
   const paths=model.meshes.filter(m=>m.userData.step===index && m.userData.path)
   route=paths[Math.floor(paths.length/2)]?.userData.path
   el('trace').hidden=!route
   jump.value=index
   el('progress').textContent='Step '+pad(index+1)+' / '+steps.length+' · '+(s.screw?s.id:s.wire?'Wiring':'Assembly')
   el('fill').style.width=(index+1)*100/steps.length+'%'
   el('task').textContent=s.title
   el('action').textContent=s.action
   el('equipment').textContent=s.parts
   for(const p of ['a','b']) {
     const btn=el('point-'+p)
     btn.querySelector('span').textContent=s[p][0]
     btn.title='Focus on '+s[p][0]
   }
   el('warning').textContent=s.wire?'Illustrative sockets. Confirm pins, polarity and voltage in the exact kit manual before connecting.':'Concept layout. '+(s.index!==undefined?'Hole coordinates start at the plate’s rear left, looking forward. ':'')+'Check kit fit. Separated gaps are exaggerated.'
   el('back').disabled=index===0
   el('next').textContent=index===steps.length-1?'Finish ✓':'Next →'
   home()
   el('walkthrough').scrollIntoView({block:'start'})
 }
 function exit(){
   stopTrace()
   cancelAnimationFrame(frame)
   controls.forEach(id=>el(id).setAttribute('hidden',''))
   el('walkthrough').classList.remove('guided')
   index=-1
 }
 function navigate(i){
   history.replaceState(null,'','#step-'+(i+1))
   show(i)
 }
 function leave(){
   history.replaceState(null,'','#model')
   exit()
   reset()
   el('model').scrollIntoView({block:'center'})
 }
 function sync(){
   const match=startHash()
   if(match)show(Number(match[1])-1)
   else if(index>=0){exit();reset()}
 }
 window.addEventListener('hashchange',sync)
 document.querySelectorAll('a[href^="#step-"]').forEach(link=>link.addEventListener('click',e=>{
   if(link.hash===location.hash){e.preventDefault();sync()}
 }))
 el('leave').onclick=leave
 el('next').onclick=()=>index===steps.length-1?leave():navigate(index+1)
 el('back').onclick=()=>navigate(index-1)
 jump.onchange=()=>navigate(Number(jump.value))
 el('recenter').onclick=home
 el('ghost').onclick=()=>{ghost=!ghost;update()}
 el('zoom').onclick=()=>{detail=detail?'':'joint';update()}
 for(const p of ['a','b'])el('point-'+p).onclick=()=>{detail=detail===p?'':p;update()}
 el('seat').onclick=()=>{
   cancelAnimationFrame(frame)
   const target=spread>.5?0:1,begin=performance.now(),initial=spread
   const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
   function tick(t){
     const u=reduce?1:clamp((t-begin)/670,0,1)
     spread=initial+(target-initial)*u*u*(3-2*u)
     update()
     if(u<1)frame=requestAnimationFrame(tick)
   }
   tick(begin)
 }
 function points(){
   const s=steps[index],a=new T.Vector3(...s.a.slice(1)),b=new T.Vector3(...s.b.slice(1))
   if(s.move)a.addScaledVector(new T.Vector3(...s.move),spread)
   return {a,b}
 }
 function fit(center,scale,ratio){
   if(!detail)return scale*1.12
   const s=steps[index],p=points()
   if(detail==='joint'){
     if(route){
       const box=new T.Box3().setFromPoints(route.getPoints(48))
       box.expandByPoint(p.a).expandByPoint(p.b).getCenter(center)
       return Math.max(34,box.getSize(new T.Vector3()).length()*1.28)*Math.max(1,ratio)
     }
     center.lerpVectors(p.a,p.b,.5)
     return Math.max(s.depth||82,p.a.distanceTo(p.b)*1.46)*Math.max(1,ratio)
   }
   center.copy(p[detail])
   return (s.screw?27:s.wire?33:51)*Math.max(1,ratio)
 }
 function markers(camera,w,h){
   cameraRef=camera
   projectTrace()
   const pts=points(),s=steps[index]
   const pair=[pts.a,pts.b].map(p=>{
     p.project(camera)
     return [(p.x+1)*w/2,(1-p.y)*h/2]
   })
   const [[ax,ay],[bx,by]]=pair
   const dx=ax-bx,dy=ay-by
   const horizontal=Math.abs(dx)>Math.abs(dy)
   labels.forEach((g,i)=>{
     const [x,y]=pair[i]
     g.style.display=x<0||x>w||y<0||y>h?'none':''
     const sign=i?-1:1
     const mx=clamp(x+sign*(horizontal?Math.sign(dx)*38:32),17,w-17)
     const my=clamp(y+sign*(horizontal?-32:(Math.sign(dy)||1)*38),17,h-17)
     const [line,dot,badge,text]=g.children
     const attrs=(n,values)=>{for(const [k,v] of Object.entries(values))n.setAttribute(k,v)}
     attrs(line,{x1:x,y1:y,x2:mx,y2:my})
     attrs(dot,{cx:x,cy:y})
     attrs(badge,{cx:mx,cy:my})
     attrs(text,{x:mx,y:my})
   })
   el('axis').setAttribute('d',s.screw && spread>.05?'M'+ax+' '+ay+'L'+bx+' '+by:'')
 }
 return {get active(){return index>=0},place(){model.place(index,spread,ghost)},fit,markers,sync,exit}
}
