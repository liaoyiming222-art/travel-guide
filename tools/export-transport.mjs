// Run with Node from any directory. The source is the site's own transport component.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
const assets = new URL('../public/assets/', import.meta.url)
const out = new URL('transport/', assets)
const source = readFileSync(new URL('transport-card.js', assets), 'utf8')
const check = process.argv.includes('--check')
if (!check) mkdirSync(out, {recursive:true})
function save(name, text) {
  const path = new URL(name, out)
  if (!check) writeFileSync(path, text+'\n')
  else if (!existsSync(path) || readFileSync(path,'utf8') !== text+'\n') {
    console.error('Out of date:',name)
    process.exitCode=1
  }
}
const section = source.slice(source.indexOf('const sketch='),source.indexOf('function data('))
const icons = {}
for (const [,id,size,body] of section.matchAll(/(\w+):sketch\('([\d ]+)','([^']+)'\)/g)) {
  const [w,h]=size.split(' ')
  const attrs=section.match(/viewBox=.*?\+v\+'"(.*?)>'/)[1]
  icons[id]='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+size+'"'+attrs+'>'+body+'</svg>'
}
for (const id of ['trip','plane','train','change','paper']) {
  if(!icons[id])throw Error('Missing icon '+id)
  save(id+'.svg', icons[id])
}
const palette={}
function color(selector,property) {
  const value=source.split(selector+'{')[1]?.split('}')[0].split(property+':')[1]?.split(';')[0]
  if(!/^#[0-9a-f]{6}$/i.test(value)) throw Error('Check '+selector+' '+property)
  return value
}
for(const [name,selector,property] of [
  ['paper','.card','background'],['border','.card','border-color'],['panel','.route','background'],
  ['text','.station','color'],['accent','.head b:after','border-top-color']
]) {
  palette[name]=property.startsWith('border') ?
    source.split(selector+'{')[1].split('}')[0].match(/solid (#[0-9a-f]{6})/i)[1] : color(selector,property)
}
// Translate CSS rail/road patterns to SVG. Endpoints stay circular at any width.
const flightPath = source.match(/function stroke.*?(<path [^>]+\/>)/)[1]
const paths={
  flight:'<svg y="1" width="100%" height="12" viewBox="0 0 100 12" preserveAspectRatio="none">'+flightPath+'</svg>',
  rail:'<path d="M0 0V6" stroke-width="3"/><path d="M0 .75H8 M0 5.25H8" stroke-width="1.5"/>',
  metro:'<path d="M0 1H8 M0 4H8" stroke-width="1.75"/>',
  road:'<path d="M0 3H8" stroke-width="3"/>',
  walk:'<circle cx="3" cy="3" r="1.5" fill="currentColor" stroke="none"/>'
}
for (const [mode,shape] of Object.entries(paths)) {
  const ink=palette[mode]=color('.a .'+mode,'color')
  const width=mode==='walk'?6:8
  const pattern='<defs><pattern id="p" width="'+width+'" height="6" patternUnits="userSpaceOnUse" y="7"><g stroke="currentColor">'+shape+'</g></pattern></defs><rect y="7" width="100%" height="6" fill="url(#p)"/>'
  const arrowY=mode==='flight'?4:10
  const ring='<circle cy="10" r="5.25" stroke-width="2.5" fill="white"'
  save('line-'+mode+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="20" color="${ink}" fill="none" stroke="currentColor">
  <mask id="ends" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="20" stroke="none">
    <rect width="100%" height="20" fill="white"/>
    <rect width="7" height="20" fill="black"/>
    <rect x="100%" transform="translate(-7 0)" width="7" height="20" fill="black"/>
    <rect x="50%" transform="translate(-5 0)" width="9" height="20" fill="black"/>
  </mask>
  <g mask="url(#ends)" stroke="none">
    ${mode==='flight'?shape:pattern}
  </g>
  <g transform="translate(7 0)">${ring} cx="0"/></g>
  <g transform="translate(-7 0)">${ring} cx="100%"/></g>
  <svg x="50%" overflow="visible" width="1" height="20">
    <path d="M-3 ${arrowY-4}l4 4-4 4" stroke-width="2.4" stroke-linejoin="round"/>
  </svg>
</svg>`)
}
save('colors.css',':root {\n'+Object.entries(palette).map(([k,v])=>'  --trip-'+k+': '+v+';').join('\n')+'\n}')
