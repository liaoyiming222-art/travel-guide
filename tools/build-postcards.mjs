import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {createRequire} from 'node:module'
const root=new URL('../public/',import.meta.url)
const file=p=>new URL(p,root)
const read=p=>readFileSync(file(p),'utf8')
const folder='assets/postcards/'
const markup=createRequire(import.meta.url)('../public/assets/postcards/cards.js')
const data=JSON.parse(read(folder+'destinations.json'))
const seen=new Set()
for (const d of data) {
  if (seen.has(d.href)) throw Error('Duplicate '+d.href)
  seen.add(d.href)
  for(const p of [d.href,'assets/'+d.person,'assets/'+d.cover])
    if(!existsSync(file(p)))throw Error('Missing '+p)
}
const cards=markup(data,'',id=>read(folder+id+'.svg'))
const src=read('index.html')
const slot=/<!-- postcards -->[\s\S]*?<!-- \/postcards -->/
if(!slot.test(src))throw Error('Missing postcard slot')
const next=src.replace(slot,()=>'<!-- postcards -->\n<section class="postcards">'+cards+'</section>\n<!-- /postcards -->')
if(process.argv.includes('--check')){
  if(next!==src)throw Error('Run node tools/build-postcards.mjs to refresh public/index.html')
}else if(next!==src)writeFileSync(file('index.html'),next)
