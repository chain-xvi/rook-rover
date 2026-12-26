import {readFileSync as read, writeFileSync as write} from 'node:fs'
const prompt=read('docs/prompt.txt','utf8').trim()
for(const path of ['README.md','docs/index.html']){
 const content=read(path,'utf8')
 const block=/<!--PROMPT-->[\s\S]*?<!--\/PROMPT-->/
 if(!block.test(content))throw new Error('Prompt marker missing from '+path)
 const text=path.endsWith('.md')?'\n\n```text\n'+prompt+'\n```\n\n':prompt.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 write(path,content.replace(block,()=>'<!--PROMPT-->'+text+'<!--/PROMPT-->'))
}
