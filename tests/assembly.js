import {Vector3} from 'three'
import assert from 'node:assert/strict'
import {build} from '../design/model.js'
import {steps,order} from '../design/steps.js'
import {posts,bridge} from '../design/bridge.js'
const model=build()
assert.equal(Object.keys(order).length,steps.length)
assert.equal(steps.filter(s=>s.screw).length,10)
for(const [i,s] of steps.entries()){
  const current=model.meshes.filter(m=>m.userData.step===i)
  assert.ok(current.length||s.id==='test',s.id)
  if(s.wire && s.id!=='arm'){
    const leads=current.filter(m=>m.userData.path)
    const route=leads[Math.floor(leads.length/2)].userData.path
    for(const [j,key] of ['a','b'].entries()){
      const delta=route.getPointAt(j).distanceTo(new Vector3(...s[key].slice(1)))
      assert.ok(delta<=1.5,s.id+' endpoint '+key+' is off by '+delta+' mm')
    }
  }
  if(s.index!==undefined){
    const [x,v]=posts[s.index]
    assert.equal(s.b[1],x)
    assert.equal(s.b[3],v+bridge.centerZ)
    assert.ok(current.some(m=>m.position.x===x && m.position.z===v+bridge.centerZ))
  }
  for(const spread of [1,0]){
    model.place(i,spread,false)
    for(const m of model.meshes){
      const j=m.userData.step
      assert.equal(m.visible,j===i||j<i&&!steps[j].temporary)
      if(!spread)assert.deepEqual(m.position.toArray(),[m.userData.x,m.userData.y,m.userData.z])
    }
  }
}
model.explode(0)
assert.ok(model.meshes.every(m=>m.visible!==!!steps[m.userData.step].temporary))
console.log('Assembly checks passed for '+steps.length+' steps and 10 screws.')
