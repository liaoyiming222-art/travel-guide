// Map-only primitives. Keep each guide's coordinates and activation handlers.
const GuideMap=(()=>{
 const colors={
  spot:['#09634f','#fffdf3','#fff'],city:['#fffdf4','#687a76','#23495a'],
  service:['#f3f4f1','#818c8e','#435459'],stay:['#fff0ce','#cf7b35','#874519'],
  picked:['#ac501a','#cf7b35','#fff'],time:['#30495f','#fffdf6','#fff'],
  air:['#e0f3ff','#3686b6','#124f77'],rail:['#ecebff','#6969aa','#363c80'],pier:['#d9f6ef','#298878','#11594f']
 }
 const ink={road:'#126858',bus:'#425e98',rail:'#985527',boat:'#087f92',walk:'#705078',closed:'#777d80',flight:'#1976b5',cable:'#80569b'}
 const style=document.createElement('style')
 style.textContent=Object.entries(colors).map(([kind,[f,b,c]])=>
  `g[data-place="${kind}"]>rect:first-of-type{fill:${f};stroke:${b}}g[data-place="${kind}"]>text{fill:${c}}`).join('')+
 'g[data-place=service]>rect:first-of-type{rx:6px}g[data-place=spot]>use{filter:drop-shadow(0 0 1px white)}g[data-place=spot]>g[stroke]{stroke:#f5fffa}g[data-focus]{cursor:pointer}g[data-focus]:focus-visible{outline:2px solid #db7127}g[data-place][data-active=true]>rect:first-of-type{stroke:#e0842c;stroke-width:3px}'
 document.head.append(style)
 function route(d,mode,id,w=4,closed=false){
  const kind=closed?'closed':mode
  let p=d
  if(kind==='boat'){
   const path=document.createElementNS('http://www.w3.org/2000/svg','path')
   path.setAttribute('d',d)
   const len=path.getTotalLength(),n=Math.max(2,Math.round(len/(w*5))*2)
   let a=path.getPointAtLength(0)
   p='M'+a.x+' '+a.y
   for(let j=1;j<=n;j++){
    let b=path.getPointAtLength(j*len/n),t=j%2?.5:-.5
    p+='Q'+[(a.x+b.x)/2-(b.y-a.y)*t,(a.y+b.y)/2+(b.x-a.x)*t,b.x,b.y].join(' ')
    a=b
   }
  }
  const stroke=(color,width,dash='',cap='round')=>`<path d="${p}" stroke="${color}" stroke-width="${width}" stroke-linecap="${cap}" stroke-dasharray="${dash||'none'}" fill="none"/>`
  const c=ink[kind],rail=kind==='rail'
  let out=stroke('#fffdf7',w*(rail?2.6:1.9))
  if(rail||kind==='cable')out+=stroke(c,w*1.9)+stroke('#fffdf7',w)+(rail?stroke(c,w*1.7,w*.48+' '+w*1.6,'butt'):'')
  else out+=stroke(c,w,({walk:'.1 7',bus:'5 6',closed:'7 6',flight:'11 6'})[kind])
  return `<g data-route="${id}" data-mode="${mode}"${closed?' data-closed="true"':''}>${out}</g>`
 }
 function legend(svg){
  const names={road:'驾车',rail:'高铁',walk:'步行',bus:'接驳车',boat:'乘船',flight:'飞机',cable:'索道'}
  const keys=new Set(Array.from(svg.querySelectorAll('[data-route][data-mode]'),g=>g.dataset.mode))
  return Object.keys(names).filter(k=>keys.has(k)).map(k=>
   `<span style="display:inline-flex;align-items:center;gap:5px"><svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true">${route('M3 7H31',k,k,3).replace(/ data-route="[^"]*"/,'')}</svg>${names[k]}</span>`).join('')
 }
 function focus(e){
  const el=e.target.closest('[data-focus]'),svg=e.target.closest('svg')
  if(!svg)return
  const id=el?.dataset.focus
  if(el?.parentElement.hasAttribute("onclick"))e.stopPropagation()
  const paths=[...svg.querySelectorAll('[data-route]')]
  if(!paths.length)return
  const active=id&&svg.dataset.focused!==id&&paths.some(g=>g.dataset.route.split(' ').includes(id))
  svg.dataset.focused=active?id:''
  paths.forEach(g=>{
   const hit=active&&g.dataset.route.split(' ').includes(id)
   if(g.hasAttribute("data-overlay")){g.style.opacity=hit?"1":"0";return}
   g.style.opacity=active&&!hit?'.25':'1'
   g.style.filter=hit?'drop-shadow(0 1px 2px #153c51aa)':''
  })
 }
 document.addEventListener('click',focus,true)
 document.addEventListener('keydown',e=>{
  if(e.target.matches('[data-focus]:not([onkeydown]):not([data])')&&['Enter',' '].includes(e.key)){
   e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))
  }
 })
 function badge(id,html){return '<g data-focus="'+id+'" role="button" tabindex="0">'+html+'</g>'}
 const safe=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
 const icons={air:'plane',rail:'train',pier:'ferry'}
 const width=text=>Array.from(text).reduce((w,ch)=>w+(ch.charCodeAt(0)>255?1:.63),0)
 function card({kind,name,x,y,icon,selected=false,price='',id,base='../../assets/maps/'}){
  if(!Object.hasOwn(colors,kind)||!name)throw Error('Invalid map card')
  if(kind==='time')return duration(id,name,x,y)
  const k=kind==='stay'&&selected?'picked':kind
  const img=icons[k]||(k==='service'?null:icon)
  const f=k==='service'?14:16,h=price?52:k==='service'?31:40
  const w=Math.ceil(Math.max(width(name)*f,width(price)*13)+(img?43:20))
  const title=safe(name),file=img?(icons[k]?base+img+'.svg':img):''
  return `<g data-place="${k}" data-active="${selected}" transform="translate(${x} ${y})" text-anchor="middle" font-weight="700" ${id!=null?'role="button" tabindex="0" data-point="'+safe(id)+'"':''} aria-label="${title}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${k==='service'?5:11}" stroke-width="1.8"/>${img?'<circle cx="'+(-w/2+19)+'" r="13" fill="#fff9e7"/><image href="'+safe(file)+'" x="'+(-w/2+7)+'" y="-12" width="24" height="24"/>':''}<text x="${img?13:0}" y="${price?-3:5}" font-size="${f}">${title}</text>${price?'<text y="17" x="'+(img?13:0)+'" font-size="13">'+safe(price)+'</text>':''}</g>`
 }
 function duration(id,label,x,y){
  if(!id)throw Error('Missing segment ID')
  const w=Math.ceil(width(label)*13+16)
  return badge(safe(id),`<g data-place="time" transform="translate(${x} ${y})"><rect x="${-w/2}" y="-12.5" width="${w}" height="25" rx="6" stroke-width="1.6"/><text font-size="13" text-anchor="middle" font-weight="700" y="4.5">${safe(label)}</text></g>`)
 }
 function leg({id,d,mode,label,x,y,closed=false}){
  if(!/^[a-zA-Z0-9_-]+$/.test(id||'')||!Object.hasOwn(ink,mode)||mode==='closed'||!d)throw Error('Invalid segment')
  return {line:route(d,mode,id,4,closed),tag:(closed||label)?duration(id,closed?'关闭':label,x,y):''}
 }
 return {colors,ink,route,legend,badge,card,duration,leg}
})()
