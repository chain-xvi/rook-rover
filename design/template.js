import {bridge as b,posts} from './bridge.js'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const {width:w,depth:d,pitchX:x,pitchZ:z,clearance:c}=b
assert(w-x>=12 && d-z>=12 && c>3 && c<4)
assert(b.screw-b.thick-b.washer>0 && b.screw-b.thick-b.washer<b.thread)
const points=posts.map(([u,v])=>[u+w/2,v+d/2])
const shape=`<rect width="${w}" height="${d}" rx="3"/>`+points.map(([u,v])=>`<circle cx="${u}" cy="${v}" r="${c/2}"/>`).join('')
const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}mm" height="${h}mm" viewBox="0 0 ${w} ${h}">${body}</svg>`
const plate=`<g stroke="#191a18" fill="none" stroke-width=".2">${shape}</g>`
writeFileSync('docs/carrier.svg',svg(w,d,plate))
const marks=points.map(([u,v])=>`<path d="M${u-3} ${v}h6 M${u} ${v-3}v6"/>`).join('')
writeFileSync('docs/fit-check.svg',svg(210,297,`
<rect width="210" height="297" fill="white"/>
<g fill="#191a18" font-family="Arial,sans-serif" font-size="4">
<text x="20" y="23" font-size="7" font-weight="bold">ROOK  /  CAMERA CARRIER</text>
<text x="20" y="33">Trial fit • all dimensions in mm • print A4 at actual size (100%)</text>
<g transform="translate(${105-w/2} 70)">
${plate}
<g stroke="#555" stroke-width=".15" fill="none">${marks}
<path d="M6 3V-10 M${w-6} 3V-10 M6 -8h${x} M3 6H-10 M3 ${d-6}H-10 M-8 6v${z}"/>
</g>
<g text-anchor="middle">
<text x="${w/2}" y="-11">${x} centres</text><text x="-14" y="${d/2}">${z}</text>
<text x="${w/2}" y="20">${w} × ${d} × ${b.thick} plate</text>
<text x="${w/2}" y="28">4 × Ø${c} clearance</text>
<text x="${w/2}" y="43">FRONT ↓</text></g></g>
<path d="M20 155v-6m0 3h50m0-3v6" stroke="#191a18" fill="none" stroke-width=".25"/>
<text x="76" y="153">50 mm scale check</text>
<text x="20" y="170">1. Measure the scale bar. Reject a scaled print.</text>
<text x="20" y="179">2. Cut out the paper rectangle. Match all four centres to open chassis holes.</text>
<text x="20" y="188">3. Check both faces for screw access, cable bends, wheel clearance and battery removal.</text>
<text x="20" y="197">4. If the holes miss, choose a matching factory carrier before ordering.</text>
<text x="20" y="213" font-weight="bold">Concept fit check only. Do not drill the chassis or a circuit board from this sheet.</text>
</g>`))
console.log('Hole centres from rear left (mm)',points)
