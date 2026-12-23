import {readFileSync,writeFileSync} from 'node:fs'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
writeFileSync(new URL('worker.mjs',import.meta.url),read('worker.template').replace('__EDITOR__',()=>JSON.stringify(read('index.html'))))
