// Nominal mm. Looking in the direction of travel (+Z), the robot's left is +X.
import {bridge, posts} from './bridge.js'
export const steps=[]
function step(id, title, action, parts, angle, a, b, extra={}){
  steps.push({id,title,action,parts,angle,a,b,...extra})
}
step('base','Orient the chassis','Point the front away from you. The smooth skid belongs at the rear. Check the four clear holes before fitting anything.','80 × 92 mm platform with integral skid', [2.78,.96],
  ['Front edge',0,37,46],['Rear skid',0,3,-34])
// Cross pattern. Use the same holes on the lower and upper plates.
function corners(top){
  for(const [i,index] of [2,1,0,3].entries()){
    const [x,v]=posts[index], z=v+bridge.centerZ
    const name=(v<0?'rear ':'front ')+(x>0?'left':'right')
    const face=top?'Tray':'Base'
    const id=(top?'T':'B')+(i+1)
    const sign=top?1:-1
    step(id,face+' · '+name,top?
      'Place a washer under the head. Feed the screw down through the tray into the post. '+(i===3?'Once all four have started, tighten diagonally to the kit limit.':'Start the thread by hand and leave it loose.'):
      'Hold the post above the hole. Slip the washer onto the screw and insert it from below, through the base into the post. Start by hand.',
      '1 × M3 × 8 mm socket screw · 1 × 0.5 mm washer'+(top?'':' · 1 × 12 mm M3 post')+' · 2.5 mm hex key',
      [Math.atan2(x,z)+.35,sign*.59],
      [id+' · screw head',x,top?55.5:30.5,z],[face+' hole · '+(40-x)+', '+(v+26+(top?0:38))+' mm',x,top?52:34,z],
      {screw:true,move:[0,sign*19,0],index,depth:53})
  }
}
corners(false)
for(const s of [1,-1]){
  const side=s>0?'Left':'Right', key=side[0]
  step('motor'+key,side+' servo','Snap the servo into its saddle. Seat the saddle under the base with the shaft pointing out. Keep the lead free at the rear.',
    '1 × continuous servo · 1 × snap saddle',[s*1.1,-.58],
    ['Output spline',s*42,25,16],['Underside seat',s*24,34,12],{move:[0,-16,0],depth:75})
  step('wheel'+key,side+' wheel','Align the factory horn with the spline. Seat the hub straight, with the tyre clear of the chassis. Keep the centre hole accessible.',
    '1 × 50 mm wheel with tyre and matched horn',[s*.83,.24],
    ['Wheel hub',s*46.7,25,16],['Servo spline',s*41,25,16],{move:[s*19,0,0],depth:75})
  step('W'+key,side+' hub screw','Insert the supplier’s centre screw through the horn into the servo shaft. Check thread, length and driver with the supplier. Keep the M3 screws for the plates.',
    '1 × matched horn screw · kit driver',[s*.84,.24],
    ['W'+key+' · centre screw',s*47.6,25,16],['Horn centre',s*46.6,25,16],{screw:true,move:[s*16,0,0],depth:37})
}
step('pack','Fit the battery','Clip the protected pack into the cradle. Keep its plug disconnected. Check the tray will clear the pack and clips.',
  'Protected pack · cradle with two side clips',[2.7,.95],['Battery',0,47,-10],['Cradle clip',26,47,-4],{move:[0,17,0]})
step('module','Seat the power module','Seat the switched module at the rear with the charging port facing out. Leave the switch off. The sockets shown are conceptual.',
  'Switched distribution module · matched cradle',[2.85,.64],['Power switch',0,52,-42],['Charge port',0,42,-46],{move:[0,15,0],depth:72})
function wire(id,title,info,kit,angle,a,b,extra={}){
  step(id,title,info,kit,angle,a,b,{wire:true,...extra})
}
for(const s of [1,-1]){
  const side=s>0?'Left':'Right'
  wire('lead'+side[0],side+' servo lead','Route the lead around the side edge, clear of the tyre. Match signal, servo supply and ground to the keyed socket. Trace the signal back to GPIO '+(s>0?38:40)+'.',
    'Factory servo lead · 3.3 V control · verify 5 V servo rating',[s*2.18,.38],
    [side+' servo',s*16,24,1],[side+' drive socket',s*16,51,-39])
}
step('tray','Lower the tray','Align all four holes with the posts. Leave the exposed rear connectors accessible and keep the leads outside the stack.',
  '80 × 52 × 3 mm camera tray',[.64,.58],['Front lip',0,52,44],['Rear post',34,49,-2],{move:[0,20,0]})
corners(true)
step('board','Clip in the controller','Seat the controller on its insulated supports. Clear the headers and leave the USB sockets accessible.',
  'Freenove reference board · matched retainers',[1.1,.8],['Board edge',32,60,18],['Retaining clip',18,61,2],{move:[0,17,0],depth:90})
step('camera','Fit the camera','Engage the bracket on the front lip. Snap the camera into its clips with the lens facing forward. Do not pull on the flex.',
  'Camera · bracket with side clips',[.44,.38],['Camera lens',0,70,49],['Bracket foot',0,52,34],{move:[0,16,0],depth:67})
wire('flex','Camera ribbon','With all power disconnected, check the socket latch and contact side in the board manual. Seat the ribbon squarely and close the latch. Leave a factory-fitted ribbon in place.',
  'Camera flex · matching camera socket',[1.28,1.05],['Camera flex',0,71,32],['Camera socket',0,62,24],{depth:46})
wire('usb','Program over USB','Leave the battery and power harness disconnected. Identify the programming port in the board manual. Upload and check video with drive power off. Unplug USB before continuing.',
  'Computer · USB data cable · adapter if needed',[1.95,.58],['Data lead to computer',70,61,12],['Board programming port',35,62,12],{temporary:true,depth:72})
wire('harness','Connect the controller','With USB removed, mate the factory harness. Trace GPIO 38 to left and 40 to right. Check the approved board supply and shared ground. Never feed servo current through the board.',
  'Keyed controller harness · signal pair, supply and ground',[2.52,.93],['Board harness adapter',-6,64,6],['Control socket',-6,51,-36],{depth:90})
wire('arm','Check the arm link','Identify the removable link between GPIO 42 and GND. Keep it OPEN at boot. The jumper is shown raised for identification. Never connect this pin to 5 V.',
  'Removable two-pin arm link · leave off',[2.69,.75],['GPIO 42',7,64,6],['Ground',11,64,6],{temporary:true,depth:46})
wire('battery','Connect the pack','With the switch off and USB disconnected, verify pack voltage, chemistry and polarity. Connect only the matched battery plug. Stop if the kit diagram differs.',
  'Protected pack lead · keyed battery input',[2.62,1.1],['Pack lead',12,43,-33],['Battery input',6,51,-36],{depth:50})
wire('charge','Check the charging path','Keep drive power off. Use the kit charger and EU supply only if the manual confirms this charging port and pack configuration. Disconnect the charger before testing.',
  'Matched charger · EU supply · charging cable',[2.8,.46],['Lead to charger',0,41,-78],['Charging port',0,42,-46],{temporary:true,depth:71})
step('test','Test with wheels raised','Remove all external cables and leave the arm link open. Raise both wheels. Verify neutral before arming, then test steering, target loss and disarm. Switch off before adjustment.',
  'Supervised bench test · verify kit instructions first',[.66,.41],['Left wheel',47,25,16],['Right wheel',-47,25,16])
export const order=Object.fromEntries(steps.map((s,i)=>[s.id,i]))
