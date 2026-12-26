// Nominal mm for Rook Mini. Verify against the actual board, wheel and servo.
export const bridge={width:80,depth:52,pitchX:68,pitchZ:40,clearance:3.6,
  thick:3,post:12,washer:.5,screw:8,thread:6,centerZ:18}
export const posts=[-1,1].flatMap(a=>[-1,1].map(b=>[a*bridge.pitchX/2,b*bridge.pitchZ/2]))
