import {readFileSync as read, writeFileSync as write} from 'node:fs'
const prompt=read('docs/prompt.txt','utf8').trim()
for(const path of ['README.md','docs/index.html']){
 const content=read(path,'utf8')
 const block=/<!--PROMPT-->[\s\S]*?<!--\/PROMPT-->/
 if(!block.test(content))throw new Error('Prompt marker missing from '+path)
 const text=path.endsWith('.md')?'\n\n```text\n'+prompt+'\n```\n\n':prompt.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 write(path,content.replace(block,()=>'<!--PROMPT-->'+text+'<!--/PROMPT-->'))
}

import {steps} from './steps.js'
const guide='https://chain-xvi.github.io/rook-rover/#step-'
const overview=[
 '# Assembly walkthrough',
 '',
 '[Open the interactive model]('+guide+'1) · [Hardware checklist](PARTS.md) · [Electrical checks](BUILD.md) · [Mounts](MECHANICS.md)',
 '',
 'Concept only. Check the actual kit manual, polarity, pinout and ratings before making connections. The A and B markers identify parts or logical endpoints. Socket locations and cable colours are illustrative. Plate coordinates are millimetres from the rear left when looking forward. Left and right follow the direction of travel.',
 '',
 'Select a step to open its 3D view. Drag to rotate. Use **Fit parts** to close the gap, **Close-up** for the joint, **Trace cable** to follow a lead, **X-ray** for hidden details, or the A and B buttons to inspect either endpoint.',
 ''
]
for(const [i,s] of steps.entries()){
 overview.push('## ['+(i+1)+' · '+s.title+']('+guide+(i+1)+')','','**A** '+s.a[0]+' → **B** '+s.b[0],'',s.action,'',s.parts,'')
}
write('ASSEMBLY.md',overview.join('\n'))
